// @ts-nocheck -- headless measurement tool; runs under tsx, verified by execution.
/**
 * Key sweep for the VRM rig: print where the wrist/ankle anchors actually go
 * for single-key and combined poses, so pattern poses are composed from
 * measured kinematics instead of slider intuition.
 * Run: npm run poe:vrm-sweep
 */
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';
import { anchorWorld, partByName } from '../src/sim/ties';
import type { BodyPart } from '../src/body/types';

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
const f = (v: THREE.Vector3) => `(${v.x.toFixed(2)}, ${v.y.toFixed(2)}, ${v.z.toFixed(2)})`;
const mm = (m: number) => `${(m * 1000).toFixed(0)}`;

function probe(body: SkinnedBody, label: string, pose: Record<string, number>): void {
  body.setPose({ ...ZERO, ...pose });
  body.updatePartsOnly();
  const parts = body.parts;
  const g = (name: string, t: number) => anchorWorld(partByName(parts, name), t, new THREE.Vector3());
  const wristL = g('forearmL', 0.85);
  const wristR = g('forearmR', 0.85);
  const ankleL = g('shinL', 0.9);
  const ankleR = g('shinR', 0.9);
  const torso08 = g('torso', 0.8);
  const fMidL = g('forearmL', 0.5);
  console.log(
    `${label.padEnd(44)} wristL ${f(wristL)} wristDist ${mm(wristL.distanceTo(wristR))}mm` +
    ` fMidL-torsoAx ${mm(fMidL.distanceTo(torso08))}mm fMidL.z-torso.z ${(fMidL.z - torso08.z).toFixed(2)}` +
    ` ankleDist ${mm(ankleL.distanceTo(ankleR))}mm ankleL ${f(ankleL)}`,
  );
}

const body = await loadBody();
console.log('--- shoulderL sweep (arm raise sideways key), fwd=0 elbow=0');
for (const v of [-0.1, 0, 0.2, 0.4, 0.6, 0.9]) probe(body, `shoulderL=${v}`, { shoulderL: v, shoulderR: v });
console.log('--- shoulderL_fwd sweep, shoulder=0.35 elbow=0');
for (const v of [-0.65, -0.4, 0, 0.4, 0.8, 1.2]) probe(body, `fwd=${v}`, { shoulderL: 0.35, shoulderR: 0.35, shoulderL_fwd: v, shoulderR_fwd: v });
console.log('--- elbow sweep, arms at sides (shoulder=0.35)');
for (const v of [0, 0.7, 1.4, 2.0, 2.4]) probe(body, `elbow=${v}`, { shoulderL: 0.35, shoulderR: 0.35, elbowL: v, elbowR: v });
console.log('--- elbow sweep, arms back (fwd=-0.5)');
for (const v of [0, 0.7, 1.4, 2.0, 2.4]) probe(body, `back elbow=${v}`, { shoulderL: 0.35, shoulderR: 0.35, shoulderL_fwd: -0.5, shoulderR_fwd: -0.5, elbowL: v, elbowR: v });
console.log('--- elbow sweep, arms front (fwd=0.75)');
for (const v of [0, 0.6, 1.15, 1.6]) probe(body, `front elbow=${v}`, { shoulderL: 0.35, shoulderR: 0.35, shoulderL_fwd: 0.75, shoulderR_fwd: 0.75, elbowL: v, elbowR: v });
console.log('--- hip/knee sweep');
for (const [h, k] of [[0, 0], [0.9, 0], [1.8, 0], [2.3, 0], [0, 1.2], [0, 2.4], [0.3, 2.4], [1.9, 1.1]] as const) {
  probe(body, `hip=${h} knee=${k}`, { hipL: h, hipR: h, kneeL: k, kneeR: k });
}
console.log('SWEEP DONE');

console.log('--- facing + spine probes');
{
  body.setPose({ ...ZERO });
  body.updatePartsOnly();
  const names = body.parts.map((p) => p.name);
  console.log('parts:', names.join(','));
  const root = (body as unknown as { root: THREE.Group }).root;
  const find = (n: string): THREE.Object3D | null => { let o: THREE.Object3D | null = null; root.traverse((c) => { if (c.name === n) o = c as THREE.Object3D; }); return o; };
  const wp = (n: string) => { const o = find(n); if (!o) return null; const v = new THREE.Vector3(); o.getWorldPosition(v); return `(${v.x.toFixed(2)}, ${v.y.toFixed(2)}, ${v.z.toFixed(2)})`; };
  console.log('ToeBase L:', wp('J_Bip_L_ToeBase'), 'Foot L:', wp('J_Bip_L_Foot'), 'Head:', wp('J_Bip_C_Head'), 'Chest:', wp('J_Bip_C_Chest'));
  for (const s of [-0.5, 0.55, 1.0]) {
    body.setPose({ ...ZERO, spine: s });
    body.updatePartsOnly();
    console.log(`spine=${s} Chest:`, wp('J_Bip_C_Chest'), 'Head:', wp('J_Bip_C_Head'));
  }
}

console.log('--- tuning variants');
const { solvePoseConstraints } = await import('../src/sim/poseSolve');
const { anchorWorld: aw, partByName: pbn } = await import('../src/sim/ties');
type TieT = import('../src/sim/ties').Tie;
const dist = (parts: BodyPart[], a: string, ta: number, b: string, tb: number) =>
  aw(pbn(parts, a), ta, new THREE.Vector3()).distanceTo(aw(pbn(parts, b), tb, new THREE.Vector3()));
function refine(label: string, pose: Record<string, number>, ties: TieT[]): void {
  const p: Record<string, number> = { ...ZERO, ...pose };
  body.setPose(p); body.updatePartsOnly();
  solvePoseConstraints(body, p, { ties, iterations: 40 });
  body.setPose(p); body.updatePartsOnly();
  const parts = body.parts;
  console.log(`${label}: wrist-wrist ${(dist(parts, 'forearmL', .85, 'forearmR', .85) * 1000).toFixed(0)}mm` +
    ` fMid-torso ${(dist(parts, 'forearmL', .5, 'torso', .8) * 1000).toFixed(0)}mm` +
    ` ankle-torso ${(dist(parts, 'shinL', .9, 'torso', .75) * 1000).toFixed(0)}mm` +
    ` wrist-ankle ${(dist(parts, 'forearmL', .85, 'shinL', .9) * 1000).toFixed(0)}mm` +
    ` pose ${JSON.stringify(Object.fromEntries(Object.entries(p).filter(([, v]) => Math.abs(v) > 0.01)))}`);
}
const T = (id: string, a: string, ta: number, b: string, tb: number, max: number): TieT => ({ id, partA: a, atA: ta, partB: b, atB: tb, maxDistance: max });
refine('TK hand pose only', { shoulderL: -.05, shoulderR: -.05, shoulderL_fwd: -.5, shoulderR_fwd: -.5, elbowL: 2.2, elbowR: 2.2 }, []);
refine('TK + solver', { shoulderL: -.05, shoulderR: -.05, shoulderL_fwd: -.5, shoulderR_fwd: -.5, elbowL: 2.2, elbowR: 2.2 },
  [T('w', 'forearmL', .85, 'forearmR', .85, .09), T('cl', 'forearmL', .5, 'torso', .8, .17), T('cr', 'forearmR', .5, 'torso', .8, .17)]);
refine('ebi hand pose only', { hipL: -2.35, hipR: -2.35, kneeL: 1.4, kneeR: 1.4, spine: .8 }, []);
refine('ebi + solver', { hipL: -2.35, hipR: -2.35, kneeL: 1.4, kneeR: 1.4, spine: .8 },
  [T('al', 'shinL', .9, 'torso', .75, .30), T('ar', 'shinR', .9, 'torso', .75, .30), T('ac', 'shinL', .85, 'shinR', .85, .16)]);
for (const [h, k] of [[0, 2.5], [0.15, 2.5], [-0.25, 2.5]] as const) {
  const p: Record<string, number> = { ...ZERO, hipL: h, kneeL: k };
  body.setPose(p); body.updatePartsOnly();
  console.log(`futomomo hip=${h} knee=${k}: ankle-thighL ${(dist(body.parts, 'shinL', .9, 'thighL', .1) * 1000).toFixed(0)}mm`);
}
for (const e of [1.3, 1.45, 1.6]) {
  const p: Record<string, number> = { ...ZERO, shoulderL: -.05, shoulderR: -.05, shoulderL_fwd: .8, shoulderR_fwd: .8, elbowL: e, elbowR: e };
  body.setPose(p); body.updatePartsOnly();
  console.log(`wrists front elbow=${e}: wrist-wrist ${(dist(body.parts, 'forearmL', .85, 'forearmR', .85) * 1000).toFixed(0)}mm`);
}

console.log('--- TK grid (target: forearm mid BEHIND torso, radial small)');
{
  const { capsuleAxis } = await import('../src/body/selfCollision');
  for (const fwd of [-0.65, -0.5]) for (const elb of [2.0, 2.4]) for (const sh of [-0.1, -0.05]) {
    const p: Record<string, number> = { ...ZERO, shoulderL: sh, shoulderR: sh, shoulderL_fwd: fwd, shoulderR_fwd: fwd, elbowL: elb, elbowR: elb };
    body.setPose(p); body.updatePartsOnly();
    const parts = body.parts;
    const torso = pbn(parts, 'torso');
    const ta = new THREE.Vector3(); const tb = new THREE.Vector3();
    capsuleAxis(torso, ta, tb);
    const pt = aw(pbn(parts, 'forearmL'), 0.5, new THREE.Vector3());
    const ab = tb.clone().sub(ta);
    const t = THREE.MathUtils.clamp(pt.clone().sub(ta).dot(ab) / ab.lengthSq(), 0, 1);
    const closest = ta.clone().add(ab.multiplyScalar(t));
    console.log(`fwd=${fwd} elbow=${elb} sh=${sh}: radial ${(pt.distanceTo(closest) * 1000).toFixed(0)}mm dz ${(pt.z - closest.z).toFixed(2)} wristY ${aw(pbn(parts, 'forearmL'), .85, new THREE.Vector3()).y.toFixed(2)}`);
  }
}

console.log('--- TK with extended shoulder adduction range (test)');
{
  const { JOINT_LIMITS } = await import('../src/body/skinnedBody');
  (JOINT_LIMITS as Record<string, { min: number; max: number }>).shoulderL = { min: -0.55, max: 1.8 };
  (JOINT_LIMITS as Record<string, { min: number; max: number }>).shoulderR = { min: -0.55, max: 1.8 };
  const { capsuleAxis } = await import('../src/body/selfCollision');
  for (const sh of [-0.2, -0.35, -0.5]) {
    const p: Record<string, number> = { ...ZERO, shoulderL: sh, shoulderR: sh, shoulderL_fwd: -0.65, shoulderR_fwd: -0.65, elbowL: 2.4, elbowR: 2.4 };
    body.setPose(p); body.updatePartsOnly();
    const parts = body.parts;
    const torso = pbn(parts, 'torso');
    const ta = new THREE.Vector3(); const tb = new THREE.Vector3();
    capsuleAxis(torso, ta, tb);
    const pt = aw(pbn(parts, 'forearmL'), 0.5, new THREE.Vector3());
    const ab = tb.clone().sub(ta);
    const t = THREE.MathUtils.clamp(pt.clone().sub(ta).dot(ab) / ab.lengthSq(), 0, 1);
    const closest = ta.clone().add(ab.multiplyScalar(t));
    const wrist = aw(pbn(parts, 'forearmL'), .85, new THREE.Vector3());
    console.log(`sh=${sh}: radial ${(pt.distanceTo(closest) * 1000).toFixed(0)}mm dz ${(pt.z - closest.z).toFixed(2)} fMid (${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}, ${pt.z.toFixed(2)}) wrist (${wrist.x.toFixed(2)}, ${wrist.y.toFixed(2)}, ${wrist.z.toFixed(2)})`);
  }
}

console.log('--- ZYX retune grids (wrists-front + TK with rot)');
{
  const { detectSelfCollisions } = await import('../src/body/selfCollision');
  const grid = (label: string, pose: Record<string, number>) => {
    body.setPose({ ...ZERO, ...pose });
    body.updatePartsOnly();
    const parts = body.parts;
    const g = (name: string, t: number) => anchorWorld(partByName(parts, name), t, new THREE.Vector3());
    const wristL = g('forearmL', 0.85); const wristR = g('forearmR', 0.85);
    const fMidL = g('forearmL', 0.5); const torso05 = g('torso', 0.5);
    const hits = detectSelfCollisions(parts);
    const worst = hits.length ? Math.max(...hits.map((h) => h.depth)) : 0;
    console.log(
      `${label.padEnd(46)} wristDist ${mm(wristL.distanceTo(wristR))}mm fMid radial ${mm(Math.hypot(fMidL.x - torso05.x, fMidL.z - torso05.z))}mm dz ${(fMidL.z - torso05.z).toFixed(2)} sc worst ${mm(worst)}mm`,
    );
  };
  for (const [sh, fw, el] of [[-0.2, 0.5, 2.0], [-0.3, 0.6, 2.2], [-0.4, 0.7, 2.4], [-0.2, 0.7, 2.4], [-0.3, 0.45, 2.2], [-0.1, 0.6, 2.2], [-0.3, 0.6, 2.6], [0, 0.5, 2.2]] as const) {
    grid(`front sh=${sh} fwd=${fw} elbow=${el}`, { shoulderL: sh, shoulderR: sh, shoulderL_fwd: fw, shoulderR_fwd: fw, elbowL: el, elbowR: el });
  }
  for (const [fw, el, rot] of [[-0.65, 2.4, 0], [-0.65, 2.4, 0.4], [-0.65, 2.4, 0.7], [-0.65, 2.2, 0.5], [-0.5, 2.4, 0.5], [-0.8, 2.4, 0.5], [-0.65, 2.6, 0.4], [-0.5, 2.2, 0.3]] as const) {
    grid(`TK fwd=${fw} elbow=${el} rot=${rot}`, { shoulderL: -0.1, shoulderR: -0.1, shoulderL_fwd: fw, shoulderR_fwd: fw, elbowL: el, elbowR: el, shoulderL_rot: rot, shoulderR_rot: rot });
  }
}

console.log('--- ZYX retune grids 2 (front +rot, TK variants)');
{
  const { detectSelfCollisions } = await import('../src/body/selfCollision');
  const grid = (label: string, pose: Record<string, number>) => {
    body.setPose({ ...ZERO, ...pose });
    body.updatePartsOnly();
    const parts = body.parts;
    const g = (name: string, t: number) => anchorWorld(partByName(parts, name), t, new THREE.Vector3());
    const wristL = g('forearmL', 0.85); const wristR = g('forearmR', 0.85);
    const fMidL = g('forearmL', 0.5); const torso05 = g('torso', 0.5);
    const hits = detectSelfCollisions(parts);
    const worst = hits.length ? Math.max(...hits.map((h) => h.depth)) : 0;
    console.log(
      `${label.padEnd(46)} wristDist ${mm(wristL.distanceTo(wristR))}mm fMid radial ${mm(Math.hypot(fMidL.x - torso05.x, fMidL.z - torso05.z))}mm dz ${(fMidL.z - torso05.z).toFixed(2)} sc worst ${mm(worst)}mm`,
    );
  };
  for (const [sh, fw, el, rot] of [[-0.2, 0.5, 1.8, 0.6], [-0.2, 0.5, 1.6, 0.8], [-0.3, 0.6, 1.8, 0.7], [-0.1, 0.4, 1.7, 0.7], [-0.2, 0.35, 1.5, 0.9], [-0.2, 0.5, 2.0, 0.5], [-0.35, 0.55, 1.9, 0.8]] as const) {
    grid(`front sh=${sh} fwd=${fw} el=${el} rot=${rot}`, { shoulderL: sh, shoulderR: sh, shoulderL_fwd: fw, shoulderR_fwd: fw, elbowL: el, elbowR: el, shoulderL_rot: rot, shoulderR_rot: rot });
  }
  for (const [sh, fw, el, rot] of [[0.15, -0.65, 2.4, 0.35], [0.1, -0.5, 2.2, 0.3], [0.2, -0.8, 2.4, 0.3], [0, -0.65, 2.4, 0.3], [0.1, -0.65, 2.6, 0.35]] as const) {
    grid(`TK sh=${sh} fwd=${fw} el=${el} rot=${rot}`, { shoulderL: sh, shoulderR: sh, shoulderL_fwd: fw, shoulderR_fwd: fw, elbowL: el, elbowR: el, shoulderL_rot: rot, shoulderR_rot: rot });
  }
}
