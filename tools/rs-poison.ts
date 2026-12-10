// @ts-nocheck -- headless regression tool; runs under tsx, verified by execution.
/**
 * Regression: building a RenderSurface must not corrupt the live
 * SoftTissueSim's BVH queries.
 *
 * Root cause of the 2026-12-10 shredded-stockings bug: RenderSurface
 * shared the caller's index array with the tissue sim's BVH geometry,
 * and MeshBVH's build reorders its geometry's index buffer in place
 * (non-indirect mode). Snapshotting the render surface re-partitioned
 * the shared array, so until the sim's next refit its closest-point
 * queries returned the wrong triangles — and rebuildCloth conformed
 * the new garment inside exactly that window.
 *
 * This tool reproduces the window headlessly: run the tissue to a
 * pose far from its construction pose (so a re-partition would
 * diverge), snapshot a RenderSurface, then — with NO intervening sim
 * step/refit — build a stocking and count vertices whose distance to
 * the tissue is off by more than 20mm. Control: after one sim step
 * (refit), the same build must also be clean.
 *
 * Run: npm run poe:rs-poison
 */
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';
import { buildSubdividedVrmSkin } from '../src/body/vrmSubdiv';
import { SoftTissueSim } from '../src/sim/softTissue';
import { Cloth } from '../src/sim/cloth';
import { RenderSurface } from '../src/sim/renderSurface';
import type { ContactHit } from '../src/sim/collider';

let failures = 0;
function check(name: string, ok: boolean, detail: string) {
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name} — ${detail}`);
  if (!ok) failures++;
}

function stripTextures(glb: Buffer): ArrayBuffer {
  const jsonLen = glb.readUInt32LE(12);
  const json = JSON.parse(glb.subarray(20, 20 + jsonLen).toString('utf8'));
  delete json.images;
  delete json.textures;
  delete json.samplers;
  json.materials = [];
  for (const mesh of json.meshes ?? []) {
    for (const prim of mesh.primitives ?? []) delete prim.material;
  }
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
  if (!best) throw new Error('No skinned mesh found');
  const Ctor = SkinnedBody as unknown as new (r: THREE.Group, m: THREE.SkinnedMesh) => SkinnedBody;
  return new Ctor(root, best);
}

const ZERO: Record<string, number> = {
  shoulderL: 0, shoulderL_fwd: 0, elbowL: 0, shoulderR: 0, shoulderR_fwd: 0, elbowR: 0,
  shoulderL_rot: 0, elbowL_rot: 0, shoulderR_rot: 0, elbowR_rot: 0, hipL_rot: 0, hipR_rot: 0,
  hipL: 0, kneeL: 0, hipR: 0, kneeR: 0, spine: 0, hipL_abd: 0, hipR_abd: 0,
};

const body = await loadBody();
body.setPose({ ...ZERO });
body.update();

const subdiv = buildSubdividedVrmSkin(body.skinMesh);
const posedPos = new Float32Array(subdiv.data.restPositions.length);
const posedNorm = new Float32Array(subdiv.data.restNormals.length);
subdiv.skinToWorld(posedPos, posedNorm);

// Tissue sim constructed at the ZERO pose — its BVH primitive order is
// grouped for these positions, exactly like app start-up.
const sim = new SoftTissueSim(subdiv.data, posedPos, posedNorm);
sim.setRestSurface(posedPos, posedNorm);
sim.reset();
sim.config.stiffness = 1.0;
sim.config.damping = 0.22;
sim.config.bulgeStrength = 0.75;
sim.config.creepRate = 1.0;
sim.config.substeps = 3;
for (let s = 0; s < 120; s++) sim.step(1 / 60);

// Swing both legs into a deep bend WITHOUT reset (the frame loop only
// re-syncs the rest surface) and let the tissue migrate there. Current
// positions now diverge strongly from the BVH's construction grouping.
body.setPose({ ...ZERO, hipL: -1.8, kneeL: 1.8, hipR: -1.8, kneeR: 1.8 });
body.update();
subdiv.skinToWorld(posedPos, posedNorm);
sim.setRestSurface(posedPos, posedNorm);
for (let s = 0; s < 300; s++) sim.step(1 / 60);

const hit: ContactHit = { distance: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0 };
function farCount(cloth: Cloth): { far: number; maxAbs: number } {
  let far = 0;
  let maxAbs = 0;
  for (let i = 0; i < cloth.vertexCount; i++) {
    if (sim.query(cloth.pos[i * 3], cloth.pos[i * 3 + 1], cloth.pos[i * 3 + 2], cloth.thickness, 0.06, hit)) {
      const d = Math.abs(hit.distance);
      if (d > maxAbs) maxAbs = d;
      if (d > 0.02) far++;
    }
  }
  return { far, maxAbs };
}

// The poison window: snapshot the render surface, then build the
// garment IMMEDIATELY — no sim step, no refit in between. This is
// exactly what rebuildCloth does on a panel click.
const rm = sim.renderMesh;
const rs = new RenderSurface(rm.positions, rm.normals, rm.indices);
const cloth = new Cloth(sim, body.parts, {
  preset: 'stockings',
  denier: 40,
  renderSurface: rs,
  calmSteps: 0,
});
const immediate = farCount(cloth);
check(
  'cloth built in the snapshot window is clean',
  immediate.far === 0,
  `far ${immediate.far}/${cloth.vertexCount}, max |d| ${(immediate.maxAbs * 1000).toFixed(1)}mm`,
);

// Control: one sim step refits the BVH; a fresh snapshot + build must
// be clean too (guards against the fix breaking the normal path).
sim.step(1 / 60);
const rs2 = new RenderSurface(rm.positions, rm.normals, rm.indices);
const cloth2 = new Cloth(sim, body.parts, {
  preset: 'stockings',
  denier: 40,
  renderSurface: rs2,
  calmSteps: 0,
});
const afterRefit = farCount(cloth2);
check(
  'cloth built after a refit is clean',
  afterRefit.far === 0,
  `far ${afterRefit.far}/${cloth2.vertexCount}, max |d| ${(afterRefit.maxAbs * 1000).toFixed(1)}mm`,
);

console.log(failures === 0 ? '\nrs-poison checks passed' : `\n${failures} rs-poison check(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
