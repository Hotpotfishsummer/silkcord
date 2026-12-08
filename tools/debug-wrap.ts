import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { radiusAt } from '../src/body/types';
import { Rope } from '../src/sim/rope';

const body = new PlaceholderBody();
const part = body.part('forearmL');
const ropeRadius = 0.005;
const spec = { part: 'forearmL', turns: 3, from: 0.25, to: 0.75, interference: 0.002 };
const rope = new Rope(body.parts, part, spec, { radius: ropeRadius, segmentLength: 0.01, friction: 0.5, particleMass: 0.002 });

const n = rope.particleCount;
const inverse = new THREE.Matrix4();
const local = new THREE.Vector3();

for (let step = 0; step < 300; step++) {
  body.setPose({});
  body.update();
  rope.step(1 / 60);
}

const p = rope.positions();
inverse.copy(part.matrix).invert();

console.log('index  localY(cm)  radius(mm)  gap(mm)  pinned  edgeLen(mm)  restLen(mm)');
const rest = rope.restLength(0);
for (let i = 0; i < n; i++) {
  local.set(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]).applyMatrix4(inverse);
  const t = THREE.MathUtils.clamp(local.y / part.length, 0, 1);
  const r = Math.hypot(local.x, local.z);
  const gap = r - (radiusAt(part, t) + ropeRadius);
  const len = i + 1 < n ? Math.hypot(p[(i + 1) * 3] - p[i * 3], p[(i + 1) * 3 + 1] - p[i * 3 + 1], p[(i + 1) * 3 + 2] - p[i * 3 + 2]) : NaN;
  if (gap < -0.004 || i < 4 || i > n - 5 || i % 12 === 0) {
    console.log(
      `${String(i).padStart(5)}  ${(local.y * 100).toFixed(2).padStart(8)}  ${(r * 1000).toFixed(2).padStart(9)}  ${(gap * 1000).toFixed(2).padStart(7)}  ${String(rope.isPinned(i)).padEnd(6)}  ${(len * 1000).toFixed(2).padStart(10)}  ${(rest * 1000).toFixed(2).padStart(10)}`,
    );
  }
}

let deep = 0;
for (let i = 0; i < n; i++) {
  local.set(p[i * 3], p[i * 3 + 1], p[i * 3 + 2]).applyMatrix4(inverse);
  const t = THREE.MathUtils.clamp(local.y / part.length, 0, 1);
  if (Math.hypot(local.x, local.z) - (radiusAt(part, t) + ropeRadius) < -0.004) deep++;
}
console.log(`particles deeper than 4mm: ${deep}/${n}`);
