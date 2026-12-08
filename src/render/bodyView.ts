import * as THREE from 'three';
import type { BodyMesh } from '../body/types';

export interface IndentingRope {
  positions(): Float32Array;
  contactDepths(): Float32Array;
  radius: number;
}

/**
 * Renders a `BodyMesh` in place with real-time vertex-level skin indentation, flanking
 * tissue bulge, and localized smooth-normal recomputation for crisp crease shading.
 */
export class BodyView {
  readonly mesh: THREE.Mesh;

  private readonly body: BodyMesh;
  private readonly geometry = new THREE.BufferGeometry();
  private readonly affected: Uint8Array;
  private readonly accumNorm: Float32Array;

  constructor(body: BodyMesh, material: THREE.Material) {
    this.body = body;
    const vertCount = body.positions.length / 3;
    this.affected = new Uint8Array(vertCount);
    this.accumNorm = new Float32Array(body.positions.length);

    this.geometry.setAttribute(
      'position',
      new THREE.BufferAttribute(body.positions, 3).setUsage(THREE.DynamicDrawUsage),
    );
    this.geometry.setAttribute(
      'normal',
      new THREE.BufferAttribute(body.normals, 3).setUsage(THREE.DynamicDrawUsage),
    );
    this.geometry.setIndex(new THREE.BufferAttribute(body.indices, 1));

    this.mesh = new THREE.Mesh(this.geometry, material);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
  }

  /**
   * Deforms the rendered body mesh along vertex normals where any rope indents the skin,
   * adds a subtle volume-preserving flanking bulge, and recomputes affected normals.
   */
  applyIndentation(ropes: readonly IndentingRope[]): void {
    let minX = Infinity;
    let minY = Infinity;
    let minZ = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    let maxZ = -Infinity;
    let maxOuter = 0;
    let activeCount = 0;

    for (const rope of ropes) {
      const depths = rope.contactDepths();
      const rPos = rope.positions();
      const outer = rope.radius * 3.4;
      for (let i = 0; i < depths.length; i++) {
        if (depths[i] <= 1e-5) continue;
        const px = rPos[i * 3];
        const py = rPos[i * 3 + 1];
        const pz = rPos[i * 3 + 2];
        if (px < minX) minX = px;
        if (py < minY) minY = py;
        if (pz < minZ) minZ = pz;
        if (px > maxX) maxX = px;
        if (py > maxY) maxY = py;
        if (pz > maxZ) maxZ = pz;
        if (outer > maxOuter) maxOuter = outer;
        activeCount++;
      }
    }

    if (activeCount === 0) return;
    minX -= maxOuter;
    minY -= maxOuter;
    minZ -= maxOuter;
    maxX += maxOuter;
    maxY += maxOuter;
    maxZ += maxOuter;

    const pos = this.body.positions;
    const nrm = this.body.normals;
    const vCount = pos.length / 3;
    this.affected.fill(0);
    let anyDeformed = false;

    for (let v = 0; v < vCount; v++) {
      const v3 = v * 3;
      const vx = pos[v3];
      const vy = pos[v3 + 1];
      const vz = pos[v3 + 2];
      if (vx < minX || vx > maxX || vy < minY || vy > maxY || vz < minZ || vz > maxZ) continue;

      let maxIndent = 0;
      let maxBulge = 0;

      for (const rope of ropes) {
        const depths = rope.contactDepths();
        const rPos = rope.positions();
        const coreR = rope.radius * 1.75;
        const outerR = rope.radius * 3.4;
        const coreRSq = coreR * coreR;
        const outerRSq = outerR * outerR;

        for (let i = 0; i < depths.length; i++) {
          const depth = depths[i];
          if (depth <= 1e-5) continue;
          const p3 = i * 3;
          const dx = vx - rPos[p3];
          const dy = vy - rPos[p3 + 1];
          const dz = vz - rPos[p3 + 2];
          const dSq = dx * dx + dy * dy + dz * dz;
          if (dSq >= outerRSq) continue;

          if (dSq < coreRSq) {
            const w = 1 - dSq / coreRSq;
            const indent = depth * w * w;
            if (indent > maxIndent) maxIndent = indent;
          } else {
            // Flanking tissue bulge (peaks mid-ring at ~22% of indentation depth).
            const u = (Math.sqrt(dSq) - coreR) / (outerR - coreR);
            const bell = Math.sin(u * Math.PI);
            const bulge = depth * 0.22 * bell * bell;
            if (bulge > maxBulge) maxBulge = bulge;
          }
        }
      }

      const netDisp = maxIndent > 0 ? -maxIndent + maxBulge * 0.35 : maxBulge;
      if (Math.abs(netDisp) > 1e-6) {
        pos[v3] = vx + nrm[v3] * netDisp;
        pos[v3 + 1] = vy + nrm[v3 + 1] * netDisp;
        pos[v3 + 2] = vz + nrm[v3 + 2] * netDisp;
        this.affected[v] = 1;
        anyDeformed = true;
      }
    }

    if (!anyDeformed) return;

    // Recompute smooth vertex normals only for triangles touching deformed vertices.
    const idx = this.body.indices;
    this.accumNorm.fill(0);
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t];
      const b = idx[t + 1];
      const c = idx[t + 2];
      if (!this.affected[a] && !this.affected[b] && !this.affected[c]) continue;

      const a3 = a * 3;
      const b3 = b * 3;
      const c3 = c * 3;
      const abx = pos[b3] - pos[a3];
      const aby = pos[b3 + 1] - pos[a3 + 1];
      const abz = pos[b3 + 2] - pos[a3 + 2];
      const acx = pos[c3] - pos[a3];
      const acy = pos[c3 + 1] - pos[a3 + 1];
      const acz = pos[c3 + 2] - pos[a3 + 2];

      const fnx = aby * acz - abz * acy;
      const fny = abz * acx - abx * acz;
      const fnz = abx * acy - aby * acx;

      if (this.affected[a]) {
        this.accumNorm[a3] += fnx;
        this.accumNorm[a3 + 1] += fny;
        this.accumNorm[a3 + 2] += fnz;
      }
      if (this.affected[b]) {
        this.accumNorm[b3] += fnx;
        this.accumNorm[b3 + 1] += fny;
        this.accumNorm[b3 + 2] += fnz;
      }
      if (this.affected[c]) {
        this.accumNorm[c3] += fnx;
        this.accumNorm[c3 + 1] += fny;
        this.accumNorm[c3 + 2] += fnz;
      }
    }

    for (let v = 0; v < vCount; v++) {
      if (!this.affected[v]) continue;
      const v3 = v * 3;
      const nx = this.accumNorm[v3];
      const ny = this.accumNorm[v3 + 1];
      const nz = this.accumNorm[v3 + 2];
      const len = Math.hypot(nx, ny, nz);
      if (len > 1e-8) {
        nrm[v3] = nx / len;
        nrm[v3 + 1] = ny / len;
        nrm[v3 + 2] = nz / len;
      }
    }
  }

  update(): void {
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.normal.needsUpdate = true;
  }
}
