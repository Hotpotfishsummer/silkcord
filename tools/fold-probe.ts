// fold-probe — DIAGNOSTIC ONLY (not a regression yet): quantifies the
// deep-bend inner-fold residual that poe:knee-coverage cannot see.
//
// Background (2026-12-10, browser-verified): after the chord-cut fix the
// FRONT knee is covered (visible skin 6624 -> 48 px), but at deep bend
// white gaps persist at the INNER fold of the folded legs (left knee
// medial fold, right shin medial area). The fold-side cloth (row 7 back
// triangles) collapses to 5-39% area in the popliteal crush; the cloth
// is manifold (no holes), so it is a two-surface sandwich/coverage
// problem. This probe measures it two ways:
//   (1) a REAR z-buffer over the same knee window as knee-coverage,
//       counting skin pixels that win from behind (-Z view);
//   (2) per-triangle area ratios in the fold band (rows 6-9, back half)
//       at rest vs deep bend, so the next fix can target the exact
//       collapsing cells instead of guessing.
// @ts-nocheck
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';
import { buildSubdividedVrmSkin } from '../src/body/vrmSubdiv';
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
const ZERO = { shoulderL: 0, shoulderL_fwd: 0, elbowL: 0, shoulderR: 0, shoulderR_fwd: 0, elbowR: 0, shoulderL_rot: 0, elbowL_rot: 0, shoulderR_rot: 0, elbowR_rot: 0, hipL_rot: 0, hipR_rot: 0, hipL: 0, kneeL: 0, hipR: 0, kneeR: 0, spine: 0, hipL_abd: 0, hipR_abd: 0 };
body.setPose({ ...ZERO }); body.update();
const subdiv = buildSubdividedVrmSkin(body.skinMesh);
const pp = new Float32Array(subdiv.data.restPositions.length);
const pn = new Float32Array(subdiv.data.restPositions.length);
subdiv.skinToWorld(pp, pn);
const rs = new RenderSurface(pp, pn, subdiv.data.indices);
const cloth = new Cloth(body.collider, body.parts, { preset: 'stockings', denier: 40, renderSurface: rs });
const restPos = new Float32Array(cloth.pos); // generation pose, before any step

// --- z-buffer over the knee window; dir=+1 front (+Z viewer), -1 rear ---
const X0 = -0.17, X1 = 0.17, Y0 = 0.36, Y1 = 0.70, W = 340, H = 340;
function visibleSkinPixels(dir) {
  subdiv.skinToWorld(pp, pn);
  const zbuf = new Float32Array(W * H).fill(-1e9);
  const win = new Uint8Array(W * H);
  const raster = (pos, idx, tag) => {
    for (let t = 0; t < idx.length; t += 3) {
      const xs = [], ys = [], zs = [];
      for (let e = 0; e < 3; e++) {
        const i = idx[t + e] * 3;
        xs.push(pos[i]); ys.push(pos[i + 1]); zs.push(dir * pos[i + 2]);
      }
      const minx = Math.max(0, Math.floor(((Math.min(...xs) - X0) / (X1 - X0)) * W));
      const maxx = Math.min(W - 1, Math.floor(((Math.max(...xs) - X0) / (X1 - X0)) * W));
      const miny = Math.max(0, Math.floor(((Math.min(...ys) - Y0) / (Y1 - Y0)) * H));
      const maxy = Math.min(H - 1, Math.floor(((Math.max(...ys) - Y0) / (Y1 - Y0)) * H));
      const d = (xs[1] - xs[0]) * (ys[2] - ys[0]) - (xs[2] - xs[0]) * (ys[1] - ys[0]);
      if (Math.abs(d) < 1e-12) continue;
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
          if (z > zbuf[cell]) { zbuf[cell] = z; win[cell] = tag; }
        }
      }
    }
  };
  raster(pp, subdiv.data.indices, 1);
  raster(cloth.pos, cloth.indices, 2);
  let skin = 0;
  const colBins = new Array(17).fill(0); // skin px per 20mm X bin, to localise
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    if (win[py * W + px] === 1) { skin++; colBins[Math.min(16, Math.floor(px / (W / 17)))]++; }
  }
  return { skin, colBins };
}

// --- fold-band triangle area ratios (per leg piece: 28 cols x 16 rows) ---
function triArea(pos, a, b, c) {
  const ax = pos[a * 3], ay = pos[a * 3 + 1], az = pos[a * 3 + 2];
  const bx = pos[b * 3], by = pos[b * 3 + 1], bz = pos[b * 3 + 2];
  const cx = pos[c * 3], cy = pos[c * 3 + 1], cz = pos[c * 3 + 2];
  const ux = bx - ax, uy = by - ay, uz = bz - az;
  const vx = cx - ax, vy = cy - ay, vz = cz - az;
  const crx = uy * vz - uz * vy, cry = uz * vx - ux * vz, crz = ux * vy - uy * vx;
  return 0.5 * Math.sqrt(crx * crx + cry * cry + crz * crz);
}
function foldStats(label) {
  // pieces: L then R; each 28 cols x 16 rows, 2 tris per cell, tri order r-major.
  const COLS = 28, ROWS = 16, VERTS = COLS * (ROWS + 1);
  const out = [];
  for (let piece = 0; piece < 2; piece++) {
    const base = piece * VERTS;
    const ratios = [];
    const byRow = {};
    for (let r = 6; r <= 9; r++) {
      for (let c = 14; c < 28; c++) { // back half: ang in [pi, 2pi)
        for (let k = 0; k < 2; k++) {
          const t = ((piece * ROWS + r) * COLS + c) * 2 + k;
          const i0 = cloth.indices[t * 3], i1 = cloth.indices[t * 3 + 1], i2 = cloth.indices[t * 3 + 2];
          const rest = triArea(restPos, i0, i1, i2);
          const now = triArea(cloth.pos, i0, i1, i2);
          const ratio = rest > 1e-12 ? now / rest : 1;
          ratios.push(ratio);
          (byRow[r] ??= []).push(ratio);
        }
      }
    }
    ratios.sort((a, b) => a - b);
    const med = ratios[Math.floor(ratios.length / 2)];
    const rowStr = Object.entries(byRow).map(([r, v]) => {
      v.sort((a, b) => a - b);
      return `row${r}: min ${(v[0] * 100).toFixed(0)}% med ${(v[Math.floor(v.length / 2)] * 100).toFixed(0)}% <40% ${v.filter((x) => x < 0.4).length}/${v.length}`;
    }).join(' | ');
    out.push(`piece ${piece === 0 ? 'L' : 'R'} fold band rows6-9 back-half: n=${ratios.length} min ${(ratios[0] * 100).toFixed(1)}% med ${(med * 100).toFixed(1)}% <40% ${ratios.filter((x) => x < 0.4).length} <10% ${ratios.filter((x) => x < 0.1).length} :: ${rowStr}`);
  }
  console.log(`--- fold-band area ratios (${label}) ---`);
  out.forEach((l) => console.log(l));
}

for (let s = 0; s < 120; s++) cloth.step(1 / 60);
console.log('REST  front:', JSON.stringify(visibleSkinPixels(1)));
console.log('REST  rear :', JSON.stringify(visibleSkinPixels(-1)));
foldStats('rest');
// NOTE: rearSkinDetail is defined below (function hoisting); call it here
// for the rest baseline too, so bent-vs-rest is apples-to-apples.
console.log('REST  rear detail (gap vs sandwich):', JSON.stringify(rearSkinDetail()));

for (let s = 0; s < 60; s++) {
  const k = (1.9 * (s + 1)) / 60;
  body.setPose({ ...ZERO, kneeL: k, kneeR: k }); body.update(); cloth.step(1 / 60);
}
for (let s = 0; s < 30; s++) cloth.step(1 / 60);
console.log('BENT  front:', JSON.stringify(visibleSkinPixels(1)));
console.log('BENT  rear :', JSON.stringify(visibleSkinPixels(-1)));
foldStats('deep bend 1.9 rad');

// --- gap vs sandwich: for rear skin-winning pixels, does ANY cloth
// triangle cover that pixel (regardless of depth)? Covered-but-losing
// = cloth sandwiched between the two skin surfaces in the fold;
// uncovered = a real gap in the cloth (collapsed/missing triangles).
function rearSkinDetail() {
  subdiv.skinToWorld(pp, pn);
  const zbuf = new Float32Array(W * H).fill(-1e9);
  const win = new Uint8Array(W * H);
  const cover = new Uint8Array(W * H);
  const raster = (pos, idx, tag, markCover) => {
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
      for (let py = miny; py <= maxy; py++) {
        const wy = Y0 + ((py + 0.5) / H) * (Y1 - Y0);
        for (let px = minx; px <= maxx; px++) {
          const wx = X0 + ((px + 0.5) / W) * (X1 - X0);
          const w0 = ((xs[1] - wx) * (ys[2] - wy) - (xs[2] - wx) * (ys[1] - wy)) / d;
          const w1 = ((xs[2] - wx) * (ys[0] - wy) - (xs[0] - wx) * (ys[2] - wy)) / d;
          const w2 = 1 - w0 - w1;
          if (w0 < -0.001 || w1 < -0.001 || w2 < -0.001) continue;
          const cell = (H - 1 - py) * W + px;
          if (markCover) cover[cell] = 1;
          const z = w0 * zs[0] + w1 * zs[1] + w2 * zs[2];
          if (z > zbuf[cell]) { zbuf[cell] = z; win[cell] = tag; }
        }
      }
    }
  };
  raster(pp, subdiv.data.indices, 1, false);
  raster(cloth.pos, cloth.indices, 2, true);
  let skin = 0, skinCovered = 0;
  // tight fold band: Y 0.42..0.62 (py rows covering that range)
  let bandSkin = 0, bandCovered = 0;
  const pyLo = Math.floor(((0.42 - Y0) / (Y1 - Y0)) * H), pyHi = Math.floor(((0.62 - Y0) / (Y1 - Y0)) * H);
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const cell = py * W + px;
    if (win[cell] === 1) {
      skin++;
      if (cover[cell]) skinCovered++;
      if (py >= pyLo && py <= pyHi) { bandSkin++; if (cover[cell]) bandCovered++; }
    }
  }
  return { skin, skinCoveredByCloth: skinCovered, skinUncovered: skin - skinCovered, bandY042_062: { skin: bandSkin, covered: bandCovered, uncovered: bandSkin - bandCovered } };
}
console.log('BENT  rear detail (gap vs sandwich):', JSON.stringify(rearSkinDetail()));
console.log('\nfold-probe done (diagnostic only, no pass/fail)');
