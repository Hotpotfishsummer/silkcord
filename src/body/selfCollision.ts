import * as THREE from 'three';
import { radiusAt, type BodyPart } from './types';

/**
 * Capsule-proxy self-collision detection for the articulated body.
 *
 * Each body part is a tapered capsule around its bone axis, so part-vs-part
 * collision reduces to segment-segment closest distance (Ericson,
 * Real-Time Collision Detection 5.1.9). Pairs fall in three classes:
 *
 *  - 'ignore': kinematic parent-child pairs (shoulder, elbow, hip, knee,
 *    neck). Their capsules overlap at the joint by construction.
 *  - 'touch': pairs that legitimately rest against each other (crossed
 *    wrists, legs together, hands on thighs, wrist-to-ankle in a hogtie).
 *    They get a generous flesh-compression allowance before reporting.
 *  - 'collide': everything else (forearm vs torso, shin vs torso, ...).
 *    Only a small allowance for capsule-vs-mesh approximation error.
 *
 * Capsule radii are shrunk by `radiusScale` (default 0.92) to model flesh
 * compression; no published value exists for this factor, so it is an
 * engineering starting point to tune against the visual mesh.
 *
 * This module only DETECTS and reports. Pose correction (Jacobian-transpose
 * projection over the violated pairs) is the planned next step and will
 * consume the same hit list.
 */

export type PairMode = 'ignore' | 'touch' | 'collide';

export interface SelfCollisionHit {
  a: string;
  b: string;
  mode: Exclude<PairMode, 'ignore'>;
  /** Penetration beyond the pair's allowance, in metres (> 0 for reported hits). */
  depth: number;
  /** Raw capsule overlap before the allowance, in metres. */
  rawDepth: number;
  /** Closest point on part A's axis. */
  pointA: THREE.Vector3;
  /** Closest point on part B's axis. */
  pointB: THREE.Vector3;
}

export interface SelfCollisionOptions {
  /** Multiplier on capsule radii (flesh compression). Default 0.92. */
  radiusScale?: number;
  /** Allowance for 'touch' pairs, in metres. Default 0.02. */
  touchAllowance?: number;
  /** Allowance for 'collide' pairs, in metres. Default 0.006. */
  collideAllowance?: number;
}

function pairKey(a: string, b: string): string {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

/** Kinematic parent-child pairs: capsules overlap at the shared joint by construction. */
const IGNORE_PAIRS = new Set([
  'head|torso',
  'torso|upperArmL',
  'torso|upperArmR',
  'torso|thighL',
  'torso|thighR',
  'forearmL|upperArmL',
  'forearmR|upperArmR',
  'shinL|thighL',
  'shinR|thighR',
].map((s) => {
  const [a, b] = s.split('|');
  return pairKey(a, b);
}));

/** Pairs whose surface contact is anatomically normal; only deep overlap is reported. */
const TOUCH_PAIRS = new Set([
  'forearmL|forearmR', // crossed / bound wrists
  'thighL|thighR', // legs together
  'shinL|shinR',
  'forearmL|thighL',
  'forearmL|thighR',
  'forearmR|thighL',
  'forearmR|thighR', // hands resting on thighs
  'forearmL|shinL',
  'forearmL|shinR',
  'forearmR|shinL',
  'forearmR|shinR', // wrist-to-ankle ties (hogtie)
  'shinL|thighR',
  'shinR|thighL', // crossed legs
  'forearmL|upperArmR',
  'forearmR|upperArmL', // crossed arms
].map((s) => {
  const [a, b] = s.split('|');
  return pairKey(a, b);
}));

export function pairMode(a: string, b: string): PairMode {
  const key = pairKey(a, b);
  if (IGNORE_PAIRS.has(key)) return 'ignore';
  if (TOUCH_PAIRS.has(key)) return 'touch';
  return 'collide';
}

const _d1 = new THREE.Vector3();
const _d2 = new THREE.Vector3();
const _r = new THREE.Vector3();

/** Endpoints of a part's capsule axis in world space. */
export function capsuleAxis(part: BodyPart, outA: THREE.Vector3, outB: THREE.Vector3): void {
  outA.setFromMatrixPosition(part.matrix);
  outB.set(0, part.length, 0).applyMatrix4(part.matrix);
}

/**
 * Closest points between segments p1-q1 and p2-q2 (Ericson 5.1.9).
 * Returns the squared distance; writes closest points into out1/out2 and the
 * segment parameters into outST[0]/outST[1].
 */
export function segmentSegmentClosest(
  p1: THREE.Vector3,
  q1: THREE.Vector3,
  p2: THREE.Vector3,
  q2: THREE.Vector3,
  out1: THREE.Vector3,
  out2: THREE.Vector3,
  outST: [number, number],
): number {
  const d1 = _d1.subVectors(q1, p1);
  const d2 = _d2.subVectors(q2, p2);
  const r = _r.subVectors(p1, p2);
  const a = d1.dot(d1);
  const e = d2.dot(d2);
  const f = d2.dot(r);
  const EPS = 1e-9;
  let s: number;
  let t: number;

  if (a <= EPS && e <= EPS) {
    s = 0;
    t = 0;
  } else if (a <= EPS) {
    s = 0;
    t = THREE.MathUtils.clamp(f / e, 0, 1);
  } else {
    const c = d1.dot(r);
    if (e <= EPS) {
      t = 0;
      s = THREE.MathUtils.clamp(-c / a, 0, 1);
    } else {
      const b = d1.dot(d2);
      const denom = a * e - b * b;
      s = denom > EPS ? THREE.MathUtils.clamp((b * f - c * e) / denom, 0, 1) : 0;
      t = (b * s + f) / e;
      if (t < 0) {
        t = 0;
        s = THREE.MathUtils.clamp(-c / a, 0, 1);
      } else if (t > 1) {
        t = 1;
        s = THREE.MathUtils.clamp((b - c) / a, 0, 1);
      }
    }
  }

  out1.copy(p1).addScaledVector(d1, s);
  out2.copy(p2).addScaledVector(d2, t);
  outST[0] = s;
  outST[1] = t;
  return out1.distanceToSquared(out2);
}

/** Detects capsule interpenetration between body parts, worst hit first. */
export function detectSelfCollisions(
  parts: readonly BodyPart[],
  options: SelfCollisionOptions = {},
): SelfCollisionHit[] {
  const radiusScale = options.radiusScale ?? 0.92;
  const touchAllowance = options.touchAllowance ?? 0.02;
  const collideAllowance = options.collideAllowance ?? 0.006;

  const hits: SelfCollisionHit[] = [];
  const aA = new THREE.Vector3();
  const aB = new THREE.Vector3();
  const bA = new THREE.Vector3();
  const bB = new THREE.Vector3();
  const c1 = new THREE.Vector3();
  const c2 = new THREE.Vector3();
  const st: [number, number] = [0, 0];

  for (let i = 0; i < parts.length; i++) {
    for (let j = i + 1; j < parts.length; j++) {
      const partA = parts[i];
      const partB = parts[j];
      const mode = pairMode(partA.name, partB.name);
      if (mode === 'ignore') continue;

      capsuleAxis(partA, aA, aB);
      capsuleAxis(partB, bA, bB);
      const dist = Math.sqrt(segmentSegmentClosest(aA, aB, bA, bB, c1, c2, st));
      const rA = radiusAt(partA, st[0]) * radiusScale;
      const rB = radiusAt(partB, st[1]) * radiusScale;
      const rawDepth = rA + rB - dist;
      const allowance = mode === 'touch' ? touchAllowance : collideAllowance;
      if (rawDepth > allowance) {
        hits.push({
          a: partA.name,
          b: partB.name,
          mode,
          depth: rawDepth - allowance,
          rawDepth,
          pointA: c1.clone(),
          pointB: c2.clone(),
        });
      }
    }
  }

  hits.sort((x, y) => y.depth - x.depth);
  return hits;
}
