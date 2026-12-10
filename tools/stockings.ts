// @ts-nocheck -- headless verification tool; runs under tsx, verified by execution.
/**
 * Stockings (tight leg garment) verification:
 *  1. Torso presets survive the multi-piece refactor: corset 360 verts,
 *     skirt 480 verts, both settle finite.
 *  2. stockingFabric is monotone in denier (stiffer + thicker + snugger).
 *  3. Stockings (80D) settle 10s on still legs: >= 90% of vertices within
 *     [-2mm, +10mm] of a leg capsule surface, all finite.
 *  4. Bent knees (1.2 rad) + hip swing for 5s: >= 85% in band, no vertex
 *     farther than 60mm from the leg surfaces (no explosion/slide-off).
 *  5. A shin helix rope over the stocking, coupled for 3s: everything
 *     finite and the rope's deepest skin penetration stays >= -6mm
 *     (the fabric keeps the rope off the skin by ~its thickness).
 * Run: npm run poe:stockings
 */
import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { radiusAt } from '../src/body/types';
import { BodyContactCollider } from '../src/sim/capsuleContact';
import { ClothView } from '../src/render/clothView';
import { Cloth, stockingFabric } from '../src/sim/cloth';
import { coupleRopesAndCloth } from '../src/sim/coupling';
import { Rope } from '../src/sim/rope';

let failures = 0;
function check(name, ok, detail) {
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures++;
}

const REST = { shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0, spine: 0 };

function freshBody(pose = {}) {
  const body = new PlaceholderBody();
  body.setPose({ ...REST, ...pose });
  body.update();
  return body;
}

/** Signed distance from a world point to the nearest leg capsule surface (m). */
function legSurfaceGap(body, x, y, z) {
  const v = new THREE.Vector3(x, y, z);
  let best = Infinity;
  for (const name of ['thighL', 'shinL', 'thighR', 'shinR']) {
    const part = body.parts.find((p) => p.name === name);
    const local = v.clone().applyMatrix4(new THREE.Matrix4().copy(part.matrix).invert());
    const t = THREE.MathUtils.clamp(local.y / part.length, 0, 1);
    const axial = Math.abs(local.y - t * part.length);
    const radial = Math.hypot(local.x, local.z);
    const gap = Math.hypot(Math.max(0, axial), Math.max(0, radial - radiusAt(part, t)));
    // Signed: negative when inside the capsule (radially) and within the axial span.
    const signed = local.y >= 0 && local.y <= part.length ? radial - radiusAt(part, t) : gap;
    if (Math.abs(signed) < Math.abs(best)) best = signed;
    if (signed >= 0 && gap < best) best = Math.min(best, gap);
  }
  return best;
}

function bandStats(body, cloth) {
  let inBand = 0;
  let maxAbs = 0;
  let finite = true;
  for (let i = 0; i < cloth.vertexCount; i++) {
    const x = cloth.pos[i * 3];
    const y = cloth.pos[i * 3 + 1];
    const z = cloth.pos[i * 3 + 2];
    if (!Number.isFinite(x + y + z)) {
      finite = false;
      continue;
    }
    const gap = legSurfaceGap(body, x, y, z);
    if (gap > -0.002 && gap < 0.01) inBand++;
    if (Math.abs(gap) > maxAbs) maxAbs = Math.abs(gap);
  }
  return { rate: inBand / cloth.vertexCount, maxAbs, finite };
}

// ---- 1. torso presets after refactor ---------------------------------------
for (const [preset, want] of [['corset_band', 360], ['skirt_wrap', 480]]) {
  const body = freshBody();
  const cloth = new Cloth(new BodyContactCollider(body.parts), body.parts, { preset });
  for (let s = 0; s < 120; s++) cloth.step(1 / 60);
  let finite = true;
  for (let i = 0; i < cloth.pos.length; i++) if (!Number.isFinite(cloth.pos[i])) finite = false;
  check(`torso preset ${preset} intact`, cloth.vertexCount === want && finite, `verts ${cloth.vertexCount} (want ${want})`);
}

// ---- 2. fabric monotonicity ---------------------------------------------------
{
  const f20 = stockingFabric(20);
  const f120 = stockingFabric(120);
  check(
    'stockingFabric monotone in denier',
    f120.stretchCompliance < f20.stretchCompliance && f120.thickness > f20.thickness && f120.restScale < f20.restScale,
    `compliance ${f20.stretchCompliance.toExponential(1)} -> ${f120.stretchCompliance.toExponential(1)}, thickness ${(f20.thickness * 1000).toFixed(2)} -> ${(f120.thickness * 1000).toFixed(2)}mm`,
  );
}

// ---- 3. still settle ------------------------------------------------------------
{
  const body = freshBody();
  const cloth = new Cloth(new BodyContactCollider(body.parts), body.parts, { preset: 'stockings', denier: 80 });
  check('stockings vertex count', cloth.vertexCount === 2 * 28 * 17, `verts ${cloth.vertexCount}`);
  for (let s = 0; s < 600; s++) cloth.step(1 / 60);
  const st = bandStats(body, cloth);
  check('stockings settle in band', st.finite && st.rate >= 0.9, `in band ${(st.rate * 100).toFixed(0)}%, max |gap| ${(st.maxAbs * 1000).toFixed(1)}mm`);
}

// ---- 4. bent knees ---------------------------------------------------------------
{
  const body = freshBody({ kneeL: 1.2, kneeR: 1.2, hipL: -0.5, hipR: -0.5 });
  const cloth = new Cloth(new BodyContactCollider(body.parts), body.parts, { preset: 'stockings', denier: 80 });
  for (let s = 0; s < 300; s++) {
    // Swing the hips while stepping so the garment sees moving joints.
    const phase = Math.sin(s / 30) * 0.15;
    body.setPose({ ...REST, kneeL: 1.2, kneeR: 1.2, hipL: -0.5 + phase, hipR: -0.5 - phase });
    body.update();
    cloth.step(1 / 60);
  }
  const st = bandStats(body, cloth);
  check('stockings survive knee bend', st.finite && st.rate >= 0.85 && st.maxAbs < 0.06, `in band ${(st.rate * 100).toFixed(0)}%, max |gap| ${(st.maxAbs * 1000).toFixed(1)}mm`);
}

// ---- 5. rope over stocking ---------------------------------------------------------
{
  const body = freshBody();
  const collider = new BodyContactCollider(body.parts);
  const cloth = new Cloth(collider, body.parts, { preset: 'stockings', denier: 80 });
  const rope = new Rope(body.parts, body.parts, {
    part: 'shinL', pattern: 'helix', turns: 3, from: 0.25, to: 0.75, interference: 0.002,
  }, {
    radius: 0.005, segmentLength: 0.01, friction: 0.5, particleMass: 0.002,
    tightness: 0.92, cinchDuration: 0.6, pinEnds: true, bindAnchors: true,
  });
  for (let s = 0; s < 180; s++) {
    cloth.step(1 / 60);
    rope.step(1 / 60);
    coupleRopesAndCloth([rope], cloth, 2);
  }
  const pos = rope.positions();
  let finite = true;
  let minGap = Infinity;
  for (let i = 0; i < rope.particleCount; i++) {
    const x = pos[i * 3];
    const y = pos[i * 3 + 1];
    const z = pos[i * 3 + 2];
    if (!Number.isFinite(x + y + z)) finite = false;
    const gap = legSurfaceGap(body, x, y, z) - 0.005; // rope centre -> skin surface minus rope radius
    if (gap < minGap) minGap = gap;
  }
  const st = bandStats(body, cloth);
  check('rope over stocking coupled', finite && st.finite && minGap > -0.006, `rope deepest skin approach ${(minGap * 1000).toFixed(1)}mm, cloth in band ${(st.rate * 100).toFixed(0)}%`);
}

// ---- 6. calmPose: pre-drape + quiet return ---------------------------------------
// The contrast garment is the corset: stockings already have bind anchors
// (which dominate disturbance recovery), while torso garments rely on the
// calm blend as their only home-returning force.
{
  const disturb = (cloth) => {
    for (let i = 100; i < 220; i++) cloth.pos[i * 3] += 0.03;
    cloth.prevPos.set(cloth.pos);
    cloth.vel.fill(0);
  };
  const bodyA = freshBody();
  const calm = new Cloth(new BodyContactCollider(bodyA.parts), bodyA.parts, { preset: 'corset_band' });
  const d0 = calm.calmDistance();
  disturb(calm);
  for (let s = 0; s < 240; s++) calm.step(1 / 60);
  const dCalm = calm.calmDistance();

  const bodyB = freshBody();
  const noCalm = new Cloth(new BodyContactCollider(bodyB.parts), bodyB.parts, {
    preset: 'corset_band', calmBlend: 0,
  });
  disturb(noCalm);
  for (let s = 0; s < 240; s++) noCalm.step(1 / 60);
  const dNoCalm = noCalm.calmDistance();

  const bodyC = freshBody();
  const stock = new Cloth(new BodyContactCollider(bodyC.parts), bodyC.parts, { preset: 'stockings', denier: 80 });
  check(
    'calmPose returns garment to equilibrium',
    d0 < 0.003 && stock.calmDistance() < 0.003 && dCalm < 0.008 && dCalm < dNoCalm * 0.7,
    `corset calm distance at build ${(d0 * 1000).toFixed(1)}mm, after disturbance+4s quiet: calm ${(dCalm * 1000).toFixed(1)}mm vs no-calm ${(dNoCalm * 1000).toFixed(1)}mm`,
  );
}

// ---- 7. strain field + sheen attribute --------------------------------------------
{
  const body = freshBody();
  const cloth = new Cloth(new BodyContactCollider(body.parts), body.parts, { preset: 'stockings', denier: 80 });
  cloth.computeStrain();
  let mean = 0;
  let finite = true;
  for (let i = 0; i < cloth.vertexCount; i++) {
    if (!Number.isFinite(cloth.strain[i])) finite = false;
    mean += cloth.strain[i];
  }
  mean /= cloth.vertexCount;
  const patchMean = () => {
    let s = 0;
    for (let i = 200; i < 340; i++) s += cloth.strain[i];
    return s / 140;
  };
  const before = patchMean();
  for (let i = 200; i < 340; i++) cloth.pos[i * 3] += 0.03;
  cloth.computeStrain();
  const after = patchMean();
  check(
    'strain field sane + responds to stretch',
    finite && mean > -0.02 && mean < 0.15 && after > before + 0.02,
    `worn mean strain ${(mean * 100).toFixed(1)}%, patch ${(before * 100).toFixed(1)}% -> ${(after * 100).toFixed(1)}% after +30mm shove`,
  );

  const view = new ClothView(cloth, new THREE.MeshStandardMaterial());
  view.update();
  const attr = view.mesh.geometry.getAttribute('aStrain');
  let attrMax = -Infinity;
  for (let i = 0; i < attr.count; i++) attrMax = Math.max(attrMax, attr.getX(i));
  check(
    'cloth view streams aStrain',
    attr.count === cloth.vertexCount && attrMax > 0.02,
    `aStrain count ${attr.count}, max ${attrMax.toFixed(3)}`,
  );
  view.dispose();
}

console.log(failures === 0 ? '\nstockings checks passed' : `\n${failures} stockings check(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
