/**
 * Headless check of the scene the browser runs: the capsule mannequin, the helical wrap,
 * the rope settling on the limb, and the geometry the renderer uploads.
 */
import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { radiusAt } from '../src/body/types';
import { BodyView } from '../src/render/bodyView';
import { RopeTube } from '../src/render/ropeTube';
import { slewPose } from '../src/sim/pose';
import { Rope } from '../src/sim/rope';

const FIXED_DT = 1 / 60;
const MAX_JOINT_SPEED = 2;

const body = new PlaceholderBody();
const spec = { part: 'forearmL', turns: 3, from: 0.25, to: 0.75, interference: 0.002 };
const ropeRadius = 0.005;
const part = body.part(spec.part);
const rope = new Rope(body.parts, part, spec, { radius: ropeRadius, segmentLength: 0.01, friction: 0.5, particleMass: 0.002 });
const tube = new RopeTube(rope.particleCount, rope.radius, new THREE.MeshStandardMaterial());
const bodyView = new BodyView(body.mesh, new THREE.MeshStandardMaterial());

const pose: Record<string, number> = { shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0 };
const applied: Record<string, number> = { ...pose };

interface Fit {
  gapMin: number;
  gapMean: number;
  gapMax: number;
  lifted: number;
  axialMin: number;
  axialMax: number;
  nonFinite: number;
  maxDrift: number;
}

const inverse = new THREE.Matrix4();
const local = new THREE.Vector3();

function measure(reference: Float32Array | null): Fit {
  const positions = rope.positions();
  inverse.copy(part.matrix).invert();

  let gapMin = Infinity;
  let gapMax = -Infinity;
  let gapSum = 0;
  let lifted = 0;
  let axialMin = Infinity;
  let axialMax = -Infinity;
  let nonFinite = 0;
  let maxDrift = 0;
  let counted = 0;

  for (let i = 1; i < rope.particleCount - 1; i++) {
    const x = positions[i * 3];
    const y = positions[i * 3 + 1];
    const z = positions[i * 3 + 2];
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
      nonFinite++;
      continue;
    }

    local.set(x, y, z).applyMatrix4(inverse);
    const t = THREE.MathUtils.clamp(local.y / part.length, 0, 1);
    const gap = Math.hypot(local.x, local.z) - (radiusAt(part, t) + ropeRadius);

    gapMin = Math.min(gapMin, gap);
    gapMax = Math.max(gapMax, gap);
    gapSum += gap;
    counted++;
    if (gap > ropeRadius) lifted++;
    axialMin = Math.min(axialMin, local.y);
    axialMax = Math.max(axialMax, local.y);

    if (reference) {
      maxDrift = Math.max(maxDrift, Math.hypot(x - reference[i * 3], y - reference[i * 3 + 1], z - reference[i * 3 + 2]));
    }
  }

  return {
    gapMin,
    gapMean: gapSum / Math.max(1, counted),
    gapMax,
    lifted,
    axialMin,
    axialMax,
    nonFinite,
    maxDrift,
  };
}

function step(seconds: number): number {
  const steps = Math.round(seconds / FIXED_DT);
  const t0 = performance.now();
  for (let i = 0; i < steps; i++) {
    slewPose(applied, pose, MAX_JOINT_SPEED * FIXED_DT);
    body.setPose(applied);
    body.update();
    rope.step(FIXED_DT);
  }
  return (performance.now() - t0) / steps;
}

function report(label: string, fit: Fit, ms: number): void {
  console.log(
    `${label.padEnd(26)} gap mm min/mean/max ${(fit.gapMin * 1000).toFixed(2)}/${(fit.gapMean * 1000).toFixed(2)}/${(fit.gapMax * 1000).toFixed(2)}` +
      `  lifted ${fit.lifted}/${rope.particleCount - 2}` +
      `  axial ${(fit.axialMin * 100).toFixed(1)}..${(fit.axialMax * 100).toFixed(1)}cm (wrap ${(spec.from * part.length * 100).toFixed(1)}..${(spec.to * part.length * 100).toFixed(1)})` +
      `  drift ${(fit.maxDrift * 1000).toFixed(2)}mm  nonfinite ${fit.nonFinite}  ${ms.toFixed(2)}ms/step`,
  );
}

console.log(`XPBD pure-TS, forearm ${part.length}m r=${part.radiusA}m, ${rope.particleCount} particles, ${spec.turns} turns`);

const initial = Float32Array.from(rope.positions());
report('at rest pose, t=0', measure(initial), 0);
const ms5 = step(5);
report('at rest pose, t=5s', measure(initial), ms5);
const ms10 = step(5);
report('at rest pose, t=10s', measure(initial), ms10);

pose.elbowL = 0.9;
pose.shoulderL = 0.5;
const ms2 = step(2);
report('elbow 0.9 + shoulder 0.5, +2s', measure(null), ms2);
const ms2_5 = step(5);
report('same pose, +5s', measure(null), ms2_5);

const settled = Float32Array.from(rope.positions());
pose.elbowL = 0;
pose.shoulderL = 0;
const msBack = step(5);
report('back to rest, +5s', measure(settled), msBack);

// What the renderer uploads.
tube.update(rope.positions());
bodyView.update();

const tubePosition = tube.mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
const ringVerts = tubePosition.count / rope.particleCount;
let badRing = 0;
let maxRingError = 0;
const centre = new THREE.Vector3();
const vertex = new THREE.Vector3();
for (let i = 0; i < rope.particleCount; i++) {
  centre.fromArray(rope.positions(), i * 3);
  for (let j = 0; j < ringVerts; j++) {
    vertex.fromBufferAttribute(tubePosition, i * ringVerts + j);
    const error = Math.abs(vertex.distanceTo(centre) - ropeRadius);
    maxRingError = Math.max(maxRingError, error);
    if (!Number.isFinite(error)) badRing++;
  }
}
console.log(`tube: ${tubePosition.count} verts, ${ringVerts}/ring, max ring radius error ${(maxRingError * 1000).toFixed(3)}mm, nonfinite ${badRing}`);

const bodyPosition = bodyView.mesh.geometry.getAttribute('position') as THREE.BufferAttribute;
let badBody = 0;
for (let i = 0; i < bodyPosition.count; i++) {
  if (!Number.isFinite(bodyPosition.getX(i) + bodyPosition.getY(i) + bodyPosition.getZ(i))) badBody++;
}
const index = bodyView.mesh.geometry.getIndex()!;
let badIndex = 0;
for (let i = 0; i < index.count; i++) if (index.getX(i) >= bodyPosition.count) badIndex++;
console.log(`body: ${bodyPosition.count} verts, ${index.count / 3} tris, nonfinite ${badBody}, out-of-range indices ${badIndex}`);
