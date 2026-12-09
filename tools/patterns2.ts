import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { capsuleAxis } from '../src/body/selfCollision';
import { radiusAt, type BodyPart } from '../src/body/types';
import { solvePoseConstraints } from '../src/sim/poseSolve';
import { Rope } from '../src/sim/rope';
import { ebiTies, takatekoteTies, tieViolation, type Tie } from '../src/sim/ties';
import { generateWrap, type WrapSpec } from '../src/sim/wrap';

/**
 * Verification for the second pattern batch: hishi （龟甲缚）, mermaid （人鱼缚）,
 * takatekote （高手小手缚）, ebi （海老缚）.
 *
 *  A. Hishi generator: finite elliptical double-helix with front crossings
 *     at multiple heights.
 *  B. Mermaid generator: bundle path hugs the leg pairs; rope settles.
 *  C. Takatekote ties: swinging an arm forward from the behind-back pose is
 *     blocked by the forearm-to-chest connectors.
 *  D. Ebi ties: unfolding the hip from the seated fold is blocked by the
 *     ankle-to-chest connectors.
 *
 * Run with: npm run poe:patterns2
 */

let failures = 0;
const body = new PlaceholderBody();
const REST: Record<string, number> = {
  shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0,
};
const part = (name: string): BodyPart => body.parts.find((p) => p.name === name)!;
const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _c = new THREE.Vector3();

function distToAxis(p: BodyPart, point: THREE.Vector3): number {
  capsuleAxis(p, _a, _b);
  new THREE.Line3(_a, _b).closestPointToPoint(point, true, _c);
  return _c.distanceTo(point);
}

function checkTieBlocking(
  label: string,
  ties: Tie[],
  target: Record<string, number>,
  guardKey: string,
  minShortfall: number,
): void {
  body.setPose(target);
  body.update();
  const worstBefore = Math.max(...ties.map((t) => tieViolation(body.parts, t)));
  console.log(`${label}: escape violation before solve ${(worstBefore * 1000).toFixed(1)}mm`);
  if (worstBefore < 0.02) {
    console.log(`  FAIL: escape target did not stretch the ${label} ties — setup broken`);
    failures++;
    return;
  }
  const pose = { ...target };
  solvePoseConstraints(body, pose, { ties, selfCollision: false, iterations: 40 });
  body.setPose(pose);
  body.update();
  const worstAfter = Math.max(...ties.map((t) => tieViolation(body.parts, t)));
  // Other joints may compensate (hip/shoulder trade-offs), so the guard is
  // how far SHORT of the escape target the solver holds the key joint.
  const shortfall = Math.abs(pose[guardKey] - target[guardKey]);
  console.log(
    `${label}: after solve worst ${(worstAfter * 1000).toFixed(1)}mm, ${guardKey} held ${shortfall.toFixed(2)} rad short of the target`,
  );
  if (worstAfter > 0.0025) {
    console.log(`  FAIL: solver did not restore the ${label} ties`);
    failures++;
  }
  if (shortfall < minShortfall) {
    console.log(`  FAIL: ${guardKey} got too close to its escape target`);
    failures++;
  }
}

// --- A: hishi ---------------------------------------------------------------------
body.setPose(REST);
body.update();
{
  const spec: WrapSpec = { part: 'torso', pattern: 'hishi', turns: 3, from: 0.1, to: 0.9, interference: 0.002 };
  const wrap = generateWrap(body.parts, spec, 0.005, 0.01);
  const torso = part('torso');
  const inv = torso.matrix.clone().invert();
  const v = new THREE.Vector3();
  const frontBands = new Set<number>();
  let totalLen = 0;
  let prev: THREE.Vector3 | null = null;
  let finite = true;
  for (let i = 0; i < wrap.restingWorld.length; i += 3) {
    v.set(wrap.restingWorld[i], wrap.restingWorld[i + 1], wrap.restingWorld[i + 2]);
    if (!Number.isFinite(v.x + v.y + v.z)) finite = false;
    if (prev) totalLen += v.distanceTo(prev);
    prev = v.clone();
    v.applyMatrix4(inv);
    if (v.z > 0.08) frontBands.add(Math.round(v.y / 0.05));
  }
  console.log(`A hishi: length ${(totalLen * 1000).toFixed(0)}mm, front crossings at ${frontBands.size} heights, finite ${finite}`);
  if (!finite || totalLen < 3.5 || totalLen > 8 || frontBands.size < 5) {
    console.log('  FAIL: hishi structure wrong');
    failures++;
  }
}

// --- B: mermaid ---------------------------------------------------------------------
{
  const spec: WrapSpec = { part: 'thighL', pattern: 'mermaid', turns: 4, from: 0.1, to: 0.9, interference: 0.002 };
  const wrap = generateWrap(body.parts, spec, 0.005, 0.01);
  const legs = [part('thighL'), part('thighR'), part('shinL'), part('shinR')];
  const v = new THREE.Vector3();
  let inside = 0;
  let totalLen = 0;
  let prev: THREE.Vector3 | null = null;
  for (let i = 0; i < wrap.restingWorld.length; i += 3) {
    v.set(wrap.restingWorld[i], wrap.restingWorld[i + 1], wrap.restingWorld[i + 2]);
    if (prev) totalLen += v.distanceTo(prev);
    prev = v.clone();
    const clearance = Math.min(...legs.map((leg) => distToAxis(leg, v) - radiusAt(leg, 0.5)));
    if (clearance < -0.005) inside++;
  }
  const n = wrap.restingWorld.length / 3;
  console.log(`B mermaid: ${n} points, length ${(totalLen * 1000).toFixed(0)}mm, inside-flesh ${inside}`);
  if (inside > n * 0.05 || totalLen < 2.5 || totalLen > 5.5) {
    console.log('  FAIL: mermaid path does not hug the leg bundle');
    failures++;
  }
  const rope = new Rope(body.parts, part('thighL'), spec, {
    radius: 0.005, segmentLength: 0.01, friction: 0.75, particleMass: 0.002,
  });
  for (let s = 0; s < 150; s++) rope.step(1 / 60);
  console.log(`B mermaid settle: maxStretch ${(rope.maxStretch() * 100).toFixed(1)}%`);
  if (rope.maxStretch() > 0.4) {
    console.log('  FAIL: mermaid rope did not settle');
    failures++;
  }
  rope.dispose();
}

// --- C: takatekote ties ---------------------------------------------------------------
{
  const tiedPose = { ...REST, shoulderL: -0.55, shoulderR: -0.55, elbowL: 2.0, elbowR: 2.0 };
  body.setPose(tiedPose);
  body.update();
  const ties = takatekoteTies(body.parts, 1);
  checkTieBlocking('C takatekote', ties, { ...tiedPose, shoulderL: 0.9 }, 'shoulderL', 0.4);
}

// --- D: ebi ties -------------------------------------------------------------------------
{
  const tiedPose = { ...REST, hipL: 1.9, hipR: 1.9, kneeL: 1.2, kneeR: 1.2 };
  body.setPose(tiedPose);
  body.update();
  const ties = ebiTies(body.parts, 1);
  checkTieBlocking('D ebi', ties, { ...tiedPose, hipL: 0.2 }, 'hipL', 0.45);
}

if (failures > 0) {
  throw new Error(`${failures} patterns2 check(s) failed`);
}
console.log('\npatterns2 checks passed');
