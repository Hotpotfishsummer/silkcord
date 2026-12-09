// @ts-nocheck -- headless reproduction tool; runs under tsx, verified by execution.
/**
 * Knot explosion reproduction on the REAL VRM body through the app path
 * (mesh collider, app options: friction 0.75, tightness 0.9, skinSoftness
 * 0.7, bindAnchors on, pinEnds on). Potfish reported 2026-12-08 evening
 * that on the preview a knot "popped open and scattered" after a click.
 * Phases: A) build helix+hitch2 on forearmL at the app's initial pose and
 * settle; B) slew the elbow into deep flexion (a drag/click proxy) and
 * hold; C) fresh build AT the flexed pose (selecting the knot after
 * posing). Pass criteria per phase: the knot ends locked, no single step
 * moves a core particle by 10mm or more (the pop signature was 23mm),
 * and the core bounding radius stays within [0.7x, 1.4x] of spawn (the
 * unanchored core used to migrate ~2cm and shrink 37mm -> 29mm).
 * Root cause found 2026-12-09: pair constraints hold the knot's internal
 * topology but not its position. With core particles excluded from bind
 * anchors, gravity + the 10% cinch dragged the core ~2cm down the
 * tapered part once the forming guide released, and the release itself
 * discharged in 1-2 steps (worst core step 23.1mm — the visible pop).
 * Fix: core particles are bind-anchored like the rest of the wrap
 * (except buried tuck particles), and for 20 steps after the guide
 * releases each core particle's per-substep travel is clamped to
 * 0.3mm — gated on bind anchors, because with anchors off (poe:knots)
 * the core's ballistic seating is the knot's intrinsic mechanics and
 * rate-limiting it wrecked extraction resistance (0.4mm -> 14.5mm
 * loosening). A partial-strength guide fade was also tried and
 * rejected for the same reason (guide and pairs fight at half
 * strength; loosening 0.4mm -> 10mm+).
 * Run: npm run poe:knot-app
 */
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';
import { Rope } from '../src/sim/rope';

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
  if (!best) throw new Error('no skinned mesh');
  return new SkinnedBody(root, best);
}

const KEYS = [
  'shoulderL', 'shoulderL_fwd', 'elbowL', 'shoulderL_rot', 'elbowL_rot',
  'shoulderR', 'shoulderR_fwd', 'elbowR', 'shoulderR_rot', 'elbowR_rot',
  'hipL', 'hipL_abd', 'kneeL', 'hipL_rot', 'hipR', 'hipR_abd', 'kneeR', 'hipR_rot', 'spine',
];
const zeroPose = () => Object.fromEntries(KEYS.map((k) => [k, 0]));

function coreStats(rope: Rope, prev: Float32Array | null) {
  const rep = rope.knotReport();
  if (!rep) return { rep: null, maxStepMm: 0, coreRadiusMm: 0 };
  const pos = rope.positions();
  let maxStep = 0;
  if (prev) {
    for (let i = rep.coreStart; i < rep.coreEnd; i++) {
      const d = Math.hypot(pos[i * 3] - prev[i * 3], pos[i * 3 + 1] - prev[i * 3 + 1], pos[i * 3 + 2] - prev[i * 3 + 2]);
      if (d > maxStep) maxStep = d;
    }
  }
  let cx = 0, cy = 0, cz = 0;
  const m = rep.coreEnd - rep.coreStart;
  for (let i = rep.coreStart; i < rep.coreEnd; i++) { cx += pos[i * 3]; cy += pos[i * 3 + 1]; cz += pos[i * 3 + 2]; }
  cx /= m; cy /= m; cz /= m;
  let r = 0;
  for (let i = rep.coreStart; i < rep.coreEnd; i++) {
    const d = Math.hypot(pos[i * 3] - cx, pos[i * 3 + 1] - cy, pos[i * 3 + 2] - cz);
    if (d > r) r = d;
  }
  return { rep, maxStepMm: maxStep * 1000, coreRadiusMm: r * 1000 };
}

function buildRope(body: SkinnedBody, kind: string) {
  return new Rope(body.collider, body.parts, {
    pattern: 'helix', knot: kind, part: 'forearmL', turns: 3, from: 0.2, to: 0.8, interference: 0.002,
  }, {
    radius: 0.005, segmentLength: 0.01, friction: 0.75, skinCompliance: 0.7e-4,
    tightness: 0.9, cinchDuration: 0.6, particleMass: 0.002, bindAnchors: true,
  });
}

const body = await loadBody();
const phaseResults: { name: string; ok: boolean }[] = [];
function judge(name: string, st: { rep: any }, worstStep: number, spawnRadius: number, finalRadius: number) {
  const ok =
    st.rep !== null &&
    st.rep.state === 'locked' &&
    worstStep < 10 &&
    finalRadius > spawnRadius * 0.7 &&
    finalRadius < spawnRadius * 1.4;
  phaseResults.push({ name, ok });
  console.log(`${name}: ${ok ? 'PASS' : 'FAIL'} (worstStep=${worstStep.toFixed(1)}mm, coreR ${spawnRadius.toFixed(0)} -> ${finalRadius.toFixed(0)}mm)`);
}

// ---- Phase A+B: build at initial pose, settle, then slew elbow (drag proxy)
{
  const pose = { ...zeroPose(), elbowL: 0.45 };
  body.setPose(pose);
  body.update();
  const rope = buildRope(body, 'hitch2');
  let prev: Float32Array | null = null;
  let spawnRadius = 0;
  let worstStep = 0;
  let explodedAt = -1;
  let lastSt: any = null;
  for (let s = 0; s < 240; s++) {
    rope.step(1 / 60);
    const st = coreStats(rope, prev);
    lastSt = st;
    prev = Float32Array.from(rope.positions());
    if (s === 0) spawnRadius = st.coreRadiusMm;
    if (st.maxStepMm > worstStep) worstStep = st.maxStepMm;
    if (explodedAt < 0 && (st.maxStepMm > 20 || st.coreRadiusMm > spawnRadius * 3)) explodedAt = s;
    if (s % 60 === 59) {
      console.log(`A settle step ${s + 1}: state=${st.rep.state} latched=${st.rep.latchedLocking}/${st.rep.lockingPairs} slip=${st.rep.maxSlipMm}mm coreR=${st.coreRadiusMm.toFixed(0)}mm worstStep=${worstStep.toFixed(1)}mm`);
    }
  }
  console.log(`A: spawnCoreR=${spawnRadius.toFixed(0)}mm explodedAt=${explodedAt}`);
  judge('A settle', lastSt, worstStep, spawnRadius, lastSt.coreRadiusMm);
  // Slew elbow 0.45 -> 1.6 at 2 rad/s like the app.
  let cur = 0.45;
  prev = null;
  worstStep = 0;
  explodedAt = -1;
  for (let s = 0; s < 200; s++) {
    cur = Math.min(1.6, cur + (2 / 60));
    body.setPose({ ...zeroPose(), elbowL: cur });
    body.update();
    rope.step(1 / 60);
    const st = coreStats(rope, prev);
    lastSt = st;
    prev = Float32Array.from(rope.positions());
    if (st.maxStepMm > worstStep) worstStep = st.maxStepMm;
    if (explodedAt < 0 && (st.maxStepMm > 20 || st.coreRadiusMm > spawnRadius * 3)) explodedAt = s;
    if (s % 50 === 49) {
      console.log(`B slew step ${s + 1} (elbow=${cur.toFixed(2)}): state=${st.rep.state} latched=${st.rep.latchedLocking}/${st.rep.lockingPairs} slip=${st.rep.maxSlipMm}mm coreR=${st.coreRadiusMm.toFixed(0)}mm worstStep=${worstStep.toFixed(1)}mm`);
    }
  }
  console.log(`B: explodedAt=${explodedAt}`);
  judge('B slew', lastSt, worstStep, spawnRadius, lastSt.coreRadiusMm);
}

// ---- Phase C: build AT the flexed pose (knot selected after posing)
{
  body.setPose({ ...zeroPose(), elbowL: 1.6 });
  body.update();
  const rope = buildRope(body, 'hitch2');
  let prev: Float32Array | null = null;
  let spawnRadius = 0;
  let worstStep = 0;
  let explodedAt = -1;
  let lastSt: any = null;
  for (let s = 0; s < 240; s++) {
    rope.step(1 / 60);
    const st = coreStats(rope, prev);
    lastSt = st;
    prev = Float32Array.from(rope.positions());
    if (s === 0) spawnRadius = st.coreRadiusMm;
    if (st.maxStepMm > worstStep) worstStep = st.maxStepMm;
    if (explodedAt < 0 && (st.maxStepMm > 20 || st.coreRadiusMm > spawnRadius * 3)) explodedAt = s;
    if (s % 60 === 59) {
      console.log(`C flexed-build step ${s + 1}: state=${st.rep.state} latched=${st.rep.latchedLocking}/${st.rep.lockingPairs} slip=${st.rep.maxSlipMm}mm coreR=${st.coreRadiusMm.toFixed(0)}mm worstStep=${worstStep.toFixed(1)}mm`);
    }
  }
  console.log(`C: spawnCoreR=${spawnRadius.toFixed(0)}mm explodedAt=${explodedAt}`);
  judge('C flexed-build', lastSt, worstStep, spawnRadius, lastSt.coreRadiusMm);
}

const allOk = phaseResults.every((r) => r.ok);
console.log(allOk ? 'knot-app checks passed' : 'knot-app checks FAILED');
process.exit(allOk ? 0 : 1);
