/**
 * Headless check of BodySdf against shapes with a closed-form distance: a capsule (the
 * mannequin stand-in) and a torus (non-convex, so a sign error would show up as a wrong
 * distance rather than as a slightly bent normal).
 */
import { CapsuleGeometry, TorusGeometry } from 'three';
import { BodySdf, SdfSample } from './bodySdf';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CAPSULE_RADIUS = 0.15;
const CAPSULE_HEIGHT = 1.2;
const TORUS_RADIUS = 0.2;
const TORUS_TUBE = 0.07;
const CONTACT_SHELL = 0.015;
const SAMPLES = 400000;

const capsuleDistance = (x: number, y: number, z: number): number =>
  Math.hypot(x, y - Math.max(-CAPSULE_HEIGHT / 2, Math.min(CAPSULE_HEIGHT / 2, y)), z) - CAPSULE_RADIUS;

const torusDistance = (x: number, y: number, z: number): number =>
  Math.hypot(Math.hypot(x, y) - TORUS_RADIUS, z) - TORUS_TUBE;

function check(name: string, sdf: BodySdf, exact: (x: number, y: number, z: number) => number, seed: number): void {
  const rand = mulberry32(seed);
  const out: SdfSample = { distance: 0, nx: 0, ny: 0, nz: 0 };
  const span = [sdf.nx, sdf.ny, sdf.nz].map((n) => (n - 1) * sdf.cellSize);
  const eps = 1e-5;

  const edges = [-Infinity, -sdf.band, -CONTACT_SHELL, CONTACT_SHELL, sdf.band, Infinity];
  const maxError = edges.slice(1).map(() => 0);
  const zeroNormals = edges.slice(1).map(() => 0);
  const counts = edges.slice(1).map(() => 0);
  let signErrors = 0;
  let shellMaxAngle = 0;
  let shellAngleSum = 0;
  let shellAngles = 0;

  for (let n = 0; n < SAMPLES; n++) {
    const x = sdf.min.x + rand() * span[0];
    const y = sdf.min.y + rand() * span[1];
    const z = sdf.min.z + rand() * span[2];
    if (!sdf.sample(x, y, z, out)) continue;

    const d = exact(x, y, z);
    const bucket = edges.findIndex((edge, i) => i > 0 && d >= edges[i - 1] && d < edge) - 1;
    if (bucket < 0) continue;
    counts[bucket]++;
    maxError[bucket] = Math.max(maxError[bucket], Math.abs(out.distance - d));
    if (out.nx === 0 && out.ny === 0 && out.nz === 0) zeroNormals[bucket]++;
    if (Math.abs(d) > 0.001 && Math.abs(d) <= sdf.band && Math.sign(out.distance) !== Math.sign(d)) signErrors++;

    if (Math.abs(d) > 0.002 && Math.abs(d) <= CONTACT_SHELL) {
      const gx = exact(x + eps, y, z) - exact(x - eps, y, z);
      const gy = exact(x, y + eps, z) - exact(x, y - eps, z);
      const gz = exact(x, y, z + eps) - exact(x, y, z - eps);
      const gl = Math.hypot(gx, gy, gz);
      if (gl < 1e-9) continue;
      const dot = (gx * out.nx + gy * out.ny + gz * out.nz) / gl;
      const angle = (Math.acos(Math.min(1, Math.max(-1, dot))) * 180) / Math.PI;
      shellMaxAngle = Math.max(shellMaxAngle, angle);
      shellAngleSum += angle;
      shellAngles++;
    }
  }

  console.log(`${name}: grid ${sdf.nx}x${sdf.ny}x${sdf.nz} @ ${sdf.cellSize * 1000}mm, band ${sdf.band * 1000}mm`);
  edges.slice(1).forEach((hi, i) => {
    const lo = edges[i];
    const label = `${lo === -Infinity ? 'inside' : `${(lo * 1000).toFixed(0)}mm`} .. ${hi === Infinity ? 'outside' : `${(hi * 1000).toFixed(0)}mm`}`;
    console.log(
      `  d ${label.padEnd(20)} n=${String(counts[i]).padEnd(7)} maxErr=${(maxError[i] * 1000).toFixed(3).padStart(8)}mm  zeroNormals=${zeroNormals[i]}`,
    );
  });
  console.log(
    `  contact shell (2-${CONTACT_SHELL * 1000}mm): normal max=${shellMaxAngle.toFixed(2)}deg mean=${(shellAngleSum / Math.max(1, shellAngles)).toFixed(3)}deg`,
  );
  console.log(`  sign errors (1mm < |d| <= band): ${signErrors}`);
}

function buildTime(geometry: CapsuleGeometry, cellSize: number): void {
  const t0 = performance.now();
  const sdf = new BodySdf(geometry, { cellSize, band: 0.05 });
  const ms = performance.now() - t0;
  const nodes = sdf.nx * sdf.ny * sdf.nz;
  console.log(
    `  cell ${(cellSize * 1000).toFixed(0).padStart(2)}mm  grid ${sdf.nx}x${sdf.ny}x${sdf.nz}  ${nodes} nodes  ${((nodes * 4) / 1048576).toFixed(2)}MB  build ${ms.toFixed(0)}ms  (${((ms * 1000) / nodes).toFixed(2)}us/node)`,
  );
}

function queryTime(sdf: BodySdf): void {
  const rand = mulberry32(7);
  const out: SdfSample = { distance: 0, nx: 0, ny: 0, nz: 0 };
  const span = [sdf.nx, sdf.ny, sdf.nz].map((n) => (n - 1) * sdf.cellSize);
  const N = 2_000_000;

  const uniform = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    uniform[i * 3] = sdf.min.x + rand() * span[0];
    uniform[i * 3 + 1] = sdf.min.y + rand() * span[1];
    uniform[i * 3 + 2] = sdf.min.z + rand() * span[2];
  }

  // Rope particles sit on the surface: project a random point onto the capsule, then lift it
  // by up to one rope radius.
  const surface = new Float32Array(N * 3);
  const eps = 1e-5;
  for (let i = 0; i < N; i++) {
    const x = sdf.min.x + rand() * span[0];
    const y = sdf.min.y + rand() * span[1];
    const z = sdf.min.z + rand() * span[2];
    const d = capsuleDistance(x, y, z);
    const gx = capsuleDistance(x + eps, y, z) - capsuleDistance(x - eps, y, z);
    const gy = capsuleDistance(x, y + eps, z) - capsuleDistance(x, y - eps, z);
    const gz = capsuleDistance(x, y, z + eps) - capsuleDistance(x, y, z - eps);
    const gl = Math.hypot(gx, gy, gz) || 1;
    const lift = rand() * 0.005 - d;
    surface[i * 3] = x + (gx / gl) * lift;
    surface[i * 3 + 1] = y + (gy / gl) * lift;
    surface[i * 3 + 2] = z + (gz / gl) * lift;
  }

  for (const [label, points] of [
    ['uniform in box', uniform],
    ['within 5mm of surface', surface],
  ] as const) {
    const t0 = performance.now();
    let sink = 0;
    for (let i = 0; i < N; i++) {
      sdf.sample(points[i * 3], points[i * 3 + 1], points[i * 3 + 2], out);
      sink += out.distance;
    }
    const ns = ((performance.now() - t0) * 1e6) / N;
    console.log(`  ${label.padEnd(22)} ${ns.toFixed(1)} ns/sample  (${((ns * 16000) / 1e6).toFixed(2)}ms per 16000 samples, sink ${sink.toFixed(1)})`);
  }
}

const capsule = new CapsuleGeometry(CAPSULE_RADIUS, CAPSULE_HEIGHT, 32, 96);
const torus = new TorusGeometry(TORUS_RADIUS, TORUS_TUBE, 48, 128);

console.log('=== accuracy vs closed-form distance ===');
check('capsule', new BodySdf(capsule, { cellSize: 0.01, band: 0.05 }), capsuleDistance, 1);
check('capsule', new BodySdf(capsule, { cellSize: 0.005, band: 0.05 }), capsuleDistance, 1);
check('torus', new BodySdf(torus, { cellSize: 0.01, band: 0.05 }), torusDistance, 2);

console.log('\n=== build cost, body-sized capsule (1.5m tall, 0.3m wide) ===');
for (const cellSize of [0.02, 0.01, 0.005]) buildTime(capsule, cellSize);

console.log('\n=== query cost ===');
queryTime(new BodySdf(capsule, { cellSize: 0.01, band: 0.05 }));
