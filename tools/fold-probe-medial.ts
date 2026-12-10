// fold-probe-medial — DIAGNOSTIC ONLY (not a regression yet): quantifies
// the deep-bend inner-fold residual from the MEDIAL side.
//
// Why this probe exists (2026-12-10): the front (+Z) and rear (-Z)
// orthographic probes both pass at deep bend — front 48 px, rear
// garment-domain 19 px — but potfish's screenshot #4 was taken from a
// MEDIAL OBLIQUE angle (inner side of the folded leg), which no probe
// had measured. The rear probe also taught a hard lesson: raw skin
// counts in the fold window are dominated by the bare FEET folding up
// behind the legs (13,728 of 13,747 rear px), so this probe applies the
// same garment-domain mask (winning skin with rest-local height below
// the hem line y < 0.10 is bare by design) and reports the foot/ankle
// bins separately instead of hiding them.
//
// Method: same setup and bend protocol as poe:fold-coverage (40D
// stockings, 120 settle steps, both knees to 1.9 rad over 60 steps +
// 30 settle). Per leg, a software z-buffer is rasterised from the
// leg's MEDIAL side (viewer on the midline side, looking along X):
// horizontal axis = Z (-0.35..+0.20, folded shin/foot sweep back to
// -Z), vertical = Y (0.36..0.70, same knee window as the rear probe),
// 1 mm/px. Skin triangles are restricted to the leg's own rest-X band
// (derived from that leg's cloth piece) so the other leg / arms cannot
// occlude; cloth is restricted to the same leg's piece. Fold band
// Y 0.42..0.62 as in the rear probe — NOTE the shared raster/count
// idiom selects buffer rows pyLo..pyHi, which map to an EFFECTIVE band
// of Y 0.44..0.64 (same ~19 mm upward shift as poe:fold-coverage);
// the numbers below are therefore directly comparable to the rear
// probe's, but quote the band as 0.44..0.64 when comparing to anatomy.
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
const restPos = subdiv.data.restPositions;

// --- per-leg rest-X bands, from the cloth pieces (piece 0 = L, 1 = R;
// each 28 cols x 16 rows, 476 verts) ---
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
console.log(`leg X bands (rest, +20mm margin): L [${legBand[0].min.toFixed(3)}, ${legBand[0].max.toFixed(3)}] center ${legBand[0].center.toFixed(3)} | R [${legBand[1].min.toFixed(3)}, ${legBand[1].max.toFixed(3)}] center ${legBand[1].center.toFixed(3)}`);

// Pre-assign each skin triangle to a leg (0/1) by rest-X centroid, or -1.
// FRAME TRAP (2026-12-10, cost one bad run): subdiv restPositions are in
// the skin mesh LOCAL frame, while cloth.pos / skinToWorld output are in
// WORLD frame — and the scene carries rotation.y = PI, so world x =
// -local x (world z = -local z, y unchanged). The leg bands above are
// derived from cloth.pos, i.e. WORLD x, so the skin centroid must be
// negated before the band test; without the negation the probe assigns
// each leg the OTHER leg's skin, the near leg occludes the far leg's
// cloth, and the rest count comes out ~20,450 px of "winning skin"
// (verified by a debug run: cloth wins only 1,840 px, skin medial depth
// 129.3 mm vs cloth -4.5 mm — the measured skin was the wrong leg).
// Rest-Y is unaffected by the Y-rotation, so the hem mask needs no fix.
const skinIdx = subdiv.data.indices;
const skinLeg = new Int8Array(skinIdx.length / 3);
for (let t = 0; t < skinIdx.length; t += 3) {
  const cx = -(restPos[skinIdx[t] * 3] + restPos[skinIdx[t + 1] * 3] + restPos[skinIdx[t + 2] * 3]) / 3; // -> world x
  skinLeg[t / 3] = cx >= legBand[0].min && cx <= legBand[0].max ? 0 : cx >= legBand[1].min && cx <= legBand[1].max ? 1 : -1;
}

// Medial z-buffer: horizontal = Z, vertical = Y, depth along X from the
// midline side. Same knee window / fold band as the rear probe.
const Z0 = -0.35, Z1 = 0.20, Y0 = 0.36, Y1 = 0.70, W = 550, H = 340;
const HEM_REST_Y = 0.10; // garment-domain mask, same as poe:fold-coverage
function medialBand(piece) {
  subdiv.skinToWorld(pp, pn);
  const sign = Math.sign(legBand[piece].center) || 1; // leg at +X -> viewer at -X
  const zbuf = new Float32Array(W * H).fill(-1e9);
  const win = new Uint8Array(W * H);
  const winRestY = new Float32Array(W * H);
  // Generic rasteriser over (u, v) = (z, y) with depth = -sign * x.
  // pos: world positions; idx: triangle index array; triFilter(t)->bool
  // decides whether triangle t is rasterised; tag 1 = skin, 2 = cloth.
  const raster = (pos, idx, tag, triFilter, triCount) => {
    for (let t = 0; t < triCount; t++) {
      if (triFilter && !triFilter(t)) continue;
      const i0 = idx[t * 3], i1 = idx[t * 3 + 1], i2 = idx[t * 3 + 2];
      const us = [pos[i0 * 3 + 2], pos[i1 * 3 + 2], pos[i2 * 3 + 2]];
      const vs = [pos[i0 * 3 + 1], pos[i1 * 3 + 1], pos[i2 * 3 + 1]];
      const ds = [-sign * pos[i0 * 3], -sign * pos[i1 * 3], -sign * pos[i2 * 3]];
      const minu = Math.max(0, Math.floor(((Math.min(...us) - Z0) / (Z1 - Z0)) * W));
      const maxu = Math.min(W - 1, Math.floor(((Math.max(...us) - Z0) / (Z1 - Z0)) * W));
      const minv = Math.max(0, Math.floor(((Math.min(...vs) - Y0) / (Y1 - Y0)) * H));
      const maxv = Math.min(H - 1, Math.floor(((Math.max(...vs) - Y0) / (Y1 - Y0)) * H));
      const d = (us[1] - us[0]) * (vs[2] - vs[0]) - (us[2] - us[0]) * (vs[1] - vs[0]);
      if (Math.abs(d) < 1e-12) continue;
      let ry = 0;
      if (tag === 1) ry = (restPos[i0 * 3 + 1] + restPos[i1 * 3 + 1] + restPos[i2 * 3 + 1]) / 3;
      for (let pv = minv; pv <= maxv; pv++) {
        const wv = Y0 + ((pv + 0.5) / H) * (Y1 - Y0);
        for (let pu = minu; pu <= maxu; pu++) {
          const wu = Z0 + ((pu + 0.5) / W) * (Z1 - Z0);
          const w0 = ((us[1] - wu) * (vs[2] - wv) - (us[2] - wu) * (vs[1] - wv)) / d;
          const w1 = ((us[2] - wu) * (vs[0] - wv) - (us[0] - wu) * (vs[2] - wv)) / d;
          const w2 = 1 - w0 - w1;
          if (w0 < -0.001 || w1 < -0.001 || w2 < -0.001) continue;
          const z = w0 * ds[0] + w1 * ds[1] + w2 * ds[2];
          const cell = (H - 1 - pv) * W + pu;
          if (z > zbuf[cell]) { zbuf[cell] = z; win[cell] = tag; if (tag === 1) winRestY[cell] = ry; }
        }
      }
    }
  };
  raster(pp, skinIdx, 1, (t) => skinLeg[t] === piece, skinIdx.length / 3);
  const triPerPiece = ROWS * COLS * 2;
  raster(cloth.pos, cloth.indices, 2, (t) => t >= piece * triPerPiece && t < (piece + 1) * triPerPiece, cloth.indices.length / 3);
  const pyLo = Math.floor(((0.42 - Y0) / (Y1 - Y0)) * H), pyHi = Math.floor(((0.62 - Y0) / (Y1 - Y0)) * H);
  let raw = 0, masked = 0, feet = 0, ankle = 0;
  for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) {
    const cell = py * W + px;
    if (win[cell] !== 1 || py < pyLo || py > pyHi) continue;
    raw++;
    const ry = winRestY[cell];
    if (ry >= HEM_REST_Y) masked++;
    else if (ry < 0.05) feet++;
    else ankle++;
  }
  return { raw, garmentDomain: masked, feetRestYBelow005: feet, ankleRestY005_010: ankle };
}

for (let s = 0; s < 120; s++) cloth.step(1 / 60);
console.log('REST  medial L:', JSON.stringify(medialBand(0)));
console.log('REST  medial R:', JSON.stringify(medialBand(1)));

for (let s = 0; s < 60; s++) {
  const k = (1.9 * (s + 1)) / 60;
  body.setPose({ ...ZERO, kneeL: k, kneeR: k }); body.update(); cloth.step(1 / 60);
}
for (let s = 0; s < 30; s++) cloth.step(1 / 60);
console.log('BENT  medial L:', JSON.stringify(medialBand(0)));
console.log('BENT  medial R:', JSON.stringify(medialBand(1)));

console.log('\nfold-probe-medial done (diagnostic only, no pass/fail)');
