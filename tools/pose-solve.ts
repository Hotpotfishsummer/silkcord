import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { detectSelfCollisions } from '../src/body/selfCollision';
import type { BodyMesh, BodyPart, BodyProxy, Pose } from '../src/body/types';
import { solvePoseConstraints } from '../src/sim/poseSolve';
import { DOUBLE_COLUMN_WRISTS, makeTie, tieViolation } from '../src/sim/ties';

/**
 * Pose-constraint solver verification (src/sim/poseSolve.ts + src/sim/ties.ts).
 *
 *  A. Tie blocking: a double column tie between the wrists on the placeholder
 *     body. Raising one arm violates the tie; the solver must pull the pose
 *     back to within tolerance without touching unrelated joints.
 *  B. Self-collision projection: a synthetic two-key arm whose forearm is
 *     driven across the torso; the solver must rotate it back out.
 *  C. Timing on the placeholder body.
 *
 * Run with: npm run poe:pose-solve
 */

let failures = 0;

// --- A: tie blocking ---------------------------------------------------------
{
  const body = new PlaceholderBody();
  const rest: Record<string, number> = {
    shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0,
  };
  body.setPose(rest);
  body.update();
  // Cinch 1.0 (limit = rest distance): this rig has no adduction DOF, so its
  // wrists cannot get closer than the rest distance — a tighter limit would
  // be infeasible and the solver would (correctly) stall at the floor.
  const tie = makeTie(body.parts, DOUBLE_COLUMN_WRISTS.id, DOUBLE_COLUMN_WRISTS.partA, DOUBLE_COLUMN_WRISTS.atA, DOUBLE_COLUMN_WRISTS.partB, DOUBLE_COLUMN_WRISTS.atB, 1.0);
  console.log(`A tie: wrist-to-wrist limit ${(tie.maxDistance * 1000).toFixed(0)}mm`);

  const target: Record<string, number> = { ...rest, shoulderL: 1.2 };
  body.setPose(target);
  body.update();
  const before = tieViolation(body.parts, tie);
  console.log(`A raised arm: tie violation before solve ${(before * 1000).toFixed(1)}mm`);
  if (before < 0.015) {
    console.log('  FAIL: raising the arm did not stretch the tie — test setup broken');
    failures++;
  }

  const pose = { ...target };
  // Teleporting the arm against a cinched tie is the extreme case (324mm of
  // violation at once); the app's slew-limited drags present ~10-30mm per
  // frame and converge in a few iterations. Give the stress case room.
  const result = solvePoseConstraints(body, pose, { ties: [tie], selfCollision: false, iterations: 40 });
  const after = tieViolation(body.parts, tie);
  console.log(
    `A after solve: violation ${(after * 1000).toFixed(1)}mm, iterations ${result.iterationsUsed}, ` +
      `shoulderL ${target.shoulderL.toFixed(2)} -> ${pose.shoulderL.toFixed(2)}, hipL untouched ${pose.hipL === 0}`,
  );
  if (after > 0.002) {
    console.log('  FAIL: solver did not restore the tie limit');
    failures++;
  }
  if (pose.hipL !== 0 || pose.kneeR !== 0) {
    console.log('  FAIL: solver moved unrelated joints');
    failures++;
  }
}

// --- B: synthetic arm-across-torso projection --------------------------------
class SyntheticArmBody implements BodyProxy {
  readonly parts: BodyPart[] = [];
  readonly mesh: BodyMesh = {
    positions: new Float32Array(0),
    normals: new Float32Array(0),
    indices: new Uint32Array(0),
  };
  private pose: Record<string, number> = { cross: 0, elbow: 0 };

  constructor() {
    const mk = (name: string, radius: number): BodyPart => ({
      name,
      matrix: new THREE.Matrix4(),
      length: 0.25,
      radiusA: radius,
      radiusB: radius,
    });
    this.parts.push(mk('torso', 0.11), mk('upperArmL', 0.04), mk('forearmL', 0.028));
    this.parts[0].length = 0.5;
    this.parts[1].length = 0.28;
    this.parts[2].length = 0.26;
    this.updatePartsOnly();
  }

  setPose(pose: Pose): void {
    for (const key of Object.keys(pose)) this.pose[key] = pose[key];
  }

  update(): void {
    this.updatePartsOnly();
  }

  updatePartsOnly(): void {
    const setPart = (part: BodyPart, origin: THREE.Vector3, dir: THREE.Vector3) => {
      const y = dir.clone().normalize();
      const x = new THREE.Vector3(0, 0, 1);
      const z = new THREE.Vector3().crossVectors(x, y).normalize();
      x.crossVectors(y, z).normalize();
      part.matrix.makeBasis(x, y, z);
      part.matrix.setPosition(origin);
    };
    const [torso, upper, fore] = this.parts;
    setPart(torso, new THREE.Vector3(0, 0.9, 0), new THREE.Vector3(0, 1, 0));
    const a = this.pose.cross;
    const e = this.pose.elbow;
    const shoulder = new THREE.Vector3(0.19, 1.32, 0.085);
    const d1 = new THREE.Vector3(-Math.sin(a), -Math.cos(a), 0);
    setPart(upper, shoulder, d1);
    const elbowPos = shoulder.clone().addScaledVector(d1, upper.length);
    const total = a + e;
    const d2 = new THREE.Vector3(-Math.sin(total), -Math.cos(total), 0);
    setPart(fore, elbowPos, d2);
  }
}

{
  const body = new SyntheticArmBody();
  const pose: Record<string, number> = { cross: 1.15, elbow: 0.35 };
  body.setPose(pose);
  body.update();
  const before = detectSelfCollisions(body.parts);
  console.log(
    `B arm across torso: ${before.length} hit(s) before solve` +
      (before.length ? `, worst ${before[0].a}x${before[0].b} ${(before[0].depth * 1000).toFixed(1)}mm` : ''),
  );
  if (before.length === 0) {
    console.log('  FAIL: synthetic pose did not penetrate — test setup broken');
    failures++;
  }
  const result = solvePoseConstraints(body, pose, { ties: [] });
  const after = detectSelfCollisions(body.parts);
  const worstAfter = after.length ? after[0].depth : 0;
  console.log(
    `B after solve: worst residual ${(worstAfter * 1000).toFixed(2)}mm, iterations ${result.iterationsUsed}, ` +
      `cross 1.15 -> ${pose.cross.toFixed(2)}, elbow 0.35 -> ${pose.elbow.toFixed(2)}`,
  );
  if (worstAfter > 0.0025) {
    console.log('  FAIL: solver left penetration beyond its tolerance behind');
    failures++;
  }
}

// --- C: timing -----------------------------------------------------------------
{
  const body = new PlaceholderBody();
  const rest: Record<string, number> = {
    shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0,
  };
  body.setPose(rest);
  body.update();
  const tie = makeTie(body.parts, 't', 'forearmL', 0.85, 'forearmR', 0.85, 0.95);
  const pose = { ...rest, shoulderL: 1.2, elbowL: 0.8 };
  const start = performance.now();
  const result = solvePoseConstraints(body, pose, { ties: [tie] });
  const ms = performance.now() - start;
  console.log(`C timing: full solve (tie + self-collision) ${ms.toFixed(2)} ms, ${result.iterationsUsed} iterations`);
}

if (failures > 0) {
  throw new Error(`${failures} pose-solve check(s) failed`);
}
console.log('\npose-solve checks passed');
