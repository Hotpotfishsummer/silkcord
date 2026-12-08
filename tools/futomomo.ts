import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { capsuleAxis } from '../src/body/selfCollision';
import { radiusAt, type BodyPart } from '../src/body/types';
import { solvePoseConstraints } from '../src/sim/poseSolve';
import { Rope } from '../src/sim/rope';
import { futomomoTieSpec, makeTie, tieViolation } from '../src/sim/ties';
import { generateWrap, type WrapSpec } from '../src/sim/wrap';

/**
 * Futomomo verification: folded-leg bundle wrap + knee lock.
 *
 *  A. Wrap path: with the knee fully flexed on the placeholder body, the
 *     generated bundle wrap must hug the thigh+shin pair (no point inside
 *     the flesh, none floating away), with a sane total length.
 *  B. Settle: an XPBD rope built from the wrap stays on the bundle.
 *  C. Knee lock: the futomomo tie (ankle held near the hip end of the
 *     thigh) blocks a knee-extension target in the pose solver.
 *
 * Run with: npm run poe:futomomo
 */

let failures = 0;
const body = new PlaceholderBody();
const REST: Record<string, number> = {
  shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0,
};

const _a = new THREE.Vector3();
const _b = new THREE.Vector3();
const _p = new THREE.Vector3();
const _closest = new THREE.Vector3();

function distToAxis(part: BodyPart, point: THREE.Vector3): number {
  capsuleAxis(part, _a, _b);
  new THREE.Line3(_a, _b).closestPointToPoint(point, true, _closest);
  return _closest.distanceTo(point);
}

function axisMidDistance(pa: BodyPart, pb: BodyPart): number {
  capsuleAxis(pa, _a, _b);
  const midA = _a.clone().lerp(_b, 0.5);
  capsuleAxis(pb, _a, _b);
  const midB = _a.clone().lerp(_b, 0.5);
  return midA.distanceTo(midB);
}

const thigh = body.parts.find((p) => p.name === 'thighL')!;
const shin = body.parts.find((p) => p.name === 'shinL')!;

// Find the knee-flexion sign that folds the shin back against the thigh.
let foldAngle = 0;
{
  let best = Number.POSITIVE_INFINITY;
  for (const candidate of [2.95, -2.95, 2.4, -2.4]) {
    body.setPose({ ...REST, kneeL: candidate });
    body.update();
    const d = axisMidDistance(thigh, shin);
    if (d < best) {
      best = d;
      foldAngle = candidate;
    }
  }
  body.setPose({ ...REST, kneeL: foldAngle });
  body.update();
  console.log(`fold: kneeL=${foldAngle} rad, thigh/shin axis-mid distance ${(best * 1000).toFixed(0)}mm`);
  if (best > 0.17) {
    console.log('  FAIL: shin does not fold against the thigh on this rig');
    failures++;
  }
}

const spec: WrapSpec = { part: 'thighL', pattern: 'futomomo', turns: 3, from: 0.45, to: 0.75, interference: 0.002 };

// --- A: wrap path -------------------------------------------------------------
{
  const wrap = generateWrap(body.parts, spec, 0.005, 0.01);
  const pts = wrap.restingWorld;
  let inside = 0;
  let floating = 0;
  let totalLen = 0;
  for (let i = 0; i < pts.length; i += 3) {
    _p.set(pts[i], pts[i + 1], pts[i + 2]);
    if (!Number.isFinite(_p.x + _p.y + _p.z)) {
      console.log('  FAIL: non-finite wrap point');
      failures++;
      break;
    }
    const dT = distToAxis(thigh, _p) - radiusAt(thigh, 0.6);
    const dS = distToAxis(shin, _p) - radiusAt(shin, 0.5);
    const clearanceToSurface = Math.min(dT, dS);
    if (clearanceToSurface < -0.004) inside++;
    if (clearanceToSurface > 0.045) floating++;
    if (i + 3 < pts.length) {
      totalLen += _p.distanceTo(new THREE.Vector3(pts[i + 3], pts[i + 4], pts[i + 5]));
    }
  }
  const n = pts.length / 3;
  console.log(
    `A wrap path: ${n} points, length ${(totalLen * 1000).toFixed(0)}mm, inside-flesh ${inside}, floating ${floating}`,
  );
  if (inside > n * 0.05 || floating > n * 0.05) {
    console.log('  FAIL: wrap does not hug the bundle');
    failures++;
  }
  if (totalLen < 0.7 || totalLen > 2.2) {
    console.log('  FAIL: wrap length outside the sane range for 3 bundle turns');
    failures++;
  }
}

// --- B: rope settle -------------------------------------------------------------
{
  const rope = new Rope(body.parts, thigh, spec, {
    radius: 0.005,
    segmentLength: 0.01,
    friction: 0.75,
    particleMass: 0.002,
  });
  for (let s = 0; s < 150; s++) rope.step(1 / 60);
  const pos = rope.positions();
  let sum = 0;
  let count = 0;
  let nonFinite = 0;
  for (let i = 0; i < rope.particleCount; i++) {
    _p.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
    if (!Number.isFinite(_p.x + _p.y + _p.z)) nonFinite++;
    const d = Math.min(distToAxis(thigh, _p) - radiusAt(thigh, 0.6), distToAxis(shin, _p) - radiusAt(shin, 0.5));
    sum += d;
    count++;
  }
  const meanClearance = sum / count;
  console.log(
    `B settle: maxStretch ${(rope.maxStretch() * 100).toFixed(1)}%, mean surface clearance ${(meanClearance * 1000).toFixed(1)}mm, nonFinite ${nonFinite}`,
  );
  if (nonFinite > 0 || rope.maxStretch() > 0.4 || meanClearance > 0.03) {
    console.log('  FAIL: rope did not settle onto the bundle');
    failures++;
  }
  rope.dispose();
}

// --- C: knee lock -----------------------------------------------------------------
{
  const tieSpec = futomomoTieSpec('L');
  const tie = makeTie(body.parts, tieSpec.id, tieSpec.partA, tieSpec.atA, tieSpec.partB, tieSpec.atB, 1);
  const target: Record<string, number> = { ...REST, kneeL: foldAngle * 0.15 };
  body.setPose(target);
  body.update();
  const before = tieViolation(body.parts, tie);
  console.log(`C knee lock: extension violation before solve ${(before * 1000).toFixed(1)}mm`);
  if (before < 0.03) {
    console.log('  FAIL: extending the knee did not stretch the futomomo tie — setup broken');
    failures++;
  }
  const pose = { ...target };
  solvePoseConstraints(body, pose, { ties: [tie], selfCollision: false, iterations: 40 });
  const after = tieViolation(body.parts, tie);
  console.log(
    `C after solve: violation ${(after * 1000).toFixed(1)}mm, knee ${target.kneeL.toFixed(2)} -> ${pose.kneeL.toFixed(2)} (fold was ${foldAngle.toFixed(2)})`,
  );
  if (after > 0.0025) {
    console.log('  FAIL: solver did not restore the knee lock');
    failures++;
  }
  if (Math.abs(pose.kneeL - foldAngle) > 0.45) {
    console.log('  FAIL: knee extended far past the lock despite the tie');
    failures++;
  }
}

if (failures > 0) {
  throw new Error(`${failures} futomomo check(s) failed`);
}
console.log('\nfutomomo checks passed');
