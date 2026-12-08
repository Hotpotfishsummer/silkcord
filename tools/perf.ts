/**
 * Two questions that set the performance budget for the whole simulator:
 *
 *  1. Does a bigger solver budget buy back the capstan accuracy lost on long wraps?
 *  2. What does a rope cost per step as it gets longer, with and without self-contacts?
 */
import RAPIER from '@dimforge/rapier3d-compat';
import { addDrum, addRope, makeWorld, measureLimit, pull } from './rope-fixture';

await RAPIER.init();
console.log(`rapier ${RAPIER.version()}\n`);

console.log('=== 1. solver budget vs holding limit (mu=0.5, theta=3pi, theory 111.3) ===');
console.log('iters  pgs    freq    measured   vs theory   stretch   ms/step');
for (const [iters, pgs, freq] of [
  [8, 8, 300],
  [16, 8, 300],
  [8, 32, 300],
  [32, 8, 300],
  [8, 8, 1000],
  [32, 32, 1000],
] as const) {
  const { limit, at } = measureLimit({ halfTurns: 3, mu: 0.5, solverIterations: iters, pgsIterations: pgs, freq }, 0.5);
  console.log(
    [
      String(iters).padEnd(7),
      String(pgs).padEnd(7),
      String(freq).padEnd(8),
      limit.toFixed(1).padEnd(11),
      (limit / 111.3).toFixed(2).padEnd(11),
      `${(at.maxStretch * 100).toFixed(1)}%`.padEnd(10),
      at.msPerStep.toFixed(2),
    ].join(' '),
  );
}

console.log('\n=== 2. cost per step vs rope length (mu=0.5, 8 substeps, 8 pgs) ===');
console.log('halfTurns  particles  no self-contacts   with self-contacts');
for (const halfTurns of [1, 3, 5, 9, 15]) {
  const row: string[] = [`${halfTurns}pi`.padEnd(11)];
  const particles: number[] = [];
  for (const selfContacts of [false, true]) {
    const world = makeWorld(8);
    addDrum(world, 0.5);
    const rope = addRope(world, {
      halfTurns,
      mu: 0.5,
      loadForce: 5,
      holdForce: 5,
      solverIterations: 8,
      pgsIterations: 8,
      freq: 300,
      selfContacts,
    });
    particles.push(rope.numParticles());
    for (let s = 0; s < 30; s++) {
      pull(rope, 5, 5);
      world.step();
    }
    const t0 = performance.now();
    for (let s = 0; s < 120; s++) {
      pull(rope, 5, 5);
      world.step();
    }
    row.push(`${((performance.now() - t0) / 120).toFixed(2)}ms`.padEnd(19));
    world.free();
  }
  console.log(`${row[0]}${String(particles[0]).padEnd(11)}${row[1]}${row[2]}`);
}
