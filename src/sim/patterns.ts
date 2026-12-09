/**
 * Per-pattern binding context: named bindings are not free-form wraps — each
 * one belongs on specific body part(s) and is tied in a specific pose.
 * Generic wraps (crisscross/helix) stay free: any part, current pose.
 *
 * The app enforces this table: building a named binding forces the part
 * (the panel's part dropdown is filtered/disabled accordingly) and, on
 * rebuild, first moves the body into the binding's pose so the wrap is
 * generated — and its ties measured — in the pose it actually binds.
 *
 * Pose values are in the VRM rig's measured semantics (tools/vrm-sweep.ts;
 * character faces +Z): hip flexion (thigh forward) is NEGATIVE, hip
 * extension positive; knee flexion positive; shoulder_fwd positive = arm
 * forward, negative = arm behind the back; elbow flexion positive;
 * spine positive = bend forward. The `shoulder` (abduction) key rests with
 * the arms angled out, so -0.05 ≈ arms hanging at the sides. Every pose
 * below was checked with tools/vrm-poses.ts for anchor contact distances.
 */
import type { WrapPattern } from './wrap';

export interface PatternInfo {
  /** Part the binding is built on; the UI locks the selector to it. */
  fixedPart?: string;
  /** When set (and no fixedPart), the part selector is limited to these. */
  allowedParts?: readonly string[];
  /** Pose the binding is tied in, merged over a zeroed pose. */
  pose?: Record<string, number>;
  /** Side-dependent pose (futomomo: fold the leg of the chosen side). */
  poseFor?: (part: string) => Record<string, number>;
  turns?: number;
  from?: number;
  to?: number;
}

const ARMS_AT_SIDES: Record<string, number> = { shoulderL: -0.05, shoulderR: -0.05 };

// Takatekote configuration under the ZYX shoulder composition: extension
// + a little internal rotation + full elbow flexion lays the forearms
// across the back, resting on it — measured on the rig
// (tools/vrm-sweep.ts): forearm midpoint ~149mm from the torso axis
// (surface contact), wrists ~236mm apart, capsule penetration ~1mm.
// More internal rotation pulls the wrists together but drives the
// forearms into the back (rot 0.7 → 69mm capsule depth), so 0.3 it is.
const ARMS_BEHIND_BACK: Record<string, number> = {
  shoulderL: 0,
  shoulderR: 0,
  shoulderL_fwd: -0.65,
  shoulderR_fwd: -0.65,
  shoulderL_rot: 0.3,
  shoulderR_rot: 0.3,
  elbowL: 2.4,
  elbowR: 2.4,
};

export const PATTERN_INFO: Record<WrapPattern, PatternInfo> = {
  crisscross: {},
  helix: {},
  figure8_wrists: {
    fixedPart: 'forearmL',
    // Wrists together in front: flexion + adduction + internal rotation
    // sweeps the bent forearms across the belly — measured wrist gap
    // 73mm with zero capsule penetration (tools/vrm-sweep.ts).
    pose: {
      shoulderL: -0.2, shoulderR: -0.2,
      shoulderL_fwd: 0.5, shoulderR_fwd: 0.5,
      shoulderL_rot: 0.5, shoulderR_rot: 0.5,
      elbowL: 2.0, elbowR: 2.0,
    },
    turns: 3, from: 0.65, to: 0.92,
  },
  figure8_thighs: {
    fixedPart: 'thighL',
    pose: { hipL: -0.12, hipR: -0.12 },
    turns: 3, from: 0.25, to: 0.75,
  },
  figure8_shins: {
    fixedPart: 'shinL',
    pose: { hipL: -0.3, hipR: -0.3, kneeL: 2.2, kneeR: 2.2 },
    turns: 3, from: 0.6, to: 0.92,
  },
  torso_harness: { fixedPart: 'torso', pose: { ...ARMS_AT_SIDES }, turns: 3, from: 0.15, to: 0.85 },
  arms_torso: {
    fixedPart: 'torso',
    pose: { ...ARMS_AT_SIDES },
    turns: 3, from: 0.2, to: 0.8,
  },
  futomomo: {
    allowedParts: ['thighL', 'thighR'],
    poseFor: (part) => {
      const side = part.endsWith('R') ? 'R' : 'L';
      return { [`hip${side}`]: -0.15, [`knee${side}`]: 2.6 };
    },
    turns: 3, from: 0.45, to: 0.75,
  },
  shinju: { fixedPart: 'torso', pose: { ...ARMS_AT_SIDES }, turns: 2, from: 0.15, to: 0.85 },
  takatekote: {
    fixedPart: 'torso',
    pose: { ...ARMS_BEHIND_BACK },
    turns: 2, from: 0.45, to: 0.95,
  },
  hishi: { fixedPart: 'torso', pose: { ...ARMS_AT_SIDES }, turns: 3, from: 0.1, to: 0.9 },
  mermaid: {
    fixedPart: 'thighL',
    pose: { ...ARMS_AT_SIDES },
    turns: 4, from: 0.1, to: 0.9,
  },
  ebi: {
    fixedPart: 'torso',
    pose: {
      ...ARMS_AT_SIDES,
      hipL: -2.05, hipR: -2.05, kneeL: 1.7, kneeR: 1.7, spine: 0.8,
    },
    turns: 2, from: 0.15, to: 0.85,
  },
};

/** Pose a pattern is tied in for a given part ({} for generic wraps). */
export function patternPose(info: PatternInfo, part: string): Record<string, number> {
  if (info.poseFor) return info.poseFor(part);
  return info.pose ?? {};
}
