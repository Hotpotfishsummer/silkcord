// @ts-nocheck -- headless regression tool; runs under tsx, verified by execution.
/**
 * Regression: stocking triangle INTERIORS must stay outside the skin.
 *
 * Vertex-level checks miss this: vertices can sit exactly on the
 * surface while a coarse cloth triangle's interior sags below the
 * body's fine, curved skin facets — worst over the patella. In the app
 * that reads as white "torn" patches on the knees even though every
 * vertex distance is healthy. This tool samples barycentric interior
 * points of every stocking triangle against the tissue sim and fails
 * if front-facing samples (hit normal toward the viewer side, +Z)
 * dip below the surface. Back-side samples are excluded: cloth
 * bridging the popliteal fossa legitimately reads "inside" there by
 * the normal-sign test.
 *
 * Guards the fix: knee-concentrated row warp + FACET_ALLOWANCE in cloth.ts.
 * Run: npm run poe:facet-clearance
 */
import { readFileSync } from 'node:fs';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';
import { SkinnedBody } from '../src/body/skinnedBody.js';
import { buildSubdividedVrmSkin } from '../src/body/vrmSubdiv.js';
import { SoftTissueSim } from '../src/sim/softTissue.js';
import { Cloth } from '../src/sim/cloth.js';
import { RenderSurface } from '../src/sim/renderSurface.js';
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
let best=null,bc=-1;
gltf.scene.traverse((o)=>{ if(o.isSkinnedMesh){ const n=o.geometry.getAttribute('position').count; if(n>bc){bc=n;best=o;} } });
const body = new SkinnedBody(gltf.scene, best);
const Z = {}; for (const k of Object.keys(body.poseKeys?.() ?? {})) Z[k]=0;
body.setPose({ ...Z, shoulderL: 0.15, shoulderL_fwd: 0.25, elbowL: 0.45 }); body.update();
const subdiv = buildSubdividedVrmSkin(body.skinMesh);
const pos = new Float32Array(subdiv.data.restPositions.length);
const nor = new Float32Array(subdiv.data.restPositions.length);
subdiv.skinToWorld(pos, nor);
const sim = new SoftTissueSim(subdiv.data, pos, nor);
sim.setRestSurface(pos, nor); sim.reset();
sim.config.stiffness = 1.0; sim.config.damping = 0.22; sim.config.bulgeStrength = 0.75; sim.config.creepRate = 1.0; sim.config.substeps = 3;
for (let s = 0; s < 300; s++) sim.step(1/60);
const rm = sim.renderMesh;
const rs = new RenderSurface(rm.positions, rm.normals, rm.indices);
const cloth = new Cloth(sim, body.parts, { preset: 'stockings', denier: 40, renderSurface: rs });
const hit = { distance: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0 };
// Sample cloth triangle interiors against the sim surface.
// distance here is measured from the surface; cloth should sit at >= ~0
// (vertices sit at +thickness). Interior samples BELOW 0 = skin pokes through.
const worstList = [];
function facetReport(label) {
  const idx = cloth.indices; const p = cloth.pos;
  const bands = { thigh: {under:0,total:0,worst:0}, knee: {under:0,total:0,worst:0}, shin: {under:0,total:0,worst:0} };
  const bary = [[1/3,1/3,1/3],[0.5,0.25,0.25],[0.25,0.5,0.25],[0.25,0.25,0.5],[0.6,0.2,0.2],[0.2,0.6,0.2],[0.2,0.2,0.6]];
  for (let t = 0; t < idx.length; t += 3) {
    const ia = idx[t], ib = idx[t+1], ic = idx[t+2];
    const rowOf = (vi) => Math.floor((vi % 476) / 28);
    const r = rowOf(ia);
    // Bands by the piece's warped s (same warp as cloth.ts): knee
    // transition at s = 0.5; thigh above 0.40, shin below 0.62.
    const rhoW = (u) => 1 + 2.2 * Math.exp(-(((u - 0.5) / 0.1) ** 2));
    const warpS = (s) => {
      const N = 256; let acc = 0, prev = rhoW(0);
      for (let i = 1; i <= Math.round(s * N); i++) { const cur = rhoW(i / N); acc += ((prev + cur) / 2) / N; prev = cur; }
      let tot = 0; prev = rhoW(0);
      for (let i = 1; i <= N; i++) { const cur = rhoW(i / N); tot += ((prev + cur) / 2) / N; prev = cur; }
      return acc / tot;
    };
    const sw = warpS(r / 16);
    const band = sw < 0.40 ? "thigh" : sw <= 0.62 ? "knee" : "shin";
    for (const [u, v, w] of bary) {
      const x = p[ia*3]*u + p[ib*3]*v + p[ic*3]*w;
      const y = p[ia*3+1]*u + p[ib*3+1]*v + p[ic*3+1]*w;
      const z = p[ia*3+2]*u + p[ib*3+2]*v + p[ic*3+2]*w;
      if (sim.query(x, y, z, 0, 0.06, hit) && hit.nz > 0.3) {
        bands[band].total++;
        if (hit.distance < -0.0002) {
          bands[band].under++;
          if (-hit.distance > bands[band].worst) bands[band].worst = -hit.distance;
          worstList.push({ band, d: -hit.distance, x, y, z, row: r, nx: hit.nx, ny: hit.ny, nz: hit.nz });
        }
      }
    }
  }
  console.log(label);
  for (const k of ['thigh','knee','shin']) {
    const b = bands[k];
    console.log(`  ${k}: under ${b.under}/${b.total} (${(100*b.under/b.total).toFixed(1)}%) worst ${(b.worst*1000).toFixed(2)}mm`);
  }
  return bands;
}
const bandsRef = facetReport('REST facet poke-through (samples below skin surface):');
worstList.sort((a, b) => b.d - a.d);
console.log('worst 8 samples:');
for (const w of worstList.slice(0, 8)) {
  console.log(`  ${w.band} row ${w.row} depth ${(w.d * 1000).toFixed(1)}mm at (${w.x.toFixed(3)}, ${w.y.toFixed(3)}, ${w.z.toFixed(3)}) n=(${w.nx.toFixed(2)}, ${w.ny.toFixed(2)}, ${w.nz.toFixed(2)})`);
}
let failures = 0;
function check(name, ok, detail) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} — ${detail}`);
  if (!ok) failures++;
}
check('front knee facets clear the skin', bandsRef.knee.under === 0, `under ${bandsRef.knee.under}, worst ${(bandsRef.knee.worst * 1000).toFixed(2)}mm`);
check('front shin facets clear the skin', bandsRef.shin.under === 0, `under ${bandsRef.shin.under}, worst ${(bandsRef.shin.worst * 1000).toFixed(2)}mm`);
check('front thigh facet dip is sub-millimetre', bandsRef.thigh.worst <= 0.001, `worst ${(bandsRef.thigh.worst * 1000).toFixed(2)}mm, under ${bandsRef.thigh.under}`);
console.log(failures === 0 ? '\nfacet-clearance checks passed' : `\n${failures} facet-clearance check(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
