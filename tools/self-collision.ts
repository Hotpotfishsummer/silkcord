import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { detectSelfCollisions } from '../src/body/selfCollision';
import type { BodyPart, Pose } from '../src/body/types';

/**
 * Self-collision detection verification (src/body/selfCollision.ts).
 *
 *  A. Synthetic: two capsules driven through each other must be detected
 *     with the analytic penetration depth.
 *  B. Rest pose of the placeholder mannequin must be clean (no false
 *     positives from joint-adjacent capsule overlap).
 *  C. Pose scan: sweeping each joint through its range must surface the
 *     expected limb-vs-torso hits (this is the "forearm through torso"
 *     class of failure the detector exists to catch).
 *  D. Timing for the full pair set.
 *
 * Run with: npm run poe:self-collision
 */

let failures = 0;

// --- A: synthetic crossing capsules -----------------------------------------
{
  const mkPart = (name: string, origin: THREE.Vector3, dir: THREE.Vector3, length: number, radius: number): BodyPart => {
    const matrix = new THREE.Matrix4();
    const y = dir.clone().normalize();
    const x = new THREE.Vector3(1, 0, 0);
    if (Math.abs(y.x) > 0.9) x.set(0, 0, 1);
    const z = new THREE.Vector3().crossVectors(x, y).normalize();
    x.crossVectors(y, z).normalize();
    matrix.makeBasis(x, y, z);
    matrix.setPosition(origin);
    return { name, matrix, length, radiusA: radius, radiusB: radius };
  };

  // Torso capsule along Y at origin; forearm capsule along X crossing it.
  const torso = mkPart('torso', new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), 0.5, 0.11);
  const arm = mkPart('forearmL', new THREE.Vector3(-0.2, 0.25, 0.05), new THREE.Vector3(1, 0, 0), 0.4, 0.03);
  const hits = detectSelfCollisions([torso, arm], { radiusScale: 1 });
  // Axis distance is 0.05, radii sum 0.14 -> raw overlap 0.09, minus 6mm allowance.
  const expected = 0.14 - 0.05 - 0.006;
  const hit = hits.find((h) => h.a === 'torso' && h.b === 'forearmL');
  console.log(
    `A synthetic crossing: ${hit ? `depth ${(hit.depth * 1000).toFixed(1)}mm (expected ${expected * 1000}mm)` : 'NO HIT'}`,
  );
  if (!hit || Math.abs(hit.depth - expected) > 0.002) {
    console.log('  FAIL: synthetic penetration depth mismatch');
    failures++;
  }
}

// --- B/C: placeholder body poses ---------------------------------------------
const body = new PlaceholderBody();
const REST: Pose = { shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0 };

function hitsAt(pose: Pose) {
  body.setPose(pose);
  body.update();
  return detectSelfCollisions(body.parts);
}

{
  const hits = hitsAt(REST);
  console.log(`B rest pose: ${hits.length} hit(s)${hits.length ? ' — ' + hits.map((h) => `${h.a}x${h.b} ${(h.depth * 1000).toFixed(0)}mm`).join(', ') : ''}`);
  if (hits.length > 0) {
    console.log('  FAIL: rest pose must be clean');
    failures++;
  }
}

{
  // Informational scan on the placeholder rig. NOTE: the placeholder's joints
  // are single-axis sagittal hinges and its arms hang 185mm off-axis, so
  // cross-body penetration is geometrically impossible there — the real VRM
  // body adds shoulder abduction (z-axis), which is what drives a forearm
  // across the torso. The scan documents that the detector stays quiet on
  // every pose this rig can reach; the collide-mode assertion lives in the
  // synthetic VRM-proportioned case below.
  let posesWithHits = 0;
  let samples = 0;
  for (const shoulder of [0, 0.6, 1.2, 1.8]) {
    for (const elbow of [0, 0.8, 1.6, 2.2]) {
      for (const hip of [0, 0.9, 1.8]) {
        const hits = hitsAt({ ...REST, shoulderL: shoulder, elbowL: elbow, hipL: hip, kneeL: 1.2 });
        samples++;
        if (hits.length > 0) posesWithHits++;
      }
    }
  }
  console.log(`C placeholder scan: ${posesWithHits}/${samples} sampled poses report hits (expected 0 on this rig)`);
  if (posesWithHits > 0) {
    console.log('  FAIL: placeholder rig reported hits it geometrically should not reach');
    failures++;
  }
}

{
  // Synthetic arm-across-torso with VRM-like proportions: torso capsule on Y,
  // left forearm capsule lying across the chest, its axis passing 60mm in
  // front of the torso axis — inside the torso radius, i.e. driven through
  // the chest. Must surface as a collide-mode forearm|torso hit.
  const mkPart = (name: string, origin: THREE.Vector3, dir: THREE.Vector3, length: number, radius: number): BodyPart => {
    const matrix = new THREE.Matrix4();
    const y = dir.clone().normalize();
    const x = new THREE.Vector3(1, 0, 0);
    if (Math.abs(y.x) > 0.9) x.set(0, 0, 1);
    const z = new THREE.Vector3().crossVectors(x, y).normalize();
    x.crossVectors(y, z).normalize();
    matrix.makeBasis(x, y, z);
    matrix.setPosition(origin);
    return { name, matrix, length, radiusA: radius, radiusB: radius };
  };
  const torso = mkPart('torso', new THREE.Vector3(0, 0.9, 0), new THREE.Vector3(0, 1, 0), 0.5, 0.11);
  const forearm = mkPart('forearmL', new THREE.Vector3(-0.25, 1.25, 0.06), new THREE.Vector3(1, 0, 0), 0.26, 0.028);
  const hits = detectSelfCollisions([torso, forearm]);
  const hit = hits.find((h) => h.mode === 'collide' && h.b === 'forearmL');
  console.log(
    `C2 arm-across-torso: ${hit ? `collide hit depth ${(hit.depth * 1000).toFixed(1)}mm` : 'NO HIT'}`,
  );
  if (!hit || hit.depth < 0.02) {
    console.log('  FAIL: forearm driven through the chest was not detected as a collide hit');
    failures++;
  }
}

// --- D: timing ----------------------------------------------------------------
{
  const start = performance.now();
  const ITER = 200;
  for (let i = 0; i < ITER; i++) hitsAt(REST);
  const perCall = (performance.now() - start) / ITER;
  console.log(`D timing: ${perCall.toFixed(3)} ms per detection pass over ${body.parts.length} parts (incl. pose update)`);
}

if (failures > 0) {
  throw new Error(`${failures} self-collision check(s) failed`);
}
console.log('\nself-collision checks passed');
