// Diagnostic: cloth.step cost breakdown (not a gate).
// @ts-nocheck
import { readFileSync } from 'node:fs';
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

let tissue = null, cloth = null;
let queryCount = 0, queryMs = 0;
const SUB = Number(process.env.SUB ?? 8);
const ITER = Number(process.env.ITER ?? 3);
function freshGarment() {
  body.setPose({ ...ZERO }); body.update();
  subdiv.skinToWorld(posedPos, posedNorm);
  tissue = new SoftTissueSim(subdiv.data, posedPos, posedNorm);
  tissue.config.substeps = 3;
  for (let s = 0; s < 180; s++) tissue.step(1 / 60);
  const rm = tissue.renderMesh;
  const rs = new RenderSurface(rm.positions, rm.normals, rm.indices);
  cloth = new Cloth(tissue, body.parts, { preset: 'stockings', denier: 40, renderSurface: rs, substeps: SUB, iterations: ITER });
  const origQuery = tissue.query.bind(tissue);
  tissue.query = (x, y, z, r, md, out) => {
    queryCount++;
    const t0 = performance.now();
    const res = origQuery(x, y, z, r, md, out);
    queryMs += performance.now() - t0;
    return res;
  };
  for (let s = 0; s < 120; s++) { tissue.step(1 / 60); cloth.step(1 / 60); }
}

function bench(label, steps, perStep) {
  queryCount = 0; queryMs = 0;
  let clothMs = 0;
  for (let s = 0; s < steps; s++) clothMs += perStep(s);
  console.log(`${label}: cloth ${(clothMs / steps).toFixed(2)} ms/step, queries/step ${(queryCount / steps).toFixed(0)}, query time ${(queryMs / steps).toFixed(2)} ms/step (${(queryMs / Math.max(1, queryCount) * 1000).toFixed(1)} us/query), non-query ${((clothMs - queryMs) / steps).toFixed(2)} ms/step`);
}

// Rest
freshGarment();
console.log(`substeps ${SUB} iterations ${ITER}`);
console.log(`verts ${cloth.vertexCount} edges ${cloth.edgeA?.length} bends ${cloth.bendA?.length} tris ${cloth.indices.length/3}`);
bench('rest 60Hz', 120, () => {
  tissue.step(1 / 60);
  const t0 = performance.now(); cloth.step(1 / 60); return performance.now() - t0;
});

// Sync slew knee+hip 2 rad/s at 60Hz, repeat back/forth
freshGarment();
bench('sync slew 60Hz', 240, (s) => {
  const ph = (s % 120) / 120; const u = ph < 0.5 ? ph * 2 : 2 - ph * 2;
  body.setPose({ ...ZERO, kneeL: 1.9 * u, kneeR: 1.9 * u, hipL: -0.8 * u, hipR: -0.8 * u });
  body.update();
  subdiv.skinToWorld(posedPos, posedNorm);
  tissue.setRestSurface(posedPos, posedNorm);
  tissue.step(1 / 60);
  const t0 = performance.now(); cloth.step(1 / 60); return performance.now() - t0;
});

// Lagged collider slew 120Hz lag6 (user scenario)
freshGarment();
bench('lag6 slew 120Hz', 480, (s) => {
  const ph = (s % 240) / 240; const u = ph < 0.5 ? ph * 2 : 2 - ph * 2;
  body.setPose({ ...ZERO, kneeL: 1.9 * u, kneeR: 1.9 * u, hipL: -0.8 * u, hipR: -0.8 * u });
  body.update();
  if (s % 6 === 0) {
    subdiv.skinToWorld(posedPos, posedNorm);
    tissue.setRestSurface(posedPos, posedNorm);
    tissue.step(6 / 120);
  }
  const t0 = performance.now(); cloth.step(1 / 120); return performance.now() - t0;
});
