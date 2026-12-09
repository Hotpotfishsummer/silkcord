// @ts-nocheck -- headless verification tool; runs under tsx, verified by execution.
/**
 * Bind-anchor verification: wrap the placeholder forearm, then swing the
 * arm through large repeated motions for 10 simulated seconds and measure
 * whether the wrap stays bound (surface band + axial migration), with
 * bindAnchors off vs on. The off run is expected to migrate/fall — that is
 * the bug being fixed; the on run must stay put.
 * Run: npm run poe:rope-bind
 */
import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { radiusAt } from '../src/body/types';
import { Rope } from '../src/sim/rope';
import { partByName } from '../src/sim/ties';

const REST: Record<string, number> = {
  shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0, spine: 0,
};
const RADIUS = 0.005;

function axisFrame(part) {
  const e = part.matrix.elements;
  const origin = new THREE.Vector3(e[12], e[13], e[14]);
  const axis = new THREE.Vector3(e[4], e[5], e[6]).normalize();
  return { origin, axis };
}

function measure(rope, part, t0) {
  const pos = rope.positions();
  const n = rope.particleCount;
  const { origin, axis } = axisFrame(part);
  let inBand = 0;
  let driftSum = 0;
  let offEnd = 0;
  for (let i = 0; i < n; i++) {
    const p = new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
    const rel = p.clone().sub(origin);
    const t = THREE.MathUtils.clamp(rel.dot(axis) / part.length, -0.5, 1.5);
    const axial = origin.clone().addScaledVector(axis, t * part.length);
    const axisDist = p.distanceTo(axial);
    const gap = axisDist - radiusAt(part, THREE.MathUtils.clamp(t, 0, 1)) - RADIUS;
    // Band: up to 5.5mm of indentation counts as bound (maxIndent is 4mm);
    // beyond +8mm of lift-off the particle has left the surface.
    if (gap >= -0.0055 && gap <= 0.008) inBand++;
    if (t < -0.05 || t > 1.05) offEnd++;
    driftSum += Math.abs(t - t0[i]);
  }
  return { inBand: inBand / n, meanDrift: driftSum / n, offEnd };
}

function run(bindAnchors: boolean) {
  const body = new PlaceholderBody();
  body.setPose({ ...REST });
  body.update();
  const part = partByName(body.parts, 'forearmL');
  const rope = new Rope(body.parts, part, {
    part: 'forearmL', pattern: 'helix', turns: 3, from: 0.15, to: 0.9, interference: 0.002,
  }, {
    radius: RADIUS, segmentLength: 0.01, friction: 0.5, particleMass: 0.002,
    tightness: 0.92, cinchDuration: 0.6, bindAnchors,
  });

  const { origin, axis } = axisFrame(part);
  const pos0 = rope.positions();
  const t0 = new Float32Array(rope.particleCount);
  for (let i = 0; i < rope.particleCount; i++) {
    const p = new THREE.Vector3(pos0[i * 3], pos0[i * 3 + 1], pos0[i * 3 + 2]);
    t0[i] = p.sub(origin).dot(axis) / part.length;
  }

  let worstPen = 0;
  for (let step = 0; step < 600; step++) {
    const t = step / 60;
    body.setPose({
      ...REST,
      shoulderL: 0.7 + 0.7 * Math.sin(t * 0.9),
      elbowL: 1.1 + 1.1 * Math.sin(t * 1.3 + 1.0),
    });
    body.update();
    rope.step(1 / 60);
    if (step % 60 === 59) {
      const depths = rope.contactDepths();
      for (let i = 0; i < depths.length; i++) worstPen = Math.max(worstPen, depths[i]);
    }
  }
  return { ...measure(rope, part, t0), worstPen };
}

const off = run(false);
console.log(`bindAnchors OFF: in-band ${(off.inBand * 100).toFixed(0)}% | mean axial drift ${(off.meanDrift * 100).toFixed(1)}% of part length | off-end particles ${off.offEnd} | worst indent ${(off.worstPen * 1000).toFixed(1)}mm`);
const on = run(true);
console.log(`bindAnchors ON : in-band ${(on.inBand * 100).toFixed(0)}% | mean axial drift ${(on.meanDrift * 100).toFixed(1)}% of part length | off-end particles ${on.offEnd} | worst indent ${(on.worstPen * 1000).toFixed(1)}mm`);

// In-band bar is 92%: at deep elbow flexion a few particles get pinched
// between forearm and upper arm and indent past the band (a two-surface
// contact limitation, present with anchors off too) — the binding metrics
// that matter here are migration and falling off.
const ok = on.inBand >= 0.92 && on.meanDrift <= 0.06 && on.offEnd === 0;
console.log(ok ? 'rope-bind checks passed' : 'rope-bind checks FAILED');
process.exit(ok ? 0 : 1);
