/**
 * Capstan (Euler-Eytelwein) verification for Rapier soft-body ropes.
 *
 * A rope is wrapped `halfTurns * PI` radians around a fixed cylinder and loaded by
 * constant end forces under zero gravity. Theory says it holds while
 *
 *     F_load / F_hold <= exp(mu * theta)
 *
 * so for each configuration the largest holding ratio is measured by bisection and
 * compared with that bound.
 */
import RAPIER from '@dimforge/rapier3d-compat';
import { MEASURE_STEPS, ROPE_RADIUS, SEGMENT_LENGTH, SLIP_THRESHOLD, measureLimit } from './rope-fixture';

await RAPIER.init();
console.log(`rapier ${RAPIER.version()}`);
console.log(`rope radius ${ROPE_RADIUS * 1000}mm, segments ${SEGMENT_LENGTH * 1000}mm, zero gravity, constant end forces`);
console.log(`slip threshold ${SLIP_THRESHOLD * 100}cm over ${(MEASURE_STEPS / 60).toFixed(1)}s\n`);

const holdForce = 0.5;
console.log('mu    theta   theory     measured   measured/theory   stretch   ms/step   particles');
for (const mu of [0.2, 0.35, 0.5, 0.8]) {
  for (const halfTurns of [1, 3, 5]) {
    const theory = Math.exp(mu * halfTurns * Math.PI);
    const { limit, at } = measureLimit(
      { halfTurns, mu, solverIterations: 8, pgsIterations: 8, freq: 300 },
      holdForce,
    );
    console.log(
      [
        mu.toFixed(2).padEnd(6),
        `${halfTurns}pi`.padEnd(8),
        theory.toFixed(1).padEnd(11),
        limit.toFixed(1).padEnd(11),
        (limit / theory).toFixed(2).padEnd(17),
        `${(at.maxStretch * 100).toFixed(1)}%`.padEnd(10),
        at.msPerStep.toFixed(2).padEnd(10),
        String(at.particles),
      ].join(' '),
    );
  }
}
