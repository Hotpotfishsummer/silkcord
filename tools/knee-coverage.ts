// poe:knee-coverage — visible-coverage regression for the stockings'
// knee at rest and at deep flexion.
//
// Why a z-buffer: every distance-based probe (vertex distance, facet
// plane distance, euclidean closest point) certified the bent knee as
// "covered" while the app plainly showed the patella through the
// cloth. The failure is a CHORD: the inter-part edge between the last
// thigh ring and the first shin ring spans ~14cm at 1.9 rad flexion
// while the surface path over the patella bulges outward, and
// vertex-only contact cannot see the edge's middle. The only metric
// that cannot lie about it is visibility itself, so this tool
// rasterises a software z-buffer (front view) of skin vs cloth over
// the knee region and counts skin pixels that win.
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

// Software z-buffer, front view (+Z toward viewer) over the knee region.
const X0 = -0.17, X1 = 0.17, Y0 = 0.36, Y1 = 0.70, W = 340, H = 340;
function visibleSkinPixels() {
  subdiv.skinToWorld(pp, pn);
  const zbuf = new Float32Array(W * H).fill(-1e9);
  const win = new Uint8Array(W * H);
  const raster = (pos, idx, tag) => {
    for (let t = 0; t < idx.length; t += 3) {
      const xs = [], ys = [], zs = [];
      for (let e = 0; e < 3; e++) {
        const i = idx[t + e] * 3;
        xs.push(pos[i]); ys.push(pos[i + 1]); zs.push(pos[i + 2]);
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
  for (let i = 0; i < win.length; i++) if (win[i] === 1) skin++;
  return skin;
}

for (let s = 0; s < 120; s++) cloth.step(1 / 60);
const restPx = visibleSkinPixels();
check('rest knee fully covered (front view)', restPx <= 8, `visible skin pixels ${restPx}`);

for (let s = 0; s < 60; s++) {
  const k = (1.9 * (s + 1)) / 60;
  body.setPose({ ...ZERO, kneeL: k, kneeR: k }); body.update(); cloth.step(1 / 60);
}
for (let s = 0; s < 30; s++) cloth.step(1 / 60);
const bentPx = visibleSkinPixels();
// The chord-cutting defect measured 6624 px here; the repaired cloth
// leaves only a silhouette-edge sliver (~50 px).
check('deep-bend knee stays covered (front view)', bentPx <= 120, `visible skin pixels ${bentPx}`);

console.log(failures === 0 ? '\nknee-coverage checks passed' : `\n${failures} knee-coverage check(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
