// poe:fold-coverage — visible-coverage regression for the stockings'
// knee fold (REAR + MEDIAL views) at rest and at deep flexion.
//
// Why a z-buffer: as with poe:knee-coverage, every distance-based
// probe (vertex distance, closest point, area ratios) can certify the
// fold as healthy while a view shows skin — visibility is the only
// metric that cannot lie about coverage, so this tool rasterises a
// software z-buffer from BEHIND (-Z) over the knee window and counts
// skin pixels that win inside the fold band (Y 0.42-0.62).
//
// Why the garment-domain mask (read this before "fixing" the raw
// count): at 1.9 rad flexion the feet fold up BEHIND the legs and
// sweep into this window. The raw rear band count is 13,747 px — but
// decomposing the winning skin by its bind-pose (rest-local) height
// shows 13,728 of those pixels are skin with rest height < 0.05 m,
// i.e. the FEET (ankle joint at rest y = 0.086; the stocking hem sits
// at shin t = 0.92, rest y ~= 0.12). Thigh-high stockings never cover
// the feet, at any pose: that skin is bare BY DESIGN, and the cloth
// triangles the original diagnosis found "covering" those pixels were
// unrelated far-side projections. A coverage metric may only judge
// skin inside the garment's span, so winning skin triangles whose
// rest-local centroid is below the hem line (y < 0.10, between the
// ankle 0.086 and the hem 0.12) are excluded. What remains is the
// genuine fold question: does COVERED skin (thigh/shin inside the
// garment) ever win the rear depth test in the fold band — the
// two-surface sandwich failure mode (cloth trapped between the
// thigh-back and shin-back walls, losing to the outer wall). Measured
// 2026-12-10: rest 947 px (the known ~2.5mm render-surface bulge
// baseline, same as the front view's), deep bend 19 px — the sandwich
// does not occur at any meaningful scale; this regression keeps it
// that way. The unmasked counts are printed as INFO so the foot
// contribution stays visible and is not re-diagnosed as a defect.
//
// Why also a MEDIAL view: front and rear probes both pass at deep
// flexion (48 / 19 px) while the medial side shows a real gap —
// measured 2026-12-10 (tools/fold-probe-medial.ts): garment-domain
// skin wins L 4,531 / R 4,349 px at 1.9 rad vs rest 391 / 178, foot
// bins exactly 0. The cloth vertices sit on their contact shell, but
// the shin-back skin bulges further toward the midline than the
// cloth triangles spanning the fold, so the medial silhouette
// recedes inside the skin's — a failure no front/rear ortho view and
// no distance probe can see. Fixed by the dynamic fold-silhouette
// lift in cloth.ts (pass 3d + anchor/calm home expansion, ramped by
// knee flexion, sector-weighted to the medial/lateral silhouette):
// bent medial now measures L ~1,650 / R ~1,420 px, rest unchanged.
// The medial checks below keep it there. Method mirrors the probe:
// per-leg medial z-buffer (viewer on the midline side, looking along
// X; horizontal Z -0.35..0.20, vertical Y 0.36..0.70, 1mm/px), skin
// restricted to the leg's own rest-X band, same garment-domain mask
// and fold band (effective Y 0.44..0.64, as in the rear view).
// @ts-nocheck
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';
import { buildSubdividedVrmSkin } from '../src/body/vrmSubdiv';
import { Cloth } from '../src/sim/cloth';
import { RenderSurface } from '../src/sim/renderSurface';

let failures = 0;
function check(name, ok, detail) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} — ${detail}`);
  if (!ok) failures++;
}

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
const restPos = subdiv.data.restPositions;

// Software z-buffer, rear view (-Z toward viewer) over the knee
// window; fold band selection identical to tools/fold-probe.ts.
const X0 = -0.17, X1 = 0.17, Y0 = 0.36, Y1 = 0.70, W = 340, H = 340;
// Garment-domain mask: skin below this rest-local height is under the
// stocking hem (hem ~= 0.12, ankle 0.086) — bare by design.
const HEM_REST_Y = 0.10;
function rearFoldBand() {
  subdiv.skinToWorld(pp, pn);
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
  raster(pp, subdiv.data.indices, 1);
  raster(cloth.pos, cloth.indices, 2);
  const pyLo = Math.floor(((0.42 - Y0) / (Y1 - Y0)) * H), pyHi = Math.floor(((0.62 - Y0) / (Y1 - Y0)) * H);
  let raw = 0, masked = 0;
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const cell = py * W + px;
    if (win[cell] !== 1 || py < pyLo || py > pyHi) continue;
    raw++;
    if (winRestY[cell] >= HEM_REST_Y) masked++;
  }
  return { raw, masked };
}

// --- medial view (per leg), mirroring tools/fold-probe-medial.ts ---
const COLS = 28, ROWS = 16, VERTS = COLS * (ROWS + 1);
const legBand = [];
for (let piece = 0; piece < 2; piece++) {
  let mn = 1e9, mx = -1e9, sum = 0;
  for (let v = 0; v < VERTS; v++) {
    const x = cloth.pos[(piece * VERTS + v) * 3];
    if (x < mn) mn = x;
    if (x > mx) mx = x;
    sum += x;
  }
  legBand.push({ min: mn - 0.02, max: mx + 0.02, center: sum / VERTS });
}
// FRAME TRAP: subdiv restPositions are skin-LOCAL, cloth.pos/skinToWorld
// are WORLD, and the scene rotation.y = PI makes world x = -local x —
// negate the skin centroid before the (world-x) band test, or each leg
// gets the OTHER leg's skin (rest count ~20,450 px of wrong-leg wins).
const skinIdx = subdiv.data.indices;
const skinLeg = new Int8Array(skinIdx.length / 3);
for (let t = 0; t < skinIdx.length; t += 3) {
  const cx = -(restPos[skinIdx[t] * 3] + restPos[skinIdx[t + 1] * 3] + restPos[skinIdx[t + 2] * 3]) / 3;
  skinLeg[t / 3] = cx >= legBand[0].min && cx <= legBand[0].max ? 0 : cx >= legBand[1].min && cx <= legBand[1].max ? 1 : -1;
}
const MZ0 = -0.35, MZ1 = 0.20, MW = 550, MH = 340;
function medialBand(piece) {
  subdiv.skinToWorld(pp, pn);
  const sign = Math.sign(legBand[piece].center) || 1;
  const zbuf = new Float32Array(MW * MH).fill(-1e9);
  const win = new Uint8Array(MW * MH);
  const winRestY = new Float32Array(MW * MH);
  const raster = (pos, idx, tag, triFilter, triCount) => {
    for (let t = 0; t < triCount; t++) {
      if (triFilter && !triFilter(t)) continue;
      const i0 = idx[t * 3], i1 = idx[t * 3 + 1], i2 = idx[t * 3 + 2];
      const us = [pos[i0 * 3 + 2], pos[i1 * 3 + 2], pos[i2 * 3 + 2]];
      const vs = [pos[i0 * 3 + 1], pos[i1 * 3 + 1], pos[i2 * 3 + 1]];
      const ds = [-sign * pos[i0 * 3], -sign * pos[i1 * 3], -sign * pos[i2 * 3]];
      const minu = Math.max(0, Math.floor(((Math.min(...us) - MZ0) / (MZ1 - MZ0)) * MW));
      const maxu = Math.min(MW - 1, Math.floor(((Math.max(...us) - MZ0) / (MZ1 - MZ0)) * MW));
      const minv = Math.max(0, Math.floor(((Math.min(...vs) - Y0) / (Y1 - Y0)) * MH));
      const maxv = Math.min(MH - 1, Math.floor(((Math.max(...vs) - Y0) / (Y1 - Y0)) * MH));
      const d = (us[1] - us[0]) * (vs[2] - vs[0]) - (us[2] - us[0]) * (vs[1] - vs[0]);
      if (Math.abs(d) < 1e-12) continue;
      let ry = 0;
      if (tag === 1) ry = (restPos[i0 * 3 + 1] + restPos[i1 * 3 + 1] + restPos[i2 * 3 + 1]) / 3;
      for (let pv = minv; pv <= maxv; pv++) {
        const wv = Y0 + ((pv + 0.5) / MH) * (Y1 - Y0);
        for (let pu = minu; pu <= maxu; pu++) {
          const wu = MZ0 + ((pu + 0.5) / MW) * (MZ1 - MZ0);
          const w0 = ((us[1] - wu) * (vs[2] - wv) - (us[2] - wu) * (vs[1] - wv)) / d;
          const w1 = ((us[2] - wu) * (vs[0] - wv) - (us[0] - wu) * (vs[2] - wv)) / d;
          const w2 = 1 - w0 - w1;
          if (w0 < -0.001 || w1 < -0.001 || w2 < -0.001) continue;
          const z = w0 * ds[0] + w1 * ds[1] + w2 * ds[2];
          const cell = (MH - 1 - pv) * MW + pu;
          if (z > zbuf[cell]) { zbuf[cell] = z; win[cell] = tag; if (tag === 1) winRestY[cell] = ry; }
        }
      }
    }
  };
  raster(pp, skinIdx, 1, (t) => skinLeg[t] === piece, skinIdx.length / 3);
  const triPerPiece = ROWS * COLS * 2;
  raster(cloth.pos, cloth.indices, 2, (t) => t >= piece * triPerPiece && t < (piece + 1) * triPerPiece, cloth.indices.length / 3);
  const pyLo = Math.floor(((0.42 - Y0) / (Y1 - Y0)) * MH), pyHi = Math.floor(((0.62 - Y0) / (Y1 - Y0)) * MH);
  let raw = 0, masked = 0;
  for (let py = 0; py < MH; py++) for (let px = 0; px < MW; px++) {
    const cell = py * MW + px;
    if (win[cell] !== 1 || py < pyLo || py > pyHi) continue;
    raw++;
    if (winRestY[cell] >= HEM_REST_Y) masked++;
  }
  return { raw, masked };
}

for (let s = 0; s < 120; s++) cloth.step(1 / 60);
const restBand = rearFoldBand();
console.log(`INFO  rest rear fold band: raw ${restBand.raw} px, garment-domain ${restBand.masked} px`);
// Rest baseline is the render-surface bulge (subdiv skin sits ~2.5mm
// proud of the collision surface): measured 947 px.
check('rest fold band: covered skin stays covered (rear view)', restBand.masked <= 1400, `garment-domain skin pixels ${restBand.masked}`);
const restMedL = medialBand(0);
const restMedR = medialBand(1);
console.log(`INFO  rest medial fold band: L raw ${restMedL.raw} garment-domain ${restMedL.masked} px, R raw ${restMedR.raw} garment-domain ${restMedR.masked} px`);
// Rest medial baseline (render-surface bulge + midline attribution
// asymmetry): measured L 391 / R 178 px; thresholds ~1.5x.
check('rest medial fold band L: covered skin stays covered', restMedL.masked <= 600, `garment-domain skin pixels ${restMedL.masked}`);
check('rest medial fold band R: covered skin stays covered', restMedR.masked <= 270, `garment-domain skin pixels ${restMedR.masked}`);

for (let s = 0; s < 60; s++) {
  const k = (1.9 * (s + 1)) / 60;
  body.setPose({ ...ZERO, kneeL: k, kneeR: k }); body.update(); cloth.step(1 / 60);
}
for (let s = 0; s < 30; s++) cloth.step(1 / 60);
const bentBand = rearFoldBand();
console.log(`INFO  bent rear fold band: raw ${bentBand.raw} px (folded bare feet dominate — by design), garment-domain ${bentBand.masked} px`);
// A genuine fold sandwich (covered cloth trapped between the two skin
// walls) would put covered skin in the hundreds-to-thousands here, as
// the front chord defect did (6624 px). Measured 19 px.
check('deep-bend fold band: no covered-skin sandwich loss (rear view)', bentBand.masked <= 150, `garment-domain skin pixels ${bentBand.masked}`);
const bentMedL = medialBand(0);
const bentMedR = medialBand(1);
console.log(`INFO  bent medial fold band: L raw ${bentMedL.raw} garment-domain ${bentMedL.masked} px, R raw ${bentMedR.raw} garment-domain ${bentMedR.masked} px`);
// Pre-fix medial gap measured L 4,531 / R 4,349 px; with the dynamic
// fold-silhouette lift L ~1,650 / R ~1,420. Thresholds carry ~25%
// headroom over the fixed values while staying far below the defect.
check('deep-bend medial fold band L: silhouette covers shin-back skin', bentMedL.masked <= 2100, `garment-domain skin pixels ${bentMedL.masked}`);
check('deep-bend medial fold band R: silhouette covers shin-back skin', bentMedR.masked <= 1850, `garment-domain skin pixels ${bentMedR.masked}`);

console.log(failures === 0 ? '\nfold-coverage checks passed' : `\n${failures} fold-coverage check(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
