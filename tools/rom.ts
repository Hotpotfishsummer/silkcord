import { PlaceholderBody } from '../src/body/placeholder';
import { measureRemainingRom } from '../src/sim/rom';
import { DOUBLE_COLUMN_WRISTS, futomomoTieSpec, makeTie } from '../src/sim/ties';

/**
 * Remaining-ROM verification.
 *
 *  A. Untied at rest: shoulder flexion sweep is uncapped by constraints.
 *  B. Double column tie at rest: the same sweep is blocked early, by the tie.
 *  C. Futomomo tie at a folded knee: knee extension has almost no room left,
 *     blocked by the futomomo tie, while the untied knee is uncapped.
 *
 * Run with: npm run poe:rom
 */

let failures = 0;
const body = new PlaceholderBody();
const REST: Record<string, number> = {
  shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0,
};

// --- A/B: wrist tie ----------------------------------------------------------------
body.setPose(REST);
body.update();
const free = measureRemainingRom(body, REST, { ties: [], selfCollision: false });
console.log(
  `A untied shoulderL: +${free.shoulderL.plus.degrees}° (capped ${free.shoulderL.plus.capped}), -${free.shoulderL.minus.degrees}°`,
);
if (!free.shoulderL.plus.capped) {
  console.log('  FAIL: untied shoulder sweep should be uncapped');
  failures++;
}

const wristTie = makeTie(
  body.parts,
  DOUBLE_COLUMN_WRISTS.id,
  DOUBLE_COLUMN_WRISTS.partA,
  DOUBLE_COLUMN_WRISTS.atA,
  DOUBLE_COLUMN_WRISTS.partB,
  DOUBLE_COLUMN_WRISTS.atB,
  1,
);
const start = performance.now();
const tied = measureRemainingRom(body, REST, { ties: [wristTie], selfCollision: false });
const ms = performance.now() - start;
console.log(
  `B tied shoulderL: +${tied.shoulderL.plus.degrees}° blocked by ${tied.shoulderL.plus.blocker}, ` +
    `elbowL +${tied.elbowL.plus.degrees}°, sweep took ${ms.toFixed(0)}ms for ${Object.keys(REST).length} keys`,
);
if (tied.shoulderL.plus.degrees > free.shoulderL.plus.degrees - 30) {
  console.log('  FAIL: wrist tie did not meaningfully reduce shoulder ROM');
  failures++;
}
if (tied.shoulderL.plus.blocker !== 'tie:double-column-wrists') {
  console.log('  FAIL: wrong blocker reported for the shoulder sweep');
  failures++;
}

// --- C: futomomo knee ------------------------------------------------------------------
{
  const folded = { ...REST, kneeL: 2.95 };
  body.setPose(folded);
  body.update();
  const spec = futomomoTieSpec('L');
  const tie = makeTie(body.parts, spec.id, spec.partA, spec.atA, spec.partB, spec.atB, 1);
  const tiedKnee = measureRemainingRom(body, folded, { ties: [tie], selfCollision: false });
  const freeKnee = measureRemainingRom(body, folded, { ties: [], selfCollision: false });
  console.log(
    `C futomomo kneeL extension: tied ${tiedKnee.kneeL.minus.degrees}° (blocked by ${tiedKnee.kneeL.minus.blocker}), untied ${freeKnee.kneeL.minus.degrees}° (capped ${freeKnee.kneeL.minus.capped})`,
  );
  if (tiedKnee.kneeL.minus.degrees > 25 || tiedKnee.kneeL.minus.blocker !== 'tie:futomomo-L') {
    console.log('  FAIL: futomomo tie left too much knee extension or wrong blocker');
    failures++;
  }
  if (!freeKnee.kneeL.minus.capped) {
    console.log('  FAIL: untied knee extension should be uncapped');
    failures++;
  }
}

if (failures > 0) {
  throw new Error(`${failures} rom check(s) failed`);
}
console.log('\nrom checks passed');
