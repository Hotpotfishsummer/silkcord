import * as THREE from 'three';
import { radiusAt, type BodyPart } from '../body/types';
import type { BodyCollider, ContactHit } from './collider';

export type ClothPreset = 'none' | 'corset_band' | 'skirt_wrap';

export interface ClothOptions {
  preset: Exclude<ClothPreset, 'none'>;
  thickness?: number;
  stretchCompliance?: number;
  bendCompliance?: number;
  friction?: number;
  substeps?: number;
  iterations?: number;
  damping?: number;
  gravity?: number;
}

const DEFAULT_CLOTH = {
  thickness: 0.0025,
  stretchCompliance: 1e-5,
  bendCompliance: 2e-2,
  friction: 0.65,
  substeps: 8,
  iterations: 3,
  damping: 0.9,
  gravity: -9.81,
};

/**
 * Pure-TS XPBD triangular cloth solver sharing `BodyCollider` with the rope solver
 * and supporting bidirectional rope-cloth coupling.
 */
export class Cloth {
  readonly vertexCount: number;
  readonly thickness: number;
  readonly pos: Float32Array;
  readonly prevPos: Float32Array;
  readonly vel: Float32Array;
  readonly invMass: Float32Array;
  readonly norm: Float32Array;
  readonly indices: Uint32Array;
  readonly uvs: Float32Array;

  private readonly collider: BodyCollider;
  private readonly options: typeof DEFAULT_CLOTH;

  private readonly edgeA: Int32Array;
  private readonly edgeB: Int32Array;
  private readonly edgeRest: Float32Array;
  private readonly lambdaStretch: Float32Array;

  // Bending constraints across opposite vertices of adjacent triangles (i0, i1)
  private readonly bendA: Int32Array;
  private readonly bendB: Int32Array;
  private readonly bendRest: Float32Array;
  private readonly lambdaBend: Float32Array;

  private readonly cActive: Uint8Array;
  private readonly cPx: Float32Array;
  private readonly cPy: Float32Array;
  private readonly cPz: Float32Array;
  private readonly cNx: Float32Array;
  private readonly cNy: Float32Array;
  private readonly cNz: Float32Array;
  private readonly cVx: Float32Array;
  private readonly cVy: Float32Array;
  private readonly cVz: Float32Array;

  private readonly hit: ContactHit = { distance: 0, nx: 0, ny: 0, nz: 0, vx: 0, vy: 0, vz: 0 };

  constructor(
    collider: BodyCollider,
    parts: readonly BodyPart[],
    opts: ClothOptions,
  ) {
    this.collider = collider;
    this.thickness = opts.thickness ?? DEFAULT_CLOTH.thickness;
    this.options = {
      thickness: this.thickness,
      stretchCompliance: opts.stretchCompliance ?? DEFAULT_CLOTH.stretchCompliance,
      bendCompliance: opts.bendCompliance ?? DEFAULT_CLOTH.bendCompliance,
      friction: opts.friction ?? DEFAULT_CLOTH.friction,
      substeps: opts.substeps ?? DEFAULT_CLOTH.substeps,
      iterations: opts.iterations ?? DEFAULT_CLOTH.iterations,
      damping: opts.damping ?? DEFAULT_CLOTH.damping,
      gravity: opts.gravity ?? DEFAULT_CLOTH.gravity,
    };

    const torso = parts.find((p) => p.name === 'torso');
    if (!torso) throw new Error('Cloth requires torso BodyPart');

    const isCorset = opts.preset === 'corset_band';
    const cols = isCorset ? 36 : 40;
    const rows = isCorset ? 9 : 11;
    const n = cols * (rows + 1);
    this.vertexCount = n;

    this.pos = new Float32Array(n * 3);
    this.prevPos = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.invMass = new Float32Array(n).fill(1 / 0.005);
    this.norm = new Float32Array(n * 3);
    this.uvs = new Float32Array(n * 2);

    this.cActive = new Uint8Array(n);
    this.cPx = new Float32Array(n);
    this.cPy = new Float32Array(n);
    this.cPz = new Float32Array(n);
    this.cNx = new Float32Array(n);
    this.cNy = new Float32Array(n);
    this.cNz = new Float32Array(n);
    this.cVx = new Float32Array(n);
    this.cVy = new Float32Array(n);
    this.cVz = new Float32Array(n);

    // Generate cylindrical/elliptical garment wrap around torso/pelvis and snap to skin + clearance.
    this.collider.beginStep();
    const v = new THREE.Vector3();
    const tMin = isCorset ? 0.12 : -0.58;
    const tMax = isCorset ? 0.62 : 0.08;
    const clearance = this.thickness + 0.002;

    for (let r = 0; r <= rows; r++) {
      const vr = r / rows;
      const t = tMin + (tMax - tMin) * vr;
      const baseR = radiusAt(torso, THREE.MathUtils.clamp(t, 0, 1));
      // Flared hem for skirt, snug elliptical fit for corset
      const rx = isCorset ? baseR * 1.26 : baseR * (1.35 + (1 - vr) * 0.45);
      const rz = isCorset ? baseR * 0.94 : baseR * (1.0 + (1 - vr) * 0.45);
      const y = t * torso.length;

      for (let c = 0; c < cols; c++) {
        const u = c / cols;
        const angle = u * Math.PI * 2;
        v.set(rx * Math.cos(angle), y, rz * Math.sin(angle)).applyMatrix4(torso.matrix);

        if (this.collider.query(v.x, v.y, v.z, this.thickness, 0.06, this.hit)) {
          const push = clearance - this.hit.distance;
          if (push > 0) {
            v.x += this.hit.nx * push;
            v.y += this.hit.ny * push;
            v.z += this.hit.nz * push;
          }
        }

        const idx = r * cols + c;
        this.pos[idx * 3] = v.x;
        this.pos[idx * 3 + 1] = v.y;
        this.pos[idx * 3 + 2] = v.z;
        this.prevPos[idx * 3] = v.x;
        this.prevPos[idx * 3 + 1] = v.y;
        this.prevPos[idx * 3 + 2] = v.z;
        this.uvs[idx * 2] = u;
        this.uvs[idx * 2 + 1] = vr;
      }
    }

    // Build closed-ring triangle topology + structural/shear & bending edges.
    const triIndices: number[] = [];
    const eA: number[] = [];
    const eB: number[] = [];
    const bA: number[] = [];
    const bB: number[] = [];

    const addEdge = (a: number, b: number) => {
      eA.push(a);
      eB.push(b);
    };

    for (let r = 0; r <= rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cNext = (c + 1) % cols;
        const i00 = r * cols + c;
        const i10 = r * cols + cNext;
        addEdge(i00, i10);

        // Ring bend across 2-hop neighbors
        const cNext2 = (c + 2) % cols;
        bA.push(i00);
        bB.push(r * cols + cNext2);

        if (r < rows) {
          const i01 = (r + 1) * cols + c;
          const i11 = (r + 1) * cols + cNext;
          triIndices.push(i00, i10, i11, i00, i11, i01);

          addEdge(i00, i01);
          addEdge(i00, i11);
          addEdge(i10, i01);

          if (r + 2 <= rows) {
            bA.push(i00);
            bB.push((r + 2) * cols + c);
          }
        }
      }
    }

    // Slightly tighten waist top/bottom bands on skirt so it stays anchored on hips without falling.
    const topTighten = isCorset ? 0.96 : 0.94;
    this.indices = new Uint32Array(triIndices);
    this.edgeA = new Int32Array(eA);
    this.edgeB = new Int32Array(eB);
    this.edgeRest = new Float32Array(eA.length);
    this.lambdaStretch = new Float32Array(eA.length);

    for (let i = 0; i < eA.length; i++) {
      const a = eA[i] * 3;
      const b = eB[i] * 3;
      const len = Math.hypot(this.pos[b] - this.pos[a], this.pos[b + 1] - this.pos[a + 1], this.pos[b + 2] - this.pos[a + 2]);
      const rowA = Math.floor(eA[i] / cols);
      const isTopBand = !isCorset && rowA >= rows - 1;
      this.edgeRest[i] = len * (isTopBand ? topTighten : 0.985);
    }

    this.bendA = new Int32Array(bA);
    this.bendB = new Int32Array(bB);
    this.bendRest = new Float32Array(bA.length);
    this.lambdaBend = new Float32Array(bA.length);

    for (let i = 0; i < bA.length; i++) {
      const a = bA[i] * 3;
      const b = bB[i] * 3;
      this.bendRest[i] = Math.hypot(
        this.pos[b] - this.pos[a],
        this.pos[b + 1] - this.pos[a + 1],
        this.pos[b + 2] - this.pos[a + 2],
      );
    }

    this.recomputeNormals();
  }

  step(dt = 1 / 60): void {
    const { substeps, iterations, gravity, stretchCompliance, bendCompliance, friction, damping, thickness } =
      this.options;
    const n = this.vertexCount;
    const dtSub = dt / substeps;
    const dtSubSq = dtSub * dtSub;
    const alphaStretch = stretchCompliance / dtSubSq;
    const alphaBend = bendCompliance / dtSubSq;
    const stepDamping = Math.pow(damping, 1 / substeps);

    for (let sub = 0; sub < substeps; sub++) {
      // 1. Predict
      for (let i = 0; i < n; i++) {
        if (this.invMass[i] === 0) continue;
        const idx = i * 3;
        this.prevPos[idx] = this.pos[idx];
        this.prevPos[idx + 1] = this.pos[idx + 1];
        this.prevPos[idx + 2] = this.pos[idx + 2];

        this.vel[idx + 1] += gravity * dtSub;
        this.pos[idx] += this.vel[idx] * dtSub;
        this.pos[idx + 1] += this.vel[idx + 1] * dtSub;
        this.pos[idx + 2] += this.vel[idx + 2] * dtSub;
      }

      this.lambdaStretch.fill(0);
      this.lambdaBend.fill(0);

      // 2. Stretch & bend iterations
      const eCount = this.edgeA.length;
      const bCount = this.bendA.length;
      for (let iter = 0; iter < iterations; iter++) {
        const fwd = ((sub + iter) & 1) === 0;
        for (let k = 0; k < eCount; k++) {
          const e = fwd ? k : eCount - 1 - k;
          this.solveDist(this.edgeA[e], this.edgeB[e], this.edgeRest[e], alphaStretch, this.lambdaStretch, e);
        }
        for (let k = 0; k < bCount; k++) {
          const e = fwd ? k : bCount - 1 - k;
          this.solveDist(this.bendA[e], this.bendB[e], this.bendRest[e], alphaBend, this.lambdaBend, e);
        }
      }

      // 3. Body contact projection (BVH refresh twice per frame, cached plane otherwise)
      const refreshBvh = sub === 0 || sub === Math.floor(substeps / 2);
      for (let i = 0; i < n; i++) {
        const w = this.invMass[i];
        if (w === 0) continue;
        const idx = i * 3;
        const px = this.pos[idx];
        const py = this.pos[idx + 1];
        const pz = this.pos[idx + 2];

        let dist: number;
        let nx: number;
        let ny: number;
        let nz: number;
        let vx: number;
        let vy: number;
        let vz: number;

        if (refreshBvh) {
          if (this.collider.query(px, py, pz, thickness, 0.008, this.hit)) {
            this.cActive[i] = 1;
            this.cPx[i] = px - this.hit.nx * this.hit.distance;
            this.cPy[i] = py - this.hit.ny * this.hit.distance;
            this.cPz[i] = pz - this.hit.nz * this.hit.distance;
            this.cNx[i] = this.hit.nx;
            this.cNy[i] = this.hit.ny;
            this.cNz[i] = this.hit.nz;
            this.cVx[i] = this.hit.vx;
            this.cVy[i] = this.hit.vy;
            this.cVz[i] = this.hit.vz;
            dist = this.hit.distance;
            nx = this.hit.nx;
            ny = this.hit.ny;
            nz = this.hit.nz;
            vx = this.hit.vx;
            vy = this.hit.vy;
            vz = this.hit.vz;
          } else {
            this.cActive[i] = 0;
            continue;
          }
        } else {
          if (!this.cActive[i]) continue;
          nx = this.cNx[i];
          ny = this.cNy[i];
          nz = this.cNz[i];
          dist = (px - this.cPx[i]) * nx + (py - this.cPy[i]) * ny + (pz - this.cPz[i]) * nz;
          vx = this.cVx[i];
          vy = this.cVy[i];
          vz = this.cVz[i];
        }

        if (dist >= 0) continue;
        const push = -dist;
        const afterX = px + nx * push;
        const afterY = py + ny * push;
        const afterZ = pz + nz * push;

        // Coulomb friction against moving body surface
        const rx = afterX - this.prevPos[idx] - vx / substeps;
        const ry = afterY - this.prevPos[idx + 1] - vy / substeps;
        const rz = afterZ - this.prevPos[idx + 2] - vz / substeps;
        const rn = rx * nx + ry * ny + rz * nz;
        const tx = rx - rn * nx;
        const ty = ry - rn * ny;
        const tz = rz - rn * nz;
        const tLen = Math.hypot(tx, ty, tz);
        const maxStatic = friction * push;
        if (tLen > 1e-9 && maxStatic > 0) {
          const scale = tLen <= maxStatic ? 1 : maxStatic / tLen;
          this.pos[idx] = afterX - tx * scale;
          this.pos[idx + 1] = afterY - ty * scale;
          this.pos[idx + 2] = afterZ - tz * scale;
        } else {
          this.pos[idx] = afterX;
          this.pos[idx + 1] = afterY;
          this.pos[idx + 2] = afterZ;
        }
      }

      // 4. Derive velocities
      const invDt = 1 / dtSub;
      for (let i = 0; i < n; i++) {
        if (this.invMass[i] === 0) continue;
        const idx = i * 3;
        this.vel[idx] = (this.pos[idx] - this.prevPos[idx]) * invDt * stepDamping;
        this.vel[idx + 1] = (this.pos[idx + 1] - this.prevPos[idx + 1]) * invDt * stepDamping;
        this.vel[idx + 2] = (this.pos[idx + 2] - this.prevPos[idx + 2]) * invDt * stepDamping;
      }
    }
  }

  /** Recomputes smooth vertex normals after physics + rope coupling. */
  recomputeNormals(): void {
    this.norm.fill(0);
    const idx = this.indices;
    const p = this.pos;
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t] * 3;
      const b = idx[t + 1] * 3;
      const c = idx[t + 2] * 3;
      const abx = p[b] - p[a];
      const aby = p[b + 1] - p[a + 1];
      const abz = p[b + 2] - p[a + 2];
      const acx = p[c] - p[a];
      const acy = p[c + 1] - p[a + 1];
      const acz = p[c + 2] - p[a + 2];
      const nx = aby * acz - abz * acy;
      const ny = abz * acx - abx * acz;
      const nz = abx * acy - aby * acx;
      this.norm[a] += nx; this.norm[a + 1] += ny; this.norm[a + 2] += nz;
      this.norm[b] += nx; this.norm[b + 1] += ny; this.norm[b + 2] += nz;
      this.norm[c] += nx; this.norm[c + 1] += ny; this.norm[c + 2] += nz;
    }
    for (let i = 0; i < this.vertexCount; i++) {
      const o = i * 3;
      const len = Math.hypot(this.norm[o], this.norm[o + 1], this.norm[o + 2]) || 1;
      this.norm[o] /= len;
      this.norm[o + 1] /= len;
      this.norm[o + 2] /= len;
    }
  }

  private solveDist(
    i0: number,
    i1: number,
    rest: number,
    alphaTilde: number,
    lambdas: Float32Array,
    lambdaIdx: number,
  ): void {
    const w0 = this.invMass[i0];
    const w1 = this.invMass[i1];
    const wSum = w0 + w1;
    if (wSum === 0) return;
    const a = i0 * 3;
    const b = i1 * 3;
    const dx = this.pos[b] - this.pos[a];
    const dy = this.pos[b + 1] - this.pos[a + 1];
    const dz = this.pos[b + 2] - this.pos[a + 2];
    const len = Math.hypot(dx, dy, dz);
    if (len < 1e-9) return;
    const c = len - rest;
    const dLambda = (-c - alphaTilde * lambdas[lambdaIdx]) / (wSum + alphaTilde);
    lambdas[lambdaIdx] += dLambda;
    const scale = dLambda / len;
    if (w0 > 0) {
      this.pos[a] -= dx * scale * w0;
      this.pos[a + 1] -= dy * scale * w0;
      this.pos[a + 2] -= dz * scale * w0;
    }
    if (w1 > 0) {
      this.pos[b] += dx * scale * w1;
      this.pos[b + 1] += dy * scale * w1;
      this.pos[b + 2] += dz * scale * w1;
    }
  }
}
