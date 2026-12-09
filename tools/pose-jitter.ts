// @ts-nocheck -- headless diagnosis/verification tool; runs under tsx, verified by execution.
/**
 * Pose-jitter diagnosis + verification: replicates the app's per-step pose
 * pipeline on the real VRM rig for poses whose commanded target is
 * infeasible (cinched ties, self-collision pressure) — the poses where the
 * limbs used to tremble — and measures steady-state per-key oscillation
 * over the last 4 simulated seconds.
 *
 * Root cause (found with this tool): slew re-attacked the infeasible
 * target at full rate every step while the projection (early-exit /
 * iteration-capped, path-dependent endpoint) pushed back to a scattered
 * endpoint — a limit cycle at step rate, up to ~1deg on the spine in the
 * ebi scenario. Fix: the app slews toward a pre-projected FEASIBLE target
 * (recomputed on target/tie changes, throttled), keeps a light safety
 * projection per step, and the slew hold creeps keys the projection had
 * to push back.
 *
 * Run: npm run poe:pose-jitter
 */
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { JOINT_LIMITS, SkinnedBody } from '../src/body/skinnedBody';
import { createSlewHold, slewPose } from '../src/sim/pose';
import { solvePoseConstraints } from '../src/sim/poseSolve';
import { ebiTies, hogtieTies, takatekoteTies } from '../src/sim/ties';

function stripTextures(glb) {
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
  return out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength);
}

const KEYS = ['spine','shoulderL','shoulderL_fwd','shoulderL_rot','elbowL','elbowL_rot','shoulderR','shoulderR_fwd','shoulderR_rot','elbowR','elbowR_rot','hipL','hipL_abd','hipL_rot','kneeL','hipR','hipR_abd','hipR_rot','kneeR'];
const zero = () => Object.fromEntries(KEYS.map((k) => [k, 0]));

const raw = readFileSync(new URL('../public/models/fem_vroid.vrm', import.meta.url));
const gltf = await new GLTFLoader().parseAsync(stripTextures(raw), '');
const root = gltf.scene;
root.rotation.y = Math.PI;
root.updateMatrixWorld(true);
let bodySkin = null;
root.traverse((obj) => { if (obj.isSkinnedMesh && obj.name.includes('Body_00_SKIN')) bodySkin = obj; });
if (!bodySkin) { let best = -1; root.traverse((obj) => { if (obj.isSkinnedMesh) { const c = obj.geometry?.attributes?.position?.count ?? 0; if (c > best) { best = c; bodySkin = obj; } } }); }
const body = new SkinnedBody(root, bodySkin);

/** mode: 'old' = slew to raw target + 5-iter projection (the trembling loop);
 *  'app' = the current app loop (feasible target + safety projection + slew hold). */
function runScenario(name, tiePose, makeTies, targetPose, mode) {
  body.setPose({ ...zero(), ...tiePose });
  body.updatePartsOnly();
  const ties = makeTies ? makeTies(body.parts) : [];
  const target = { ...zero(), ...targetPose };
  const applied = { ...zero(), ...tiePose };
  const hold = createSlewHold();
  let feasibleTarget = { ...target };
  let feasibleSig = '';
  let lastFeasibleStep = -100;
  const history = [];
  for (let step = 0; step < 600; step++) {
    if (mode === 'app') {
      const sig = ties.map((t) => t.id).join(',') + '|' + KEYS.map((k) => target[k].toFixed(4)).join(',');
      if (sig !== feasibleSig && step - lastFeasibleStep >= 5) {
        feasibleTarget = { ...target };
        solvePoseConstraints(body, feasibleTarget, { ties, iterations: 30, tolerance: 0.0008, limits: JOINT_LIMITS });
        feasibleSig = sig;
        lastFeasibleStep = step;
      }
      slewPose(applied, feasibleTarget, 2 / 60, hold.scales(feasibleTarget));
      const slewed = { ...applied };
      solvePoseConstraints(body, applied, { ties, iterations: 5, limits: JOINT_LIMITS });
      hold.observe(slewed, applied, feasibleTarget);
    } else {
      slewPose(applied, target, 2 / 60);
      solvePoseConstraints(body, applied, { ties, iterations: 5 });
    }
    body.setPose(applied);
    body.updatePartsOnly();
    if (step >= 360) history.push({ ...applied });
  }
  const report = [];
  let maxAmp = 0;
  for (const k of KEYS) {
    let mn = Infinity, mx = -Infinity, alt = 0, prevD = 0;
    for (let i = 0; i < history.length; i++) {
      const v = history[i][k];
      mn = Math.min(mn, v); mx = Math.max(mx, v);
      if (i > 0) {
        const d = v - history[i - 1][k];
        if (d !== 0 && prevD !== 0 && Math.sign(d) !== Math.sign(prevD)) alt++;
        if (d !== 0) prevD = d;
      }
    }
    const amp = mx - mn;
    maxAmp = Math.max(maxAmp, amp);
    if (amp > 0.001) report.push(`${k}: amp ${(amp * 57.3).toFixed(2)}deg alt ${alt}`);
  }
  console.log(`${name}: ${report.length ? report.join(' | ') : 'stable (all keys < 0.06deg)'}`);
  return maxAmp;
}

const ARMS_AT_SIDES = { shoulderL: 0, shoulderR: 0, shoulderL_fwd: 0, shoulderR_fwd: 0, elbowL: 0.15, elbowR: 0.15 };
const HOGTIE_POSE = {
  shoulderL: 0, shoulderR: 0, shoulderL_fwd: -0.5, shoulderR_fwd: -0.5,
  shoulderL_rot: 0.3, shoulderR_rot: 0.3, elbowL: 2.0, elbowR: 2.0,
  hipL: 0.25, hipR: 0.25, kneeL: 2.0, kneeR: 2.0,
};
const EBI_POSE = { ...ARMS_AT_SIDES, hipL: -2.05, hipR: -2.05, kneeL: 1.7, kneeR: 1.7, spine: 0.8 };
const TK_POSE = {
  shoulderL: 0, shoulderR: 0, shoulderL_fwd: -0.65, shoulderR_fwd: -0.65,
  shoulderL_rot: 0.3, shoulderR_rot: 0.3, elbowL: 2.4, elbowR: 2.4,
};

const SCENARIOS = [
  ['control', {}, null, { shoulderL: 0.6, elbowL: 1.0, hipL: -0.5, kneeL: 0.8 }],
  ['arm-press', {}, null, {
    shoulderL: -0.55, shoulderR: -0.55, shoulderL_fwd: 0.9, shoulderR_fwd: 0.9,
    shoulderL_rot: 0.5, shoulderR_rot: 0.5, elbowL: 2.3, elbowR: 2.3,
  }],
  ['hogtie+pull', HOGTIE_POSE, (p) => hogtieTies(p, 0.9), { ...HOGTIE_POSE, kneeL: 1.1, kneeR: 1.1 }],
  ['ebi+deepen', EBI_POSE, (p) => ebiTies(p, 0.7), { ...EBI_POSE, spine: 1.1 }],
  ['ebi plain (cinch refight)', EBI_POSE, (p) => ebiTies(p, 0.7), { ...EBI_POSE }],
  ['takatekote+straighten', TK_POSE, (p) => takatekoteTies(p, 1), { ...TK_POSE, elbowL: 2.62, elbowR: 2.62 }],
];

console.log('--- OLD loop (diagnosis baseline) ---');
for (const [name, tiePose, makeTies, target] of SCENARIOS) {
  runScenario(`OLD ${name}`, tiePose, makeTies, target, 'old');
}
console.log('--- APP loop (feasible target + safety projection + slew hold) ---');
let worstAmp = 0;
for (const [name, tiePose, makeTies, target] of SCENARIOS) {
  worstAmp = Math.max(worstAmp, runScenario(`APP ${name}`, tiePose, makeTies, target, 'app'));
}
const ok = worstAmp <= 0.0025;
console.log(`APP loop worst key amplitude: ${(worstAmp * 57.3).toFixed(3)}deg -> ${ok ? 'pose-jitter checks passed' : 'STILL JITTERING'}`);
process.exit(ok ? 0 : 1);
