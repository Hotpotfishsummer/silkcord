import * as THREE from 'three';
import { radiusAt, type BodyPart } from '../body/types';
import {
  PRESSURE_MAP_ANGULAR_BINS,
  PRESSURE_MAP_AXIAL_BINS,
  type PressureMap,
} from '../sim/pressureMap';

export type PressureMapMode = 'peak' | 'dose';

/** Peak values map onto the same 9.8 kPa full-scale as the rope pressure heatmap. */
export const PRESSURE_MAP_PEAK_SCALE_PA = 9800;
/** Overlay surface offset above the capsule surface (m): above skin and thin cloth, below rope. */
const SURFACE_OFFSET = 0.0045;

const AX = PRESSURE_MAP_AXIAL_BINS;
const ANG = PRESSURE_MAP_ANGULAR_BINS;

/** Blue -> green -> red ramp, identical stops to RopeTube's pressure colors. */
export function pressureRamp(norm: number): [number, number, number] {
  const x = Math.min(1, Math.max(0, norm));
  if (x < 0.5) {
    const u = x * 2;
    return [0.2 * (1 - u) + 0.3 * u, 0.5 * (1 - u) + 0.95 * u, 1.0 * (1 - u) + 0.25 * u];
  }
  const u = (x - 0.5) * 2;
  return [0.3 * (1 - u) + 1.0 * u, 0.95 * (1 - u) + 0.2 * u, 0.25 * (1 - u) + 0.1 * u];
}

/**
 * Fill an RGBA buffer (AX x ANG bins, row-major, 4 floats per bin) from an
 * accumulation grid. Empty bins are fully transparent; alpha grows with the
 * normalized value so faint history reads as a wash, hot zones as solid.
 * Dose mode normalizes by `doseScalePaS` (the session max), peak mode by
 * the fixed 9.8 kPa scale.
 */
export function pressureGridColors(
  grid: { peak: Float32Array; dose: Float32Array } | null,
  mode: PressureMapMode,
  doseScalePaS: number,
  out: Float32Array,
): void {
  const scale = mode === 'peak' ? PRESSURE_MAP_PEAK_SCALE_PA : Math.max(1, doseScalePaS);
  for (let i = 0; i < AX * ANG; i++) {
    const value = grid ? (mode === 'peak' ? grid.peak[i] : grid.dose[i]) : 0;
    const o = i * 4;
    if (!(value > 0)) {
      out[o] = 0;
      out[o + 1] = 0;
      out[o + 2] = 0;
      out[o + 3] = 0;
      continue;
    }
    const norm = Math.min(1, value / scale);
    const [r, g, b] = pressureRamp(norm);
    out[o] = r;
    out[o + 1] = g;
    out[o + 2] = b;
    out[o + 3] = 0.25 + 0.65 * norm;
  }
}

interface Overlay {
  part: BodyPart;
  mesh: THREE.Mesh;
  colors: Float32Array;
}

/**
 * On-body rendering of the historical PressureMap: one overlay tube per
 * body part, built in the part's local cylindrical frame (exactly the
 * frame the accumulation grid lives in) and carried by the part's world
 * matrix each frame. Bins with no history are transparent, so the overlay
 * only paints where pressure has actually accumulated.
 */
export class PressureMapView {
  readonly object = new THREE.Group();
  private readonly material = new THREE.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
  });
  private readonly overlays = new Map<string, Overlay>();

  constructor() {
    this.object.frustumCulled = false;
    this.object.visible = false;
  }

  /** Create overlays for parts that lack one; drop overlays for vanished parts. */
  syncParts(parts: BodyPart[]): void {
    const names = new Set(parts.map((p) => p.name));
    for (const [name, overlay] of this.overlays) {
      if (!names.has(name)) {
        this.object.remove(overlay.mesh);
        (overlay.mesh.geometry as THREE.BufferGeometry).dispose();
        this.overlays.delete(name);
      }
    }
    for (const part of parts) {
      const existing = this.overlays.get(part.name);
      if (existing && existing.part === part) continue;
      if (existing) {
        // Same name, different part object (body mode switched): rebuild so
        // geometry and the carried matrix follow the new part.
        this.object.remove(existing.mesh);
        (existing.mesh.geometry as THREE.BufferGeometry).dispose();
        this.overlays.delete(part.name);
      }
      const vertexCount = AX * ANG;
      const positions = new Float32Array(vertexCount * 3);
      const colors = new Float32Array(vertexCount * 4);
      for (let ai = 0; ai < AX; ai++) {
        const t = (ai + 0.5) / AX;
        const radius = radiusAt(part, t) + SURFACE_OFFSET;
        for (let gi = 0; gi < ANG; gi++) {
          const theta = ((gi + 0.5) / ANG) * Math.PI * 2;
          const o = (ai * ANG + gi) * 3;
          positions[o] = radius * Math.cos(theta);
          positions[o + 1] = t * part.length;
          positions[o + 2] = radius * Math.sin(theta);
        }
      }
      const indices: number[] = [];
      for (let ai = 0; ai < AX - 1; ai++) {
        for (let gi = 0; gi < ANG; gi++) {
          const gNext = (gi + 1) % ANG;
          const i00 = ai * ANG + gi;
          const i10 = ai * ANG + gNext;
          const i01 = (ai + 1) * ANG + gi;
          const i11 = (ai + 1) * ANG + gNext;
          indices.push(i00, i01, i11, i00, i11, i10);
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 4).setUsage(THREE.DynamicDrawUsage));
      geometry.setIndex(indices);
      const mesh = new THREE.Mesh(geometry, this.material);
      mesh.matrixAutoUpdate = false;
      mesh.frustumCulled = false;
      mesh.renderOrder = 5;
      this.object.add(mesh);
      this.overlays.set(part.name, { part, mesh, colors });
    }
  }

  /** Refresh vertex colors from the map (call at sampling cadence, not per frame). */
  update(map: PressureMap, mode: PressureMapMode): void {
    const doseScale = map.maxDose();
    for (const overlay of this.overlays.values()) {
      pressureGridColors(map.gridFor(overlay.part.name), mode, doseScale, overlay.colors);
      const attr = (overlay.mesh.geometry as THREE.BufferGeometry).getAttribute('color');
      attr.needsUpdate = true;
    }
  }

  /** Carry every overlay by its part's current world matrix. */
  updateMatrices(): void {
    for (const overlay of this.overlays.values()) {
      overlay.mesh.matrix.copy(overlay.part.matrix);
      overlay.mesh.matrixWorldNeedsUpdate = true;
    }
  }

  setVisible(visible: boolean): void {
    this.object.visible = visible;
  }

  dispose(): void {
    for (const overlay of this.overlays.values()) {
      (overlay.mesh.geometry as THREE.BufferGeometry).dispose();
    }
    this.overlays.clear();
    this.material.dispose();
  }
}
