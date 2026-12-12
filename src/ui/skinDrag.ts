import * as THREE from 'three';
import type { Cloth } from '../sim/cloth';

/**
 * Pinch-drag tool (Filament / Vidarchan stockings): grab the garment,
 * pull a spring patch of knit off the body. Patch weights fall off as
 * (1-d)^2.35 over ~12cm; motion into the body is removed so the knit
 * never passes through skin. Tension = drag / limit, limit scaled by
 * denier (20D tears at 15.4cm of drag, after vidar.games). At
 * tension >= 1 the knit tears at the pinch and the hand lets go.
 * Offsets are render-side: applied to cloth.pos after physics each
 * frame and removed before the next step, so the solver never sees
 * them (the garment springs back on release).
 */
export interface SkinDragDeps {
  dom: HTMLElement;
  camera: THREE.Camera;
  getCloth: () => { cloth: Cloth; mesh: THREE.Mesh } | null;
  isEnabled: () => boolean;
  tearLimitM: () => number;
  onTear: (u: number, v: number, pullDirV: number) => void;
  setControlsEnabled: (enabled: boolean) => void;
}

export class SkinDrag {
  private readonly deps: SkinDragDeps;
  private readonly raycaster = new THREE.Raycaster();
  private patch: { index: number; weight: number }[] = [];
  private pinchUv = { u: 0, v: 0 };
  private pinchNormal = new THREE.Vector3(0, 0, 1);
  private dragPlane = new THREE.Plane();
  private startPoint = new THREE.Vector3();
  private displacement = new THREE.Vector3();
  private applied: { index: number; dx: number; dy: number; dz: number }[] = [];
  private dragging = false;
  private readonly readout: HTMLDivElement;

  constructor(deps: SkinDragDeps) {
    this.deps = deps;
    this.readout = document.createElement('div');
    this.readout.style.cssText =
      'position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:30;' +
      'background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 12px;border-radius:8px;' +
      'font-size:13px;display:none;pointer-events:none;';
    document.body.appendChild(this.readout);
    deps.dom.addEventListener('pointerdown', this.onDown);
    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.onUp);
  }

  private ndc(e: PointerEvent): THREE.Vector2 {
    const rect = this.deps.dom.getBoundingClientRect();
    return new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1,
    );
  }

  private onDown = (e: PointerEvent): void => {
    if (!this.deps.isEnabled() || e.button !== 0) return;
    const target = this.deps.getCloth();
    if (!target) return;
    this.raycaster.setFromCamera(this.ndc(e), this.deps.camera);
    const hit = this.raycaster.intersectObject(target.mesh, false)[0];
    if (!hit || !hit.uv) return;
    const { cloth } = target;
    this.pinchUv = { u: hit.uv.x, v: hit.uv.y };
    this.pinchNormal.copy(hit.face?.normal ?? new THREE.Vector3(0, 0, 1)).normalize();
    // Patch: verts within 7cm of the hit, (1-d)^2.35 weights.
    this.patch = [];
    const R = 0.07;
    for (let i = 0; i < cloth.vertexCount; i++) {
      const dx = cloth.pos[i * 3] - hit.point.x;
      const dy = cloth.pos[i * 3 + 1] - hit.point.y;
      const dz = cloth.pos[i * 3 + 2] - hit.point.z;
      const d = Math.hypot(dx, dy, dz);
      if (d < R) this.patch.push({ index: i, weight: Math.pow(1 - d / R, 2.35) });
    }
    if (this.patch.length === 0) return;
    const camDir = new THREE.Vector3();
    this.deps.camera.getWorldDirection(camDir);
    this.dragPlane.setFromNormalAndCoplanarPoint(camDir, hit.point);
    this.startPoint.copy(hit.point);
    this.displacement.set(0, 0, 0);
    this.dragging = true;
    this.deps.setControlsEnabled(false);
    this.readout.style.display = 'block';
    this.updateReadout(0);
  };

  private onMove = (e: PointerEvent): void => {
    if (!this.dragging) return;
    this.raycaster.setFromCamera(this.ndc(e), this.deps.camera);
    const point = new THREE.Vector3();
    if (!this.raycaster.ray.intersectPlane(this.dragPlane, point)) return;
    this.displacement.copy(point).sub(this.startPoint);
    // Remove motion into the body: keep only the outward normal part.
    const into = this.displacement.dot(this.pinchNormal);
    if (into < 0) this.displacement.addScaledVector(this.pinchNormal, -into);
    const tension = this.displacement.length() / this.deps.tearLimitM();
    this.updateReadout(tension);
    if (tension >= 1) {
      const pullDirV = Math.sign(this.displacement.y);
      this.deps.onTear(this.pinchUv.u, this.pinchUv.v, pullDirV);
      this.endDrag();
    }
  };

  private onUp = (): void => {
    if (this.dragging) this.endDrag();
  };

  private endDrag(): void {
    this.dragging = false;
    this.patch = [];
    this.displacement.set(0, 0, 0);
    this.readout.style.display = 'none';
    this.deps.setControlsEnabled(true);
  }

  private updateReadout(tension: number): void {
    const pct = Math.min(100, Math.round(tension * 100));
    this.readout.textContent = `张力 ${pct}%${pct >= 85 ? ' — 快撕了' : ''}`;
    this.readout.style.color = pct >= 85 ? '#f0a35a' : '#e8ecf2';
  }

  /** Remove last frame's render offsets (call before physics). */
  clearOffsets(cloth: Cloth | null): void {
    if (!cloth) {
      this.applied = [];
      return;
    }
    for (const a of this.applied) {
      cloth.pos[a.index * 3] -= a.dx;
      cloth.pos[a.index * 3 + 1] -= a.dy;
      cloth.pos[a.index * 3 + 2] -= a.dz;
    }
    this.applied = [];
  }

  /** Apply pinch offsets for rendering (call after physics, before view update). */
  applyOffsets(cloth: Cloth | null): void {
    if (!cloth || !this.dragging || this.patch.length === 0) return;
    for (const p of this.patch) {
      const dx = this.displacement.x * p.weight;
      const dy = this.displacement.y * p.weight;
      const dz = this.displacement.z * p.weight;
      cloth.pos[p.index * 3] += dx;
      cloth.pos[p.index * 3 + 1] += dy;
      cloth.pos[p.index * 3 + 2] += dz;
      this.applied.push({ index: p.index, dx, dy, dz });
    }
  }
}
