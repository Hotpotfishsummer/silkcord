// @ts-nocheck -- headless measurement tool; runs under tsx, verified by execution.
/**
 * Anatomical calibration: sweep every pose key and measure the REAL joint
 * angle (from capsule axis directions), so JOINT_LIMITS can be set from
 * measured anatomy instead of raw slider values.
 * Run: npm run poe:vrm-anatomy
 */
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';
import { capsuleAxis } from '../src/body/selfCollision';
import { partByName } from '../src/sim/ties';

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
const deg = (r: number) => (r * 180 / Math.PI).toFixed(0);
const body = await loadBody();
const root = (body as unknown as { root: THREE.Group }).root;

function axisOf(partName: string): THREE.Vector3 {
  const part = partByName(body.parts, partName);
  const a = new THREE.Vector3(); const b = new THREE.Vector3();
  capsuleAxis(part, a, b);
  return b.sub(a).normalize();
}
function setPose(p: Record<string, number>): void {
  body.setPose({ ...ZERO, ...p });
  body.updatePartsOnly();
}
/** Elevation of a hanging limb axis: 0 = straight down, + = raised (deg), plus sagittal/frontal split. */
function limbAngles(partName: string): { elev: string; frontal: string; sagittal: string } {
  const d = axisOf(partName);
  const elev = Math.acos(THREE.MathUtils.clamp(-d.y, -1, 1));
  const frontal = Math.atan2(Math.abs(d.x), -d.y);
  const sagittal = Math.atan2(d.z, -d.y);
  return { elev: deg(elev), frontal: deg(frontal), sagittal: deg(sagittal) };
}
function jointAngle(partA: string, partB: string): string {
  const a = axisOf(partA); const b = axisOf(partB);
  return deg(Math.acos(THREE.MathUtils.clamp(a.dot(b), -1, 1)));
}

console.log('--- shoulder (z, abduction key): upperArm angles');
for (const v of [-0.1, 0, 0.5, 1.0, 1.5, 1.8, 2.2, 2.6]) {
  setPose({ shoulderL: v });
  const a = limbAngles('upperArmL');
  console.log(`  shoulderL=${v}: elevation ${a.elev}° (frontal ${a.frontal}°, sagittal ${a.sagittal}°)`);
}
console.log('--- shoulder_fwd (y, flexion key): upperArm angles');
for (const v of [-0.65, 0, 0.5, 1.0, 1.5, 1.8, 2.2, 2.6]) {
  setPose({ shoulderL_fwd: v });
  const a = limbAngles('upperArmL');
  console.log(`  fwd=${v}: elevation ${a.elev}° (frontal ${a.frontal}°, sagittal ${a.sagittal}°)`);
}
console.log('--- elbow: flexion angle (0 = straight)');
for (const v of [0, 0.7, 1.4, 2.0, 2.2, 2.6]) {
  setPose({ elbowL: v });
  console.log(`  elbowL=${v}: flexion ${jointAngle('upperArmL', 'forearmL')}°`);
}
console.log('--- hip (x): thigh sagittal angle (+ = forward/flexion side as measured)');
for (const v of [-2.35, -1.8, -1.2, -0.6, 0, 0.5]) {
  setPose({ hipL: v });
  const a = limbAngles('thighL');
  console.log(`  hipL=${v}: elevation ${a.elev}° sagittal ${a.sagittal}° frontal ${a.frontal}°`);
}
console.log('--- knee: flexion angle (0 = straight)');
for (const v of [0, 0.7, 1.4, 2.0, 2.6]) {
  setPose({ kneeL: v });
  console.log(`  kneeL=${v}: flexion ${jointAngle('thighL', 'shinL')}°`);
}
console.log('--- spine: trunk tilt from vertical');
{
  const wp = (n: string) => { let o: THREE.Object3D | null = null; root.traverse((c) => { if (c.name === n) o = c as THREE.Object3D; }); const v = new THREE.Vector3(); o!.getWorldPosition(v); return v; };
  for (const v of [-0.35, 0, 0.55, 1.1]) {
    setPose({ spine: v });
    const d = wp('J_Bip_C_UpperChest').sub(wp('J_Bip_C_Hips')).normalize();
    console.log(`  spine=${v}: tilt ${deg(Math.acos(THREE.MathUtils.clamp(d.y, -1, 1)))}° (z ${d.z.toFixed(2)})`);
  }
}
console.log('--- hip abduction candidate: UpperLeg local Z (direct bone rotation)');
{
  const bone = (() => { let f: THREE.Bone | null = null; root.traverse((o) => { if (o.name === 'J_Bip_L_UpperLeg') f = o as THREE.Bone; }); return f!; })();
  setPose({});
  const rest = bone.quaternion.clone();
  for (const ang of [-0.8, -0.4, 0.4, 0.8]) {
    bone.quaternion.copy(rest);
    bone.quaternion.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, ang, 'XYZ')));
    root.updateMatrixWorld(true);
    body.updatePartsOnly();
    const a = limbAngles('thighL');
    console.log(`  localZ ${ang}: thigh elevation ${a.elev}° frontal ${a.frontal}° sagittal ${a.sagittal}°`);
  }
  bone.quaternion.copy(rest);
  root.updateMatrixWorld(true);
}
console.log('ANATOMY DONE');

console.log('--- shoulder composition variants (direct bone math)');
{
  const bone = (() => { let f: THREE.Bone | null = null; root.traverse((o) => { if (o.name === 'J_Bip_L_UpperArm') f = o as THREE.Bone; }); return f!; })();
  setPose({});
  const qZero = bone.quaternion.clone();
  const qRest = qZero.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 1.25, 'XYZ')).invert());
  const E = (x: number, y: number, z: number, order: string) => new THREE.Quaternion().setFromEuler(new THREE.Euler(x, y, z, order as THREE.EulerOrder));
  const measure = (label: string, q: THREE.Quaternion) => {
    bone.quaternion.copy(q);
    root.updateMatrixWorld(true);
    body.updatePartsOnly();
    const a = limbAngles('upperArmL');
    console.log(`  ${label}: elevation ${a.elev}° frontal ${a.frontal}° sagittal ${a.sagittal}°`);
    bone.quaternion.copy(qZero);
    root.updateMatrixWorld(true);
  };
  // fwd-only at 1.2 under different compositions (abd component = restOffset 1.25 only)
  measure('XYZ  fwd=1.2', qRest.clone().multiply(E(0, 1.2, 1.25, 'XYZ')));
  measure('ZYX  fwd=1.2', qRest.clone().multiply(E(0, 1.2, 1.25, 'ZYX')));
  measure('YXZ  fwd=1.2', qRest.clone().multiply(E(0, 1.2, 1.25, 'YXZ')));
  measure('qY*qZ fwd=1.2', qRest.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 1.2)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), 1.25)));
  measure('qZ*qY fwd=1.2', qRest.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), 1.25)).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), 1.2)));
  // abd-only at +1.0 over restOffset under ZYX
  measure('ZYX  abd=+1.0', qRest.clone().multiply(E(0, 0, 2.25, 'ZYX')));
  measure('ZYX  fwd=1.2 abd=+1.0', qRest.clone().multiply(E(0, 1.2, 2.25, 'ZYX')));
  measure('XYZ  fwd=1.2 abd=+1.0', qRest.clone().multiply(E(0, 1.2, 2.25, 'XYZ')));
  setPose({});
}

console.log('--- ZYX shoulder sweeps + hip_abd sign (direct bone math)');
{
  const ua = (() => { let f: THREE.Bone | null = null; root.traverse((o) => { if (o.name === 'J_Bip_L_UpperArm') f = o as THREE.Bone; }); return f!; })();
  setPose({});
  const qZero = ua.quaternion.clone();
  const qRest = qZero.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, 1.25, 'XYZ')).invert());
  const EZ = (y: number, z: number) => new THREE.Quaternion().setFromEuler(new THREE.Euler(0, y, z, 'ZYX'));
  // App value v maps to Euler z = 1.25 - v (sign -1). Sweep app values:
  for (const v of [-1.0, -0.5, 0, 1.0, 1.8, 2.6]) {
    ua.quaternion.copy(qRest).multiply(EZ(0, 1.25 - v));
    root.updateMatrixWorld(true); body.updatePartsOnly();
    const a = limbAngles('upperArmL');
    const d = axisOf('upperArmL');
    console.log(`  ZYX shoulder v=${v}: elevation ${a.elev}° frontal ${a.frontal}° (axis x ${d.x.toFixed(2)}, z ${d.z.toFixed(2)})`);
  }
  for (const v of [-1.05, 0.8, 1.6, 2.6]) {
    // App fwd value maps to Euler y = -v (sign -1).
    ua.quaternion.copy(qRest).multiply(EZ(-v, 1.25));
    root.updateMatrixWorld(true); body.updatePartsOnly();
    const a = limbAngles('upperArmL');
    console.log(`  ZYX fwd v=${v}: elevation ${a.elev}° sagittal ${a.sagittal}° frontal ${a.frontal}°`);
  }
  ua.quaternion.copy(qZero); root.updateMatrixWorld(true);
  const ul = (() => { let f: THREE.Bone | null = null; root.traverse((o) => { if (o.name === 'J_Bip_L_UpperLeg') f = o as THREE.Bone; }); return f!; })();
  const ur = (() => { let f: THREE.Bone | null = null; root.traverse((o) => { if (o.name === 'J_Bip_R_UpperLeg') f = o as THREE.Bone; }); return f!; })();
  setPose({});
  for (const [b, side] of [[ul, 'L'], [ur, 'R']] as const) {
    const rest = b.quaternion.clone();
    for (const ang of [0.6, -0.6]) {
      b.quaternion.copy(rest).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, ang, 'XYZ')));
      root.updateMatrixWorld(true); body.updatePartsOnly();
      const d = axisOf(side === 'L' ? 'thighL' : 'thighR');
      console.log(`  hipZ ${side} local ${ang}: thigh axis x ${d.x.toFixed(2)} (L outward = +x, R outward = -x)`);
    }
    b.quaternion.copy(rest); root.updateMatrixWorld(true);
  }
  setPose({});
}

console.log('--- drag-solve check: solveJointTarget pointing error');
{
  const wp = (n: string) => { let o: THREE.Object3D | null = null; root.traverse((c) => { if (c.name === n) o = c as THREE.Object3D; }); const v = new THREE.Vector3(); o!.getWorldPosition(v); return v; };
  const check = (label: string, control: string, end: string, part: string, dirW: THREE.Vector3) => {
    setPose({});
    root.updateMatrixWorld(true);
    const origin = wp(control);
    const len = wp(end).sub(origin).length();
    const target = origin.clone().addScaledVector(dirW.clone().normalize(), len);
    const pose: Record<string, number> = { ...ZERO };
    // Closed loop, like live dragging: re-solve from the updated body
    // state several times and report the settled error.
    for (let i = 0; i < 5; i++) {
      root.updateMatrixWorld(true);
      body.solveJointTarget(control, end, target, pose);
      body.setPose(pose);
      body.updatePartsOnly();
    }
    const got = axisOf(part);
    const err = (Math.acos(THREE.MathUtils.clamp(got.dot(dirW.clone().normalize()), -1, 1)) * 180 / Math.PI).toFixed(1);
    const keys = Object.entries(pose).filter(([, v]) => Math.abs(v) > 0.001).map(([k, v]) => `${k}=${v.toFixed(2)}`).join(' ');
    console.log(`  ${label}: pointing error ${err}°  [${keys}]`);
  };
  check('shoulder -> forward', 'J_Bip_L_UpperArm', 'J_Bip_L_LowerArm', 'upperArmL', new THREE.Vector3(0, 0, 1));
  check('shoulder -> up', 'J_Bip_L_UpperArm', 'J_Bip_L_LowerArm', 'upperArmL', new THREE.Vector3(0, 1, 0));
  check('shoulder -> side-up 45', 'J_Bip_L_UpperArm', 'J_Bip_L_LowerArm', 'upperArmL', new THREE.Vector3(0.7, 0.7, 0));
  check('shoulder -> fwd-up 45', 'J_Bip_L_UpperArm', 'J_Bip_L_LowerArm', 'upperArmL', new THREE.Vector3(0, 0.7, 0.7));
  check('hip -> side (split)', 'J_Bip_L_UpperLeg', 'J_Bip_L_LowerLeg', 'thighL', new THREE.Vector3(1, 0, 0));
  check('hip -> forward', 'J_Bip_L_UpperLeg', 'J_Bip_L_LowerLeg', 'thighL', new THREE.Vector3(0, 0, 1));
  check('hip -> side 45', 'J_Bip_L_UpperLeg', 'J_Bip_L_LowerLeg', 'thighL', new THREE.Vector3(0.7, -0.7, 0));
  setPose({});
}

console.log('--- fwd-up reachability with relaxed shoulder limit');
{
  const limits = (await import('../src/body/skinnedBody')).JOINT_LIMITS as unknown as Record<string, { min: number; max: number }>;
  const saved = limits.shoulderL;
  limits.shoulderL = { min: -3, max: 3.4 };
  const wp = (n: string) => { let o: THREE.Object3D | null = null; root.traverse((c) => { if (c.name === n) o = c as THREE.Object3D; }); const v = new THREE.Vector3(); o!.getWorldPosition(v); return v; };
  setPose({});
  root.updateMatrixWorld(true);
  const origin = wp('J_Bip_L_UpperArm');
  const len = wp('J_Bip_L_LowerArm').sub(origin).length();
  const dirW = new THREE.Vector3(0, 0.7071, 0.7071);
  const target = origin.clone().addScaledVector(dirW, len);
  const pose: Record<string, number> = { ...ZERO };
  for (let i = 0; i < 5; i++) {
    root.updateMatrixWorld(true);
    body.solveJointTarget('J_Bip_L_UpperArm', 'J_Bip_L_LowerArm', target, pose);
    body.setPose(pose);
    body.updatePartsOnly();
  }
  const got = axisOf('upperArmL');
  const err = (Math.acos(THREE.MathUtils.clamp(got.dot(dirW), -1, 1)) * 180 / Math.PI).toFixed(1);
  console.log(`  relaxed abd limit: error ${err}° [shoulderL=${pose.shoulderL.toFixed(2)} fwd=${pose.shoulderL_fwd.toFixed(2)}]`);
  limits.shoulderL = saved;
  setPose({});
}
