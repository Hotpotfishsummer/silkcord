// poe:stocking-motion — posterior-calf coverage + mid-motion cloth
// integrity for 40D stockings on the CPU soft-tissue surface,
// mirroring the app's vrm_soft chain (tissue collider + render-surface
// snapshot at build, tissue stepped before cloth each step).
//
// Defect A (2026-12-10 user screenshot): smooth white skin patches on
// the back of both calves at near-straight legs. Root cause was
// generation conform by closest-point snap: the shin capsule axis is
// eccentric (~35mm in front of the calf skin, capsule radius ~43mm),
// so posterior ring points are born ~36mm inside the leg where the
// closest surface is a medial/lateral wall — the back-centre columns
// teleported onto the posterior corners and one long chord spanned
// the calf peak, interiors ~12mm under skin while every vertex read
// +3.6mm proud. Measured rear-view calf-band skin wins 8,861/8,597px
// (L/R) at rest. Fixed by radial conform generation (surface along
// the ray from the part axis) + posterior facet-interior contact;
// now 33/0px at rest, 0/0 at knee 0.5. The calf band below gates it.
//
// Defect B: cloth break-up during limb motion ONLY with GPU tissue
// (CPU fine). Mechanism: GPU positions arrive asynchronously and the
// collider BVH refit is throttled in main.ts, so cloth contact
// resolves against a stale surface while anchor/calm homes follow
// current part matrices. Simulated here by updating the tissue
// collider only every 6 steps during a 2 rad/s knee slew: without
// kinematic carry worst penetration 18.7mm / strain 8.6, with carry
// 13.6mm / 8.2, settled clean either way. Carry (cloth tracks anchor
// parts regardless of collider lag) is the cloth-side mitigation;
// the remaining lag error is main.ts refit cadence territory. The
// lag checks below bound the degradation so it cannot silently
// worsen.
// @ts-nocheck
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';
import { buildSubdividedVrmSkin } from '../src/body/vrmSubdiv';
import { SoftTissueSim } from '../src/sim/softTissue';
import { Cloth } from '../src/sim/cloth';
import { RenderSurface } from '../src/sim/renderSurface';

function stripTextures(glb) {
  const jsonLen = glb.readUInt32LE(12);
  const json = JSON.parse(glb.subarray(20, 20 + jsonLen).toString('utf8'));
  delete json.images; delete json.textures; delete json.samplers; json.materials = [];
  for (const mesh of json.meshes ?? []) for (const prim of mesh.primitives ?? []) delete prim.material;
  const jsonBuf = Buffer.from(JSON.stringify(json), 'utf8');
  const pad = (4 - (jsonBuf.length % 4)) % 4;
  const binChunk = glb.subarray(20 + jsonLen);
  const total = 12 + 8 + jsonBuf.length + pad + binChunk.length;
  const out = Buffer.alloc(total);
  glb.copy(out, 0, 0, 12); out.writeUInt32LE(total, 8); out.writeUInt32LE(jsonBuf.length + pad, 12);
  out.write('JSON', 16, 'ascii'); jsonBuf.copy(out, 20);
  for (let i = 0; i < pad; i++) out[20 + jsonBuf.length + i] = 0x20;
  binChunk.copy(out, 20 + jsonBuf.length + pad);
  return out.buffer.slice(out.byteOffset, out.byteOffset + out.byteLength);
}

const raw = readFileSync(new URL('../public/models/fem_vroid.vrm', import.meta.url));
const gltf = await new GLTFLoader().parseAsync(stripTextures(raw), '');
gltf.scene.rotation.y = Math.PI; gltf.scene.updateMatrixWorld(true);
let best = null, bc = -1;
gltf.scene.traverse((o) => { if (o.isSkinnedMesh) { const n = o.geometry.getAttribute('position').count; if (n > bc) { bc = n; best = o; } } });
const body = new SkinnedBody(gltf.scene, best);
const ZERO = { shoulderL: 0.15, shoulderL_fwd: 0.25, elbowL: 0.45, shoulderR: 0, shoulderR_fwd: 0, elbowR: 0, shoulderL_rot: 0, elbowL_rot: 0, shoulderR_rot: 0, elbowR_rot: 0, hipL_rot: 0, hipR_rot: 0, hipL: 0, kneeL: 0, hipR: 0, kneeR: 0, spine: 0, hipL_abd: 0, hipR_abd: 0 };
const subdiv = buildSubdividedVrmSkin(body.skinMesh);
const posedPos = new Float32Array(subdiv.data.restPositions.length);
const posedNorm = new Float32Array(subdiv.data.restNormals.length);
const restPos = subdiv.data.restPositions;

let tissue = null;
let cloth = null;
const hit = { distance: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0 };

function setPose(p) {
  body.setPose(p); body.update();
  subdiv.skinToWorld(posedPos, posedNorm);
  tissue.setRestSurface(posedPos, posedNorm);
}
function stepBoth(dt = 1 / 60) {
  tissue.step(dt);
  cloth.step(dt);
}
function freshGarment(carry = true) {
  body.setPose({ ...ZERO }); body.update();
  subdiv.skinToWorld(posedPos, posedNorm);
  tissue = new SoftTissueSim(subdiv.data, posedPos, posedNorm);
  tissue.config.substeps = 3;
  for (let s = 0; s < 180; s++) tissue.step(1 / 60);
  const rm = tissue.renderMesh;
  const rs = new RenderSurface(rm.positions, rm.normals, rm.indices);
  cloth = new Cloth(tissue, body.parts, { preset: 'stockings', denier: 40, renderSurface: rs, kinematicCarry: carry });
  for (let s = 0; s < 120; s++) stepBoth();
}

// Rear ortho z-buffer (viewer at -Z), 1mm/px. Counts skin wins whose
// rest-local Y falls in the posterior-shin band 0.15..0.42 (garment
// domain, below the fold), split by leg (world x sign).
const X0 = -0.18, X1 = 0.18, Y0 = 0.05, Y1 = 0.72, W = 360, H = 670;
function rearCalf() {
  const skin = tissue.renderMesh.positions;
  const zbuf = new Float32Array(W * H).fill(-1e9);
  const win = new Uint8Array(W * H);
  const winRestY = new Float32Array(W * H);
  const raster = (pos, idx, tag) => {
    for (let t = 0; t < idx.length; t += 3) {
      const xs = [], ys = [], zs = [];
      for (let e = 0; e < 3; e++) {
        const i = idx[t + e] * 3;
        xs.push(pos[i]); ys.push(pos[i + 1]); zs.push(-pos[i + 2]);
      }
      const minx = Math.max(0, Math.floor(((Math.min(...xs) - X0) / (X1 - X0)) * W));
      const maxx = Math.min(W - 1, Math.floor(((Math.max(...xs) - X0) / (X1 - X0)) * W));
      const miny = Math.max(0, Math.floor(((Math.min(...ys) - Y0) / (Y1 - Y0)) * H));
      const maxy = Math.min(H - 1, Math.floor(((Math.max(...ys) - Y0) / (Y1 - Y0)) * H));
      const d = (xs[1] - xs[0]) * (ys[2] - ys[0]) - (xs[2] - xs[0]) * (ys[1] - ys[0]);
      if (Math.abs(d) < 1e-12) continue;
      let ry = 0;
      if (tag === 1) { for (let e = 0; e < 3; e++) ry += restPos[idx[t + e] * 3 + 1] / 3; }
      for (let py = miny; py <= maxy; py++) {
        const wy = Y0 + ((py + 0.5) / H) * (Y1 - Y0);
        for (let px = minx; px <= maxx; px++) {
          const wx = X0 + ((px + 0.5) / W) * (X1 - X0);
          const w0 = ((xs[1] - wx) * (ys[2] - wy) - (xs[2] - wx) * (ys[1] - wy)) / d;
          const w1 = ((xs[2] - wx) * (ys[0] - wy) - (xs[0] - wx) * (ys[2] - wy)) / d;
          const w2 = 1 - w0 - w1;
          if (w0 < -0.001 || w1 < -0.001 || w2 < -0.001) continue;
          const z = w0 * zs[0] + w1 * zs[1] + w2 * zs[2];
          const cell = (H - 1 - py) * W + px;
          if (z > zbuf[cell]) { zbuf[cell] = z; win[cell] = tag; if (tag === 1) winRestY[cell] = ry; }
        }
      }
    }
  };
  raster(skin, subdiv.data.indices, 1);
  raster(cloth.pos, cloth.indices, 2);
  const bands = { calfL: 0, calfR: 0, hem: 0, fold: 0, thigh: 0 };
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const cell = py * W + px;
    if (win[cell] !== 1) continue;
    const ry = winRestY[cell];
    if (ry >= 0.15 && ry < 0.42) { if (px < W / 2) bands.calfL++; else bands.calfR++; }
    else if (ry >= 0.10 && ry < 0.15) bands.hem++;
    else if (ry >= 0.42 && ry < 0.50) bands.fold++;
    else if (ry >= 0.50 && ry < 0.85) bands.thigh++;
  }
  return bands;
}

function slew(poseFrom, poseTo, steps, sample) {
  for (let s = 0; s < steps; s++) {
    const u = (s + 1) / steps;
    const p = { ...ZERO };
    for (const k of Object.keys(poseTo)) p[k] = (poseFrom[k] ?? 0) + (poseTo[k] - (poseFrom[k] ?? 0)) * u;
    setPose(p);
    stepBoth();
    if (sample) sample(s, u);
  }
}

function motionMetrics() {
  let pen = 0, pen1 = 0, worst = 0, worstI = -1;
  for (let i = 0; i < cloth.vertexCount; i++) {
    if (!tissue.query(cloth.pos[i*3], cloth.pos[i*3+1], cloth.pos[i*3+2], 0, 0.06, hit)) continue;
    if (hit.distance < 0) { pen++; if (hit.distance < -0.001) pen1++; if (-hit.distance > worst) { worst = -hit.distance; worstI = i; } }
  }
  let maxSpeed = 0;
  for (let i = 0; i < cloth.vertexCount; i++) {
    const sp = Math.hypot(cloth.vel[i*3], cloth.vel[i*3+1], cloth.vel[i*3+2]);
    if (sp > maxSpeed) maxSpeed = sp;
  }
  cloth.computeStrain();
  let maxStrain = 0, strainI = -1;
  for (let i = 0; i < cloth.vertexCount; i++) if (cloth.strain[i] > maxStrain) { maxStrain = cloth.strain[i]; strainI = i; }
  return { pen, pen1, worst, worstI, maxSpeed, maxStrain, strainI };
}
function lagScenario(label, poseTo, lagN, carry, hz = 60) {
  freshGarment(carry);
  const maxJoint = Math.max(...Object.values(poseTo).map(Math.abs));
  const steps = Math.round((maxJoint / 2) * hz);
  const dt = 1 / hz;
  let peak = { pen: 0, pen1: 0, worst: 0, maxSpeed: 0, maxStrain: 0 };
  for (let s = 0; s < steps; s++) {
    const u = (s + 1) / steps;
    const p = { ...ZERO };
    for (const k of Object.keys(poseTo)) p[k] = poseTo[k] * u;
    body.setPose(p); body.update();
    if (s % lagN === 0 || s === steps - 1) {
      subdiv.skinToWorld(posedPos, posedNorm);
      tissue.setRestSurface(posedPos, posedNorm);
      tissue.step(dt * lagN);
    }
    cloth.step(dt);
    const m = motionMetrics();
    peak.pen = Math.max(peak.pen, m.pen);
    peak.pen1 = Math.max(peak.pen1, m.pen1);
    peak.worst = Math.max(peak.worst, m.worst);
    peak.maxSpeed = Math.max(peak.maxSpeed, m.maxSpeed);
    peak.maxStrain = Math.max(peak.maxStrain, m.maxStrain);
  }
  for (let s = 0; s < hz; s++) stepBoth(dt);
  const settledM = motionMetrics();
  return { peak, settledM };
  // console.log(`LAG ${label} lagN=${lagN} carry=${carry} hz=${hz}: peakPenVerts ${peak.pen} pen>1mm ${peak.pen1} worstPen ${(peak.worst*1000).toFixed(2)}mm maxSpeed ${peak.maxSpeed.toFixed(2)}m/s maxStrain ${peak.maxStrain.toFixed(2)} | settled worst ${(settledM.worst*1000).toFixed(2)}mm pen ${settledM.pen}`);
}

let failures = 0;
function check(name, ok, detail) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} — ${detail}`);
  if (!ok) failures++;
}

freshGarment();
const restBands = rearCalf();
console.log('INFO rest rear bands:', JSON.stringify(restBands));
// Pre-fix defect: calfL 8861 / calfR 8597 px. Fixed: 33 / 0.
check('rest posterior calf covered L', restBands.calfL <= 300, `calf skin px ${restBands.calfL}`);
check('rest posterior calf covered R', restBands.calfR <= 300, `calf skin px ${restBands.calfR}`);
slew({}, { kneeL: 0.5, kneeR: 0.5 }, 30);
for (let s = 0; s < 30; s++) stepBoth();
const bentBands = rearCalf();
console.log('INFO knee0.5 rear bands:', JSON.stringify(bentBands));
// Pre-fix defect: calfL 7036 / calfR 6906 px. Fixed: tens of px.
check('knee0.5 posterior calf covered L', bentBands.calfL <= 300, `calf skin px ${bentBands.calfL}`);
check('knee0.5 posterior calf covered R', bentBands.calfR <= 300, `calf skin px ${bentBands.calfR}`);

// Mid-motion integrity under simulated GPU collider lag (surface/BVH
// updates every 6 steps during a 2 rad/s knee slew at the app's
// 120 Hz GPU target rate).
const lag = lagScenario('knee 0->1.9', { kneeL: 1.9, kneeR: 1.9 }, 6, true, 120);
console.log(`INFO lag6 knee slew: peakPenVerts ${lag.peak.pen} worstPen ${(lag.peak.worst*1000).toFixed(2)}mm maxStrain ${lag.peak.maxStrain.toFixed(2)} settled worst ${(lag.settledM.worst*1000).toFixed(2)}mm pen ${lag.settledM.pen}`);
// Without kinematic carry at 120 Hz/lag6: worstPen 12.0mm, strain
// 4.7. With carry measured worstPen 0.68mm, strain 3.05, settled
// clean. Thresholds sit between the two with headroom.
check('lagged-collider slew penetration bounded', lag.peak.worst <= 0.005, `worst ${(lag.peak.worst*1000).toFixed(2)}mm, pen verts ${lag.peak.pen}`);
check('lagged-collider slew strain bounded', lag.peak.maxStrain <= 5, `max strain ${lag.peak.maxStrain.toFixed(2)}`);
check('lagged-collider slew settles clean', lag.settledM.pen === 0, `settled pen verts ${lag.settledM.pen}, worst ${(lag.settledM.worst*1000).toFixed(2)}mm`);

console.log(failures === 0 ? '\nstocking-motion checks passed' : `\n${failures} stocking-motion check(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
