import * as THREE from 'three';
import { radiusAt, type BodyPart } from '../body/types';

export type WrapPattern =
  | 'crisscross'
  | 'helix'
  | 'figure8_wrists'
  | 'figure8_thighs'
  | 'torso_harness'
  | 'arms_torso';

export interface WrapSpec {
  /** Name of the body part to wrap (used for single-part patterns). */
  part: string;
  pattern?: WrapPattern;
  turns: number;
  /** Span along the part axis, as fractions of its length. */
  from: number;
  to: number;
  /**
   * How much shorter the rope is than the path around the surface, in metres of radius.
   * The rope is created at that shorter length and stretched onto the surface.
   */
  interference: number;
}

export interface GeneratedWrap {
  restingWorld: Float32Array;
  tightWorld: Float32Array;
  startPart: BodyPart;
  endPart: BodyPart;
}

/**
 * A helix around a body part, in the part's local frame: +Y runs along the axis from the
 * proximal end, so the returned points can be moved with the part by `part.matrix`.
 */
export function wrapPath(
  part: BodyPart,
  spec: WrapSpec,
  ropeRadius: number,
  segmentLength: number,
  offset = -spec.interference,
): Float32Array {
  const totalAngle = spec.turns * Math.PI * 2;
  const points: number[] = [];

  let angle = 0;
  while (angle <= totalAngle) {
    const t = spec.from + (spec.to - spec.from) * (angle / totalAngle);
    const surface = radiusAt(part, t) + ropeRadius;
    const radius = surface + offset;
    points.push(radius * Math.cos(angle), t * part.length, radius * Math.sin(angle));
    angle += segmentLength / Math.max(0.005, surface - spec.interference);
  }

  return new Float32Array(points);
}

function localPointsToWorld(part: BodyPart, local: Float32Array): Float32Array {
  const out = new Float32Array(local.length);
  const v = new THREE.Vector3();
  for (let i = 0; i < local.length; i += 3) {
    v.set(local[i], local[i + 1], local[i + 2]).applyMatrix4(part.matrix);
    out[i] = v.x;
    out[i + 1] = v.y;
    out[i + 2] = v.z;
  }
  return out;
}

/** Resamples a 3D polyline into `fixedSteps` (or roughly uniform `segmentLength`) intervals. */
function resamplePolyline(pts: THREE.Vector3[], segmentLength: number, fixedSteps?: number): Float32Array {
  if (pts.length < 2) return new Float32Array(0);
  const cumLen = new Float64Array(pts.length);
  for (let i = 1; i < pts.length; i++) {
    cumLen[i] = cumLen[i - 1] + pts[i].distanceTo(pts[i - 1]);
  }
  const total = cumLen[pts.length - 1];
  const steps = fixedSteps ?? Math.max(2, Math.round(total / segmentLength));
  const out = new Float32Array((steps + 1) * 3);

  let seg = 0;
  const v = new THREE.Vector3();
  for (let s = 0; s <= steps; s++) {
    const target = (s / steps) * total;
    while (seg + 1 < pts.length - 1 && cumLen[seg + 1] < target) seg++;
    const len = cumLen[seg + 1] - cumLen[seg];
    const alpha = len > 1e-9 ? (target - cumLen[seg]) / len : 0;
    v.lerpVectors(pts[seg], pts[seg + 1], alpha);
    out[s * 3] = v.x;
    out[s * 3 + 1] = v.y;
    out[s * 3 + 2] = v.z;
  }
  return out;
}

function generateCrisscross(
  part: BodyPart,
  spec: WrapSpec,
  ropeRadius: number,
  segmentLength: number,
  clearance: number,
): GeneratedWrap {
  const turns = Math.max(1, spec.turns);
  const totalAngle = turns * Math.PI * 2;
  const restingPts: THREE.Vector3[] = [];
  const tightPts: THREE.Vector3[] = [];

  const samplePass = (forward: boolean, radialLayer: number) => {
    const steps = Math.max(24, Math.round((turns * 0.28) / segmentLength));
    for (let s = 0; s <= steps; s++) {
      // Skip first point of return pass to avoid duplicate vertex at turnaround.
      if (!forward && s === 0) continue;
      const u = s / steps;
      const t = forward ? spec.from + (spec.to - spec.from) * u : spec.to + (spec.from - spec.to) * u;
      const angle = forward ? u * totalAngle : totalAngle * (1 + u);
      const baseSurf = radiusAt(part, t) + ropeRadius + radialLayer;
      const rRest = baseSurf + clearance;
      const rTight = Math.max(0.005, baseSurf - spec.interference);
      const y = t * part.length;
      const c = Math.cos(angle);
      const sn = Math.sin(angle);
      restingPts.push(new THREE.Vector3(rRest * c, y, rRest * sn).applyMatrix4(part.matrix));
      tightPts.push(new THREE.Vector3(rTight * c, y, rTight * sn).applyMatrix4(part.matrix));
    }
  };

  samplePass(true, 0);
  samplePass(false, ropeRadius * 0.4);

  const restingWorld = resamplePolyline(restingPts, segmentLength);
  const steps = restingWorld.length / 3 - 1;
  return {
    restingWorld,
    tightWorld: resamplePolyline(tightPts, segmentLength, steps),
    startPart: part,
    endPart: part,
  };
}

function generateFigure8(
  partA: BodyPart,
  partB: BodyPart,
  spec: WrapSpec,
  ropeRadius: number,
  segmentLength: number,
  clearance: number,
): GeneratedWrap {
  const turns = Math.max(1, spec.turns);
  const tStart = spec.from;
  const tEnd = spec.to;

  const pA0 = new THREE.Vector3(0, tStart * partA.length, 0).applyMatrix4(partA.matrix);
  const pB0 = new THREE.Vector3(0, tStart * partB.length, 0).applyMatrix4(partB.matrix);
  const yA = new THREE.Vector3().setFromMatrixColumn(partA.matrix, 1).normalize();
  const yB = new THREE.Vector3().setFromMatrixColumn(partB.matrix, 1).normalize();
  const yAvg = yA.clone().add(yB).normalize();
  if (yAvg.lengthSq() < 1e-6) yAvg.copy(yA);

  const restingPts: THREE.Vector3[] = [];
  const tightPts: THREE.Vector3[] = [];

  const samplesPerTurn = 48;
  const totalSamples = turns * samplesPerTurn;

  // Compact tangent-arc figure-8 directly around partA and partB centres (no inflated outer loops).
  for (let s = 0; s <= totalSamples; s++) {
    const u = s / totalSamples;
    const turnPhase = (u * turns) % 1;
    const t = tStart + (tEnd - tStart) * u;

    const cA = new THREE.Vector3(0, t * partA.length, 0).applyMatrix4(partA.matrix);
    const cB = new THREE.Vector3(0, t * partB.length, 0).applyMatrix4(partB.matrix);
    const dir = cB.clone().sub(cA);
    const sep = dir.length();
    if (sep > 1e-6) dir.divideScalar(sep);
    else dir.set(1, 0, 0);
    const perp = new THREE.Vector3().crossVectors(dir, yAvg).normalize();

    const rA = radiusAt(partA, t) + ropeRadius;
    const rB = radiusAt(partB, t) + ropeRadius;
    const rATight = Math.max(0.005, rA - spec.interference);
    const rBTight = Math.max(0.005, rB - spec.interference);

    const ptRest = new THREE.Vector3();
    const ptTight = new THREE.Vector3();

    if (turnPhase < 0.35) {
      // Outer semicircle around partA (+perp -> -dir -> -perp)
      const a = Math.PI * 0.5 + (turnPhase / 0.35) * Math.PI;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      ptRest.copy(cA).addScaledVector(dir, (rA + clearance) * ca).addScaledVector(perp, (rA + clearance) * sa);
      ptTight.copy(cA).addScaledVector(dir, rATight * ca).addScaledVector(perp, rATight * sa);
    } else if (turnPhase < 0.5) {
      // Crossover from partA (-perp) to partB (+perp)
      const f = (turnPhase - 0.35) / 0.15;
      const fromR = cA.clone().addScaledVector(perp, -(rA + clearance));
      const toR = cB.clone().addScaledVector(perp, rB + clearance);
      ptRest.lerpVectors(fromR, toR, f);
      const fromT = cA.clone().addScaledVector(perp, -rATight);
      const toT = cB.clone().addScaledVector(perp, rBTight);
      ptTight.lerpVectors(fromT, toT, f);
    } else if (turnPhase < 0.85) {
      // Outer semicircle around partB (+perp -> +dir -> -perp)
      const a = Math.PI * 0.5 - ((turnPhase - 0.5) / 0.35) * Math.PI;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      ptRest.copy(cB).addScaledVector(dir, (rB + clearance) * ca).addScaledVector(perp, (rB + clearance) * sa);
      ptTight.copy(cB).addScaledVector(dir, rBTight * ca).addScaledVector(perp, rBTight * sa);
    } else {
      // Crossover from partB (-perp) back to partA (+perp)
      const f = (turnPhase - 0.85) / 0.15;
      const fromR = cB.clone().addScaledVector(perp, -(rB + clearance));
      const toR = cA.clone().addScaledVector(perp, rA + clearance);
      ptRest.lerpVectors(fromR, toR, f);
      const fromT = cB.clone().addScaledVector(perp, -rBTight);
      const toT = cA.clone().addScaledVector(perp, rATight);
      ptTight.lerpVectors(fromT, toT, f);
    }

    // Keep fallback unused vars quiet if needed; pA0/pB0 removed cleanly.
    void pA0;
    void pB0;
    restingPts.push(ptRest);
    tightPts.push(ptTight);
  }

  const restingWorld = resamplePolyline(restingPts, segmentLength);
  const steps = restingWorld.length / 3 - 1;
  return {
    restingWorld,
    tightWorld: resamplePolyline(tightPts, segmentLength, steps),
    startPart: partA,
    endPart: partB,
  };
}

function generateTorsoHarness(
  torso: BodyPart,
  spec: WrapSpec,
  ropeRadius: number,
  segmentLength: number,
  clearance: number,
): GeneratedWrap {
  const turns = Math.max(2, spec.turns);
  const restingPts: THREE.Vector3[] = [];
  const tightPts: THREE.Vector3[] = [];

  // Elliptical cross-section (wider laterally along local X than anterior-posterior along Z)
  const samplePass = (forward: boolean, layerOffset: number) => {
    const steps = Math.max(48, Math.round((turns * 0.7) / segmentLength));
    for (let s = 0; s <= steps; s++) {
      if (!forward && s === 0) continue;
      const u = s / steps;
      const t = forward ? spec.from + (spec.to - spec.from) * u : spec.to + (spec.from - spec.to) * u;
      const angle = (forward ? u : 1 + u) * turns * Math.PI * 2;
      const baseR = radiusAt(torso, t) + ropeRadius + layerOffset;
      const rx = baseR * 1.32;
      const rz = baseR * 0.92;
      const y = t * torso.length;
      const c = Math.cos(angle);
      const sn = Math.sin(angle);

      restingPts.push(new THREE.Vector3((rx + clearance) * c, y, (rz + clearance) * sn).applyMatrix4(torso.matrix));
      tightPts.push(
        new THREE.Vector3(
          Math.max(0.01, rx - spec.interference) * c,
          y,
          Math.max(0.01, rz - spec.interference) * sn,
        ).applyMatrix4(torso.matrix),
      );
    }
  };

  samplePass(true, 0);
  samplePass(false, ropeRadius * 0.4);

  const restingWorld = resamplePolyline(restingPts, segmentLength);
  const steps = restingWorld.length / 3 - 1;
  return {
    restingWorld,
    tightWorld: resamplePolyline(tightPts, segmentLength, steps),
    startPart: torso,
    endPart: torso,
  };
}

function generateArmsTorso(
  torso: BodyPart,
  armL: BodyPart,
  armR: BodyPart,
  spec: WrapSpec,
  ropeRadius: number,
  segmentLength: number,
  clearance: number,
): GeneratedWrap {
  const turns = Math.max(2, spec.turns);
  const restingPts: THREE.Vector3[] = [];
  const tightPts: THREE.Vector3[] = [];

  const invTorso = torso.matrix.clone().invert();
  const pL = new THREE.Vector3(0, armL.length * 0.5, 0).applyMatrix4(armL.matrix).applyMatrix4(invTorso);
  const pR = new THREE.Vector3(0, armR.length * 0.5, 0).applyMatrix4(armR.matrix).applyMatrix4(invTorso);
  const armSpanX = Math.max(0.16, 0.5 * Math.abs(pL.x - pR.x) + armL.radiusA + ropeRadius);
  const midZ = 0.5 * (pL.z + pR.z) * 0.4;

  const samplePass = (forward: boolean, layerOffset: number) => {
    const steps = Math.max(64, Math.round((turns * 0.95) / segmentLength));
    for (let s = 0; s <= steps; s++) {
      if (!forward && s === 0) continue;
      const u = s / steps;
      const t = forward ? spec.from + (spec.to - spec.from) * u : spec.to + (spec.from - spec.to) * u;
      const angle = (forward ? u : 1 + u) * turns * Math.PI * 2;
      const rx = armSpanX + layerOffset;
      const rz = radiusAt(torso, t) * 0.95 + ropeRadius + layerOffset;
      const y = t * torso.length;
      const c = Math.cos(angle);
      const sn = Math.sin(angle);

      restingPts.push(
        new THREE.Vector3((rx + clearance) * c, y, midZ + (rz + clearance) * sn).applyMatrix4(torso.matrix),
      );
      tightPts.push(
        new THREE.Vector3(
          Math.max(0.02, rx - spec.interference) * c,
          y,
          midZ + Math.max(0.02, rz - spec.interference) * sn,
        ).applyMatrix4(torso.matrix),
      );
    }
  };

  samplePass(true, 0);
  samplePass(false, ropeRadius * 0.4);

  const restingWorld = resamplePolyline(restingPts, segmentLength);
  const steps = restingWorld.length / 3 - 1;
  return {
    restingWorld,
    tightWorld: resamplePolyline(tightPts, segmentLength, steps),
    startPart: torso,
    endPart: torso,
  };
}

/**
 * Generates world-space resting and tight rope paths for any supported wrap pattern.
 */
export function generateWrap(
  parts: readonly BodyPart[],
  spec: WrapSpec,
  ropeRadius: number,
  segmentLength: number,
  clearance = 0.0002,
): GeneratedWrap {
  const findPart = (name: string) => {
    const p = parts.find((x) => x.name === name);
    if (!p) throw new Error(`unknown body part "${name}"`);
    return p;
  };

  const pattern = spec.pattern ?? 'helix';

  if (pattern === 'figure8_wrists') {
    return generateFigure8(findPart('forearmL'), findPart('forearmR'), spec, ropeRadius, segmentLength, clearance);
  }
  if (pattern === 'figure8_thighs') {
    return generateFigure8(findPart('thighL'), findPart('thighR'), spec, ropeRadius, segmentLength, clearance);
  }
  if (pattern === 'torso_harness') {
    return generateTorsoHarness(findPart('torso'), spec, ropeRadius, segmentLength, clearance);
  }
  if (pattern === 'arms_torso') {
    return generateArmsTorso(
      findPart('torso'),
      findPart('upperArmL'),
      findPart('upperArmR'),
      spec,
      ropeRadius,
      segmentLength,
      clearance,
    );
  }

  const part = findPart(spec.part);
  if (pattern === 'crisscross') {
    return generateCrisscross(part, spec, ropeRadius, segmentLength, clearance);
  }

  const restingLocal = wrapPath(part, spec, ropeRadius, segmentLength, clearance);
  const tightLocal = wrapPath(part, spec, ropeRadius, segmentLength, -spec.interference);
  return {
    restingWorld: localPointsToWorld(part, restingLocal),
    tightWorld: localPointsToWorld(part, tightLocal),
    startPart: part,
    endPart: part,
  };
}
