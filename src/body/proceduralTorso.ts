import * as THREE from 'three';
import type { BodyMesh, BodyPart, BodyProxy, Pose } from './types';

export interface TorsoParams {
  /** Chest/bust fullness multiplier (default 1.05). */
  bust: number;
  /** Waist width/depth multiplier (default 1.0). */
  waist: number;
  /** Hip/glute fullness multiplier (default 1.05). */
  hips: number;
  /** Thigh circumference multiplier (default 1.0). */
  thigh: number;
  /** Global subcutaneous soft-tissue thickness multiplier (default 1.0). */
  softnessScale: number;
}

export const DEFAULT_TORSO_PARAMS: TorsoParams = {
  bust: 1.05,
  waist: 1.0,
  hips: 1.05,
  thigh: 1.0,
  softnessScale: 1.0,
};

export interface ProceduralMeshData {
  restPositions: Float32Array;
  restNormals: Float32Array;
  indices: Uint32Array;
  /** Maximum compressible subcutaneous soft-tissue thickness per vertex (metres). */
  thickness: Float32Array;
  /** Normalized soft-tissue mobility weight per vertex in [0, 1] (0 = pinned/bony). */
  softness: Float32Array;
  /**
   * Anatomical region tag per vertex:
   * 0=torso+pelvis, 1=head+neck, 2=thighL, 3=shinL+footL, 4=thighR, 5=shinR+footR,
   * 6=upperArmL, 7=forearmL+handL, 8=upperArmR, 9=forearmR+handR
   */
  region: Uint8Array;
  /** Normalized axial blend parameter along the vertex's limb/torso segment in [0, 1]. */
  axialT: Float32Array;
  /** Unique mesh edges as flattened (a, b) vertex index pairs. */
  edges: Uint32Array;
  /** Rest length for each unique edge. */
  edgeRestLengths: Float32Array;
  /** CSR offsets into `neighbors` (length = vertCount + 1). */
  neighborOffsets: Uint32Array;
  /** Flattened 1-ring neighbor vertex indices. */
  neighbors: Uint32Array;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function gauss(x: number, mu: number, sigma: number): number {
  const d = (x - mu) / sigma;
  return Math.exp(-0.5 * d * d);
}

function wrapAngleDiff(a: number, b: number): number {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

/**
 * High-resolution anatomical female torso + pelvic floor / perineal contour.
 * `u in [0, 1]`:
 *   0.00 = perineal center / pelvic floor base (y = 0.805)
 *   0.06 = mons pubis / lower gluteal fold / inguinal transition (y = 0.845)
 *   0.18 = hip crest / full glutes (y = 0.92)
 *   0.44 = narrowest waist (y = 1.09)
 *   0.68 = bust / mid-thorax (y = 1.245)
 *   0.87 = clavicle / shoulder girdle (y = 1.37)
 *   1.00 = neck base (y = 1.455)
 */
function evalTorsoSurface(
  u: number,
  theta: number,
  p: TorsoParams,
  outPos: THREE.Vector3,
): { thickness: number; softness: number } {
  const yMin = 0.805;
  const yMax = 1.455;
  const y = yMin + u * (yMax - yMin);

  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);
  const dFront = wrapAngleDiff(theta, 0);
  const dBack = wrapAngleDiff(theta, Math.PI);
  const dSideL = wrapAngleDiff(theta, Math.PI * 0.5);
  const dSideR = wrapAngleDiff(theta, -Math.PI * 0.5);

  const hipEnv = gauss(u, 0.19, 0.13);
  const waistEnv = gauss(u, 0.45, 0.125);
  const ribEnv = gauss(u, 0.72, 0.14);
  const shoulderEnv = gauss(u, 0.89, 0.07);
  const neckTaper = smoothstep(0.86, 1.0, u);

  // Smooth pelvic-floor convergence at u -> 0 (narrow laterally, elongated front-to-back)
  const pelvisLatTaper = smoothstep(0.0, 0.12, u);
  const pelvisApTaper = smoothstep(0.0, 0.085, u);

  let rx =
    0.116 +
    0.062 * p.hips * hipEnv -
    0.025 * (2 - p.waist) * waistEnv +
    0.026 * ribEnv +
    0.044 * shoulderEnv;
  rx = rx * (1 - 0.65 * neckTaper) * (0.19 + 0.81 * pelvisLatTaper);

  let rz =
    0.090 +
    0.026 * p.hips * hipEnv -
    0.016 * (2 - p.waist) * waistEnv +
    0.020 * ribEnv;
  rz = rz * (1 - 0.48 * neckTaper) * (0.44 + 0.56 * pelvisApTaper);

  // Natural spinal S-curve (lumbar lordosis + thoracic kyphosis)
  const zShift =
    0.013 * gauss(u, 0.38, 0.15) -
    0.011 * gauss(u, 0.76, 0.15) -
    0.008 * gauss(u, 0.15, 0.12);

  // Anatomical superellipse shaping
  const superPow = 0.90 + 0.07 * waistEnv + 0.08 * (1 - pelvisLatTaper);
  const sx = Math.sign(sinT) * Math.pow(Math.abs(sinT), superPow);
  const cz = Math.sign(cosT) * Math.pow(Math.abs(cosT), superPow);

  let x = rx * sx;
  let z = rz * cz + zShift;

  // --- 1. Sculpted teardrop bust lobes ---
  const dBustL = wrapAngleDiff(theta, 0.44);
  const dBustR = wrapAngleDiff(theta, -0.44);
  const bustU = gauss(u, 0.665, 0.068) * (1 + 0.25 * smoothstep(0.73, 0.61, u));
  const bustAng =
    Math.exp(-0.5 * (dBustL / 0.31) ** 2) + Math.exp(-0.5 * (dBustR / 0.31) ** 2);
  const bustLobe = bustAng * bustU;
  const bustProj = 0.048 * p.bust * bustLobe;
  z += bustProj * Math.max(0, cosT);
  x += bustProj * 0.20 * sinT;
  // Subtle natural inframammary contour underneath bust
  const underBust = gauss(u, 0.575, 0.022) * bustAng;
  z -= 0.006 * p.bust * underBust;

  // --- 2. Glutes & gluteal cleft / fold ---
  const dGluteL = wrapAngleDiff(theta, Math.PI - 0.46);
  const dGluteR = wrapAngleDiff(theta, -Math.PI + 0.46);
  const gluteU = gauss(u, 0.175, 0.095);
  const gluteAng =
    Math.exp(-0.5 * (dGluteL / 0.36) ** 2) + Math.exp(-0.5 * (dGluteR / 0.36) ** 2);
  const gluteLobe = gluteAng * gluteU;
  const gluteProj = 0.052 * p.hips * gluteLobe;
  z -= gluteProj * Math.max(0, -cosT);
  x += gluteProj * 0.16 * sinT;

  // Gluteal cleft (posterior midline crease between glutes)
  const gluteCleft = gauss(u, 0.15, 0.11) * Math.exp(-0.5 * (dBack / 0.11) ** 2);
  z += 0.017 * p.hips * gluteCleft;

  // --- 3. Female pelvic floor, mons pubis & perineal anatomical contour ---
  // Mons pubis gentle anterior fullness (u ~ 0.08..0.15, front midline)
  const monsLobe = gauss(u, 0.105, 0.042) * Math.exp(-0.5 * (dFront / 0.34) ** 2);
  z += 0.014 * (0.7 + 0.3 * p.hips) * monsLobe;

  // Bilateral labia majora / perineal outer cushions transitioning into pelvic floor (u ~ 0.00..0.08)
  const perineumEnv = 1 - smoothstep(0.01, 0.095, u);
  const dLabL = wrapAngleDiff(theta, 0.30);
  const dLabR = wrapAngleDiff(theta, -0.30);
  const labiaCushion =
    perineumEnv *
    (Math.exp(-0.5 * (dLabL / 0.28) ** 2) + Math.exp(-0.5 * (dLabR / 0.28) ** 2));
  // Subtle clean anatomical midline pudendal/perineal cleft (sculpted mannequin finish)
  const perinealMidline =
    perineumEnv *
    (Math.exp(-0.5 * (dFront / 0.12) ** 2) + 0.7 * Math.exp(-0.5 * (dBack / 0.14) ** 2));
  const yPerinealDip = -0.008 * labiaCushion + 0.006 * perinealMidline;

  // Inguinal crease (groin fold between lower abdomen and upper thighs)
  const dGroinL = wrapAngleDiff(theta, 0.68);
  const dGroinR = wrapAngleDiff(theta, -0.68);
  const groinCrease =
    gauss(u, 0.095, 0.032) *
    (Math.exp(-0.5 * (dGroinL / 0.22) ** 2) + Math.exp(-0.5 * (dGroinR / 0.22) ** 2));
  z -= 0.006 * groinCrease;

  // --- 4. Lower abdomen, navel subtle dip, spine furrow, clavicle ---
  const bellyLobe = gauss(u, 0.29, 0.105) * Math.exp(-0.5 * (dFront / 0.52) ** 2);
  z += 0.014 * p.waist * bellyLobe;

  const navelDip = gauss(u, 0.35, 0.018) * Math.exp(-0.5 * (dFront / 0.08) ** 2);
  z -= 0.004 * navelDip;

  const spineGroove =
    smoothstep(0.20, 0.30, u) *
    (1 - smoothstep(0.84, 0.96, u)) *
    Math.exp(-0.5 * (dBack / 0.14) ** 2);
  z += 0.012 * spineGroove;

  const sternumGroove = gauss(u, 0.67, 0.09) * Math.exp(-0.5 * (dFront / 0.13) ** 2);
  z -= 0.009 * sternumGroove;

  // Clavicle subtle bony ridge (u ~ 0.89, front-bilateral)
  const dClavL = wrapAngleDiff(theta, 0.55);
  const dClavR = wrapAngleDiff(theta, -0.55);
  const clavicleRidge =
    gauss(u, 0.895, 0.022) *
    (Math.exp(-0.5 * (dClavL / 0.38) ** 2) + Math.exp(-0.5 * (dClavR / 0.38) ** 2));
  z += 0.005 * clavicleRidge;

  // Lateral flanks
  const flankLobe =
    gauss(u, 0.35, 0.13) *
    (Math.exp(-0.5 * (dSideL / 0.42) ** 2) + Math.exp(-0.5 * (dSideR / 0.42) ** 2));

  outPos.set(x, y + yPerinealDip, z);

  // --- Subcutaneous thickness (m) & softness mobility ---
  const boundaryPin = smoothstep(0.015, 0.06, u) * (1 - smoothstep(0.91, 0.98, u));
  const bonyMask = clamp(
    1 - 0.82 * spineGroove - 0.72 * sternumGroove - 0.75 * clavicleRidge - 0.68 * neckTaper,
    0.12,
    1,
  );

  let thickness =
    0.007 +
    0.025 * bustLobe * p.bust +
    0.025 * gluteLobe * p.hips +
    0.014 * bellyLobe * p.waist +
    0.012 * flankLobe * p.waist +
    0.010 * monsLobe +
    0.009 * labiaCushion;
  thickness = clamp(thickness * bonyMask * p.softnessScale, 0.002, 0.038);

  let softness =
    (0.22 +
      0.74 * bustLobe +
      0.72 * gluteLobe +
      0.50 * bellyLobe +
      0.42 * flankLobe +
      0.34 * monsLobe +
      0.32 * labiaCushion) *
    bonyMask *
    boundaryPin;
  softness = clamp(softness, 0, 1);

  return { thickness, softness };
}

/**
 * Sculpted neck & mannequin head (`u in [0, 1]`, y = 1.445 -> 1.735).
 */
function evalHeadNeckSurface(
  u: number,
  theta: number,
  outPos: THREE.Vector3,
): { thickness: number; softness: number } {
  const yMin = 1.445;
  const yMax = 1.735;
  const y = yMin + u * (yMax - yMin);

  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);
  const dFront = wrapAngleDiff(theta, 0);

  // u: 0.00..0.30 neck, 0.30..0.42 jaw/chin, 0.42..0.82 cranium/face, 0.82..1.00 crown
  const headBlend = smoothstep(0.24, 0.42, u);
  const crownTaper = smoothstep(0.76, 1.0, u);
  const dome = Math.sqrt(Math.max(0.01, 1 - crownTaper * crownTaper));

  const neckRx = 0.052 - 0.004 * gauss(u, 0.14, 0.10);
  const neckRz = 0.054 - 0.004 * gauss(u, 0.14, 0.10);

  const headRx = (0.076 + 0.006 * gauss(u, 0.66, 0.14) - 0.016 * gauss(u, 0.34, 0.08)) * dome;
  const headRz = (0.094 + 0.008 * gauss(u, 0.62, 0.16)) * dome;

  const rx = neckRx * (1 - headBlend) + headRx * headBlend;
  const rz = neckRz * (1 - headBlend) + headRz * headBlend;

  // Chin & subtle nose/brow mannequin sculpting
  const chinProj = 0.016 * gauss(u, 0.39, 0.055) * Math.exp(-0.5 * (dFront / 0.45) ** 2);
  const noseBridge = 0.013 * gauss(u, 0.57, 0.048) * Math.exp(-0.5 * (dFront / 0.18) ** 2);
  const browRidge = 0.005 * gauss(u, 0.67, 0.03) * Math.exp(-0.5 * (dFront / 0.55) ** 2);
  const eyeSocket = -0.004 * gauss(u, 0.62, 0.025) * (
    Math.exp(-0.5 * (wrapAngleDiff(theta, 0.30) / 0.16) ** 2) +
    Math.exp(-0.5 * (wrapAngleDiff(theta, -0.30) / 0.16) ** 2)
  );
  const zHeadShift = 0.010 * headBlend - 0.004 * (1 - headBlend);

  const x = rx * sinT;
  const z = rz * cosT + zHeadShift + chinProj + noseBridge + browRidge + eyeSocket;
  outPos.set(x, y, z);

  // Head/neck are firm structural mannequin regions (tiny softness on cheeks/neck only)
  return { thickness: 0.003, softness: 0.04 * (1 - crownTaper) * smoothstep(0.02, 0.15, u) };
}

/**
 * Full leg (thigh + knee + calf + ankle + sculpted foot) in rest standing pose.
 * `v in [0, 1]`: 0.00 = upper hip (y=0.875), 0.48 = knee (y=0.455), 0.90 = ankle (y=0.085), 1.00 = sole/toe.
 */
function evalLegSurface(
  side: 1 | -1,
  v: number,
  theta: number,
  p: TorsoParams,
  outPos: THREE.Vector3,
): { thickness: number; softness: number; isShin: boolean; localT: number } {
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);
  const dFront = wrapAngleDiff(theta, 0);
  const dBack = wrapAngleDiff(theta, Math.PI);
  const dMedial = wrapAngleDiff(theta, -side * Math.PI * 0.5);

  const hipX = side * (0.094 * (0.65 + 0.35 * p.hips));
  const kneeV = 0.48;
  const ankleV = 0.91;

  if (v <= ankleV) {
    const y = 0.875 - (v / ankleV) * 0.79; // 0.875 -> 0.085
    const cx = hipX - side * 0.012 * (v / ankleV);
    const cz = -0.006 * (1 - v / ankleV) - 0.008 * gauss(v, 0.68, 0.12);

    // Thigh -> knee -> calf -> ankle radius profile
    const thighT = clamp(v / kneeV, 0, 1);
    const shinT = clamp((v - kneeV) / (ankleV - kneeV), 0, 1);
    const isShin = v > kneeV;

    let baseR: number;
    if (!isShin) {
      baseR = (0.084 * (1 - thighT) + 0.052 * thighT) * p.thigh;
    } else {
      const calfBulge = 0.013 * gauss(shinT, 0.34, 0.22);
      baseR = (0.052 * (1 - shinT) + 0.033 * shinT) * (0.7 + 0.3 * p.thigh) + calfBulge;
    }

    const quadLobe = !isShin ? gauss(thighT, 0.44, 0.28) * Math.exp(-0.5 * (dFront / 0.72) ** 2) : 0;
    const hamLobe = !isShin ? gauss(thighT, 0.32, 0.26) * Math.exp(-0.5 * (dBack / 0.72) ** 2) : 0;
    const medialLobe = !isShin ? gauss(thighT, 0.18, 0.22) * Math.exp(-0.5 * (dMedial / 0.65) ** 2) : 0;
    const calfBack = isShin ? gauss(shinT, 0.33, 0.20) * Math.exp(-0.5 * (dBack / 0.68) ** 2) : 0;
    const patella = gauss(v, kneeV, 0.038) * Math.exp(-0.5 * (dFront / 0.45) ** 2);

    const rx = baseR * 0.95 + 0.006 * medialLobe;
    const rz = baseR * 1.04 + 0.008 * quadLobe + 0.010 * hamLobe + 0.012 * calfBack + 0.005 * patella;

    const x = cx + rx * sinT;
    const z = cz + rz * cosT;
    outPos.set(x, y, z);

    const topPin = smoothstep(0.02, 0.10, v);
    const shinBoneFront = isShin ? Math.exp(-0.5 * (dFront / 0.40) ** 2) : 0;
    const anklePin = 1 - smoothstep(0.84, 0.91, v);

    let thickness: number;
    let softness: number;
    if (!isShin) {
      thickness = clamp(
        (0.012 + 0.012 * hamLobe + 0.011 * medialLobe + 0.008 * quadLobe) *
          (1 - 0.45 * thighT) *
          p.softnessScale,
        0.003,
        0.028,
      );
      softness = clamp(
        (0.40 + 0.42 * hamLobe + 0.36 * medialLobe + 0.28 * quadLobe) * (1 - 0.42 * thighT) * topPin,
        0,
        1,
      );
    } else {
      thickness = clamp(
        (0.005 + 0.010 * calfBack) * (1 - 0.65 * shinBoneFront) * p.softnessScale,
        0.002,
        0.016,
      );
      softness = clamp(
        (0.16 + 0.42 * calfBack) * (1 - 0.72 * shinBoneFront) * anklePin,
        0,
        0.65,
      );
    }

    return { thickness, softness, isShin, localT: isShin ? shinT : thighT };
  }

  // Sculpted mannequin foot (v in (ankleV, 1.0])
  const ft = (v - ankleV) / (1 - ankleV); // 0 = ankle, 1 = sole/tip
  const cx = hipX - side * 0.012;
  const y = 0.085 * (1 - ft * 0.94);
  const footLenShift = 0.065 * smoothstep(0.15, 0.95, ft);
  const rx = 0.034 * (1 - 0.25 * ft);
  const rz = (0.036 + 0.048 * Math.sin(ft * Math.PI * 0.85)) * (1 - 0.22 * smoothstep(0.75, 1, ft));
  outPos.set(cx + rx * sinT, y, -0.004 + footLenShift + rz * cosT);
  return { thickness: 0.002, softness: 0, isShin: true, localT: 1 };
}

/**
 * Full arm (deltoid shoulder + upper arm + elbow + forearm + sculpted mannequin hand)
 * resting naturally slightly abducted downward from shoulder joint.
 * `v in [0, 1]`: 0.00 = shoulder, 0.46 = elbow, 0.86 = wrist, 1.00 = fingertips.
 */
function evalArmSurface(
  side: 1 | -1,
  v: number,
  theta: number,
  p: TorsoParams,
  outPos: THREE.Vector3,
): { thickness: number; softness: number; isForearm: boolean; localT: number } {
  const sinT = Math.sin(theta);
  const cosT = Math.cos(theta);
  const dBack = wrapAngleDiff(theta, Math.PI);

  const shoulderX = side * 0.168;
  const shoulderY = 1.355;
  const shoulderZ = -0.012;
  const elbowV = 0.46;
  const wristV = 0.86;

  // Natural rest angle: arm hangs downward and slightly outward (~12 deg)
  const armLen = 0.56;
  const dist = v * armLen;
  const outSlope = 0.21; // slight A-pose abduction so arms clear hips cleanly
  const cx = shoulderX + side * dist * outSlope;
  const cy = shoulderY - dist * Math.sqrt(1 - outSlope * outSlope);
  const cz = shoulderZ + 0.012 * smoothstep(elbowV, 1, v);

  const isForearm = v > elbowV;
  const upperT = clamp(v / elbowV, 0, 1);
  const foreT = clamp((v - elbowV) / (wristV - elbowV), 0, 1);

  let rx: number;
  let rz: number;
  if (v <= elbowV) {
    const deltoid = 0.011 * gauss(upperT, 0.14, 0.16);
    const r = (0.044 * (1 - upperT) + 0.034 * upperT) * (0.82 + 0.18 * p.thigh) + deltoid;
    rx = r * 0.96;
    rz = r * 1.04;
  } else if (v <= wristV) {
    const brachio = 0.004 * gauss(foreT, 0.25, 0.20);
    const r = (0.034 * (1 - foreT) + 0.023 * foreT) * (0.85 + 0.15 * p.thigh) + brachio;
    rx = r * 0.92;
    rz = r * 1.08;
  } else {
    // Sculpted mannequin mitten hand
    const ht = (v - wristV) / (1 - wristV);
    const tipTaper = Math.sqrt(Math.max(0.05, 1 - Math.pow(smoothstep(0.55, 1, ht), 2)));
    rx = 0.015 * tipTaper;
    rz = (0.033 + 0.008 * gauss(ht, 0.35, 0.22)) * tipTaper;
  }

  // Rotate cross-section slightly to align with arm axis
  const localX = rx * sinT;
  const localZ = rz * cosT;
  outPos.set(cx + localX, cy, cz + localZ);

  const tricepSoft = !isForearm ? Math.exp(-0.5 * (dBack / 0.85) ** 2) : 0;
  const pin = smoothstep(0.04, 0.14, v) * (1 - smoothstep(0.76, 0.86, v));

  let thickness = 0.003;
  let softness = 0;
  if (!isForearm) {
    thickness = clamp((0.008 + 0.006 * tricepSoft) * p.softnessScale, 0.003, 0.016);
    softness = clamp((0.28 + 0.26 * tricepSoft) * pin, 0, 0.65);
  } else if (v <= wristV) {
    thickness = clamp(0.005 * (1 - 0.5 * foreT) * p.softnessScale, 0.002, 0.009);
    softness = clamp(0.18 * (1 - 0.65 * foreT) * pin, 0, 0.35);
  }

  return { thickness, softness, isForearm, localT: isForearm ? Math.min(1, foreT) : upperT };
}

function computeSmoothNormals(positions: Float32Array, indices: Uint32Array): Float32Array {
  const normals = new Float32Array(positions.length);
  for (let t = 0; t < indices.length; t += 3) {
    const a = indices[t] * 3;
    const b = indices[t + 1] * 3;
    const c = indices[t + 2] * 3;
    const abx = positions[b] - positions[a];
    const aby = positions[b + 1] - positions[a + 1];
    const abz = positions[b + 2] - positions[a + 2];
    const acx = positions[c] - positions[a];
    const acy = positions[c + 1] - positions[a + 1];
    const acz = positions[c + 2] - positions[a + 2];
    const nx = aby * acz - abz * acy;
    const ny = abz * acx - abx * acz;
    const nz = abx * acy - aby * acx;
    normals[a] += nx;
    normals[a + 1] += ny;
    normals[a + 2] += nz;
    normals[b] += nx;
    normals[b + 1] += ny;
    normals[b + 2] += nz;
    normals[c] += nx;
    normals[c + 1] += ny;
    normals[c + 2] += nz;
  }
  for (let i = 0; i < normals.length; i += 3) {
    const len = Math.hypot(normals[i], normals[i + 1], normals[i + 2]) || 1;
    normals[i] /= len;
    normals[i + 1] /= len;
    normals[i + 2] /= len;
  }
  return normals;
}

function buildTopology(positions: Float32Array, indices: Uint32Array): {
  edges: Uint32Array;
  edgeRestLengths: Float32Array;
  neighborOffsets: Uint32Array;
  neighbors: Uint32Array;
} {
  const vertCount = positions.length / 3;
  const edgeSet = new Set<number>();
  const adj: number[][] = Array.from({ length: vertCount }, () => []);

  const addEdge = (a: number, b: number) => {
    const lo = a < b ? a : b;
    const hi = a < b ? b : a;
    const key = lo * vertCount + hi;
    if (edgeSet.has(key)) return;
    edgeSet.add(key);
    adj[lo].push(hi);
    adj[hi].push(lo);
  };

  for (let t = 0; t < indices.length; t += 3) {
    const a = indices[t];
    const b = indices[t + 1];
    const c = indices[t + 2];
    addEdge(a, b);
    addEdge(b, c);
    addEdge(c, a);
  }

  const edges = new Uint32Array(edgeSet.size * 2);
  const edgeRestLengths = new Float32Array(edgeSet.size);
  let eIdx = 0;
  for (const key of edgeSet) {
    const lo = Math.floor(key / vertCount);
    const hi = key - lo * vertCount;
    edges[eIdx * 2] = lo;
    edges[eIdx * 2 + 1] = hi;
    const dx = positions[hi * 3] - positions[lo * 3];
    const dy = positions[hi * 3 + 1] - positions[lo * 3 + 1];
    const dz = positions[hi * 3 + 2] - positions[lo * 3 + 2];
    edgeRestLengths[eIdx] = Math.hypot(dx, dy, dz);
    eIdx++;
  }

  const neighborOffsets = new Uint32Array(vertCount + 1);
  let totalNbrs = 0;
  for (let v = 0; v < vertCount; v++) {
    neighborOffsets[v] = totalNbrs;
    totalNbrs += adj[v].length;
  }
  neighborOffsets[vertCount] = totalNbrs;

  const neighbors = new Uint32Array(totalNbrs);
  for (let v = 0; v < vertCount; v++) {
    const off = neighborOffsets[v];
    const list = adj[v];
    for (let k = 0; k < list.length; k++) neighbors[off + k] = list[k];
  }

  return { edges, edgeRestLengths, neighborOffsets, neighbors };
}

/**
 * Generates a complete, high-resolution procedural female mannequin:
 * - Sculpted torso + pelvic floor / perineal anatomy (`84 x 92`)
 * - Neck + sculpted mannequin head (`32 x 36`)
 * - Full legs: thighs + knees + calves + ankles + feet (`56 x 40` each)
 * - Full arms: deltoids + upper arms + elbows + forearms + hands (`48 x 32` each)
 */
export function buildProceduralTorsoData(params: TorsoParams = DEFAULT_TORSO_PARAMS): ProceduralMeshData {
  const posList: number[] = [];
  const thickList: number[] = [];
  const softList: number[] = [];
  const regionList: number[] = [];
  const axialList: number[] = [];
  const idxList: number[] = [];
  const pt = new THREE.Vector3();

  const addLoftedTube = (
    rings: number,
    segs: number,
    flipWinding: boolean,
    evalFn: (
      u: number,
      theta: number,
      out: THREE.Vector3,
    ) => { thickness: number; softness: number; region: number; axialT: number },
  ) => {
    const baseVert = posList.length / 3;
    for (let r = 0; r <= rings; r++) {
      const u = r / rings;
      for (let s = 0; s < segs; s++) {
        const theta = (s / segs) * Math.PI * 2;
        const info = evalFn(u, theta, pt);
        posList.push(pt.x, pt.y, pt.z);
        thickList.push(info.thickness);
        softList.push(info.softness);
        regionList.push(info.region);
        axialList.push(info.axialT);
      }
    }

    for (let r = 0; r < rings; r++) {
      const row0 = baseVert + r * segs;
      const row1 = baseVert + (r + 1) * segs;
      for (let s = 0; s < segs; s++) {
        const sNext = (s + 1) % segs;
        const a = row0 + s;
        const b = row0 + sNext;
        const c = row1 + sNext;
        const d = row1 + s;
        if (!flipWinding) {
          idxList.push(a, b, c, a, c, d);
        } else {
          idxList.push(a, c, b, a, d, c);
        }
      }
    }

    // Bottom cap center
    let bx = 0, by = 0, bz = 0;
    for (let s = 0; s < segs; s++) {
      const v3 = (baseVert + s) * 3;
      bx += posList[v3];
      by += posList[v3 + 1];
      bz += posList[v3 + 2];
    }
    const botCenter = posList.length / 3;
    posList.push(bx / segs, by / segs, bz / segs);
    thickList.push(0.004);
    softList.push(0);
    regionList.push(regionList[baseVert]);
    axialList.push(0);
    for (let s = 0; s < segs; s++) {
      const sNext = (s + 1) % segs;
      if (!flipWinding) {
        idxList.push(botCenter, baseVert + sNext, baseVert + s);
      } else {
        idxList.push(botCenter, baseVert + s, baseVert + sNext);
      }
    }

    // Top cap center
    let tx = 0, ty = 0, tz = 0;
    const topRow = baseVert + rings * segs;
    for (let s = 0; s < segs; s++) {
      const v3 = (topRow + s) * 3;
      tx += posList[v3];
      ty += posList[v3 + 1];
      tz += posList[v3 + 2];
    }
    const topCenter = posList.length / 3;
    posList.push(tx / segs, ty / segs, tz / segs);
    thickList.push(0.002);
    softList.push(0);
    regionList.push(regionList[topRow]);
    axialList.push(1);
    for (let s = 0; s < segs; s++) {
      const sNext = (s + 1) % segs;
      if (!flipWinding) {
        idxList.push(topCenter, topRow + s, topRow + sNext);
      } else {
        idxList.push(topCenter, topRow + sNext, topRow + s);
      }
    }
  };

  // 1. Torso + pelvic floor / perineal contour
  addLoftedTube(84, 92, false, (u, theta, out) => {
    const { thickness, softness } = evalTorsoSurface(u, theta, params, out);
    return { thickness, softness, region: 0, axialT: u };
  });

  // 2. Neck + Head
  addLoftedTube(30, 36, false, (u, theta, out) => {
    const { thickness, softness } = evalHeadNeckSurface(u, theta, out);
    return { thickness, softness, region: 1, axialT: u };
  });

  // 3. Left & Right Full Legs (thigh + knee + shin + foot)
  addLoftedTube(54, 40, true, (v, theta, out) => {
    const res = evalLegSurface(1, v, theta, params, out);
    return {
      thickness: res.thickness,
      softness: res.softness,
      region: res.isShin ? 3 : 2,
      axialT: res.localT,
    };
  });
  addLoftedTube(54, 40, true, (v, theta, out) => {
    const res = evalLegSurface(-1, v, theta, params, out);
    return {
      thickness: res.thickness,
      softness: res.softness,
      region: res.isShin ? 5 : 4,
      axialT: res.localT,
    };
  });

  // 4. Left & Right Full Arms (deltoid + upperArm + forearm + hand)
  addLoftedTube(44, 32, true, (v, theta, out) => {
    const res = evalArmSurface(1, v, theta, params, out);
    return {
      thickness: res.thickness,
      softness: res.softness,
      region: res.isForearm ? 7 : 6,
      axialT: res.localT,
    };
  });
  addLoftedTube(44, 32, true, (v, theta, out) => {
    const res = evalArmSurface(-1, v, theta, params, out);
    return {
      thickness: res.thickness,
      softness: res.softness,
      region: res.isForearm ? 9 : 8,
      axialT: res.localT,
    };
  });

  const restPositions = new Float32Array(posList);
  const indices = new Uint32Array(idxList);
  const restNormals = computeSmoothNormals(restPositions, indices);
  const { edges, edgeRestLengths, neighborOffsets, neighbors } = buildTopology(restPositions, indices);

  return {
    restPositions,
    restNormals,
    indices,
    thickness: new Float32Array(thickList),
    softness: new Float32Array(softList),
    region: new Uint8Array(regionList),
    axialT: new Float32Array(axialList),
    edges,
    edgeRestLengths,
    neighborOffsets,
    neighbors,
  };
}

const _v = new THREE.Vector3();
const _n = new THREE.Vector3();
const _qIdent = new THREE.Quaternion();
const _qPart = new THREE.Quaternion();
const _xAxis = new THREE.Vector3(1, 0, 0);
const _zAxis = new THREE.Vector3(0, 0, 1);

/**
 * Full-body high-resolution procedural female mannequin implementing `BodyProxy`.
 * Exposes all 9 standard `BodyPart`s (`torso`, `upperArmL/R`, `forearmL/R`, `thighL/R`, `shinL/R`)
 * and caches pose skinning so static frames cost zero CPU cycles.
 */
export class ProceduralTorsoBody implements BodyProxy {
  readonly parts: BodyPart[] = [];
  readonly mesh: BodyMesh;
  data: ProceduralMeshData;
  params: TorsoParams;

  /** Kinematic world-space rest positions/normals after applying current pose. */
  readonly posedPositions: Float32Array;
  readonly posedNormals: Float32Array;

  private readonly pose: Record<string, number> = {};
  private poseDirty = true;
  private versionCounter = 0;

  constructor(params: Partial<TorsoParams> = {}) {
    this.params = { ...DEFAULT_TORSO_PARAMS, ...params };
    this.data = buildProceduralTorsoData(this.params);
    const n3 = this.data.restPositions.length;
    this.posedPositions = new Float32Array(n3);
    this.posedNormals = new Float32Array(n3);
    this.mesh = {
      positions: new Float32Array(n3),
      normals: new Float32Array(n3),
      indices: this.data.indices,
    };

    const partDefs: [string, number, number, number][] = [
      ['torso', 0.56, 0.135 * this.params.hips, 0.125 * this.params.bust],
      ['upperArmL', 0.26, 0.044, 0.034],
      ['forearmL', 0.24, 0.034, 0.023],
      ['upperArmR', 0.26, 0.044, 0.034],
      ['forearmR', 0.24, 0.034, 0.023],
      ['thighL', 0.42, 0.084 * this.params.thigh, 0.052 * this.params.thigh],
      ['shinL', 0.37, 0.052, 0.033],
      ['thighR', 0.42, 0.084 * this.params.thigh, 0.052 * this.params.thigh],
      ['shinR', 0.37, 0.052, 0.033],
    ];
    for (const [name, length, radiusA, radiusB] of partDefs) {
      this.parts.push({ name, matrix: new THREE.Matrix4(), length, radiusA, radiusB });
    }

    this.update();
  }

  /** Monotonically increasing counter bumped whenever posedPositions change. */
  get surfaceVersion(): number {
    return this.versionCounter;
  }

  rebuild(nextParams: Partial<TorsoParams>): void {
    this.params = { ...this.params, ...nextParams };
    const next = buildProceduralTorsoData(this.params);
    this.data.restPositions.set(next.restPositions);
    this.data.restNormals.set(next.restNormals);
    this.data.thickness.set(next.thickness);
    this.data.softness.set(next.softness);
    this.data.edgeRestLengths.set(next.edgeRestLengths);

    this.parts[0].radiusA = 0.135 * this.params.hips;
    this.parts[0].radiusB = 0.125 * this.params.bust;
    this.parts[5].radiusA = 0.084 * this.params.thigh;
    this.parts[5].radiusB = 0.052 * this.params.thigh;
    this.parts[7].radiusA = 0.084 * this.params.thigh;
    this.parts[7].radiusB = 0.052 * this.params.thigh;

    this.poseDirty = true;
    this.update();
  }

  setPose(pose: Pose): void {
    for (const k of Object.keys(pose)) {
      if (this.pose[k] !== pose[k]) {
        this.pose[k] = pose[k];
        this.poseDirty = true;
      }
    }
  }

  updatePartsOnly(): void {
    this.computePartMatrices();
  }

  update(): void {
    if (!this.poseDirty) return;
    this.poseDirty = false;
    this.versionCounter++;

    const spineAngle = clamp(this.pose.spine ?? 0, -0.35, 0.85);
    const hipL = clamp(this.pose.hipL ?? 0, -1.6, 0.5);
    const hipR = clamp(this.pose.hipR ?? 0, -1.6, 0.5);
    const hipLAbd = clamp(this.pose.hipL_abd ?? 0, -0.35, 0.75);
    const hipRAbd = clamp(this.pose.hipR_abd ?? 0, -0.35, 0.75);
    const kneeL = clamp(this.pose.kneeL ?? 0, 0, 2.3);
    const kneeR = clamp(this.pose.kneeR ?? 0, 0, 2.3);
    const shL = clamp(this.pose.shoulderL ?? 0, -0.45, 2.4);
    const shLFwd = clamp(this.pose.shoulderL_fwd ?? 0, -0.9, 2.4);
    const elL = clamp(this.pose.elbowL ?? 0, 0, 2.4);
    const shR = clamp(this.pose.shoulderR ?? 0, -0.45, 2.4);
    const shRFwd = clamp(this.pose.shoulderR_fwd ?? 0, -0.9, 2.4);
    const elR = clamp(this.pose.elbowR ?? 0, 0, 2.4);

    const hipX = 0.094 * (0.65 + 0.35 * this.params.hips);
    const pivotTorsoY = 0.92;
    const pivotHipY = 0.875;
    const kneeY = 0.455;
    const shX = 0.168;
    const shY = 1.355;
    const shZ = -0.012;
    const elbowDist = 0.258;
    const outSlope = 0.21;
    const elXOff = elbowDist * outSlope;
    const elY = shY - elbowDist * Math.sqrt(1 - outSlope * outSlope);

    const qSpine = new THREE.Quaternion().setFromAxisAngle(_xAxis, spineAngle);
    const qHipL = new THREE.Quaternion()
      .setFromAxisAngle(_xAxis, hipL)
      .multiply(new THREE.Quaternion().setFromAxisAngle(_zAxis, hipLAbd));
    const qHipR = new THREE.Quaternion()
      .setFromAxisAngle(_xAxis, hipR)
      .multiply(new THREE.Quaternion().setFromAxisAngle(_zAxis, -hipRAbd));
    const qKneeL = new THREE.Quaternion().setFromAxisAngle(_xAxis, kneeL);
    const qKneeR = new THREE.Quaternion().setFromAxisAngle(_xAxis, kneeR);

    const qShL = new THREE.Quaternion()
      .setFromAxisAngle(_zAxis, shL)
      .multiply(new THREE.Quaternion().setFromAxisAngle(_xAxis, -shLFwd));
    const qShR = new THREE.Quaternion()
      .setFromAxisAngle(_zAxis, -shR)
      .multiply(new THREE.Quaternion().setFromAxisAngle(_xAxis, -shRFwd));
    const qElL = new THREE.Quaternion().setFromAxisAngle(_xAxis, -elL);
    const qElR = new THREE.Quaternion().setFromAxisAngle(_xAxis, -elR);

    const restPos = this.data.restPositions;
    const restNorm = this.data.restNormals;
    const region = this.data.region;
    const vCount = restPos.length / 3;

    const rotateAbout = (pt: THREE.Vector3, nrm: THREE.Vector3, px: number, py: number, pz: number, q: THREE.Quaternion) => {
      pt.x -= px; pt.y -= py; pt.z -= pz;
      pt.applyQuaternion(q);
      pt.x += px; pt.y += py; pt.z += pz;
      nrm.applyQuaternion(q);
    };

    for (let i = 0; i < vCount; i++) {
      const i3 = i * 3;
      _v.set(restPos[i3], restPos[i3 + 1], restPos[i3 + 2]);
      _n.set(restNorm[i3], restNorm[i3 + 1], restNorm[i3 + 2]);
      const reg = region[i];

      if (reg === 0) {
        if (Math.abs(spineAngle) > 1e-5 && _v.y > pivotTorsoY) {
          const w = smoothstep(pivotTorsoY, 1.32, _v.y);
          _qPart.copy(_qIdent).slerp(qSpine, w);
          rotateAbout(_v, _n, 0, pivotTorsoY, 0, _qPart);
        }
      } else if (reg === 1) {
        if (Math.abs(spineAngle) > 1e-5) {
          rotateAbout(_v, _n, 0, pivotTorsoY, 0, qSpine);
        }
      } else if (reg === 2 || reg === 3) {
        if (reg === 3 && Math.abs(kneeL) > 1e-5) {
          rotateAbout(_v, _n, hipX - 0.006, kneeY, -0.004, qKneeL);
        }
        if (Math.abs(hipL) > 1e-5 || Math.abs(hipLAbd) > 1e-5) {
          const w = reg === 3 ? 1 : smoothstep(pivotHipY, pivotHipY - 0.10, _v.y);
          _qPart.copy(_qIdent).slerp(qHipL, w);
          rotateAbout(_v, _n, hipX, pivotHipY, -0.006, _qPart);
        }
      } else if (reg === 4 || reg === 5) {
        if (reg === 5 && Math.abs(kneeR) > 1e-5) {
          rotateAbout(_v, _n, -hipX + 0.006, kneeY, -0.004, qKneeR);
        }
        if (Math.abs(hipR) > 1e-5 || Math.abs(hipRAbd) > 1e-5) {
          const w = reg === 5 ? 1 : smoothstep(pivotHipY, pivotHipY - 0.10, _v.y);
          _qPart.copy(_qIdent).slerp(qHipR, w);
          rotateAbout(_v, _n, -hipX, pivotHipY, -0.006, _qPart);
        }
      } else if (reg === 6 || reg === 7) {
        if (reg === 7 && Math.abs(elL) > 1e-5) {
          rotateAbout(_v, _n, shX + elXOff, elY, shZ, qElL);
        }
        if (Math.abs(shL) > 1e-5 || Math.abs(shLFwd) > 1e-5) {
          const w = reg === 7 ? 1 : smoothstep(shY, shY - 0.06, _v.y);
          _qPart.copy(_qIdent).slerp(qShL, w);
          rotateAbout(_v, _n, shX, shY, shZ, _qPart);
        }
        if (Math.abs(spineAngle) > 1e-5) {
          rotateAbout(_v, _n, 0, pivotTorsoY, 0, qSpine);
        }
      } else if (reg === 8 || reg === 9) {
        if (reg === 9 && Math.abs(elR) > 1e-5) {
          rotateAbout(_v, _n, -shX - elXOff, elY, shZ, qElR);
        }
        if (Math.abs(shR) > 1e-5 || Math.abs(shRFwd) > 1e-5) {
          const w = reg === 9 ? 1 : smoothstep(shY, shY - 0.06, _v.y);
          _qPart.copy(_qIdent).slerp(qShR, w);
          rotateAbout(_v, _n, -shX, shY, shZ, _qPart);
        }
        if (Math.abs(spineAngle) > 1e-5) {
          rotateAbout(_v, _n, 0, pivotTorsoY, 0, qSpine);
        }
      }

      _n.normalize();
      this.posedPositions[i3] = _v.x;
      this.posedPositions[i3 + 1] = _v.y;
      this.posedPositions[i3 + 2] = _v.z;
      this.posedNormals[i3] = _n.x;
      this.posedNormals[i3 + 1] = _n.y;
      this.posedNormals[i3 + 2] = _n.z;
    }

    this.mesh.positions.set(this.posedPositions);
    this.mesh.normals.set(this.posedNormals);
    this.computePartMatrices();
  }

  private computePartMatrices(): void {
    const spineAngle = clamp(this.pose.spine ?? 0, -0.35, 0.85);
    const hipL = clamp(this.pose.hipL ?? 0, -1.6, 0.5);
    const hipR = clamp(this.pose.hipR ?? 0, -1.6, 0.5);
    const hipLAbd = clamp(this.pose.hipL_abd ?? 0, -0.35, 0.75);
    const hipRAbd = clamp(this.pose.hipR_abd ?? 0, -0.35, 0.75);
    const kneeL = clamp(this.pose.kneeL ?? 0, 0, 2.3);
    const kneeR = clamp(this.pose.kneeR ?? 0, 0, 2.3);
    const shL = clamp(this.pose.shoulderL ?? 0, -0.45, 2.4);
    const shLFwd = clamp(this.pose.shoulderL_fwd ?? 0, -0.9, 2.4);
    const elL = clamp(this.pose.elbowL ?? 0, 0, 2.4);
    const shR = clamp(this.pose.shoulderR ?? 0, -0.45, 2.4);
    const shRFwd = clamp(this.pose.shoulderR_fwd ?? 0, -0.9, 2.4);
    const elR = clamp(this.pose.elbowR ?? 0, 0, 2.4);

    const hipX = 0.094 * (0.65 + 0.35 * this.params.hips);
    const pivotTorsoY = 0.92;
    const shX = 0.168;
    const shY = 1.355;
    const shZ = -0.012;
    const down = new THREE.Quaternion().setFromAxisAngle(_xAxis, Math.PI);
    const one = new THREE.Vector3(1, 1, 1);

    const qSpine = new THREE.Quaternion().setFromAxisAngle(_xAxis, spineAngle);
    this.parts[0].matrix.compose(new THREE.Vector3(0, 0.86, 0), qSpine, one);

    // Arms
    const qArmRestL = new THREE.Quaternion().setFromAxisAngle(_zAxis, 0.21).multiply(down);
    const qShL = new THREE.Quaternion()
      .setFromAxisAngle(_zAxis, shL)
      .multiply(new THREE.Quaternion().setFromAxisAngle(_xAxis, -shLFwd));
    const qUpperL = qSpine.clone().multiply(qShL).multiply(qArmRestL);
    const pShL = new THREE.Vector3(shX, shY - pivotTorsoY, shZ).applyQuaternion(qSpine);
    pShL.y += pivotTorsoY;
    this.parts[1].matrix.compose(pShL, qUpperL, one);

    const pElL = new THREE.Vector3(0, 0.26, 0).applyQuaternion(qUpperL).add(pShL);
    const qForeL = qUpperL.clone().multiply(new THREE.Quaternion().setFromAxisAngle(_xAxis, elL));
    this.parts[2].matrix.compose(pElL, qForeL, one);

    const qArmRestR = new THREE.Quaternion().setFromAxisAngle(_zAxis, -0.21).multiply(down);
    const qShR = new THREE.Quaternion()
      .setFromAxisAngle(_zAxis, -shR)
      .multiply(new THREE.Quaternion().setFromAxisAngle(_xAxis, -shRFwd));
    const qUpperR = qSpine.clone().multiply(qShR).multiply(qArmRestR);
    const pShR = new THREE.Vector3(-shX, shY - pivotTorsoY, shZ).applyQuaternion(qSpine);
    pShR.y += pivotTorsoY;
    this.parts[3].matrix.compose(pShR, qUpperR, one);

    const pElR = new THREE.Vector3(0, 0.26, 0).applyQuaternion(qUpperR).add(pShR);
    const qForeR = qUpperR.clone().multiply(new THREE.Quaternion().setFromAxisAngle(_xAxis, elR));
    this.parts[4].matrix.compose(pElR, qForeR, one);

    // Legs
    const qThighL = new THREE.Quaternion()
      .setFromAxisAngle(_xAxis, hipL)
      .multiply(new THREE.Quaternion().setFromAxisAngle(_zAxis, hipLAbd))
      .multiply(down);
    const pHipL = new THREE.Vector3(hipX, 0.875, -0.006);
    this.parts[5].matrix.compose(pHipL, qThighL, one);

    const pKneeL = new THREE.Vector3(0, 0.42, 0).applyQuaternion(qThighL).add(pHipL);
    const qShinL = qThighL.clone().multiply(new THREE.Quaternion().setFromAxisAngle(_xAxis, -kneeL));
    this.parts[6].matrix.compose(pKneeL, qShinL, one);

    const qThighR = new THREE.Quaternion()
      .setFromAxisAngle(_xAxis, hipR)
      .multiply(new THREE.Quaternion().setFromAxisAngle(_zAxis, -hipRAbd))
      .multiply(down);
    const pHipR = new THREE.Vector3(-hipX, 0.875, -0.006);
    this.parts[7].matrix.compose(pHipR, qThighR, one);

    const pKneeR = new THREE.Vector3(0, 0.42, 0).applyQuaternion(qThighR).add(pHipR);
    const qShinR = qThighR.clone().multiply(new THREE.Quaternion().setFromAxisAngle(_xAxis, -kneeR));
    this.parts[8].matrix.compose(pKneeR, qShinR, one);
  }
}
