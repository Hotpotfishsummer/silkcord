import * as THREE from 'three';

/**
 * UV-space garment damage texture (phase 2 of the hybrid tearing
 * route, after vidar.games' Vidarchan stockings / Filament): the
 * per-vertex damage field is far too coarse (~1-2cm) to draw ladders
 * and threads, so tears are painted into a texture the cloth shader
 * samples by UV. R channel = yarn remaining (1 intact, 0 torn).
 * Painting uses 'darken' compositing — per-channel minimum merge —
 * so a new tear can only remove yarn and overlapping holes join by
 * themselves. Ladders: 12-22 lanes of course cells leaving the hole
 * along the leg (V axis), each with a paler gathered-yarn rail.
 */
export class DamageTexture {
  readonly texture: THREE.CanvasTexture;
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly w = 2048;
  private readonly h = 1024;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = this.w;
    this.canvas.height = this.h;
    this.ctx = this.canvas.getContext('2d')!;
    this.reset();
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.wrapS = THREE.RepeatWrapping;
    this.texture.colorSpace = THREE.NoColorSpace;
  }

  reset(): void {
    this.ctx.globalCompositeOperation = 'source-over';
    this.ctx.fillStyle = 'rgb(255,255,255)';
    this.ctx.fillRect(0, 0, this.w, this.h);
    if (this.texture) this.texture.needsUpdate = true;
  }

  /**
   * Paint one tear at UV (u, v). sizeU/sizeV are the hole radii in UV
   * units; pullDirV (+1/-1/0) biases ladder growth opposite the pull.
   */
  paintTear(u: number, v: number, sizeU: number, sizeV: number, pullDirV = 0): void {
    const ctx = this.ctx;
    const cx = u * this.w;
    const cy = (1 - v) * this.h;
    const rx = Math.max(6, sizeU * this.w);
    const ry = Math.max(6, sizeV * this.h);
    ctx.globalCompositeOperation = 'darken';

    // Ladders first (rails paler, lanes darker), hole last on top.
    const lanes = 12 + Math.floor(Math.random() * 11);
    for (let i = 0; i < lanes; i++) {
      const spread = (i / Math.max(1, lanes - 1) - 0.5) * 2; // -1..1
      const laneX = cx + spread * rx * 0.9 + (Math.random() - 0.5) * 4;
      const dir = pullDirV !== 0 ? -pullDirV : Math.random() < 0.5 ? 1 : -1;
      const len = this.h * (0.05 + Math.random() * 0.22) * (1 - Math.abs(spread) * 0.5);
      const cellH = 7;
      const cells = Math.floor(len / cellH);
      for (let k = 0; k < cells; k++) {
        const t = k / Math.max(1, cells);
        const y = cy + dir * (ry * 0.6 + k * cellH);
        if (y < 0 || y > this.h) break;
        // Course cells: see-through near the hole, filling back in.
        const yarn = Math.min(255, Math.floor(30 + t * 200));
        // Gathered-yarn rail beside the lane (paler = more yarn).
        ctx.fillStyle = `rgb(${Math.min(255, yarn + 70)},${Math.min(255, yarn + 70)},${Math.min(255, yarn + 70)})`;
        ctx.fillRect(laneX + 2, y, 2, cellH - 2);
        ctx.fillStyle = `rgb(${yarn},${yarn},${yarn})`;
        ctx.fillRect(laneX, y, 2, cellH - 2);
      }
    }

    // Hole: irregular ellipse, yarn fully removed at the core with a
    // frayed rim (a few offset ellipses at partial yarn).
    for (let pass = 0; pass < 5; pass++) {
      const f = 1 - pass * 0.18;
      const yarn = pass === 4 ? 0 : Math.floor(120 - pass * 25);
      ctx.fillStyle = `rgb(${yarn},${yarn},${yarn})`;
      ctx.beginPath();
      ctx.ellipse(
        cx + (Math.random() - 0.5) * rx * 0.3,
        cy + (Math.random() - 0.5) * ry * 0.3,
        rx * f,
        ry * f,
        (Math.random() - 0.5) * 0.6,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
    // Threads left across the hole: sparse pale strands.
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = 'rgba(200,200,200,0.8)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const y = cy + (Math.random() - 0.5) * ry * 1.4;
      ctx.beginPath();
      ctx.moveTo(cx - rx * 0.9, y);
      ctx.lineTo(cx + rx * 0.9, y + (Math.random() - 0.5) * 6);
      ctx.stroke();
    }
    this.texture.needsUpdate = true;
  }

  /** Faint run (pre-tear ladder) when damage crosses the run threshold. */
  paintRun(u: number, v: number): void {
    const ctx = this.ctx;
    const cx = u * this.w;
    const cy = (1 - v) * this.h;
    ctx.globalCompositeOperation = 'darken';
    const dir = Math.random() < 0.5 ? 1 : -1;
    const len = this.h * (0.04 + Math.random() * 0.1);
    const cellH = 7;
    const cells = Math.floor(len / cellH);
    for (let k = 0; k < cells; k++) {
      const t = k / Math.max(1, cells);
      const y = cy + dir * k * cellH;
      if (y < 0 || y > this.h) break;
      const yarn = Math.min(255, Math.floor(90 + t * 150));
      ctx.fillStyle = `rgb(${yarn},${yarn},${yarn})`;
      ctx.fillRect(cx, y, 2, cellH - 2);
    }
    this.texture.needsUpdate = true;
  }
}
