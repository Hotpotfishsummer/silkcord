import { PlaceholderBody } from '../src/body/placeholder';
import { solvePoseConstraints } from '../src/sim/poseSolve';
import { hogtieTies, tieViolation } from '../src/sim/ties';

/**
 * Hogtie verification: the closed kinematic chain.
 *
 * The hogtie tie set (wrist column + ankle column + wrist-to-ankle connectors
 * per side) is created in a flexed pose. A target that extends one knee and
 * raises one arm must then be blocked by the CHAIN: no single tie in the set
 * touches the knee directly, yet the knee must stay flexed because extending
 * it would drag the bound ankle away from the bound wrist.
 *
 * Run with: npm run poe:hogtie
 */

let failures = 0;
const body = new PlaceholderBody();
const REST: Record<string, number> = {
  shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0,
};

const tiedPose: Record<string, number> = { ...REST, kneeL: 2.2, kneeR: 2.2, elbowL: 1.1, elbowR: 1.1 };
body.setPose(tiedPose);
body.update();
const ties = hogtieTies(body.parts, 1);
console.log(`hogtie ties: ${ties.map((t) => `${t.id} ${(t.maxDistance * 1000).toFixed(0)}mm`).join(', ')}`);

const target: Record<string, number> = { ...tiedPose, kneeL: 0.2, shoulderL: 1.2 };
body.setPose(target);
body.update();
const before = ties.map((t) => ({ id: t.id, v: tieViolation(body.parts, t) }));
const worstBefore = Math.max(...before.map((b) => b.v));
console.log(
  `escape target: worst violation ${(worstBefore * 1000).toFixed(1)}mm (${before
    .filter((b) => b.v > 0.005)
    .map((b) => `${b.id} ${(b.v * 1000).toFixed(0)}mm`)
    .join(', ')})`,
);
if (worstBefore < 0.04) {
  console.log('  FAIL: escape target did not stretch the chain — setup broken');
  failures++;
}

const pose = { ...target };
const result = solvePoseConstraints(body, pose, { ties, selfCollision: false, iterations: 40 });
const after = ties.map((t) => tieViolation(body.parts, t));
const worstAfter = Math.max(...after);
console.log(
  `after solve: worst violation ${(worstAfter * 1000).toFixed(1)}mm in ${result.iterationsUsed} iterations, ` +
    `kneeL ${target.kneeL} -> ${pose.kneeL.toFixed(2)} (tied at 2.2), shoulderL ${target.shoulderL} -> ${pose.shoulderL.toFixed(2)}`,
);
if (worstAfter > 0.0025) {
  console.log('  FAIL: solver did not restore the hogtie chain');
  failures++;
}
// The chain constrains the ankle-to-wrist distance, not the knee alone: the
// solver may buy some knee extension by flexing the hip / moving the shoulder
// (as a real hogtie allows). What must not happen is reaching the target.
if (pose.kneeL < 1.4) {
  console.log('  FAIL: knee escaped the chain (extended below 1.4 rad toward the 0.2 target)');
  failures++;
}

if (failures > 0) {
  throw new Error(`${failures} hogtie check(s) failed`);
}
console.log('\nhogtie checks passed');
