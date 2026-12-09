import * as THREE from 'three';
import { capsuleAxis } from '../body/selfCollision';
import type { BodyPart } from '../body/types';

/**
 * A tie: a rope connection between an anchor on one body part and an anchor
 * on another (or the same) part, modeled — per MuJoCo tendon semantics — as a
 * UNILATERAL maximum-distance constraint on the pose: the rope can only pull,
 * never push, so the constraint is active only when the anchors are farther
 * apart than `maxDistance`. Pushing apart is the self-collision solver's job.
 *
 * This is the connector primitive from the pattern research: a double column
 * tie is two cuffs + one Tie; a hogtie is two double columns + one Tie
 * between wrist and ankle anchors. `maxDistance` is measured along the
 * straight anchor-to-anchor line; when a generated rope renders the tie, its
 * polyline length should be used to set this value instead.
 */
export interface Tie {
  id: string;
  partA: string;
  /** Anchor position as a fraction (0..1) along part A's capsule axis. */
  atA: number;
  partB: string;
  /** Anchor position as a fraction (0..1) along part B's capsule axis. */
  atB: number;
  /** Maximum allowed anchor distance in metres. The tie pulls only beyond this. */
  maxDistance: number;
}

const _aA = new THREE.Vector3();
const _aB = new THREE.Vector3();
const _tmp = new THREE.Vector3();

/** World position of the anchor at fraction `t` along a part's capsule axis. */
export function anchorWorld(part: BodyPart, t: number, out: THREE.Vector3): THREE.Vector3 {
  capsuleAxis(part, _aA, _aB);
  return out.copy(_aA).lerp(_aB, t);
}

export function partByName(parts: readonly BodyPart[], name: string): BodyPart {
  const part = parts.find((p) => p.name === name);
  if (!part) throw new Error(`unknown body part "${name}"`);
  return part;
}

/** Current straight-line distance between a tie's anchors. */
export function tieDistance(parts: readonly BodyPart[], tie: Tie): number {
  const pa = anchorWorld(partByName(parts, tie.partA), tie.atA, _tmp);
  const pb = anchorWorld(partByName(parts, tie.partB), tie.atB, new THREE.Vector3());
  return pa.distanceTo(pb);
}

/** How far the tie is stretched past its limit (<= 0 while slack). */
export function tieViolation(parts: readonly BodyPart[], tie: Tie): number {
  return tieDistance(parts, tie) - tie.maxDistance;
}

/**
 * Creates a tie whose limit is the anchors' current distance times `cinch`
 * (1 = exactly as posed, < 1 = pre-tightened by that fraction).
 */
export function makeTie(
  parts: readonly BodyPart[],
  id: string,
  partA: string,
  atA: number,
  partB: string,
  atB: number,
  cinch = 1,
): Tie {
  const tie: Tie = { id, partA, atA, partB, atB, maxDistance: 0 };
  tie.maxDistance = tieDistance(parts, tie) * cinch;
  return tie;
}

/** Double column tie between the wrists: anchors near the distal end of each forearm. */
export const DOUBLE_COLUMN_WRISTS = {
  id: 'double-column-wrists',
  partA: 'forearmL',
  atA: 0.85,
  partB: 'forearmR',
  atB: 0.85,
} as const;

/** Hogtie connector: bound wrists to bound ankles (used with the wrist and ankle column ties). */
export const HOGTIE_CONNECTOR = {
  id: 'hogtie-connector',
  partA: 'forearmL',
  atA: 0.85,
  partB: 'shinL',
  atB: 0.9,
} as const;

/** Double column tie between the ankles: anchors near the distal end of each shin. */
export const DOUBLE_COLUMN_ANKLES = {
  id: 'double-column-ankles',
  partA: 'shinL',
  atA: 0.85,
  partB: 'shinR',
  atB: 0.85,
} as const;

/**
 * The full hogtie （驷马缚） tie set, limits measured in the current pose: wrist
 * column + ankle column + one connector per side (wrist to same-side ankle).
 * The connectors close the kinematic chain — extending a knee or raising an
 * arm must then pull against the whole loop, not just one joint's own tie.
 */
export function hogtieTies(parts: readonly BodyPart[], cinch = 1): Tie[] {
  const specs = [
    DOUBLE_COLUMN_WRISTS,
    DOUBLE_COLUMN_ANKLES,
    { id: 'hogtie-connector-l', partA: 'forearmL', atA: 0.85, partB: 'shinL', atB: 0.9 },
    { id: 'hogtie-connector-r', partA: 'forearmR', atA: 0.85, partB: 'shinR', atB: 0.9 },
  ] as const;
  return specs.map((s) => makeTie(parts, s.id, s.partA, s.atA, s.partB, s.atB, cinch));
}

/**
 * Takatekote （高手小手缚） tie set: the wrist column behind the back, plus one
 * connector per side from the forearm to the chest harness (torso anchor).
 * The connectors are what gate the shoulders: swinging an arm forward or
 * down must drag its forearm away from the chest band.
 */
export function takatekoteTies(parts: readonly BodyPart[], cinch = 1): Tie[] {
  const specs = [
    DOUBLE_COLUMN_WRISTS,
    { id: 'tk-chest-l', partA: 'forearmL', atA: 0.5, partB: 'torso', atB: 0.8 },
    { id: 'tk-chest-r', partA: 'forearmR', atA: 0.5, partB: 'torso', atB: 0.8 },
  ] as const;
  return specs.map((s) => makeTie(parts, s.id, s.partA, s.atA, s.partB, s.atB, cinch));
}

/**
 * Ebi （海老缚 / 虾缚） tie set: ankle column plus one connector per side from
 * the ankle to the chest harness, holding the seated forward fold — trying
 * to sit up straight drags the ankles away from the chest.
 */
export function ebiTies(parts: readonly BodyPart[], cinch = 1): Tie[] {
  const specs = [
    DOUBLE_COLUMN_ANKLES,
    { id: 'ebi-connector-l', partA: 'shinL', atA: 0.9, partB: 'torso', atB: 0.75 },
    { id: 'ebi-connector-r', partA: 'shinR', atA: 0.9, partB: 'torso', atB: 0.75 },
  ] as const;
  return specs.map((s) => makeTie(parts, s.id, s.partA, s.atA, s.partB, s.atB, cinch));
}

/**
 * Futomomo knee lock: the wrap binds the folded shin+thigh bundle, which in
 * pose-constraint terms holds the ankle near the front of the hip — if the
 * knee tries to extend, the ankle must travel away from the thigh's proximal
 * end, and this max-distance tie is what blocks it.
 */
export function futomomoTieSpec(side: 'L' | 'R'): {
  id: string;
  partA: string;
  atA: number;
  partB: string;
  atB: number;
} {
  return {
    id: `futomomo-${side}`,
    partA: `shin${side}`,
    atA: 0.9,
    partB: `thigh${side}`,
    atB: 0.1,
  };
}
