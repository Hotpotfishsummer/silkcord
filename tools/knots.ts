// @ts-nocheck -- headless verification tool; runs under tsx, verified by execution.
/**
 * Template-knot verification: the same 2-turn forearm wrap finished three
 * ways — plain overlapped tail (no knot), a lark's-head finish, and the
 * double half-hitch finish — settled, then loaded for 6 simulated seconds
 * with a steady extraction pull on the tail along its exit tangent. Bind
 * anchors and end pins are OFF and gravity is zero with the arm still
 * (an unanchored wrap sheds under gravity regardless of finish — the
 * variable under test is extraction resistance).
 * Expectations (primary metric = wrap loosening: feeding steals arc
 * from the turns and lifts them off the surface): the plain tail
 * loosens the wrap by millimetres; both knotted finishes keep the
 * cinch. The double hitch ends 'locked'; the lark's head is the weaker
 * finish — it holds the cinch but its latch may flicker under load.
 * Run: npm run poe:knots
 */
import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { radiusAt } from '../src/body/types';
import { Rope } from '../src/sim/rope';
import { partByName } from '../src/sim/ties';

const REST: Record<string, number> = {
  shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0, spine: 0,
};
const RADIUS = 0.005;
const PULL_N = 2.5;

function axisFrame(part) {
  const e = part.matrix.elements;
  return {
    origin: new THREE.Vector3(e[12], e[13], e[14]),
    axis: new THREE.Vector3(e[4], e[5], e[6]).normalize(),
  };
}

function toLocal(part, world: THREE.Vector3): THREE.Vector3 {
  return world.clone().applyMatrix4(new THREE.Matrix4().copy(part.matrix).invert());
}

function run(kind: string) {
  const body = new PlaceholderBody();
  body.setPose({ ...REST });
  body.update();
  const part = partByName(body.parts, 'forearmL');
  const rope = new Rope(body.parts, part, {
    part: 'forearmL', pattern: 'helix', turns: 2, from: 0.2, to: 0.85, interference: 0.002,
    knot: kind === 'none' ? 'none' : kind,
  }, {
    radius: RADIUS, segmentLength: 0.01, friction: 0.5, particleMass: 0.002,
    tightness: 0.95, cinchDuration: 0.6, pinEnds: false, bindAnchors: false,
    // Gravity off and the arm held still: with nothing pinned, gravity +
    // swinging sheds an unanchored wrap regardless of its finish — the
    // variable under test is extraction resistance, not shedding.
    gravity: 0,
  });
  const n = rope.particleCount;
  const tail = n - 1;

  // Settle (cinch) at rest.
  for (let s = 0; s < 120; s++) rope.step(1 / 60);
  const posS = rope.positions();
  // Reference particle: the knot core's start (or, without a knot, the
  // last turn's start). Tail slip is measured RELATIVE to it — the whole
  // unanchored wrap may migrate on the tapered part as a unit (that is
  // the bind anchors' problem in the app); the knot's own job is to stop
  // rope feeding through the finish, which is the relative motion.
  const ref = rope.knotReport()?.coreStart ?? n - Math.round(n / 2);
  const tailLocal0 = toLocal(part, new THREE.Vector3(posS[tail * 3], posS[tail * 3 + 1], posS[tail * 3 + 2]));
  const refLocal0 = toLocal(part, new THREE.Vector3(posS[ref * 3], posS[ref * 3 + 1], posS[ref * 3 + 2]));
  // Wrap loosening: mean surface gap of the wrap's own particles. If the
  // tail feeds through the finish, the turns lose arc and lift off the
  // surface; a locked finish keeps the cinch.
  const meanGap = (positions: Float32Array): number => {
    const f = axisFrame(part);
    let sum = 0;
    for (let i = 0; i < ref; i++) {
      const p = new THREE.Vector3(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]);
      const rel = p.clone().sub(f.origin);
      const t = THREE.MathUtils.clamp(rel.dot(f.axis) / part.length, 0, 1);
      const axial = f.origin.clone().addScaledVector(f.axis, t * part.length);
      sum += p.distanceTo(axial) - radiusAt(part, t) - RADIUS;
    }
    return sum / ref;
  };
  const gap0 = meanGap(posS);
  const { origin, axis } = axisFrame(part);
  const t0 = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const p = new THREE.Vector3(posS[i * 3], posS[i * 3 + 1], posS[i * 3 + 2]);
    t0[i] = p.sub(origin).dot(axis) / part.length;
  }
  const report0 = rope.knotReport();

  // Load: steady extraction pull on the tail, along its own exit tangent
  // (the direction that drags the working end back through the finish).
  let lastReport = report0;
  for (let step = 0; step < 360; step++) {
    const p = rope.positions();
    const tip = new THREE.Vector3(p[tail * 3], p[tail * 3 + 1], p[tail * 3 + 2]);
    const prev = new THREE.Vector3(p[(tail - 3) * 3], p[(tail - 3) * 3 + 1], p[(tail - 3) * 3 + 2]);
    const tangent = tip.sub(prev).normalize();
    rope.setParticleForce(tail, tangent.x * PULL_N, tangent.y * PULL_N, tangent.z * PULL_N);
    rope.step(1 / 60);
    if (step % 120 === 119) lastReport = rope.knotReport();
  }

  const pos = rope.positions();
  const tailLocal1 = toLocal(part, new THREE.Vector3(pos[tail * 3], pos[tail * 3 + 1], pos[tail * 3 + 2]));
  const refLocal1 = toLocal(part, new THREE.Vector3(pos[ref * 3], pos[ref * 3 + 1], pos[ref * 3 + 2]));
  const tailSlip = tailLocal0.distanceTo(tailLocal1);
  const relSlip = tailLocal1.sub(refLocal1).distanceTo(tailLocal0.sub(refLocal0));
  let driftSum = 0;
  for (let i = 0; i < n; i++) {
    const p = new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
    const f = axisFrame(part);
    driftSum += Math.abs(p.sub(f.origin).dot(f.axis) / part.length - t0[i]);
  }
  return {
    kind,
    particles: n,
    tailSlipMm: tailSlip * 1000,
    relSlipMm: relSlip * 1000,
    loosenMm: (meanGap(pos) - gap0) * 1000,
    meanDriftPct: (driftSum / n) * 100,
    report: lastReport,
  };
}

const results = [run('none'), run('lark'), run('hitch2'), run('square'), run('granny')];
for (const r of results) {
  const rep = r.report
    ? `knot=${r.report.kind} pairs=${r.report.pairs} latched=${r.report.latchedLocking}/${r.report.lockingPairs} maxPairSlip=${r.report.maxSlipMm}mm state=${r.report.state}`
    : 'knot=none';
  console.log(
    `${r.kind.padEnd(7)}: topology=${r.report?.topology ?? '-'}  particles=${r.particles} wrap loosening ${r.loosenMm.toFixed(1)}mm | tail slip rel ${r.relSlipMm.toFixed(1)}mm | mean axial drift ${r.meanDriftPct.toFixed(1)}% | ${rep}`,
  );
}

const none = results[0];
const lark = results[1];
const hitch = results[2];
const square = results[3];
const granny = results[4];
// Scheme-A square/granny: identical particle count and sum phi, only the
// second loop's chirality differs — the capstan latch pricing cannot
// distinguish them, so topology classification is gated statically and
// the dynamic numbers are reported as measured. Square must at least
// hold the cinch like hitch2; whether granny measurably slips more is
// an experimental result, printed either way, never tuned into existence.
console.log(
  `square vs granny dynamics: loosening ${square.loosenMm.toFixed(2)}mm vs ${granny.loosenMm.toFixed(2)}mm, ` +
  `states ${square.report?.state} vs ${granny.report?.state}, ` +
  `maxPairSlip ${square.report?.maxSlipMm}mm vs ${granny.report?.maxSlipMm}mm`,
);
// The knot's job is to stop the tail feeding through and loosening the
// wrap; whole-wrap migration on the tapered part is the bind anchors'
// domain (off here by design) and is only reported. The lark's head is
// the weaker finish: it must hold the cinch with little pair slip, but
// its latch may flicker between locked and friction-held under load.
const ok =
  hitch.report?.state === 'locked' &&
  hitch.loosenMm <= 1.5 &&
  lark.loosenMm <= 1.5 &&
  (lark.report?.maxSlipMm ?? 99) <= 5 &&
  none.loosenMm >= 2.5 &&
  square.report?.topology === 'square' &&
  granny.report?.topology === 'granny' &&
  square.particles === granny.particles &&
  square.loosenMm <= 1.5;
console.log(ok ? 'knots checks passed' : 'knots checks FAILED');
process.exit(ok ? 0 : 1);
