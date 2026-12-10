// @ts-nocheck -- headless measurement tool; runs under tsx, verified by execution.
/**
 * Chest jiggle on the REAL VRM soft-tissue map (regression for the
 * 2026-12-10 "whole body jiggles except the chest" report).
 *
 * Root cause it guards: the bust surface is dominated by VRoid's secondary
 * breast bones (J_Sec_L/R_Bust1), which originally matched no branch of the
 * anatomical softness map in vrmSubdiv.ts and fell through to softness = 0 —
 * hard-pinned to the rest surface while belly/glutes jiggled around them.
 * The older poe:soft-tissue tool only exercises the PROCEDURAL torso, whose
 * bust zoning is explicit, so it could never see this.
 *
 * Checks (region stats over world-posed front/back surfaces):
 *  1. Bust-front pinning share and mean softness are in the lively range.
 *  2. Under the panel's jiggle-button impulse, the bust region's mean
 *     displacement response is at least the belly's (it was 0.14mm vs
 *     0.33mm before the fix; the bust should now lead, not trail).
 * Run: npm run poe:chest-jiggle
 */
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';
import { buildSubdividedVrmSkin } from '../src/body/vrmSubdiv';
import { SoftTissueSim } from '../src/sim/softTissue';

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

let passed = true;
function check(name: string, ok: boolean, detail: string): void {
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}: ${detail}`);
  if (!ok) passed = false;
}

const raw = readFileSync(new URL('../public/models/fem_vroid.vrm', import.meta.url));
const gltf = await new GLTFLoader().parseAsync(stripTextures(raw), '');
const root = gltf.scene;
root.rotation.y = Math.PI;
root.updateMatrixWorld(true);
let best: THREE.SkinnedMesh | null = null; let bestCount = -1;
root.traverse((obj) => { const sm = obj as THREE.SkinnedMesh; if (sm.isSkinnedMesh) { const n = sm.geometry.getAttribute('position')?.count ?? 0; if (n > bestCount) { bestCount = n; best = sm; } } });
const Ctor = SkinnedBody as unknown as new (r: THREE.Group, m: THREE.SkinnedMesh) => SkinnedBody;
const body = new Ctor(root, best!);
const ZERO: Record<string, number> = { shoulderL: 0, shoulderL_fwd: 0, elbowL: 0, shoulderR: 0, shoulderR_fwd: 0, elbowR: 0, shoulderL_rot: 0, elbowL_rot: 0, shoulderR_rot: 0, elbowR_rot: 0, hipL_rot: 0, hipR_rot: 0, hipL: 0, kneeL: 0, hipR: 0, kneeR: 0, spine: 0, hipL_abd: 0, hipR_abd: 0 };
body.setPose({ ...ZERO }); body.update();
const sub = buildSubdividedVrmSkin(body.skinMesh);
const data = sub.data;
const N = data.restPositions.length / 3;
const posedPos = new Float32Array(N * 3), posedNorm = new Float32Array(N * 3);
sub.skinToWorld(posedPos, posedNorm);

const inBust = (i: number) => { const y = posedPos[i*3+1], nz = posedNorm[i*3+2], x = posedPos[i*3]; return y > 1.16 && y < 1.36 && nz > 0.55 && Math.abs(x) > 0.03 && Math.abs(x) < 0.16; };
const inBelly = (i: number) => { const y = posedPos[i*3+1], nz = posedNorm[i*3+2]; return y > 0.98 && y < 1.14 && nz > 0.55; };
const bust: number[] = [], belly: number[] = [];
for (let i = 0; i < N; i++) { if (inBust(i)) bust.push(i); if (inBelly(i)) belly.push(i); }

const bustPinned = bust.filter((i) => data.softness[i] <= 0.01).length / Math.max(1, bust.length);
const bustMeanSoft = bust.reduce((s, i) => s + data.softness[i], 0) / Math.max(1, bust.length);
check('Bust softness map', bustPinned < 0.25 && bustMeanSoft > 0.4,
  `bust verts=${bust.length} pinned=${(bustPinned * 100).toFixed(0)}% meanSoft=${bustMeanSoft.toFixed(3)} (pre-fix: 61% pinned, 0.134)`);

const sim = new SoftTissueSim(data, posedPos, posedNorm);
for (let f = 0; f < 60; f++) sim.step(1 / 60);
sim.applyImpulse(0.45, -0.32, 0.38); // the panel jiggle button's impulse
function meanResponse(idxs: number[]): number {
  let acc = 0; const frames = 150;
  for (let f = 0; f < frames; f++) {
    sim.step(1 / 60);
    let sum = 0;
    for (const i of idxs) sum += Math.hypot(sim.renderMesh.positions[i*3]-posedPos[i*3], sim.renderMesh.positions[i*3+1]-posedPos[i*3+1], sim.renderMesh.positions[i*3+2]-posedPos[i*3+2]);
    acc += sum / Math.max(1, idxs.length);
  }
  return acc / frames;
}
const bustResp = meanResponse(bust);
sim.reset();
for (let f = 0; f < 60; f++) sim.step(1 / 60);
sim.applyImpulse(0.45, -0.32, 0.38);
const bellyResp = meanResponse(belly);
check('Bust impulse response', bustResp > 0.0005 && bustResp >= bellyResp,
  `bust mean disp=${(bustResp * 1000).toFixed(2)}mm vs belly=${(bellyResp * 1000).toFixed(2)}mm (pre-fix bust: 0.14mm)`);

if (!passed) throw new Error('One or more chest-jiggle checks failed.');
console.log('\nAll chest-jiggle checks passed.');
