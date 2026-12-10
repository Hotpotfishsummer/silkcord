import * as THREE from 'three';
import type { ProceduralMeshData } from './proceduralTorso';

export interface SubdividedVrmSkin {
  data: ProceduralMeshData;
  /** Transforms the subdivided rest mesh into posed world space via CPU LBS. */
  skinToWorld(outPositions: Float32Array, outNormals: Float32Array): void;
  /** Base vertex count before subdivision. */
  baseVertCount: number;
  /** Base triangle count before subdivision. */
  baseTriCount: number;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(e0: number, e1: number, x: number): number {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Welds duplicate-position vertices (e.g. UV seam splits) and applies 1-level
 * Phong (PN-Triangle) midpoint subdivision to `Body_00_SKIN`.
 *
 * Result:
 * - 1:1 silhouette & skeletal skinning of the original VRM mannequin
 * - ~4x triangle density with smooth organic curvature (no low-poly faceting)
 * - Watertight 1-ring topology & anatomical softness/thickness map for `SoftTissueSim`
 */
export function buildSubdividedVrmSkin(skinnedMesh: THREE.SkinnedMesh): SubdividedVrmSkin {
  const geom = skinnedMesh.geometry;
  const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
  const normAttr = geom.getAttribute('normal') as THREE.BufferAttribute;
  const idxAttr = geom.getIndex();
  const skinIdxAttr = geom.getAttribute('skinIndex') as THREE.BufferAttribute;
  const skinWtAttr = geom.getAttribute('skinWeight') as THREE.BufferAttribute;

  const rawVertCount = posAttr.count;
  const rawPos = posAttr.array as ArrayLike<number>;
  const rawNorm = normAttr.array as ArrayLike<number>;
  const rawSkinIdx = skinIdxAttr.array as ArrayLike<number>;
  const rawSkinWt = skinWtAttr.array as ArrayLike<number>;

  const rawIndices = idxAttr
    ? (idxAttr.array as ArrayLike<number>)
    : Array.from({ length: rawVertCount }, (_, i) => i);

  // 1. Spatial weld so UV-seam vertices share one topological vertex and smooth normal
  const spatialMap = new Map<string, number>();
  const rawToWeld = new Uint32Array(rawVertCount);
  const weldPos: number[] = [];
  const weldNormAccum: number[] = [];
  const weldSkinIdx: number[] = [];
  const weldSkinWt: number[] = [];

  for (let i = 0; i < rawVertCount; i++) {
    const i3 = i * 3;
    const x = rawPos[i3];
    const y = rawPos[i3 + 1];
    const z = rawPos[i3 + 2];
    const key = `${Math.round(x * 1e5)}_${Math.round(y * 1e5)}_${Math.round(z * 1e5)}`;
    let wid = spatialMap.get(key);
    if (wid === undefined) {
      wid = weldPos.length / 3;
      spatialMap.set(key, wid);
      weldPos.push(x, y, z);
      weldNormAccum.push(rawNorm[i3], rawNorm[i3 + 1], rawNorm[i3 + 2]);
      const i4 = i * 4;
      weldSkinIdx.push(rawSkinIdx[i4], rawSkinIdx[i4 + 1], rawSkinIdx[i4 + 2], rawSkinIdx[i4 + 3]);
      weldSkinWt.push(rawSkinWt[i4], rawSkinWt[i4 + 1], rawSkinWt[i4 + 2], rawSkinWt[i4 + 3]);
    } else {
      const w3 = wid * 3;
      weldNormAccum[w3] += rawNorm[i3];
      weldNormAccum[w3 + 1] += rawNorm[i3 + 1];
      weldNormAccum[w3 + 2] += rawNorm[i3 + 2];
    }
    rawToWeld[i] = wid;
  }

  const baseVertCount = weldPos.length / 3;
  for (let i = 0; i < baseVertCount; i++) {
    const i3 = i * 3;
    const len = Math.hypot(weldNormAccum[i3], weldNormAccum[i3 + 1], weldNormAccum[i3 + 2]) || 1;
    weldNormAccum[i3] /= len;
    weldNormAccum[i3 + 1] /= len;
    weldNormAccum[i3 + 2] /= len;
  }

  const baseTriCount = Math.floor(rawIndices.length / 3);

  // 2. 1-level Phong midpoint subdivision (each triangle -> 4 triangles)
  const subPos = [...weldPos];
  const subNorm = [...weldNormAccum];
  const subSkinIdx = [...weldSkinIdx];
  const subSkinWt = [...weldSkinWt];
  const edgeMidpoint = new Map<string, number>();
  const subIndices: number[] = [];

  const PHONG_ALPHA = 0.55;

  const blendSkin = (a: number, b: number, outIdx: number[], outWt: number[]) => {
    const pairs: { bone: number; w: number }[] = [];
    const add = (bone: number, w: number) => {
      if (w <= 1e-6) return;
      const existing = pairs.find((p) => p.bone === bone);
      if (existing) existing.w += w;
      else pairs.push({ bone, w });
    };
    for (let k = 0; k < 4; k++) {
      add(subSkinIdx[a * 4 + k], subSkinWt[a * 4 + k] * 0.5);
      add(subSkinIdx[b * 4 + k], subSkinWt[b * 4 + k] * 0.5);
    }
    pairs.sort((p, q) => q.w - p.w);
    const top4 = pairs.slice(0, 4);
    let sum = 0;
    for (const p of top4) sum += p.w;
    const inv = sum > 1e-6 ? 1 / sum : 1;
    for (let k = 0; k < 4; k++) {
      outIdx.push(top4[k]?.bone ?? 0);
      outWt.push(top4[k] ? top4[k].w * inv : 0);
    }
  };

  const getMidpoint = (a: number, b: number): number => {
    const lo = a < b ? a : b;
    const hi = a < b ? b : a;
    const key = `${lo}_${hi}`;
    const cached = edgeMidpoint.get(key);
    if (cached !== undefined) return cached;

    const a3 = lo * 3;
    const b3 = hi * 3;
    const ax = subPos[a3], ay = subPos[a3 + 1], az = subPos[a3 + 2];
    const bx = subPos[b3], by = subPos[b3 + 1], bz = subPos[b3 + 2];
    const anx = subNorm[a3], any = subNorm[a3 + 1], anz = subNorm[a3 + 2];
    const bnx = subNorm[b3], bny = subNorm[b3 + 1], bnz = subNorm[b3 + 2];

    const mx = 0.5 * (ax + bx);
    const my = 0.5 * (ay + by);
    const mz = 0.5 * (az + bz);

    // Project midpoint onto endpoint tangent planes (PN-Triangle Phong interpolation)
    const da = (mx - ax) * anx + (my - ay) * any + (mz - az) * anz;
    const db = (mx - bx) * bnx + (my - by) * bny + (mz - bz) * bnz;
    const pax = mx - da * anx, pay = my - da * any, paz = mz - da * anz;
    const pbx = mx - db * bnx, pby = my - db * bny, pbz = mz - db * bnz;
    const px = 0.5 * (pax + pbx);
    const py = 0.5 * (pay + pby);
    const pz = 0.5 * (paz + pbz);

    const fx = mx + PHONG_ALPHA * (px - mx);
    const fy = my + PHONG_ALPHA * (py - my);
    const fz = mz + PHONG_ALPHA * (pz - mz);

    let nx = anx + bnx;
    let ny = any + bny;
    let nz = anz + bnz;
    const nLen = Math.hypot(nx, ny, nz) || 1;
    nx /= nLen;
    ny /= nLen;
    nz /= nLen;

    const mid = subPos.length / 3;
    subPos.push(fx, fy, fz);
    subNorm.push(nx, ny, nz);
    blendSkin(lo, hi, subSkinIdx, subSkinWt);
    edgeMidpoint.set(key, mid);
    return mid;
  };

  for (let t = 0; t < baseTriCount; t++) {
    const a = rawToWeld[rawIndices[t * 3]];
    const b = rawToWeld[rawIndices[t * 3 + 1]];
    const c = rawToWeld[rawIndices[t * 3 + 2]];
    if (a === b || b === c || c === a) continue;
    const ab = getMidpoint(a, b);
    const bc = getMidpoint(b, c);
    const ca = getMidpoint(c, a);
    subIndices.push(a, ab, ca);
    subIndices.push(ab, b, bc);
    subIndices.push(ca, bc, c);
    subIndices.push(ab, bc, ca);
  }

  const vertCount = subPos.length / 3;
  const restPositions = new Float32Array(subPos);
  const restNormals = new Float32Array(subNorm);
  const indices = new Uint32Array(subIndices);
  const skinIndices = new Uint16Array(subSkinIdx);
  const skinWeights = new Float32Array(subSkinWt);

  // 3. Build edges & 1-ring CSR adjacency
  const edgeSet = new Set<number>();
  const adj: number[][] = Array.from({ length: vertCount }, () => []);
  const addEdge = (a: number, b: number) => {
    const lo = a < b ? a : b;
    const hi = a < b ? b : a;
    const k = lo * vertCount + hi;
    if (edgeSet.has(k)) return;
    edgeSet.add(k);
    adj[lo].push(hi);
    adj[hi].push(lo);
  };
  for (let t = 0; t < indices.length; t += 3) {
    addEdge(indices[t], indices[t + 1]);
    addEdge(indices[t + 1], indices[t + 2]);
    addEdge(indices[t + 2], indices[t]);
  }
  const edges = new Uint32Array(edgeSet.size * 2);
  const edgeRestLengths = new Float32Array(edgeSet.size);
  let eIdx = 0;
  for (const k of edgeSet) {
    const lo = Math.floor(k / vertCount);
    const hi = k - lo * vertCount;
    edges[eIdx * 2] = lo;
    edges[eIdx * 2 + 1] = hi;
    edgeRestLengths[eIdx] = Math.hypot(
      restPositions[hi * 3] - restPositions[lo * 3],
      restPositions[hi * 3 + 1] - restPositions[lo * 3 + 1],
      restPositions[hi * 3 + 2] - restPositions[lo * 3 + 2],
    );
    eIdx++;
  }
  const neighborOffsets = new Uint32Array(vertCount + 1);
  let totalNbrs = 0;
  for (let v = 0; v < vertCount; v++) {
    neighborOffsets[v] = totalNbrs;
    totalNbrs += adj[v].length;
  }
  neighborOffsets[vertCount] = totalNbrs;
  const neighbors = new Uint32Array(totalNbrs);
  for (let v = 0; v < vertCount; v++) {
    const off = neighborOffsets[v];
    const list = adj[v];
    for (let k = 0; k < list.length; k++) neighbors[off + k] = list[k];
  }

  // 4. Anatomical soft-tissue thickness & mobility map from VRM bone weights + local normal
  // Note: VRM 0.x rest pose faces -Z (front) and +Z (back) before root.rotation.y = Math.PI.
  const thickness = new Float32Array(vertCount);
  const softness = new Float32Array(vertCount);
  const region = new Uint8Array(vertCount);
  const axialT = new Float32Array(vertCount);

  const bones = skinnedMesh.skeleton.bones;
  for (let i = 0; i < vertCount; i++) {
    const i3 = i * 3;
    const i4 = i * 4;
    const rx = restPositions[i3];
    const ry = restPositions[i3 + 1];
    const nx = restNormals[i3];
    const nz = restNormals[i3 + 2];

    // Dominant bone name
    let bestW = -1;
    let bestBone = '';
    for (let k = 0; k < 4; k++) {
      const w = skinWeights[i4 + k];
      if (w > bestW) {
        bestW = w;
        bestBone = bones[skinIndices[i4 + k]]?.name ?? '';
      }
    }

    // Back spine midline is bony (+Z in VRM local rest space)
    const isSpineMidline = nz > 0.35 && Math.abs(rx) < 0.032 && ry > 0.92 && ry < 1.45;
    const isSternumMidline = nz < -0.55 && Math.abs(rx) < 0.022 && ry > 1.1 && ry < 1.38;

    let thick = 0.004;
    let soft = 0.0;

    if (bestBone.includes('Bust')) {
      // VRoid secondary breast bones (J_Sec_L/R_Bust1/2) dominate the bust
      // surface itself. They match no other branch, so without this case
      // the bust fell through to soft = 0 and was hard-pinned to the rest
      // surface — the whole body jiggled except the chest. The bust is the
      // softest, thickest tissue on the model: give it the full range.
      const front = clamp(-nz, 0, 1);
      thick = 0.016 + 0.018 * front;
      soft = 0.72 + 0.28 * front;
    } else if (
      bestBone.includes('Neck') ||
      bestBone.includes('Head') ||
      bestBone.includes('Hand') ||
      bestBone.includes('Foot') ||
      bestBone.includes('Toes') ||
      bestBone.includes('Shoulder')
    ) {
      // Pin head/neck/hands/feet to keep Face_00_SKIN seam 100% watertight
      thick = 0.002;
      soft = 0.0;
    } else if (bestBone.includes('UpperChest') || bestBone.includes('Chest')) {
      const frontBust = clamp(-nz, 0, 1) * smoothstep(0.02, 0.09, Math.abs(rx));
      thick = 0.007 + 0.024 * frontBust;
      soft = 0.25 + 0.72 * frontBust;
    } else if (bestBone.includes('Spine')) {
      const belly = clamp(-nz, 0, 1);
      const flank = Math.abs(nx);
      thick = 0.008 + 0.015 * belly + 0.012 * flank;
      soft = 0.35 + 0.50 * belly + 0.35 * flank;
    } else if (bestBone.includes('Hips')) {
      const glute = clamp(nz, 0, 1);
      const frontPelvis = clamp(-nz, 0, 1);
      thick = 0.009 + 0.024 * glute + 0.014 * frontPelvis;
      soft = 0.38 + 0.58 * glute + 0.36 * frontPelvis;
    } else if (bestBone.includes('UpperLeg')) {
      const ham = clamp(nz, 0, 1);
      const medial = clamp(-Math.sign(rx) * nx, 0, 1);
      thick = 0.009 + 0.015 * ham + 0.012 * medial;
      soft = 0.38 + 0.45 * ham + 0.36 * medial;
    } else if (bestBone.includes('LowerLeg')) {
      const calf = clamp(nz, 0, 1);
      const shinBone = clamp(-nz, 0, 1);
      thick = 0.004 + 0.011 * calf * (1 - 0.65 * shinBone);
      soft = 0.14 + 0.45 * calf * (1 - 0.7 * shinBone);
    } else if (bestBone.includes('UpperArm')) {
      const tricep = clamp(nz, 0, 1);
      thick = 0.006 + 0.009 * tricep;
      soft = 0.24 + 0.34 * tricep;
    } else if (bestBone.includes('LowerArm')) {
      thick = 0.004;
      soft = 0.14;
    }

    if (isSpineMidline) {
      thick = Math.min(thick, 0.003);
      soft *= 0.15;
    } else if (isSternumMidline) {
      thick = Math.min(thick, 0.0045);
      soft *= 0.25;
    }

    thickness[i] = clamp(thick, 0.002, 0.036);
    softness[i] = clamp(soft, 0, 1);
    region[i] = 0;
  }

  const data: ProceduralMeshData = {
    restPositions,
    restNormals,
    indices,
    thickness,
    softness,
    region,
    axialT,
    edges,
    edgeRestLengths,
    neighborOffsets,
    neighbors,
  };

  // 5. Fast CPU LBS skinning function for the subdivided mesh
  const bindToWorld = new THREE.Matrix4();
  const skinToWorld = (outPositions: Float32Array, outNormals: Float32Array): void => {
    skinnedMesh.updateWorldMatrix(true, false);
    skinnedMesh.skeleton.update();
    const boneMatrices = skinnedMesh.skeleton.boneMatrices;
    if (!boneMatrices) return;
    const bm = skinnedMesh.bindMatrix.elements;
    bindToWorld.multiplyMatrices(skinnedMesh.matrixWorld, skinnedMesh.bindMatrixInverse);
    const tw = bindToWorld.elements;
    const twIsIdentity = skinnedMesh.bindMode === THREE.AttachedBindMode;

    for (let i = 0; i < vertCount; i++) {
      const i3 = i * 3;
      const i4 = i * 4;

      const rx = restPositions[i3];
      const ry = restPositions[i3 + 1];
      const rz = restPositions[i3 + 2];
      const bx = bm[0] * rx + bm[4] * ry + bm[8] * rz + bm[12];
      const by = bm[1] * rx + bm[5] * ry + bm[9] * rz + bm[13];
      const bz = bm[2] * rx + bm[6] * ry + bm[10] * rz + bm[14];

      const rnx = restNormals[i3];
      const rny = restNormals[i3 + 1];
      const rnz = restNormals[i3 + 2];
      const bnx = bm[0] * rnx + bm[4] * rny + bm[8] * rnz;
      const bny = bm[1] * rnx + bm[5] * rny + bm[9] * rnz;
      const bnz = bm[2] * rnx + bm[6] * rny + bm[10] * rnz;

      let sx = 0, sy = 0, sz = 0;
      let snx = 0, sny = 0, snz = 0;
      for (let k = 0; k < 4; k++) {
        const w = skinWeights[i4 + k];
        if (w === 0) continue;
        const mOff = skinIndices[i4 + k] * 16;
        sx += w * (boneMatrices[mOff] * bx + boneMatrices[mOff + 4] * by + boneMatrices[mOff + 8] * bz + boneMatrices[mOff + 12]);
        sy += w * (boneMatrices[mOff + 1] * bx + boneMatrices[mOff + 5] * by + boneMatrices[mOff + 9] * bz + boneMatrices[mOff + 13]);
        sz += w * (boneMatrices[mOff + 2] * bx + boneMatrices[mOff + 6] * by + boneMatrices[mOff + 10] * bz + boneMatrices[mOff + 14]);
        snx += w * (boneMatrices[mOff] * bnx + boneMatrices[mOff + 4] * bny + boneMatrices[mOff + 8] * bnz);
        sny += w * (boneMatrices[mOff + 1] * bnx + boneMatrices[mOff + 5] * bny + boneMatrices[mOff + 9] * bnz);
        snz += w * (boneMatrices[mOff + 2] * bnx + boneMatrices[mOff + 6] * bny + boneMatrices[mOff + 10] * bnz);
      }

      if (twIsIdentity) {
        outPositions[i3] = sx;
        outPositions[i3 + 1] = sy;
        outPositions[i3 + 2] = sz;
      } else {
        outPositions[i3] = tw[0] * sx + tw[4] * sy + tw[8] * sz + tw[12];
        outPositions[i3 + 1] = tw[1] * sx + tw[5] * sy + tw[9] * sz + tw[13];
        outPositions[i3 + 2] = tw[2] * sx + tw[6] * sy + tw[10] * sz + tw[14];
        const wnx = tw[0] * snx + tw[4] * sny + tw[8] * snz;
        const wny = tw[1] * snx + tw[5] * sny + tw[9] * snz;
        const wnz = tw[2] * snx + tw[6] * sny + tw[10] * snz;
        snx = wnx;
        sny = wny;
        snz = wnz;
      }

      const nLen = Math.hypot(snx, sny, snz) || 1;
      outNormals[i3] = snx / nLen;
      outNormals[i3 + 1] = sny / nLen;
      outNormals[i3 + 2] = snz / nLen;
    }
  };

  return { data, skinToWorld, baseVertCount, baseTriCount };
}
