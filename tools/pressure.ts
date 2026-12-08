import * as THREE from 'three';
import type { BodyPart } from '../src/body/types';
import { Rope } from '../src/sim/rope';
import { laplacePressure, paToMmHg, pressureBand } from '../src/sim/pressure';

/**
 * Pressure-metric verification for the main XPBD rope (src/sim/rope.ts).
 *
 * The solver now reports per-particle contact pressure from the accumulated
 * normal lambda: F = lambda / dtSub^2, P = F / (segment length x rope
 * diameter). This tool cross-checks that lambda route against the independent
 * Laplace law P = T / (R * w) on the capstan drum fixture:
 *
 *  A. Uniform tension: equal end forces (ratio 1), wrap angle 3pi. The
 *     tension is ~uniform, so the mean contact pressure should match
 *     T / (R * 2r) and the mean per-particle normal force should match
 *     T * (segment angle) = T * segLen / R.
 *  B. Capstan gradient: ratio 4 at mu 0.5 — pressure must rise from the hold
 *     end toward the load end (tension, and with it normal force, grows
 *     along the wrap in the load direction).
 *
 * Run with: npm run poe:pressure
 */

const HOLD = 0.5;
const DRUM_RADIUS = 0.05;
const ROPE_RADIUS = 0.005;
const SEG_LEN = 0.01;

function buildRope(mu: number, halfTurns: number): { rope: Rope; drum: BodyPart } {
  const drum: BodyPart = {
    name: 'drum',
    matrix: new THREE.Matrix4(),
    length: 0.12,
    radiusA: DRUM_RADIUS,
    radiusB: DRUM_RADIUS,
  };
  const rope = new Rope(
    [drum],
    drum,
    {
      part: 'drum',
      pattern: 'helix',
      turns: halfTurns / 2,
      from: 0.25,
      to: 0.75,
      interference: 0.002,
    },
    {
      radius: ROPE_RADIUS,
      segmentLength: SEG_LEN,
      friction: mu,
      particleMass: 0.002,
      gravity: 0,
      tightness: 1,
      cinchDuration: 0,
      skinCompliance: 0,
      pinEnds: false,
    },
  );
  return { rope, drum };
}

function applyEndForces(rope: Rope, holdForce: number, loadForce: number): void {
  const n = rope.particleCount;
  const p = rope.positions();
  const t0 = new THREE.Vector3(p[3] - p[0], p[4] - p[1], p[5] - p[2]).normalize();
  const last = (n - 1) * 3;
  const tN = new THREE.Vector3(p[last] - p[last - 3], p[last + 1] - p[last - 2], p[last + 2] - p[last - 1]).normalize();
  rope.setParticleForce(0, -t0.x * holdForce, -t0.y * holdForce, -t0.z * holdForce);
  rope.setParticleForce(n - 1, tN.x * loadForce, tN.y * loadForce, tN.z * loadForce);
}

function settle(rope: Rope, steps: number): void {
  for (let s = 0; s < steps; s++) rope.step(1 / 60);
}

function contactStats(rope: Rope): { meanP: number; meanF: number; peakP: number; count: number } {
  const pressures = rope.contactPressures();
  const forces = rope.contactForces();
  let sumP = 0;
  let sumF = 0;
  let peakP = 0;
  let count = 0;
  for (let i = 0; i < rope.particleCount; i++) {
    if (forces[i] > 1e-6) {
      sumP += pressures[i];
      sumF += forces[i];
      if (pressures[i] > peakP) peakP = pressures[i];
      count++;
    }
  }
  return { meanP: count ? sumP / count : 0, meanF: count ? sumF / count : 0, peakP, count };
}

let failures = 0;

// --- Case A: uniform tension, Laplace cross-check ---------------------------
{
  const tension = 1.0;
  const { rope } = buildRope(0.5, 3);
  applyEndForces(rope, tension, tension);
  settle(rope, 90);
  const stats = contactStats(rope);
  const expectedP = laplacePressure(tension, DRUM_RADIUS, 2 * ROPE_RADIUS);
  const expectedF = tension * (SEG_LEN / DRUM_RADIUS);
  const ratioP = stats.meanP / expectedP;
  const ratioF = stats.meanF / expectedF;
  console.log(
    `A uniform T=${tension}N: mean pressure ${stats.meanP.toFixed(0)} Pa vs Laplace ${expectedP.toFixed(0)} Pa (x${ratioP.toFixed(2)}), ` +
      `mean normal force ${stats.meanF.toFixed(3)} N vs T*dTheta ${expectedF.toFixed(3)} N (x${ratioF.toFixed(2)}), ` +
      `peak ${stats.peakP.toFixed(0)} Pa, ${stats.count} contact particles`,
  );
  if (ratioP < 0.4 || ratioP > 2.5) {
    console.log('  FAIL: lambda pressure is not within a factor 2.5 of the Laplace prediction');
    failures++;
  }
  if (ratioF < 0.4 || ratioF > 2.5) {
    console.log('  FAIL: per-particle normal force is not within a factor 2.5 of T*dTheta');
    failures++;
  }
}

// --- Case B: capstan gradient ----------------------------------------------
{
  const { rope } = buildRope(0.5, 3);
  applyEndForces(rope, HOLD, HOLD * 4);
  settle(rope, 90);
  const pressures = rope.contactPressures();
  const forces = rope.contactForces();
  const contactIdx: number[] = [];
  for (let i = 0; i < rope.particleCount; i++) {
    if (forces[i] > 1e-6) contactIdx.push(i);
  }
  const third = Math.max(1, Math.floor(contactIdx.length / 3));
  const holdSide = contactIdx.slice(0, third);
  const loadSide = contactIdx.slice(-third);
  const mean = (idx: number[]) => idx.reduce((a, i) => a + pressures[i], 0) / idx.length;
  const holdP = mean(holdSide);
  const loadP = mean(loadSide);
  const peak = rope.peakPressure();
  console.log(
    `B gradient ratio=4: hold-side ${holdP.toFixed(0)} Pa -> load-side ${loadP.toFixed(0)} Pa (x${(loadP / Math.max(holdP, 1e-9)).toFixed(2)}), ` +
      `peak ${peak.toFixed(0)} Pa = ${(peak / 1000).toFixed(2)} kPa = ${paToMmHg(peak).toFixed(0)} mmHg, band '${pressureBand(peak)}'`,
  );
  if (!(loadP > holdP * 1.2)) {
    console.log('  FAIL: pressure does not rise toward the load end');
    failures++;
  }
}

if (failures > 0) {
  throw new Error(`${failures} pressure check(s) failed`);
}
console.log('\npressure checks passed');
