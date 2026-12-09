import type { BodyProxy } from '../body/types';
import { evaluatePoseViolation, type PoseSolveOptions } from './poseSolve';

/**
 * Remaining range of motion: for each pose key, how far it can still move in
 * each direction from the current pose before a constraint (rope tie or
 * self-collision) blocks it. Measured by line search — step the key in small
 * increments with all other keys fixed, evaluating constraint violation at
 * each step (parts-only updates, no mesh work). The first step that violates
 * beyond tolerance names the blocking constraint.
 *
 * This is a per-key sweep with other joints fixed, so it understates the
 * true reachable space (combinations of joints can go further, as the
 * hogtie chain shows). It answers the practical question a user asks while
 * posing: "how much more can I bend THIS joint?"
 */

export interface RomDirection {
  /** Degrees the key can still move in this direction before being blocked. */
  degrees: number;
  /** Constraint key that blocks (`tie:<id>` / `sc:<a>|<b>`), or null when uncapped by any constraint. */
  blocker: string | null;
  /** True when the sweep reached its search cap without being blocked. */
  capped: boolean;
}

export interface RomEntry {
  plus: RomDirection;
  minus: RomDirection;
}

export interface RomOptions extends PoseSolveOptions {
  /** Sweep increment in degrees. Default 2. */
  stepDeg?: number;
  /** Search cap per direction in degrees. Default 90. */
  maxDeg?: number;
  /** Violation (m) that counts as blocked. Default 0.002. */
  tolerance?: number;
}

export function measureRemainingRom(
  body: BodyProxy,
  pose: Record<string, number>,
  options: RomOptions = {},
): Record<string, RomEntry> {
  const stepDeg = options.stepDeg ?? 2;
  const maxDeg = options.maxDeg ?? 90;
  const tolerance = options.tolerance ?? 0.002;
  const stepRad = (stepDeg * Math.PI) / 180;
  const maxSteps = Math.max(1, Math.round(maxDeg / stepDeg));
  const original = { ...pose };
  const result: Record<string, RomEntry> = {};

  const sweep = (key: string, dir: 1 | -1): RomDirection => {
    for (let k = 1; k <= maxSteps; k++) {
      const test = { ...original, [key]: original[key] + dir * stepRad * k };
      body.setPose(test);
      body.updatePartsOnly();
      const v = evaluatePoseViolation(body, options);
      if (v.value > tolerance) {
        return { degrees: (k - 1) * stepDeg, blocker: v.key, capped: false };
      }
    }
    return { degrees: maxSteps * stepDeg, blocker: null, capped: true };
  };

  for (const key of Object.keys(original)) {
    result[key] = { plus: sweep(key, 1), minus: sweep(key, -1) };
  }

  body.setPose(original);
  body.updatePartsOnly();
  return result;
}
