/**
 * Shared fixture: a rope wrapped around a fixed horizontal cylinder, both ends leaving
 * tangentially, loaded by constant forces under zero gravity.
 */
import RAPIER from '@dimforge/rapier3d-compat';

export const CYLINDER_RADIUS = 0.05;
export const ROPE_RADIUS = 0.005;
export const SEGMENT_LENGTH = 0.01;
export const TAIL_LENGTH = 0.25;
export const PITCH = ROPE_RADIUS * 2 * 1.3;
export const SLIP_THRESHOLD = 0.02;
export const SETTLE_STEPS = 30;
export const MEASURE_STEPS = 150;

export interface RopeOptions {
  halfTurns: number;
  mu: number;
  loadForce: number;
  holdForce: number;
  solverIterations: number;
  pgsIterations: number;
  freq: number;
  selfContacts?: boolean;
}

export interface Outcome {
  slip: number;
  maxStretch: number;
  msPerStep: number;
  particles: number;
}

export function buildPath(halfTurns: number): number[] {
  const rho = CYLINDER_RADIUS + ROPE_RADIUS + 0.0005;
  const theta = halfTurns * Math.PI;
  const positions: number[] = [];

  const tailSegments = Math.round(TAIL_LENGTH / SEGMENT_LENGTH);
  const z0 = -(theta / (2 * Math.PI)) * PITCH * 0.5;

  for (let i = 0; i < tailSegments; i++) {
    positions.push(-rho, -TAIL_LENGTH + (i / tailSegments) * TAIL_LENGTH, z0);
  }

  const wrapSegments = Math.ceil((theta * rho) / SEGMENT_LENGTH);
  for (let i = 0; i <= wrapSegments; i++) {
    const a = Math.PI - (i / wrapSegments) * theta;
    const z = z0 + ((Math.PI - a) / (2 * Math.PI)) * PITCH;
    positions.push(rho * Math.cos(a), rho * Math.sin(a), z);
  }

  const zEnd = positions[positions.length - 1];
  for (let i = 1; i <= tailSegments; i++) {
    positions.push(rho, -(i / tailSegments) * TAIL_LENGTH, zEnd);
  }

  return positions;
}

export function makeWorld(solverIterations: number): RAPIER.World {
  const world = new RAPIER.World({ x: 0, y: 0, z: 0 });
  world.timestep = 1 / 60;
  world.numSolverIterations = solverIterations;
  return world;
}

export function addDrum(world: RAPIER.World, mu: number): void {
  world.createCollider(
    RAPIER.ColliderDesc.cylinder(0.4, CYLINDER_RADIUS)
      .setRotation({ x: Math.SQRT1_2, y: 0, z: 0, w: Math.SQRT1_2 })
      .setFriction(mu),
  );
}

export function addRope(world: RAPIER.World, opts: RopeOptions): RAPIER.SoftBody {
  const positions = buildPath(opts.halfTurns);
  const n = positions.length / 3;

  const edges: number[] = [];
  const bends: number[] = [];
  for (let i = 0; i + 1 < n; i++) {
    edges.push(i, i + 1);
    if (i + 2 < n) bends.push(i, i + 2);
  }

  const desc = new RAPIER.SoftBodyDesc(new Float32Array(positions))
    .setEdges(edges)
    .setBendEdges(bends)
    .setWire(edges)
    .setTensionOnly()
    .setParticleMass(0.002)
    .setParticleRadius(ROPE_RADIUS)
    .setSoftness(opts.freq, 1.0)
    .setSurfaceCollider(RAPIER.ColliderDesc.ball(ROPE_RADIUS).setFriction(opts.mu))
    .setAdditionalPgsIterations(opts.pgsIterations)
    .setCanSleep(false);

  if (opts.selfContacts) desc.setSelfContacts(true);

  return world.createSoftBody(desc);
}

export function pull(rope: RAPIER.SoftBody, holdForce: number, loadForce: number): void {
  const n = rope.numParticles();
  rope.resetForces(true);
  rope.addParticleForce(0, { x: 0, y: -holdForce, z: 0 }, true);
  rope.addParticleForce(n - 1, { x: 0, y: -loadForce, z: 0 }, true);
}

export function run(opts: RopeOptions): Outcome {
  const world = makeWorld(opts.solverIterations);
  addDrum(world, opts.mu);
  const rope = addRope(world, opts);
  const n = rope.numParticles();

  for (let s = 0; s < SETTLE_STEPS; s++) {
    pull(rope, opts.holdForce, opts.loadForce);
    world.step();
  }

  const loadStart = rope.particlePosition(n - 1).y;
  const holdStart = rope.particlePosition(0).y;

  let maxStretch = 0;
  const t0 = performance.now();
  for (let s = 0; s < MEASURE_STEPS; s++) {
    pull(rope, opts.holdForce, opts.loadForce);
    world.step();

    if (s % 10 === 9) {
      const p = rope.particlePositions();
      for (let i = 0; i + 1 < n; i++) {
        const d = Math.hypot(p[i * 3] - p[i * 3 + 3], p[i * 3 + 1] - p[i * 3 + 4], p[i * 3 + 2] - p[i * 3 + 5]);
        maxStretch = Math.max(maxStretch, d / SEGMENT_LENGTH - 1);
      }
    }
  }
  const msPerStep = (performance.now() - t0) / MEASURE_STEPS;

  const outcome: Outcome = {
    slip: Math.max(
      Math.abs(loadStart - rope.particlePosition(n - 1).y),
      Math.abs(holdStart - rope.particlePosition(0).y),
    ),
    maxStretch,
    msPerStep,
    particles: n,
  };
  world.free();
  return outcome;
}

/** Largest load/hold ratio at which the rope still does not slide. */
export function measureLimit(base: Omit<RopeOptions, 'loadForce' | 'holdForce'>, holdForce: number): { limit: number; at: Outcome } {
  const holds = (ratio: number) => run({ ...base, holdForce, loadForce: holdForce * ratio }).slip <= SLIP_THRESHOLD;

  let lo = 1;
  let hi = 4;
  while (holds(hi) && hi < 1e6) {
    lo = hi;
    hi *= 4;
  }
  for (let i = 0; i < 12; i++) {
    const mid = Math.sqrt(lo * hi);
    if (holds(mid)) lo = mid;
    else hi = mid;
  }
  return { limit: lo, at: run({ ...base, holdForce, loadForce: holdForce * lo }) };
}
