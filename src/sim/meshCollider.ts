import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import type { BodyMesh } from '../body/types';
import type { BodyCollider, ContactHit } from './collider';

const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _nA = new THREE.Vector3();
const _nB = new THREE.Vector3();
const _nC = new THREE.Vector3();
const _bary = new THREE.Vector3();
const _queryPt = new THREE.Vector3();
const _hitTarget = { point: new THREE.Vector3(), distance: 0, faceIndex: 0 };

/**
 * Exact surface collider over a `THREE.SkinnedMesh` using CPU linear-blend skinning,
 * `MeshBVH` refitting, smooth barycentric vertex normals, and per-frame surface velocity.
 *
 * Also exposes a `BodyMesh` (`renderMesh`) whose positions/normals are refreshed from the
 * clean skinned surface every frame before `BodyView.applyIndentation()` deforms it.
 */
export class SkinnedMeshCollider implements BodyCollider {
  readonly renderMesh: BodyMesh;

  private readonly mesh: THREE.SkinnedMesh;
  private readonly vertCount: number;
  private readonly restPos: Float32Array;
  private readonly restNorm: Float32Array;
  private readonly skinIndices: ArrayLike<number>;
  private readonly skinWeights: ArrayLike<number>;
  private readonly indices: Uint32Array;

  private readonly worldPos: Float32Array;
  private readonly prevWorldPos: Float32Array;
  private readonly worldNorm: Float32Array;
  private readonly vertexSoftness: Float32Array;
  private readonly vertexMaxIndent: Float32Array;
  private readonly geometry: THREE.BufferGeometry;
  private readonly bvh: MeshBVH;

  private readonly bindToWorld = new THREE.Matrix4();
  private dirty = true;

  constructor(
    skinnedMesh: THREE.SkinnedMesh,
    boneSoftnessMap?: ReadonlyMap<string, { softness: number; maxIndent: number }>,
  ) {
    this.mesh = skinnedMesh;
    const srcGeom = skinnedMesh.geometry;
    const posAttr = srcGeom.getAttribute('position') as THREE.BufferAttribute;
    const normAttr = srcGeom.getAttribute('normal') as THREE.BufferAttribute;
    const idxAttr = srcGeom.getIndex();
    const skinIdxAttr = srcGeom.getAttribute('skinIndex') as THREE.BufferAttribute;
    const skinWtAttr = srcGeom.getAttribute('skinWeight') as THREE.BufferAttribute;

    this.vertCount = posAttr.count;
    this.restPos = Float32Array.from(posAttr.array as ArrayLike<number>);
    this.restNorm = Float32Array.from(normAttr.array as ArrayLike<number>);
    this.skinIndices = skinIdxAttr.array;
    this.skinWeights = skinWtAttr.array;

    if (idxAttr) {
      this.indices = Uint32Array.from(idxAttr.array as ArrayLike<number>);
    } else {
      this.indices = new Uint32Array(this.vertCount);
      for (let i = 0; i < this.vertCount; i++) this.indices[i] = i;
    }

    this.worldPos = new Float32Array(this.vertCount * 3);
    this.prevWorldPos = new Float32Array(this.vertCount * 3);
    this.worldNorm = new Float32Array(this.vertCount * 3);
    this.vertexSoftness = new Float32Array(this.vertCount).fill(1.0);
    this.vertexMaxIndent = new Float32Array(this.vertCount).fill(0.004);

    if (boneSoftnessMap) {
      const bones = skinnedMesh.skeleton.bones;
      for (let i = 0; i < this.vertCount; i++) {
        const i4 = i * 4;
        let softSum = 0;
        let maxIndSum = 0;
        let wSum = 0;
        for (let k = 0; k < 4; k++) {
          const w = this.skinWeights[i4 + k];
          if (w === 0) continue;
          const bone = bones[this.skinIndices[i4 + k]];
          const cfg = bone ? boneSoftnessMap.get(bone.name) : undefined;
          softSum += w * (cfg?.softness ?? 1.0);
          maxIndSum += w * (cfg?.maxIndent ?? 0.0035);
          wSum += w;
        }
        if (wSum > 1e-6) {
          this.vertexSoftness[i] = softSum / wSum;
          this.vertexMaxIndent[i] = maxIndSum / wSum;
        }
      }
    }

    this.renderMesh = {
      positions: new Float32Array(this.vertCount * 3),
      normals: new Float32Array(this.vertCount * 3),
      indices: this.indices,
    };

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute('position', new THREE.BufferAttribute(this.worldPos, 3));
    this.geometry.setIndex(new THREE.BufferAttribute(this.indices, 1));

    this.syncSkin(true);
    this.prevWorldPos.set(this.worldPos);
    this.bvh = new MeshBVH(this.geometry, { indirect: false });
  }

  /** Marks skinning as needing update on the next `beginStep()`. */
  markDirty(): void {
    this.dirty = true;
  }

  /** Copies the clean skinned positions/normals into `renderMesh` for `BodyView`. */
  refreshRenderMesh(): void {
    this.renderMesh.positions.set(this.worldPos);
    this.renderMesh.normals.set(this.worldNorm);
  }

  beginStep(): void {
    if (this.dirty) {
      this.syncSkin(false);
      this.bvh.refit();
      this.dirty = false;
    }
  }

  endStep(): void {
    this.prevWorldPos.set(this.worldPos);
  }

  query(x: number, y: number, z: number, ropeRadius: number, maxDist: number, out: ContactHit): boolean {
    _queryPt.set(x, y, z);
    const hit = this.bvh.closestPointToPoint(_queryPt, _hitTarget, 0, ropeRadius + Math.max(0.015, maxDist + 0.004));
    if (!hit) return false;

    const tri = hit.faceIndex * 3;
    const i0 = this.indices[tri];
    const i1 = this.indices[tri + 1];
    const i2 = this.indices[tri + 2];

    const i0_3 = i0 * 3;
    const i1_3 = i1 * 3;
    const i2_3 = i2 * 3;

    _vA.set(this.worldPos[i0_3], this.worldPos[i0_3 + 1], this.worldPos[i0_3 + 2]);
    _vB.set(this.worldPos[i1_3], this.worldPos[i1_3 + 1], this.worldPos[i1_3 + 2]);
    _vC.set(this.worldPos[i2_3], this.worldPos[i2_3 + 1], this.worldPos[i2_3 + 2]);

    THREE.Triangle.getBarycoord(hit.point, _vA, _vB, _vC, _bary);
    const u = _bary.x;
    const v = _bary.y;
    const w = _bary.z;

    _nA.set(this.worldNorm[i0_3], this.worldNorm[i0_3 + 1], this.worldNorm[i0_3 + 2]);
    _nB.set(this.worldNorm[i1_3], this.worldNorm[i1_3 + 1], this.worldNorm[i1_3 + 2]);
    _nC.set(this.worldNorm[i2_3], this.worldNorm[i2_3 + 1], this.worldNorm[i2_3 + 2]);

    let nx = _nA.x * u + _nB.x * v + _nC.x * w;
    let ny = _nA.y * u + _nB.y * v + _nC.y * w;
    let nz = _nA.z * u + _nB.z * v + _nC.z * w;
    const nLen = Math.hypot(nx, ny, nz) || 1;
    nx /= nLen;
    ny /= nLen;
    nz /= nLen;

    const dx = x - hit.point.x;
    const dy = y - hit.point.y;
    const dz = z - hit.point.z;
    const signedDist = dx * nx + dy * ny + dz * nz - ropeRadius;
    if (signedDist >= maxDist) return false;

    out.distance = signedDist;
    out.nx = nx;
    out.ny = ny;
    out.nz = nz;

    const prevX =
      this.prevWorldPos[i0_3] * u + this.prevWorldPos[i1_3] * v + this.prevWorldPos[i2_3] * w;
    const prevY =
      this.prevWorldPos[i0_3 + 1] * u + this.prevWorldPos[i1_3 + 1] * v + this.prevWorldPos[i2_3 + 1] * w;
    const prevZ =
      this.prevWorldPos[i0_3 + 2] * u + this.prevWorldPos[i1_3 + 2] * v + this.prevWorldPos[i2_3 + 2] * w;
    out.vx = hit.point.x - prevX;
    out.vy = hit.point.y - prevY;
    out.vz = hit.point.z - prevZ;
    out.softness =
      this.vertexSoftness[i0] * u + this.vertexSoftness[i1] * v + this.vertexSoftness[i2] * w;
    out.maxIndent =
      this.vertexMaxIndent[i0] * u + this.vertexMaxIndent[i1] * v + this.vertexMaxIndent[i2] * w;
    return true;
  }

  private syncSkin(initial: boolean): void {
    this.mesh.updateWorldMatrix(true, false);
    this.mesh.skeleton.update();

    const boneMatrices = this.mesh.skeleton.boneMatrices;
    if (!boneMatrices) return;
    const bm = this.mesh.bindMatrix.elements;
    // worldPos = matrixWorld * bindMatrixInverse * sum(w * boneMat * bindMatrix * restPos)
    this.bindToWorld.multiplyMatrices(this.mesh.matrixWorld, this.mesh.bindMatrixInverse);
    const tw = this.bindToWorld.elements;
    const twIsIdentity = this.mesh.bindMode === THREE.AttachedBindMode;

    const n = this.vertCount;
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      const i4 = i * 4;

      const rx = this.restPos[i3];
      const ry = this.restPos[i3 + 1];
      const rz = this.restPos[i3 + 2];
      // Transform by bindMatrix
      const bx = bm[0] * rx + bm[4] * ry + bm[8] * rz + bm[12];
      const by = bm[1] * rx + bm[5] * ry + bm[9] * rz + bm[13];
      const bz = bm[2] * rx + bm[6] * ry + bm[10] * rz + bm[14];

      const rnx = this.restNorm[i3];
      const rny = this.restNorm[i3 + 1];
      const rnz = this.restNorm[i3 + 2];
      const bnx = bm[0] * rnx + bm[4] * rny + bm[8] * rnz;
      const bny = bm[1] * rnx + bm[5] * rny + bm[9] * rnz;
      const bnz = bm[2] * rnx + bm[6] * rny + bm[10] * rnz;

      let sx = 0, sy = 0, sz = 0;
      let snx = 0, sny = 0, snz = 0;

      for (let k = 0; k < 4; k++) {
        const w = this.skinWeights[i4 + k];
        if (w === 0) continue;
        const mOff = this.skinIndices[i4 + k] * 16;

        sx += w * (boneMatrices[mOff] * bx + boneMatrices[mOff + 4] * by + boneMatrices[mOff + 8] * bz + boneMatrices[mOff + 12]);
        sy += w * (boneMatrices[mOff + 1] * bx + boneMatrices[mOff + 5] * by + boneMatrices[mOff + 9] * bz + boneMatrices[mOff + 13]);
        sz += w * (boneMatrices[mOff + 2] * bx + boneMatrices[mOff + 6] * by + boneMatrices[mOff + 10] * bz + boneMatrices[mOff + 14]);

        snx += w * (boneMatrices[mOff] * bnx + boneMatrices[mOff + 4] * bny + boneMatrices[mOff + 8] * bnz);
        sny += w * (boneMatrices[mOff + 1] * bnx + boneMatrices[mOff + 5] * bny + boneMatrices[mOff + 9] * bnz);
        snz += w * (boneMatrices[mOff + 2] * bnx + boneMatrices[mOff + 6] * bny + boneMatrices[mOff + 10] * bnz);
      }

      if (twIsIdentity) {
        this.worldPos[i3] = sx;
        this.worldPos[i3 + 1] = sy;
        this.worldPos[i3 + 2] = sz;
      } else {
        this.worldPos[i3] = tw[0] * sx + tw[4] * sy + tw[8] * sz + tw[12];
        this.worldPos[i3 + 1] = tw[1] * sx + tw[5] * sy + tw[9] * sz + tw[13];
        this.worldPos[i3 + 2] = tw[2] * sx + tw[6] * sy + tw[10] * sz + tw[14];
        const wnx = tw[0] * snx + tw[4] * sny + tw[8] * snz;
        const wny = tw[1] * snx + tw[5] * sny + tw[9] * snz;
        const wnz = tw[2] * snx + tw[6] * sny + tw[10] * snz;
        snx = wnx;
        sny = wny;
        snz = wnz;
      }

      const nLen = Math.hypot(snx, sny, snz) || 1;
      this.worldNorm[i3] = snx / nLen;
      this.worldNorm[i3 + 1] = sny / nLen;
      this.worldNorm[i3 + 2] = snz / nLen;
    }

    if (initial) {
      this.refreshRenderMesh();
    }
  }
}
