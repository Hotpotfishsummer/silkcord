import * as THREE from 'three';
import { radiusAt, type BodyPart } from '../body/types';
import type { BodyCollider, ContactHit } from './collider';

export type { ContactHit };

interface PartCache {
  part: BodyPart;
  invMatrix: THREE.Matrix4;
  prevMatrix: THREE.Matrix4;
  /** Local-to-world rotation/scale upper 3x3 elements for normal transform. */
  m00: number;
  m01: number;
  m02: number;
  m10: number;
  m11: number;
  m12: number;
  m20: number;
  m21: number;
  m22: number;
  /** World-to-local 4x4 elements. */
  i00: number;
  i01: number;
  i02: number;
  i03: number;
  i10: number;
  i11: number;
  i12: number;
  i13: number;
  i20: number;
  i21: number;
  i22: number;
  i23: number;
  /** Previous world matrix elements for surface point velocity. */
  p00: number;
  p01: number;
  p02: number;
  p03: number;
  p10: number;
  p11: number;
  p12: number;
  p13: number;
  p20: number;
  p21: number;
  p22: number;
  p23: number;
}

/**
 * Caches inverse and previous transforms for all body parts so per-particle closest-point
 * and surface-velocity queries are allocation-free and O(parts) per particle.
 */
export class BodyContactCollider implements BodyCollider {
  private readonly caches: PartCache[];

  constructor(parts: readonly BodyPart[]) {
    this.caches = parts.map((part) => {
      const cache: PartCache = {
        part,
        invMatrix: new THREE.Matrix4(),
        prevMatrix: new THREE.Matrix4().copy(part.matrix),
        m00: 1, m01: 0, m02: 0,
        m10: 0, m11: 1, m12: 0,
        m20: 0, m21: 0, m22: 1,
        i00: 1, i01: 0, i02: 0, i03: 0,
        i10: 0, i11: 1, i12: 0, i13: 0,
        i20: 0, i21: 0, i22: 1, i23: 0,
        p00: 1, p01: 0, p02: 0, p03: 0,
        p10: 0, p11: 1, p12: 0, p13: 0,
        p20: 0, p21: 0, p22: 1, p23: 0,
      };
      this.syncCache(cache, part.matrix);
      this.syncPrevCache(cache, part.matrix);
      return cache;
    });
  }

  /** Call once per frame/step after `body.update()`, passing the current part matrices. */
  beginStep(): void {
    for (const c of this.caches) {
      this.syncCache(c, c.part.matrix);
    }
  }

  /** Call at the end of a frame/step so the next step knows how far each part moved. */
  endStep(): void {
    for (const c of this.caches) {
      c.prevMatrix.copy(c.part.matrix);
      this.syncPrevCache(c, c.prevMatrix);
    }
  }

  /**
   * Queries the closest body part to world point (x, y, z).
   * Writes result into `out` and returns true if `distance < maxDist`.
   */
  query(x: number, y: number, z: number, ropeRadius: number, maxDist: number, out: ContactHit): boolean {
    let bestDist = maxDist;
    let bestCache: PartCache | null = null;
    let bestLx = 0;
    let bestLy = 0;
    let bestLz = 0;
    let bestNxl = 0;
    let bestNyl = 0;
    let bestNzl = 0;

    for (let k = 0; k < this.caches.length; k++) {
      const c = this.caches[k];
      const lx = c.i00 * x + c.i01 * y + c.i02 * z + c.i03;
      const ly = c.i10 * x + c.i11 * y + c.i12 * z + c.i13;
      const lz = c.i20 * x + c.i21 * y + c.i22 * z + c.i23;

      const len = c.part.length;
      const clampedY = ly < 0 ? 0 : ly > len ? len : ly;
      const t = len > 1e-6 ? clampedY / len : 0;
      const surfRadius = radiusAt(c.part, t);

      const dx = lx;
      const dy = ly - clampedY;
      const dz = lz;
      const radialLen = Math.hypot(dx, dy, dz);
      const dist = radialLen - (surfRadius + ropeRadius);

      if (dist < bestDist) {
        bestDist = dist;
        bestCache = c;
        bestLx = lx;
        bestLy = ly;
        bestLz = lz;
        if (radialLen > 1e-8) {
          const inv = 1 / radialLen;
          bestNxl = dx * inv;
          bestNyl = dy * inv;
          bestNzl = dz * inv;
        } else {
          bestNxl = 1;
          bestNyl = 0;
          bestNzl = 0;
        }
      }
    }

    if (bestCache === null) return false;

    const c = bestCache;
    // Transform outward normal to world space.
    const wnx = c.m00 * bestNxl + c.m01 * bestNyl + c.m02 * bestNzl;
    const wny = c.m10 * bestNxl + c.m11 * bestNyl + c.m12 * bestNzl;
    const wnz = c.m20 * bestNxl + c.m21 * bestNyl + c.m22 * bestNzl;
    const nLen = Math.hypot(wnx, wny, wnz) || 1;
    out.distance = bestDist;
    out.nx = wnx / nLen;
    out.ny = wny / nLen;
    out.nz = wnz / nLen;

    // Surface point displacement = current world pos - previous world pos of the same local point.
    const prevWx = c.p00 * bestLx + c.p01 * bestLy + c.p02 * bestLz + c.p03;
    const prevWy = c.p10 * bestLx + c.p11 * bestLy + c.p12 * bestLz + c.p13;
    const prevWz = c.p20 * bestLx + c.p21 * bestLy + c.p22 * bestLz + c.p23;
    out.vx = x - prevWx;
    out.vy = y - prevWy;
    out.vz = z - prevWz;

    return true;
  }

  private syncCache(c: PartCache, matrix: THREE.Matrix4): void {
    const e = matrix.elements;
    c.m00 = e[0]; c.m01 = e[4]; c.m02 = e[8];
    c.m10 = e[1]; c.m11 = e[5]; c.m12 = e[9];
    c.m20 = e[2]; c.m21 = e[6]; c.m22 = e[10];

    c.invMatrix.copy(matrix).invert();
    const inv = c.invMatrix.elements;
    c.i00 = inv[0]; c.i01 = inv[4]; c.i02 = inv[8];  c.i03 = inv[12];
    c.i10 = inv[1]; c.i11 = inv[5]; c.i12 = inv[9];  c.i13 = inv[13];
    c.i20 = inv[2]; c.i21 = inv[6]; c.i22 = inv[10]; c.i23 = inv[14];
  }

  private syncPrevCache(c: PartCache, matrix: THREE.Matrix4): void {
    const e = matrix.elements;
    c.p00 = e[0]; c.p01 = e[4]; c.p02 = e[8];  c.p03 = e[12];
    c.p10 = e[1]; c.p11 = e[5]; c.p12 = e[9];  c.p13 = e[13];
    c.p20 = e[2]; c.p21 = e[6]; c.p22 = e[10]; c.p23 = e[14];
  }
}
