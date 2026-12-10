// @ts-nocheck -- headless measurement tool; runs under tsx, verified by execution.
/**
 * Stockings on the REAL VRM mesh: measure (a) cloth vertices penetrating
 * the skin and (b) cloth vertices floating loose off the skin, using the
 * app's own SkinnedMeshCollider as the measuring instrument.
 *
 * A vertex's signed distance comes from collider.query with the cloth
 * thickness as the probe radius: distance < 0 = inside the thickness
 * shell (penetrating), distance > 0 = gap above the shell.
 *
 * Scenarios: build at rest -> settle -> deep knee bend + return.
 * Run: npm run poe:stockings-vrm
 */
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedBody } from '../src/body/skinnedBody';
import { buildSubdividedVrmSkin } from '../src/body/vrmSubdiv';
import { Cloth } from '../src/sim/cloth';
import { RenderSurface, type RenderSurfaceHit } from '../src/sim/renderSurface';
import type { ContactHit } from '../src/sim/collider';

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

// The app renders the Phong-subdivided skin in its default (vrm_soft)
// mode; that surface bulges past the collision mesh. Build the same
// render-surface snapshot the app hands to the cloth.
const subdiv = buildSubdividedVrmSkin(body.skinMesh);
const posedPos = new Float32Array(subdiv.data.restPositions.length);
const posedNorm = new Float32Array(subdiv.data.restNormals.length);
subdiv.skinToWorld(posedPos, posedNorm);
const buildSurface = new RenderSurface(posedPos, posedNorm, subdiv.data.indices);

const cloth = new Cloth(body.collider, body.parts, {
  preset: 'stockings',
  denier: 80,
  renderSurface: buildSurface,
});
const hit: ContactHit = { distance: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0 };
const rsHit: RenderSurfaceHit = { distance: 0, nx: 0, ny: 1, nz: 0 };

/** Coverage against the RENDERED surface: vertices at/under the visible skin. */
function measureRender(label: string) {
  subdiv.skinToWorld(posedPos, posedNorm);
  const surface = new RenderSurface(posedPos, posedNorm, subdiv.data.indices);
  let under = 0;
  let worst = 0;
  let grazing = 0;
  for (let i = 0; i < cloth.vertexCount; i++) {
    if (!surface.query(cloth.pos[i * 3], cloth.pos[i * 3 + 1], cloth.pos[i * 3 + 2], 0.03, rsHit)) continue;
    if (rsHit.distance < 0) {
      under++;
      if (-rsHit.distance > worst) worst = -rsHit.distance;
    } else if (rsHit.distance < 0.0003) {
      grazing++;
    }
  }
  console.log(
    `${label} [render surface]: under visible skin ${under}/${cloth.vertexCount} (worst ${(worst * 1000).toFixed(2)}mm), grazing <0.3mm ${grazing}`,
  );
  return { under, worst };
}

function measure(label: string) {
  let pen = 0;
  let worstPen = 0;
  let loose = 0;
  let noHit = 0;
  let gapSum = 0;
  let gapCount = 0;
  let worstWhere = '';
  for (let i = 0; i < cloth.vertexCount; i++) {
    const x = cloth.pos[i * 3];
    const y = cloth.pos[i * 3 + 1];
    const z = cloth.pos[i * 3 + 2];
    if (!body.collider.query(x, y, z, cloth.thickness, 0.05, hit)) {
      noHit++;
      continue;
    }
    const d = hit.distance;
    if (d < -0.0005) {
      pen++;
      if (-d > worstPen) {
        worstPen = -d;
        worstWhere = `v${i} (piece ${Math.floor(i / 476)}, row ${Math.floor((i % 476) / 28)}, col ${i % 28})`;
      }
    } else {
      gapSum += d;
      gapCount++;
      if (d > 0.005) loose++;
    }
  }
  const n = cloth.vertexCount;
  console.log(
    `${label}: penetrating ${(pen / n * 100).toFixed(1)}% (worst ${(worstPen * 1000).toFixed(1)}mm at ${worstWhere || '-'}), ` +
    `floating>5mm ${(loose / n * 100).toFixed(1)}%, mean gap ${gapCount ? (gapSum / gapCount * 1000).toFixed(1) : '-'}mm, no-hit ${noHit}`,
  );
  return { penRate: pen / n, worstPen, looseRate: loose / n };
}

let failures = 0;
function expect(label: string, ok: boolean) {
  if (!ok) {
    failures++;
    console.log(`[FAIL] ${label}`);
  }
}

const built = measure('build (pre-draped)');
// Build-instant looseness tolerance is 3%, looser than the settled-state
// 2%: at the build instant the floaters are (a) vertices bridging the
// popliteal fossa — fabric correctly spans the hollow instead of diving
// in, so the closest-surface gap reads 5-7mm — and (b) render-lift
// stacking (facet allowance + up to 4mm of render lift vs the flat
// collider). Both settle under the strict bound within 2s (rest check
// below) and measureRender confirms 0 vertices under the visible skin.
expect('build: no penetration, no looseness', built.penRate === 0 && built.looseRate < 0.03);
const builtR = measureRender('build');
expect('build: nothing under the rendered skin', builtR.under === 0);
for (let s = 0; s < 120; s++) cloth.step(1 / 60);
const rest = measure('rest settle 2s');
expect('rest: no penetration, no looseness', rest.penRate === 0 && rest.looseRate < 0.02);
const restR = measureRender('rest settle 2s');
expect('rest: nothing under the rendered skin', restR.under === 0);

// Deep knee bend over 1s, hold 0.5s, return over 1s — app-like slew.
const bend = (steps: number, from: number, to: number) => {
  for (let s = 0; s < steps; s++) {
    const u = (s + 1) / steps;
    const k = from + (to - from) * u;
    body.setPose({ ...ZERO, kneeL: k, kneeR: k, hipL: -0.35 * (k / 1.9), hipR: -0.35 * (k / 1.9) });
    body.update();
    cloth.step(1 / 60);
  }
};
bend(60, 0, 1.9);
for (let s = 0; s < 30; s++) cloth.step(1 / 60);
const bent = measure('deep knee bend (1.9 rad)');
// Residual tolerance is for the knee crease itself: two surfaces pinch
// there, and sub-2mm / sub-1% is at the contact shell's own resolution.
expect('bend: penetration contained', bent.penRate < 0.01 && bent.worstPen < 0.003);
const bentR = measureRender('deep knee bend (1.9 rad)');
expect('bend: rendered skin exposure contained', bentR.under < cloth.vertexCount * 0.01 && bentR.worst < 0.0005);
bend(60, 1.9, 0);
for (let s = 0; s < 60; s++) cloth.step(1 / 60);
const end = measure('returned to rest + 1s');
expect('return: fully recovered', end.penRate === 0 && end.looseRate < 0.02);
const endR = measureRender('returned to rest + 1s');
expect('return: nothing under the rendered skin', endR.under === 0);
console.log(failures === 0 ? '\nstockings-vrm checks passed' : `\n${failures} stockings-vrm check(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
