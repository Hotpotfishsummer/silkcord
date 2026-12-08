import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { capsuleAxis } from '../src/body/selfCollision';
import { radiusAt } from '../src/body/types';
import { Rope } from '../src/sim/rope';
import { generateWrap, type WrapSpec } from '../src/sim/wrap';

/**
 * Shinju (chest harness) verification.
 *
 *  A. Structure: the generated path must contain both chest bands and the
 *     front stem segments connecting them (checked in torso-local space).
 *  B. Settle, judged against the torso_harness baseline: elliptical torso
 *     wraps slide on the placeholder's round, waist-less capsule torso (the
 *     pre-existing torso_harness shows the same ~400% worst-edge stretch
 *     there; on the VRM the BVH mesh has the real elliptical ribcage). So
 *     this check is comparative — the shinju rope must stay finite, keep a
 *     sane mean clearance, and be no worse than the harness baseline.
 *
 * Run with: npm run poe:shinju
 */

let failures = 0;
const body = new PlaceholderBody();
body.setPose({});
body.update();
const torso = body.parts.find((p) => p.name === 'torso')!;
const spec: WrapSpec = { part: 'torso', pattern: 'shinju', turns: 2, from: 0.15, to: 0.85, interference: 0.002 };

// --- A: structure ---------------------------------------------------------------
{
  const wrap = generateWrap(body.parts, spec, 0.005, 0.01);
  const pts = wrap.restingWorld;
  const inv = torso.matrix.clone().invert();
  const v = new THREE.Vector3();
  const span = spec.to - spec.from;
  const yTop: [number, number] = [(spec.from + span * 0.6) * torso.length, spec.to * torso.length];
  const yBottom: [number, number] = [spec.from * torso.length, (spec.from + span * 0.4) * torso.length];
  const yGap: [number, number] = [yBottom[1], yTop[0]];
  let topCount = 0;
  let bottomCount = 0;
  let stemCount = 0;
  let totalLen = 0;
  let prev: THREE.Vector3 | null = null;
  for (let i = 0; i < pts.length; i += 3) {
    v.set(pts[i], pts[i + 1], pts[i + 2]);
    if (!Number.isFinite(v.x + v.y + v.z)) {
      console.log('  FAIL: non-finite shinju point');
      failures++;
      break;
    }
    if (prev) totalLen += v.distanceTo(prev);
    prev = v.clone();
    v.applyMatrix4(inv);
    if (v.y >= yTop[0] && v.y <= yTop[1]) topCount++;
    if (v.y >= yBottom[0] && v.y <= yBottom[1]) bottomCount++;
    if (v.y > yGap[0] && v.y < yGap[1] && Math.abs(v.x) < 0.02 && v.z > 0.05) stemCount++;
  }
  console.log(
    `A structure: ${pts.length / 3} points, length ${(totalLen * 1000).toFixed(0)}mm, ` +
      `top band ${topCount}, bottom band ${bottomCount}, stem ${stemCount}`,
  );
  if (topCount < 20 || bottomCount < 20) {
    console.log('  FAIL: a chest band is missing or too sparse');
    failures++;
  }
  if (stemCount < 4) {
    console.log('  FAIL: front stem segments not found');
    failures++;
  }
  // Two bands x 2 turns x ~1.05m circumference + stems and arcs.
  if (totalLen < 3.0 || totalLen > 6.0) {
    console.log('  FAIL: harness length outside the sane range');
    failures++;
  }
}

// --- B: settle (comparative vs torso_harness baseline) ------------------------------
{
  const settle = (pattern: WrapSpec['pattern']) => {
    const rope = new Rope(body.parts, torso, { ...spec, pattern }, {
      radius: 0.005,
      segmentLength: 0.01,
      friction: 0.75,
      particleMass: 0.002,
    });
    for (let s = 0; s < 150; s++) rope.step(1 / 60);
    const pos = rope.positions();
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const p = new THREE.Vector3();
    const closest = new THREE.Vector3();
    capsuleAxis(torso, a, b);
    let sum = 0;
    let nonFinite = 0;
    for (let i = 0; i < rope.particleCount; i++) {
      p.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
      if (!Number.isFinite(p.x + p.y + p.z)) nonFinite++;
      new THREE.Line3(a, b).closestPointToPoint(p, true, closest);
      sum += closest.distanceTo(p) - radiusAt(torso, 0.5);
    }
    const result = { stretch: rope.maxStretch(), meanClearance: sum / rope.particleCount, nonFinite };
    rope.dispose();
    return result;
  };
  const shinju = settle('shinju');
  const harness = settle('torso_harness');
  console.log(
    `B settle: shinju maxStretch ${(shinju.stretch * 100).toFixed(1)}% vs harness baseline ${(harness.stretch * 100).toFixed(1)}%, ` +
      `mean clearance ${(shinju.meanClearance * 1000).toFixed(1)}mm, nonFinite ${shinju.nonFinite}`,
  );
  if (shinju.nonFinite > 0 || shinju.meanClearance < -0.01 || shinju.meanClearance > 0.05) {
    console.log('  FAIL: shinju rope left the torso or went non-finite');
    failures++;
  }
  if (shinju.stretch > harness.stretch * 1.5) {
    console.log('  FAIL: shinju settles much worse than the torso_harness baseline');
    failures++;
  }
}

if (failures > 0) {
  throw new Error(`${failures} shinju check(s) failed`);
}
console.log('\nshinju checks passed');
