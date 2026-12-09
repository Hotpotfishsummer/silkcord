import type { Pose } from '../body/types';

/**
 * Moves `current` towards `target` by at most `maxStep` per key, in place.
 *
 * The body is kinematic, so a slider jump would teleport the limb and yank the rope
 * through it; rate limiting keeps every pose change a motion the contact solver can follow.
 *
 * `stepScale` optionally scales the step per key (used by the slew hold:
 * a key the constraint projection keeps pushing back only creeps).
 */
export function slewPose(
  current: Record<string, number>,
  target: Pose,
  maxStep: number,
  stepScale?: Record<string, number>,
): void {
  for (const key of Object.keys(target)) {
    const from = current[key] ?? 0;
    const delta = target[key] - from;
    const step = maxStep * (stepScale?.[key] ?? 1);
    current[key] = Math.abs(delta) <= step ? target[key] : from + Math.sign(delta) * step;
  }
}

/**
 * Slew hold: stops the frame loop from fighting the constraint projection.
 *
 * When the commanded target is infeasible (a tie is cinched past it, or a
 * limb is pressed into the torso), the naive loop oscillates: slew drags
 * the pose a full step into the violation, the projection pushes it back
 * to a slightly different endpoint each time (early-exit tolerance,
 * path-dependent gradients), and the rendered pose trembles at step rate.
 * The hold detects keys whose projection correction opposes the slew and
 * drops them to a slow creep (5% step) until either the user commands a
 * new value for the key or the correction disappears for a few steps in a
 * row (coupled joints freed up room), which releases the hold.
 */
export interface SlewHold {
  /** Per-key slew step scale to pass to slewPose (1 normally, 0.05 held). */
  scales(target: Record<string, number>): Record<string, number>;
  /** Observe one step: the pose right after slewing, the pose after projection, and the target. */
  observe(slewed: Record<string, number>, projected: Record<string, number>, target: Record<string, number>): void;
}

export function createSlewHold(): SlewHold {
  const held = new Set<string>();
  const lastTarget = new Map<string, number>();
  const freeStreak = new Map<string, number>();
  const CORRECTION_EPS = 0.0015;
  const CREEP = 0.05;

  return {
    scales(target) {
      const out: Record<string, number> = {};
      for (const key of Object.keys(target)) out[key] = held.has(key) ? CREEP : 1;
      return out;
    },
    observe(slewed, projected, target) {
      for (const key of Object.keys(target)) {
        const t = target[key];
        const prevT = lastTarget.get(key);
        if (prevT === undefined || Math.abs(t - prevT) > 1e-4) {
          held.delete(key);
          freeStreak.set(key, 0);
          lastTarget.set(key, t);
        }
        const correction = (projected[key] ?? 0) - (slewed[key] ?? 0);
        const remaining = t - (slewed[key] ?? 0);
        const opposes =
          Math.abs(correction) > CORRECTION_EPS &&
          (Math.abs(remaining) < 1e-9 || Math.sign(correction) === -Math.sign(remaining));
        if (opposes) {
          held.add(key);
          freeStreak.set(key, 0);
        } else if (held.has(key)) {
          if (Math.abs(correction) <= CORRECTION_EPS) {
            const streak = (freeStreak.get(key) ?? 0) + 1;
            freeStreak.set(key, streak);
            if (streak >= 3) held.delete(key);
          } else {
            freeStreak.set(key, 0);
          }
        }
      }
    },
  };
}
