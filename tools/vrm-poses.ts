// @ts-nocheck -- headless measurement tool; runs under tsx, verified by execution.
/**
 * Pose laboratory for the REAL VRM rig: loads fem_vroid.vrm headlessly
 * (textures stripped from the GLB so Node can parse it — bone/part geometry
 * is unaffected), then measures what candidate poses actually do: anchor
 * distances for every named binding and self-collision at the pose.
 *
 * Run: npm run poe:vrm-poses
 */
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';
import { capsuleAxis, detectSelfCollisions } from '../src/body/selfCollision';
import { anchorWorld, partByName } from '../src/sim/ties';
import { PATTERN_INFO, patternPose } from '../src/sim/patterns';
import type { BodyPart } from '../src/body/types';

function stripTextures(glb: Buffer): ArrayBuffer {
  const jsonLen = glb.readUInt32LE(12);
  const json = JSON.parse(glb.subarray(20, 20 + jsonLen).toString('utf8'));
  delete json.images;
  delete json.textures;
  delete json.samplers;
  json.materials = [];
  for (const mesh of json.meshes ?? []) {
    for (const prim of mesh.primitives ?? []) delete prim.material;
  }
  const jsonBuf = Buffer.from(JSON.stringify(json), 'utf8');
  const pad = (4 - (jsonBuf.length % 4)) % 4;
  const binChunk = glb.subarray(20 + jsonLen);
  const total = 12 + 8 + jsonBuf.length + pad + binChunk.length;
  const out = Buffer.alloc(total);
  glb.copy(out, 0, 0, 12);
  out.writeUInt32LE(total, 8);
  out.writeUInt32LE(jsonBuf.length + pad, 12);
  out.write('JSON', 16, 'ascii');
  jsonBuf.copy(out, 20);
  for (let i = 0; i < pad; i++) out[20 + jsonBuf.length + i] = 0x20;
  binChunk.copy(out, 20 + jsonBuf.length + pad);
  return out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength) as ArrayBuffer;
}

async function loadBody(): Promise<SkinnedBody> {
  const raw = readFileSync(new URL('../public/models/fem_vroid.vrm', import.meta.url));
  const gltf = await new GLTFLoader().parseAsync(stripTextures(raw), '');
  const root = gltf.scene;
  root.rotation.y = Math.PI;
  root.updateMatrixWorld(true);
  let bodySkin: THREE.SkinnedMesh | null = null;
  root.traverse((obj) => {
    const sm = obj as THREE.SkinnedMesh;
    if (sm.isSkinnedMesh && (sm.material as THREE.Material)?.name?.includes('Body_00_SKIN')) {
      bodySkin = sm;
    }
    // Materials were stripped; fall back to geometry name matching below.
    if (sm.isSkinnedMesh && sm.name.includes('Body_00_SKIN')) bodySkin = sm;
  });
  if (!bodySkin) {
    // Last resort: the largest skinned mesh is the body skin.
    let best: THREE.SkinnedMesh | null = null;
    let bestCount = -1;
    root.traverse((obj) => {
      const sm = obj as THREE.SkinnedMesh;
      if (sm.isSkinnedMesh) {
        const n = sm.geometry.getAttribute('position')?.count ?? 0;
        if (n > bestCount) { bestCount = n; best = sm; }
      }
    });
    bodySkin = best;
  }
  if (!bodySkin) throw new Error('No skinned mesh found');
  const Ctor = SkinnedBody as unknown as new (r: THREE.Group, m: THREE.SkinnedMesh) => SkinnedBody;
  return new Ctor(root, bodySkin);
}

const mm = (m: number) => `${(m * 1000).toFixed(0)}mm`;

function anchorDist(parts: BodyPart[], a: string, atA: number, b: string, atB: number): number {
  const pa = partByName(parts, a);
  const pb = partByName(parts, b);
  const va = anchorWorld(pa, atA, new THREE.Vector3());
  const vb = anchorWorld(pb, atB, new THREE.Vector3());
  return va.distanceTo(vb);
}

function reportPose(body: SkinnedBody, label: string, pose: Record<string, number>): void {
  const full: Record<string, number> = {
    shoulderL: 0, shoulderL_fwd: 0, elbowL: 0, shoulderR: 0, shoulderR_fwd: 0, elbowR: 0,
    shoulderL_rot: 0, elbowL_rot: 0, shoulderR_rot: 0, elbowR_rot: 0, hipL_rot: 0, hipR_rot: 0,
    hipL: 0, kneeL: 0, hipR: 0, kneeR: 0, spine: 0, ...pose,
  };
  body.setPose(full);
  body.updatePartsOnly();
  const parts = body.parts;
  const hits = detectSelfCollisions(parts);
  const worst = hits.length > 0 ? Math.max(...hits.map((h) => h.depth)) : 0;
  // Radial distance from the forearm midpoint to the torso axis segment,
  // plus which side of the torso axis it sits on (+z = front).
  const torso = partByName(parts, 'torso');
  const ta = new THREE.Vector3();
  const tb = new THREE.Vector3();
  capsuleAxis(torso, ta, tb);
  const radial = (partName: string): { d: number; dz: number } => {
    const p = anchorWorld(partByName(parts, partName), 0.5, new THREE.Vector3());
    const ab = tb.clone().sub(ta);
    const t = THREE.MathUtils.clamp(p.clone().sub(ta).dot(ab) / ab.lengthSq(), 0, 1);
    const closest = ta.clone().add(ab.multiplyScalar(t));
    return { d: p.distanceTo(closest), dz: p.z - closest.z };
  };
  const rL = radial('forearmL');
  const rR = radial('forearmR');
  console.log(`\n== ${label}`);
  console.log(`   wrist-wrist ${mm(anchorDist(parts, 'forearmL', 0.85, 'forearmR', 0.85))}` +
    ` | forearmMid radial-to-torso L ${mm(rL.d)} (dz ${rL.dz >= 0 ? '+' : ''}${rL.dz.toFixed(2)})` +
    ` R ${mm(rR.d)} (dz ${rR.dz >= 0 ? '+' : ''}${rR.dz.toFixed(2)})`);
  console.log(`   ankle-thigh L ${mm(anchorDist(parts, 'shinL', 0.9, 'thighL', 0.1))}` +
    ` R ${mm(anchorDist(parts, 'shinR', 0.9, 'thighR', 0.1))}` +
    ` | ankle-ankle ${mm(anchorDist(parts, 'shinL', 0.9, 'shinR', 0.9))}` +
    ` | ankle-torso@0.75 L ${mm(anchorDist(parts, 'shinL', 0.9, 'torso', 0.75))}` +
    ` | wrist-ankle L ${mm(anchorDist(parts, 'forearmL', 0.85, 'shinL', 0.9))}`);
  console.log(`   self-collision hits ${hits.length}, worst depth ${mm(worst)}`);
}

const body = await loadBody();
console.log(`parts: ${body.parts.map((p) => p.name).join(', ')}`);
reportPose(body, 'neutral (all zero)', {});
for (const [pattern, info] of Object.entries(PATTERN_INFO)) {
  const part = info.fixedPart ?? info.allowedParts?.[0];
  if (!part || (!info.pose && !info.poseFor)) continue;
  reportPose(body, `${pattern} (part ${part})`, patternPose(info, part));
}
console.log('\nVRM POSE LAB DONE');
