/**
 * Capstan (Euler-Eytelwein) verification for the main pure-TS XPBD rope
 * (`src/sim/rope.ts`) — the counterpart of `tools/capstan.ts`, which measures
 * the old Rapier placeholder rope. Same grid, same loading, same slip rule, so
 * the two solvers can be compared line by line:
 *
 *     mu in {0.2, 0.35, 0.5, 0.8}, theta in {1pi, 3pi, 5pi}, hold force 0.5 N,
 *     zero gravity, settle 30 steps + measure 150 steps at 60 Hz,
 *     slip = end particle moves > 2 cm along its tangent during measurement.
 *
 * Adaptation to the XPBD rope's API: the wrap is a `helix` around a capsule
 * "drum" part (radius 50 mm, the same drum as the Rapier fixture) and the ends
 * are left free (`pinEnds: false`). Constant end forces are applied with
 * `setParticleForce`, along the rope's tangent at each end — at the start end
 * against the path direction (hold), at the far end along it (load).
 *
 * One deliberate deviation from the Rapier fixture: the wrap is generated with
 * the app's own `interference: 0.002` preload instead of a +0.5 mm clearance.
 * The XPBD contact friction is positional — its static-friction budget is
 * `mu * normalPush`, and a rope resting at clearance on a rigid drum produces
 * almost no normal push, so without preload the friction model never engages
 * (verified: measured limits come out flat in mu). The Rapier solver derives
 * normal force from tension instead, so it needs no preload. Theory
 * says the rope holds while
 *
 *     F_load / F_hold <= exp(mu * theta)
 *
 * so for each configuration the largest holding ratio is measured by bisection
 * and compared with that bound.
 */
import * as THREE from 'three';
import type { BodyPart } from '../src/body/types';
import { Rope } from '../src/sim/rope';

const CYLINDER_RADIUS = 0.05;
const ROPE_RADIUS = 0.005;
const SEGMENT_LENGTH = 0.01;
const SLIP_THRESHOLD = 0.02;
/**
 * A run only counts as "holding" if the rope also stays intact: with an
 * anchored-friction solver the end-slip rule alone can be gamed by trading
 * slip for elongation, so runs stretching past 20% are failures too. (The
 * Rapier table has no such guard; several of its "limits" already sit above
 * 100% stretch, i.e. elongation failures by this rule.)
 */
const MAX_HOLD_STRETCH = 0.2;
const SETTLE_STEPS = 30;
const MEASURE_STEPS = 150;
const HOLD_FORCE = 0.5;
const DT = 1 / 60;
/** Bisection cap: if the rope still holds here, the limit is reported as `>cap`. */
const RATIO_CAP = 16384;

interface Outcome {
  slip: number;
  maxStretch: number;
  msPerStep: number;
  particles: number;
}

function run(halfTurns: number, mu: number, loadForce: number): Outcome {
  const drum: BodyPart = {
    name: 'drum',
    matrix: new THREE.Matrix4(),
    length: 0.12,
    radiusA: CYLINDER_RADIUS,
    radiusB: CYLINDER_RADIUS,
  };

  const rope = new Rope([drum], drum, {
    part: 'drum',
    pattern: 'helix',
    turns: halfTurns / 2,
    from: 0.25,
    to: 0.75,
    interference: 0.002,
  }, {
    radius: ROPE_RADIUS,
    segmentLength: SEGMENT_LENGTH,
    friction: mu,
    particleMass: 0.002,
    gravity: 0,
    tightness: 1,
    cinchDuration: 0,
    skinCompliance: 0,
    pinEnds: false,
  });

  const n = rope.particleCount;
  const p = rope.positions();

  // Tangents at both ends from the initial path.
  const t0 = new THREE.Vector3(p[3] - p[0], p[4] - p[1], p[5] - p[2]).normalize();
  const last = (n - 1) * 3;
  const tN = new THREE.Vector3(
    p[last] - p[last - 3],
    p[last + 1] - p[last - 2],
    p[last + 2] - p[last - 1],
  ).normalize();

  rope.setParticleForce(0, -t0.x * HOLD_FORCE, -t0.y * HOLD_FORCE, -t0.z * HOLD_FORCE);
  rope.setParticleForce(n - 1, tN.x * loadForce, tN.y * loadForce, tN.z * loadForce);

  for (let s = 0; s < SETTLE_STEPS; s++) rope.step(DT);

  const start = new Float32Array(p);
  let maxStretch = 0;
  const tStart = performance.now();
  for (let s = 0; s < MEASURE_STEPS; s++) {
    rope.step(DT);
    if (s % 10 === 9) maxStretch = Math.max(maxStretch, rope.maxStretch());
  }
  const msPerStep = (performance.now() - tStart) / MEASURE_STEPS;

  // End slip along each end's tangent (the Rapier fixture measures the same
  // quantity, projected on Y where its tails hang vertically).
  const slip0 = Math.abs(
    (p[0] - start[0]) * t0.x + (p[1] - start[1]) * t0.y + (p[2] - start[2]) * t0.z,
  );
  const slipN = Math.abs(
    (p[last] - start[last]) * tN.x +
    (p[last + 1] - start[last + 1]) * tN.y +
    (p[last + 2] - start[last + 2]) * tN.z,
  );

  const outcome: Outcome = {
    slip: Math.max(slip0, slipN),
    maxStretch,
    msPerStep,
    particles: n,
  };
  rope.dispose();
  return outcome;
}

function measureLimit(halfTurns: number, mu: number): { limit: number; capped: boolean; at: Outcome } {
  const holds = (ratio: number) => {
    const outcome = run(halfTurns, mu, HOLD_FORCE * ratio);
    return outcome.slip <= SLIP_THRESHOLD && outcome.maxStretch <= MAX_HOLD_STRETCH;
  };

  let lo = 1;
  let hi = 4;
  while (holds(hi) && hi < RATIO_CAP) {
    lo = hi;
    hi *= 4;
  }
  if (hi >= RATIO_CAP && holds(RATIO_CAP)) {
    return { limit: RATIO_CAP, capped: true, at: run(halfTurns, mu, HOLD_FORCE * RATIO_CAP) };
  }
  for (let i = 0; i < 10; i++) {
    const mid = Math.sqrt(lo * hi);
    if (holds(mid)) lo = mid;
    else hi = mid;
  }
  return { limit: lo, capped: false, at: run(halfTurns, mu, HOLD_FORCE * lo) };
}

// Sanity: with no friction the capstan bound is 1 — any load above the hold
// force must slip. If this fails, the harness (not the solver) is broken.
{
  const frictionless = run(1, 0, HOLD_FORCE * 2);
  console.log(
    `sanity mu=0, ratio=2: slip ${(frictionless.slip * 100).toFixed(1)}cm ` +
    `(threshold ${SLIP_THRESHOLD * 100}cm) — ${frictionless.slip > SLIP_THRESHOLD ? 'OK, slips as theory requires' : 'FAIL, harness or friction model is wrong'}\n`,
  );
}

console.log('xpbd rope (src/sim/rope.ts), substeps 10, iterations 4, stretch compliance 1e-6');
console.log(`rope radius ${ROPE_RADIUS * 1000}mm, segments ${SEGMENT_LENGTH * 1000}mm, drum radius ${CYLINDER_RADIUS * 1000}mm, zero gravity, constant end forces`);
console.log(`slip threshold ${SLIP_THRESHOLD * 100}cm over ${(MEASURE_STEPS / 60).toFixed(1)}s\n`);

console.log('mu    theta   theory     measured   measured/theory   stretch   ms/step   particles');
for (const mu of [0.2, 0.35, 0.5, 0.8]) {
  for (const halfTurns of [1, 3, 5]) {
    const theory = Math.exp(mu * halfTurns * Math.PI);
    const { limit, capped, at } = measureLimit(halfTurns, mu);
    console.log(
      [
        mu.toFixed(2).padEnd(6),
        `${halfTurns}pi`.padEnd(8),
        theory.toFixed(1).padEnd(11),
        (capped ? `>${limit.toFixed(0)}` : limit.toFixed(1)).padEnd(11),
        (limit / theory).toFixed(2).padEnd(17),
        `${(at.maxStretch * 100).toFixed(1)}%`.padEnd(10),
        at.msPerStep.toFixed(2).padEnd(10),
        String(at.particles),
      ].join(' '),
    );
  }
}
