import * as THREE from 'three';
import {
  capsuleAxis,
  pairMode,
  segmentSegmentClosest,
  type SelfCollisionOptions,
} from '../body/selfCollision';
import { radiusAt, type BodyProxy } from '../body/types';
import { anchorWorld, partByName, type Tie } from './ties';

/**
 * Joint-space projection solver for pose constraints.
 *
 * The body is kinematic (pose = joint angles), so physical restrictions —
 * capsule self-collision and rope ties — must be enforced by projecting the
 * pose itself: find the smallest joint-angle change that clears every
 * violated constraint. Method (per the self-collision research):
 * Jacobian-transpose / per-constraint Gauss-Seidel in joint space.
 *
 *  - Each violated constraint contributes a scalar violation C(q) > 0.
 *  - Its gradient over the pose keys is estimated by finite differences,
 *    evaluating parts only (BodyProxy.updatePartsOnly — no mesh/BVH work).
 *  - Per iteration, each constraint applies dq -= gain * grad * C / |grad|^2
 *    (a damped least-squares step along its own gradient), clamped per key.
 *  - Gradients are recomputed every iteration; counts are small (a handful
 *    of violated constraints, ~11 pose keys) so this stays well under 1 ms
 *    on the placeholder rig and a few ms on the skinned body.
 *
 * Self-collision supplies the push side, ties the pull side (unilateral
 * max-distance), so ropes never need a bilateral equality.
 */

export interface PoseSolveOptions {
  ties?: readonly Tie[];
  selfCollision?: SelfCollisionOptions | false;
  /** Max projection iterations. Default 8. */
  iterations?: number;
  /** Correction gain per iteration (0..1). Default 0.7. */
  gain?: number;
  /** Violation considered solved, in metres. Default 0.0015. */
  tolerance?: number;
  /** Finite-difference step for gradients, in radians. Default 0.01. */
  fdStep?: number;
  /** Per-key correction clamp per iteration, in radians. Default 0.06. */
  maxStepPerKey?: number;
  /**
   * Optional per-key joint limits: pose values are clamped to them after
   * every iteration, so the solver's record cannot drift past the limits
   * the body itself clamps to (a record/body divergence makes gradients
   * lie and wastes correction on phantom travel).
   */
  limits?: Readonly<Record<string, { min: number; max: number }>>;
}

export interface PoseSolveResult {
  /** Largest remaining violation in metres (<= tolerance when converged). */
  maxViolation: number;
  iterationsUsed: number;
  converged: boolean;
}

interface ConstraintEval {
  /** Signed violation: > 0 means the constraint is violated by this much (m). */
  value: number;
  /** Stable identity for matching gradients across evaluations. */
  key: string;
}

const _aA = new THREE.Vector3();
const _aB = new THREE.Vector3();
const _bA = new THREE.Vector3();
const _bB = new THREE.Vector3();
const _c1 = new THREE.Vector3();
const _c2 = new THREE.Vector3();
const _pa = new THREE.Vector3();
const _pb = new THREE.Vector3();
const _st: [number, number] = [0, 0];

function evaluateConstraints(body: BodyProxy, opts: PoseSolveOptions): ConstraintEval[] {
  const out: ConstraintEval[] = [];
  const parts = body.parts;

  if (opts.ties) {
    for (const tie of opts.ties) {
      anchorWorld(partByName(parts, tie.partA), tie.atA, _pa);
      anchorWorld(partByName(parts, tie.partB), tie.atB, _pb);
      out.push({ key: `tie:${tie.id}`, value: _pa.distanceTo(_pb) - tie.maxDistance });
    }
  }

  if (opts.selfCollision !== false) {
    const sc = opts.selfCollision ?? {};
    const radiusScale = sc.radiusScale ?? 0.92;
    const touchAllowance = sc.touchAllowance ?? 0.02;
    const collideAllowance = sc.collideAllowance ?? 0.006;
    for (let i = 0; i < parts.length; i++) {
      for (let j = i + 1; j < parts.length; j++) {
        const partA = parts[i];
        const partB = parts[j];
        const mode = pairMode(partA.name, partB.name);
        if (mode === 'ignore') continue;
        capsuleAxis(partA, _aA, _aB);
        capsuleAxis(partB, _bA, _bB);
        const dist = Math.sqrt(segmentSegmentClosest(_aA, _aB, _bA, _bB, _c1, _c2, _st));
        const rA = radiusAt(partA, _st[0]) * radiusScale;
        const rB = radiusAt(partB, _st[1]) * radiusScale;
        const allowance = mode === 'touch' ? touchAllowance : collideAllowance;
        out.push({
          key: `sc:${partA.name}|${partB.name}`,
          value: rA + rB - dist - allowance,
        });
      }
    }
  }

  return out;
}

/**
 * Largest constraint violation at the body's CURRENT pose (the caller sets
 * the pose and updates parts first), with the violating constraint's key
 * (`tie:<id>` or `sc:<partA>|<partB>`). Used by the remaining-ROM sweep.
 */
export function evaluatePoseViolation(
  body: BodyProxy,
  options: PoseSolveOptions = {},
): { value: number; key: string | null } {
  let worst = { value: 0, key: null as string | null };
  for (const c of evaluateConstraints(body, options)) {
    if (c.value > worst.value) worst = { value: c.value, key: c.key };
  }
  return worst;
}

/**
 * Projects `pose` (mutated in place) toward feasibility and leaves the body
 * posed at the result (parts only). Returns the residual violation.
 */
export function solvePoseConstraints(
  body: BodyProxy,
  pose: Record<string, number>,
  options: PoseSolveOptions = {},
): PoseSolveResult {
  const iterations = options.iterations ?? 10;
  const gain = options.gain ?? 0.8;
  const tolerance = options.tolerance ?? 0.0015;
  const fdStep = options.fdStep ?? 0.01;
  const maxStep = options.maxStepPerKey ?? 0.1;
  const keys = Object.keys(pose);

  const applyPose = () => {
    body.setPose(pose);
    body.updatePartsOnly();
  };

  applyPose();
  let current = evaluateConstraints(body, options);
  let maxViolation = Math.max(0, ...current.map((c) => c.value));

  // Gradients are recomputed on the first iteration and whenever progress
  // stalls; between recomputes the Jacobian-transpose steps reuse them.
  let gradients: Map<string, Float64Array> | null = null;
  let prevViolation = Number.POSITIVE_INFINITY;

  let iter = 0;
  while (maxViolation > tolerance && iter < iterations) {
    iter++;
    const violated = current.filter((c) => c.value > tolerance);
    if (violated.length === 0) break;

    if (!gradients || maxViolation > 0.7 * prevViolation) {
      gradients = new Map();
      for (const key of keys) {
        const original = pose[key];
        pose[key] = original + fdStep;
        applyPose();
        const perturbed = evaluateConstraints(body, options);
        pose[key] = original;
        for (const c of violated) {
          const match = perturbed.find((p) => p.key === c.key);
          if (!match) continue;
          let grad = gradients.get(c.key);
          if (!grad) {
            grad = new Float64Array(keys.length);
            gradients.set(c.key, grad);
          }
          grad[keys.indexOf(key)] = (match.value - c.value) / fdStep;
        }
      }
      applyPose();
    }
    prevViolation = maxViolation;

    // Per-constraint damped projection steps, accumulated over this iteration.
    const dq = new Float64Array(keys.length);
    for (const c of violated) {
      const grad = gradients!.get(c.key);
      if (!grad) continue;
      let norm2 = 0;
      for (let k = 0; k < keys.length; k++) norm2 += grad[k] * grad[k];
      if (norm2 < 1e-9) continue;
      const scale = (-gain * c.value) / (norm2 + 1e-6);
      for (let k = 0; k < keys.length; k++) dq[k] += grad[k] * scale;
    }
    for (let k = 0; k < keys.length; k++) {
      const step = THREE.MathUtils.clamp(dq[k], -maxStep, maxStep);
      pose[keys[k]] += step;
      const lim = options.limits?.[keys[k]];
      if (lim) pose[keys[k]] = THREE.MathUtils.clamp(pose[keys[k]], lim.min, lim.max);
    }
    applyPose();
    current = evaluateConstraints(body, options);
    maxViolation = Math.max(0, ...current.map((c) => c.value));
  }

  return { maxViolation, iterationsUsed: iter, converged: maxViolation <= tolerance };
}
