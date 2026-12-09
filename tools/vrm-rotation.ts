// @ts-nocheck -- headless measurement tool; runs under tsx, verified by execution.
/**
 * Axial-rotation probe for the VRM rig: for each limb bone, try adding a
 * local-axis rotation on top of a flexed pose and check the signature of a
 * true axial twist — the joint point (elbow/knee) stays put while the end
 * point (hand/ankle) orbits the limb's long axis.
 * Run: npm run poe:vrm-rotation
 */
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';

function stripTextures(glb: Buffer): ArrayBuffer {
  const jsonLen = glb.readUInt32LE(12);
  const json = JSON.parse(glb.subarray(20, 20 + jsonLen).toString('utf8'));
  delete json.images; delete json.textures; delete json.samplers;
  json.materials = [];
  for (const mesh of json.meshes ?? []) for (const prim of mesh.primitives ?? []) delete prim.material;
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
  let best: THREE.SkinnedMesh | null = null;
  let bestCount = -1;
  root.traverse((obj) => {
    const sm = obj as THREE.SkinnedMesh;
    if (sm.isSkinnedMesh) {
      const n = sm.geometry.getAttribute('position')?.count ?? 0;
      if (n > bestCount) { bestCount = n; best = sm; }
    }
  });
  const Ctor = SkinnedBody as unknown as new (r: THREE.Group, m: THREE.SkinnedMesh) => SkinnedBody;
  return new Ctor(root, best!);
}

const ZERO: Record<string, number> = {
  shoulderL: 0, shoulderL_fwd: 0, elbowL: 0, shoulderR: 0, shoulderR_fwd: 0, elbowR: 0,
  shoulderL_rot: 0, elbowL_rot: 0, shoulderR_rot: 0, elbowR_rot: 0, hipL_rot: 0, hipR_rot: 0,
  hipL: 0, kneeL: 0, hipR: 0, kneeR: 0, spine: 0,
};
const mm = (m: number) => `${(m * 1000).toFixed(0)}mm`;

const body = await loadBody();
const root = (body as unknown as { root: THREE.Group }).root;
const bone = (name: string): THREE.Bone => {
  let found: THREE.Bone | null = null;
  root.traverse((o) => { if (o.name === name && (o as THREE.Bone).isBone) found = o as THREE.Bone; });
  if (!found) throw new Error(`bone ${name} missing`);
  return found;
};
const wp = (name: string): THREE.Vector3 => {
  const v = new THREE.Vector3();
  bone(name).getWorldPosition(v);
  return v;
};

function probe(label: string, flexPose: Record<string, number>, boneName: string, jointBone: string, endBone: string): void {
  body.setPose({ ...ZERO, ...flexPose });
  body.updatePartsOnly();
  const b = bone(boneName);
  const rest = b.quaternion.clone();
  const joint0 = wp(jointBone);
  const end0 = wp(endBone);
  console.log(`\n== ${label} (flexed baseline) joint ${joint0.toArray().map((v) => v.toFixed(2))} end ${end0.toArray().map((v) => v.toFixed(2))}`);
  for (const axis of ['x', 'y', 'z'] as const) {
    for (const ang of [0.6, -0.6]) {
      b.quaternion.copy(rest);
      const e = new THREE.Euler(0, 0, 0, 'XYZ');
      e[axis] = ang;
      b.quaternion.multiply(new THREE.Quaternion().setFromEuler(e));
      root.updateMatrixWorld(true);
      const joint1 = wp(jointBone);
      const end1 = wp(endBone);
      console.log(`   local ${axis} ${ang > 0 ? '+' : ''}${ang}: joint moved ${mm(joint0.distanceTo(joint1))}, end moved ${mm(end0.distanceTo(end1))}, end Δ (${end1.x - end0.x >= 0 ? '+' : ''}${(end1.x - end0.x).toFixed(2)}, ${(end1.y - end0.y).toFixed(2)}, ${(end1.z - end0.z).toFixed(2)})`);
    }
  }
  b.quaternion.copy(rest);
  root.updateMatrixWorld(true);
}

// Shoulder axial rotation: elbow flexed so the hand orbits the upper-arm axis.
probe('UpperArm L axial?', { elbowL: 1.4 }, 'J_Bip_L_UpperArm', 'J_Bip_L_LowerArm', 'J_Bip_L_Hand');
// Forearm pronation/supination: the wrist joint sits ON the axis, so track an
// off-axis point fixed in the hand (6cm along the hand from the wrist).
{
  body.setPose({ ...ZERO, elbowL: 1.4 });
  body.updatePartsOnly();
  const b = bone('J_Bip_L_LowerArm');
  const rest = b.quaternion.clone();
  const hand = bone('J_Bip_L_Hand');
  const offAxis = () => hand.localToWorld(new THREE.Vector3(0, 0.06, 0));
  const wrist0 = wp('J_Bip_L_Hand');
  const end0 = offAxis();
  console.log(`\n== LowerArm L axial? (flexed baseline) wrist ${wrist0.toArray().map((v) => v.toFixed(2))} off-axis ${end0.toArray().map((v) => v.toFixed(2))}`);
  for (const axis of ['x', 'y', 'z'] as const) {
    for (const ang of [0.6, -0.6]) {
      b.quaternion.copy(rest);
      const e = new THREE.Euler(0, 0, 0, 'XYZ');
      e[axis] = ang;
      b.quaternion.multiply(new THREE.Quaternion().setFromEuler(e));
      root.updateMatrixWorld(true);
      const wrist1 = wp('J_Bip_L_Hand');
      const end1 = offAxis();
      console.log(`   local ${axis} ${ang > 0 ? '+' : ''}${ang}: wrist moved ${mm(wrist0.distanceTo(wrist1))}, off-axis moved ${mm(end0.distanceTo(end1))}`);
    }
  }
  b.quaternion.copy(rest);
  root.updateMatrixWorld(true);
}
probe('UpperLeg L axial?', { kneeL: 1.4 }, 'J_Bip_L_UpperLeg', 'J_Bip_L_LowerLeg', 'J_Bip_L_Foot');
console.log('\nROTATION PROBE DONE');

console.log('\n--- TK with humeral rotation (UpperArm local X)');
{
  const { capsuleAxis } = await import('../src/body/selfCollision');
  const { anchorWorld: aw, partByName: pbn } = await import('../src/sim/ties');
  for (const rot of [0, 0.7, -0.7, 1.1, -1.1, 1.5, -1.5]) {
    body.setPose({ ...ZERO, shoulderL: -0.1, shoulderR: -0.1, shoulderL_fwd: -0.65, shoulderR_fwd: -0.65, elbowL: 2.4, elbowR: 2.4 });
    body.updatePartsOnly();
    for (const side of ['L', 'R'] as const) {
      const b = bone(`J_Bip_${side}_UpperArm`);
      const e = new THREE.Euler(rot, 0, 0, 'XYZ');
      b.quaternion.multiply(new THREE.Quaternion().setFromEuler(e));
    }
    root.updateMatrixWorld(true);
    body.updatePartsOnly();
    const parts = body.parts;
    const torso = pbn(parts, 'torso');
    const ta = new THREE.Vector3(); const tb = new THREE.Vector3();
    capsuleAxis(torso, ta, tb);
    const pt = aw(pbn(parts, 'forearmL'), 0.5, new THREE.Vector3());
    const ab = tb.clone().sub(ta);
    const t = THREE.MathUtils.clamp(pt.clone().sub(ta).dot(ab) / ab.lengthSq(), 0, 1);
    const closest = ta.clone().add(ab.multiplyScalar(t));
    const wrist = aw(pbn(parts, 'forearmL'), .85, new THREE.Vector3());
    const wristR = aw(pbn(parts, 'forearmR'), .85, new THREE.Vector3());
    console.log(`rot=${rot}: fMid radial ${(pt.distanceTo(closest) * 1000).toFixed(0)}mm dz ${(pt.z - closest.z).toFixed(2)} fMid (${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}, ${pt.z.toFixed(2)}) wrist-wrist ${(wrist.distanceTo(wristR) * 1000).toFixed(0)}mm`);
  }
}

console.log('\n--- TK rotation, corrected (quaternion restored each trial)');
{
  const { capsuleAxis } = await import('../src/body/selfCollision');
  const { anchorWorld: aw, partByName: pbn } = await import('../src/sim/ties');
  const trial = (rot: number, fwd: number, sh: number, elb: number) => {
    body.setPose({ ...ZERO, shoulderL: sh, shoulderR: sh, shoulderL_fwd: fwd, shoulderR_fwd: fwd, elbowL: elb, elbowR: elb });
    body.updatePartsOnly();
    const saved = new Map<string, THREE.Quaternion>();
    for (const side of ['L', 'R'] as const) {
      const b = bone(`J_Bip_${side}_UpperArm`);
      saved.set(side, b.quaternion.clone());
      const e = new THREE.Euler(rot, 0, 0, 'XYZ');
      b.quaternion.multiply(new THREE.Quaternion().setFromEuler(e));
    }
    root.updateMatrixWorld(true);
    body.updatePartsOnly();
    const parts = body.parts;
    const torso = pbn(parts, 'torso');
    const ta = new THREE.Vector3(); const tb = new THREE.Vector3();
    capsuleAxis(torso, ta, tb);
    const pt = aw(pbn(parts, 'forearmL'), 0.5, new THREE.Vector3());
    const ab = tb.clone().sub(ta);
    const t = THREE.MathUtils.clamp(pt.clone().sub(ta).dot(ab) / ab.lengthSq(), 0, 1);
    const closest = ta.clone().add(ab.multiplyScalar(t));
    const wrist = aw(pbn(parts, 'forearmL'), .85, new THREE.Vector3());
    const wristR = aw(pbn(parts, 'forearmR'), .85, new THREE.Vector3());
    console.log(`rot=${rot} fwd=${fwd} sh=${sh} elb=${elb}: radial ${(pt.distanceTo(closest) * 1000).toFixed(0)}mm dz ${(pt.z - closest.z).toFixed(2)} fMid (${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}, ${pt.z.toFixed(2)}) wrist-wrist ${(wrist.distanceTo(wristR) * 1000).toFixed(0)}mm`);
    for (const side of ['L', 'R'] as const) bone(`J_Bip_${side}_UpperArm`).quaternion.copy(saved.get(side)!);
    root.updateMatrixWorld(true);
  };
  for (const rot of [-0.7, -1.1, -1.5]) trial(rot, -0.65, -0.1, 2.4);
  for (const rot of [0.9, 1.3]) { trial(rot, -0.65, -0.1, 2.0); trial(rot, -0.4, -0.1, 2.4); }
}

console.log('\n--- sign verification via setPose (JOINT_MAP path)');
{
  const foot = (side: string) => wp(`J_Bip_${side}_Foot`);
  body.setPose({ ...ZERO, kneeR: 1.4, hipR_rot: 0.6 });
  body.updatePartsOnly();
  console.log(`hipR_rot +0.6 (knee bent): R foot x ${foot('R').x.toFixed(2)} (neutral -0.08; inward = toward 0/positive)`);
  body.setPose({ ...ZERO, kneeL: 1.4, hipL_rot: 0.6 });
  body.updatePartsOnly();
  console.log(`hipL_rot +0.6 (knee bent): L foot x ${foot('L').x.toFixed(2)} (neutral +0.08; inward = toward 0/negative)`);
  const thumb = (side: string) => wp(`J_Bip_${side}_Thumb1`);
  body.setPose({ ...ZERO, elbowL: 1.4 });
  body.updatePartsOnly();
  const t0 = thumb('L');
  body.setPose({ ...ZERO, elbowL: 1.4, elbowL_rot: 1.0 });
  body.updatePartsOnly();
  const t1 = thumb('L');
  console.log(`elbowL_rot +1 (forearm forward): thumb y ${t0.y.toFixed(2)} -> ${t1.y.toFixed(2)}, z ${t0.z.toFixed(2)} -> ${t1.z.toFixed(2)} (pronation = thumb rolls down/inward)`);
  body.setPose({ ...ZERO, elbowR: 1.4 });
  body.updatePartsOnly();
  const u0 = thumb('R');
  body.setPose({ ...ZERO, elbowR: 1.4, elbowR_rot: 1.0 });
  body.updatePartsOnly();
  const u1 = thumb('R');
  console.log(`elbowR_rot +1: thumb y ${u0.y.toFixed(2)} -> ${u1.y.toFixed(2)}, z ${u0.z.toFixed(2)} -> ${u1.z.toFixed(2)}`);
}
