// @ts-nocheck -- headless verification tool; runs under tsx, verified by execution.
/**
 * Validation-report verification: three forearm-wrap scenarios fed
 * through buildValidationReport —
 *  A) helix + double half-hitch finish, normal tightness: the knot must
 *     grade locked and the overall verdict must not be a warning.
 *  B) helix with NO finishing knot: the report must carry the
 *     'knot-none' note.
 *  C) drum bench with 4 N imposed end tension (the calibrated pressure
 *     fixture from poe:pressure): the pressure finding must grade as a
 *     warning. An over-tightened wrap on a limb evades pressure by
 *     bunching axially in this solver, so C uses imposed tension.
 * Run: npm run poe:validate
 */
import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { detectSelfCollisions } from '../src/body/selfCollision';
import { Rope } from '../src/sim/rope';
import { partByName } from '../src/sim/ties';
import { buildValidationReport } from '../src/sim/validate';
import { garmentAttenuation } from '../src/sim/pressure';
import { stockingFabric } from '../src/sim/cloth';

const REST = {
  shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0, spine: 0,
};

function scenario(name: string, spec: object, options: object) {
  const body = new PlaceholderBody();
  body.setPose({ ...REST });
  body.update();
  const part = partByName(body.parts, 'forearmL');
  // Collider restricted to the wrapped part: at the placeholder's rest
  // pose the hanging forearm nearly touches the thigh, and the resulting
  // two-capsule pinch dominates the peak pressure (25-34 kPa spikes on a
  // handful of particles at ANY tightness) — that is a fixture artifact,
  // not wrap pressure. The app reports on the full body, where such a
  // pinch is a genuine finding.
  const rope = new Rope([part], part, spec, options);
  for (let s = 0; s < 120; s++) rope.step(1 / 60);
  // Measure under dynamic load, averaged over a window: lambda-based
  // pressure is a per-substep correction rate, so a single step's value
  // depends on whether that step happened to load the contact. Gentle
  // swinging (gravity on) keeps the contacts honestly loaded, as in the
  // app; the reported peak is the window mean of each step's top-3 mean.
  let peakSum = 0;
  let maxDepth = 0;
  for (let s = 0; s < 60; s++) {
    const t = s / 60;
    body.setPose({ ...REST, shoulderL: 0.15 + 0.15 * Math.sin(t * 0.9), elbowL: 0.3 + 0.3 * Math.sin(t * 1.3) });
    body.update();
    rope.step(1 / 60);
    const sorted = Array.from(rope.contactPressures()).sort((x, y) => y - x);
    const top = sorted.slice(0, Math.min(3, sorted.length));
    peakSum += top.length > 0 ? top.reduce((a, b) => a + b, 0) / top.length : 0;
    const depths = rope.contactDepths();
    for (let i = 0; i < depths.length; i++) maxDepth = Math.max(maxDepth, depths[i]);
  }
  const hits = detectSelfCollisions(body.parts);
  const report = buildValidationReport({
    ropes: [{ peakPressurePa: peakSum / 60, maxDepthMm: maxDepth * 1000, knot: rope.knotReport() }],
    ties: [],
    selfCollision: hits.length > 0 ? { a: hits[0].a, b: hits[0].b, depthMm: hits[0].depth * 1000 } : null,
  });
  console.log(`--- ${name}: overall=${report.overall}`);
  for (const f of report.findings) {
    console.log(`    [${f.severity}] ${f.code} ${JSON.stringify(f.values)}`);
  }
  return report;
}

const base = {
  radius: 0.005, segmentLength: 0.01, friction: 0.5, particleMass: 0.002, cinchDuration: 0.6,
  // Ends pinned (the app default): unpinned and unanchored, a wrap under
  // gravity simply sheds off the tapered part and there is nothing left
  // to measure.
  pinEnds: true, bindAnchors: false,
};
// Scenario A is deliberately GENTLE (1% cinch, minimal interference):
// at the app's working tightness a 5%-cinched rope on a 30mm-radius
// forearm genuinely reaches ~30 kPa by Laplace (T ~ 10 N) — the bands
// are doing their job there, so the "normal" fixture must be a light
// wrap for the no-warning expectation to mean anything.
const a = scenario('A hitch2 gentle', {
  part: 'forearmL', pattern: 'helix', turns: 2, from: 0.2, to: 0.85, interference: 0.0005, knot: 'hitch2',
}, { ...base, tightness: 0.99 });
const b = scenario('B no knot', {
  part: 'forearmL', pattern: 'helix', turns: 2, from: 0.2, to: 0.85, interference: 0.002, knot: 'none',
}, { ...base, tightness: 0.95 });
// Scenario C runs on the calibrated drum bench (as in poe:pressure): an
// over-tightened wrap on a limb evades pressure by bunching axially in
// this solver, so the pressure-grading check uses externally imposed
// end tension on a uniform drum, where Laplace pressure is exact.
function scenarioDrum() {
  const drum = {
    name: 'drum',
    matrix: new THREE.Matrix4(),
    length: 0.12,
    radiusA: 0.05,
    radiusB: 0.05,
  };
  const rope = new Rope([drum], drum, {
    part: 'drum', pattern: 'helix', turns: 3, from: 0.25, to: 0.75, interference: 0.002, knot: 'none',
  }, {
    radius: 0.005, segmentLength: 0.01, friction: 0.5, particleMass: 0.002,
    tightness: 1, cinchDuration: 0, gravity: 0, pinEnds: false, bindAnchors: false,
  });
  const n = rope.particleCount;
  let peakSum = 0;
  for (let s = 0; s < 120; s++) {
    const p = rope.positions();
    const tip = new THREE.Vector3(p[(n - 1) * 3], p[(n - 1) * 3 + 1], p[(n - 1) * 3 + 2]);
    const tipPrev = new THREE.Vector3(p[(n - 4) * 3], p[(n - 4) * 3 + 1], p[(n - 4) * 3 + 2]);
    const head = new THREE.Vector3(p[0], p[1], p[2]);
    const headNext = new THREE.Vector3(p[9], p[10], p[11]);
    const tEnd = tip.clone().sub(tipPrev).normalize();
    const tStart = head.clone().sub(headNext).normalize();
    rope.setParticleForce(n - 1, tEnd.x * 4, tEnd.y * 4, tEnd.z * 4);
    rope.setParticleForce(0, tStart.x * 4, tStart.y * 4, tStart.z * 4);
    rope.step(1 / 60);
    if (s >= 90) {
      const sorted = Array.from(rope.contactPressures()).sort((x, y) => y - x);
      const top = sorted.slice(0, 3);
      peakSum += top.reduce((a, b) => a + b, 0) / top.length;
    }
  }
  const report = buildValidationReport({
    ropes: [{ peakPressurePa: peakSum / 30, maxDepthMm: 0, knot: rope.knotReport() }],
    ties: [],
    selfCollision: null,
  });
  console.log(`--- C drum over-tension: overall=${report.overall}`);
  for (const f of report.findings) console.log(`    [${f.severity}] ${f.code} ${JSON.stringify(f.values)}`);
  return report;
}
const c = scenarioDrum();

// D) Garment attenuation: unit factors + report band judged on skin
// pressure. 10mm rope: 40D stocking t=1.14mm -> 0.814; 120D t=2.02mm
// -> 0.712; corset t=2.5mm -> 0.667. A 6.5kPa peak (discomfort/warn
// bare) under 120D reads 4.6kPa skin (above-comfort/note).
const att40 = garmentAttenuation(0.01, stockingFabric(40).thickness);
const att120 = garmentAttenuation(0.01, stockingFabric(120).thickness);
const attCorset = garmentAttenuation(0.01, 0.0025);
console.log(`--- D attenuation: 40D=${att40.toFixed(3)} 120D=${att120.toFixed(3)} corset=${attCorset.toFixed(3)}`);
const bare = buildValidationReport({
  ropes: [{ peakPressurePa: 6500, maxDepthMm: 0, knot: null }],
  ties: [], selfCollision: null,
});
const dressed = buildValidationReport({
  ropes: [{ peakPressurePa: 6500, maxDepthMm: 0, knot: null }],
  ties: [], selfCollision: null,
  pressureZone: { part: 'thighL', peakPa: 6500, dosePaS: 20000 },
  garment: { label: 'stockings 120D', thicknessMm: stockingFabric(120).thickness * 1000, ropeDiameterMm: 10 },
});
for (const f of dressed.findings) console.log(`    [${f.severity}] ${f.code} ${JSON.stringify(f.values)}`);

const find = (r, code) => r.findings.find((f) => f.code === code);
const ok =
  a.overall !== 'warn' &&
  find(a, 'knot-locked') !== undefined &&
  find(b, 'knot-none') !== undefined &&
  find(c, 'pressure')?.severity === 'warn' &&
  Math.abs(att40 - 0.814) < 0.002 &&
  Math.abs(att120 - 0.712) < 0.002 &&
  Math.abs(attCorset - 0.667) < 0.002 &&
  find(bare, 'pressure')?.severity === 'warn' &&
  find(dressed, 'pressure')?.severity === 'note' &&
  find(dressed, 'pressure')?.values.skinPeakKpa === 4.6 &&
  find(dressed, 'pressure-zone')?.values.skinDoseKpaS === 14.2;
console.log(ok ? 'validate checks passed' : 'validate checks FAILED');
process.exit(ok ? 0 : 1);
