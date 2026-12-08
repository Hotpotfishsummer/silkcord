import type { Pose } from '../body/types';

/**
 * Moves `current` towards `target` by at most `maxStep` per key, in place.
 *
 * The body is kinematic, so a slider jump would teleport the limb and yank the rope
 * through it; rate limiting keeps every pose change a motion the contact solver can follow.
 */
export function slewPose(current: Record<string, number>, target: Pose, maxStep: number): void {
  for (const key of Object.keys(target)) {
    const from = current[key] ?? 0;
    const delta = target[key] - from;
    current[key] = Math.abs(delta) <= maxStep ? target[key] : from + Math.sign(delta) * maxStep;
  }
}
