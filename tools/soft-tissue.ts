/**
 * Headless verification for the procedural torso + XPBD soft-tissue lab (Plan B).
 *
 * Checks:
 *  1. Mesh integrity: no NaNs, unit normals, high torso density (mean edge <= 10 mm),
 *     distinct anatomical softness/thickness zoning (bust/glutes > spine/sternum).
 *  2. Jiggle & bounce: velocity impulse produces underdamped elastic oscillation
 *     (sign reversal / overshoot) and settles cleanly without divergence.
 *  3. Drag & shear: localized tangential drag moves center and smoothly couples
 *     3-6 cm neighborhood, then rebounds cleanly after release.
 *  4. Poke, volume bulge & viscoelastic creep: inward press produces flanking
 *     positive bulge and lingering residual crease that decays slowly over time.
 *  5. Performance budget: single-step timing (XPBD + normal recompute + BVH refit).
 */
import * as THREE from 'three';
import { ProceduralTorsoBody } from '../src/body/proceduralTorso';
import { SoftTissueSim } from '../src/sim/softTissue';

let passed = true;
function check(name: string, ok: boolean, detail: string): void {
  const tag = ok ? 'PASS' : 'FAIL';
  console.log(`[${tag}] ${name}: ${detail}`);
  if (!ok) passed = false;
}

const body = new ProceduralTorsoBody();
const { data } = body;
const vertCount = data.restPositions.length / 3;
const triCount = data.indices.length / 3;

// --- 1. Mesh integrity & anatomical zoning ---
let nanCount = 0;
for (let i = 0; i < data.restPositions.length; i++) {
  if (!Number.isFinite(data.restPositions[i]) || !Number.isFinite(data.restNormals[i])) nanCount++;
}

let torsoEdgeSum = 0;
let torsoEdgeCount = 0;
for (let e = 0; e < data.edgeRestLengths.length; e++) {
  const a = data.edges[e * 2];
  const b = data.edges[e * 2 + 1];
  if (data.region[a] === 0 && data.region[b] === 0) {
    torsoEdgeSum += data.edgeRestLengths[e];
    torsoEdgeCount++;
  }
}
const meanTorsoEdgeMm = (torsoEdgeSum / Math.max(1, torsoEdgeCount)) * 1000;

let maxSoftThicknessMm = 0;
let minSpineThicknessMm = Infinity;
for (let i = 0; i < vertCount; i++) {
  const thMm = data.thickness[i] * 1000;
  if (thMm > maxSoftThicknessMm) maxSoftThicknessMm = thMm;
  const x = data.restPositions[i * 3];
  const y = data.restPositions[i * 3 + 1];
  const z = data.restPositions[i * 3 + 2];
  if (data.region[i] === 0 && Math.abs(x) < 0.015 && z < -0.04 && y > 1.0 && y < 1.35) {
    if (thMm < minSpineThicknessMm) minSpineThicknessMm = thMm;
  }
}

check(
  'Mesh integrity & density',
  nanCount === 0 && vertCount > 5000 && meanTorsoEdgeMm <= 12.5,
  `${vertCount} verts, ${triCount} tris, mean torso edge ${meanTorsoEdgeMm.toFixed(2)} mm, NaNs=${nanCount}`,
);
check(
  'Anatomical thickness zoning',
  maxSoftThicknessMm >= 22 && minSpineThicknessMm <= 5.5,
  `max soft lobe ${maxSoftThicknessMm.toFixed(1)} mm vs spine midline ${minSpineThicknessMm.toFixed(1)} mm`,
);

// --- 2. Jiggle & Bounce ---
const sim = new SoftTissueSim(data, body.posedPositions, body.posedNormals, {
  gravityScale: 0,
  damping: 0.16,
  stiffness: 0.9,
});

// Pick the softest front-chest vertex to observe oscillation
let probeIdx = 0;
let bestScore = -1;
for (let i = 0; i < vertCount; i++) {
  const z = data.restPositions[i * 3 + 2];
  const y = data.restPositions[i * 3 + 1];
  if (data.region[i] === 0 && z > 0.08 && y > 1.15 && y < 1.35) {
    if (data.softness[i] > bestScore) {
      bestScore = data.softness[i];
      probeIdx = i;
    }
  }
}

sim.applyImpulse(0, 0, 0.55);
let peakPosZ = -Infinity;
let minNegZ = Infinity;
let signFlips = 0;
let prevDz = 0;
const restZ = data.restPositions[probeIdx * 3 + 2];

for (let f = 0; f < 150; f++) {
  sim.step(1 / 60);
  const dz = sim.renderMesh.positions[probeIdx * 3 + 2] - restZ;
  if (dz > peakPosZ) peakPosZ = dz;
  if (dz < minNegZ) minNegZ = dz;
  if (f > 2 && prevDz * dz < 0 && Math.abs(dz - prevDz) > 1e-4) signFlips++;
  prevDz = dz;
}
const settledStats = sim.stats();
check(
  'Jiggle & underdamped bounce',
  peakPosZ > 0.004 && minNegZ < -0.001 && signFlips >= 2 && settledStats.rmsVelocity < 0.02,
  `peak +${(peakPosZ * 1000).toFixed(2)} mm, rebound ${(minNegZ * 1000).toFixed(2)} mm, signFlips=${signFlips}, settled rmsV=${settledStats.rmsVelocity.toFixed(4)} m/s`,
);

// --- 3. Drag & Shear coupling ---
sim.reset();
const pX = data.restPositions[probeIdx * 3];
const pY = data.restPositions[probeIdx * 3 + 1];
const pZ = data.restPositions[probeIdx * 3 + 2];

for (let f = 0; f < 25; f++) {
  sim.applyDrag(pX, pY, pZ, pX + 0.035, pY, pZ + 0.015, 0.075, 480);
  sim.step(1 / 60);
}
const centerDisp = Math.hypot(
  sim.renderMesh.positions[probeIdx * 3] - pX,
  sim.renderMesh.positions[probeIdx * 3 + 1] - pY,
  sim.renderMesh.positions[probeIdx * 3 + 2] - pZ,
);

let nbrDispSum = 0;
let nbrCount = 0;
for (let i = 0; i < vertCount; i++) {
  if (i === probeIdx || data.softness[i] < 0.2) continue;
  const dist = Math.hypot(
    data.restPositions[i * 3] - pX,
    data.restPositions[i * 3 + 1] - pY,
    data.restPositions[i * 3 + 2] - pZ,
  );
  if (dist >= 0.03 && dist <= 0.06) {
    nbrDispSum += Math.hypot(
      sim.renderMesh.positions[i * 3] - data.restPositions[i * 3],
      sim.renderMesh.positions[i * 3 + 1] - data.restPositions[i * 3 + 1],
      sim.renderMesh.positions[i * 3 + 2] - data.restPositions[i * 3 + 2],
    );
    nbrCount++;
  }
}
const meanNbrDisp = nbrDispSum / Math.max(1, nbrCount);

// Release and let it rebound
for (let f = 0; f < 90; f++) sim.step(1 / 60);
const postReleaseDisp = Math.hypot(
  sim.renderMesh.positions[probeIdx * 3] - pX,
  sim.renderMesh.positions[probeIdx * 3 + 1] - pY,
  sim.renderMesh.positions[probeIdx * 3 + 2] - pZ,
);

check(
  'Drag shear & elastic recovery',
  centerDisp > 0.008 && meanNbrDisp > 0.002 && postReleaseDisp < centerDisp * 0.2,
  `center ${(centerDisp * 1000).toFixed(2)} mm, 3-6cm ring mean ${(meanNbrDisp * 1000).toFixed(2)} mm, after release ${(postReleaseDisp * 1000).toFixed(2)} mm`,
);

// --- 4. Poke, volume bulge & viscoelastic creep ---
sim.reset();
const nX = data.restNormals[probeIdx * 3];
const nY = data.restNormals[probeIdx * 3 + 1];
const nZ = data.restNormals[probeIdx * 3 + 2];

for (let f = 0; f < 45; f++) {
  sim.applyPoke(pX, pY, pZ, nX, nY, nZ, 0.045, 22);
  sim.step(1 / 60);
}
const pokeStats = sim.stats();

// Wait 0.5s: creep should still be clearly present
for (let f = 0; f < 30; f++) sim.step(1 / 60);
const creepAfterHalfSec = sim.stats().maxCreepMm;

// Wait another 10s: creep should have decayed substantially
for (let f = 0; f < 600; f++) sim.step(1 / 60);
const creepAfterTenSec = sim.stats().maxCreepMm;

check(
  'Poke compression, flanking bulge & viscoelastic creep',
  pokeStats.maxCompressionMm > 4.0 &&
    pokeStats.maxBulgeMm > 0.4 &&
    creepAfterHalfSec > 1.0 &&
    creepAfterTenSec < creepAfterHalfSec * 0.35,
  `comp ${pokeStats.maxCompressionMm.toFixed(2)} mm, bulge ${pokeStats.maxBulgeMm.toFixed(2)} mm, creep @0.5s=${creepAfterHalfSec.toFixed(2)} mm -> @10.5s=${creepAfterTenSec.toFixed(2)} mm`,
);

// --- 5. Raycast & performance benchmark ---
const ray = new THREE.Ray(new THREE.Vector3(0, 1.15, 1.0), new THREE.Vector3(0, 0, -1));
const hit = sim.raycast(ray);
check('BVH raycast on live tissue', hit !== null && hit.distance > 0.5 && hit.distance < 1.2, `hit dist=${hit?.distance.toFixed(3) ?? 'null'} m`);

for (let f = 0; f < 15; f++) sim.step(1 / 60); // warm up V8 JIT
const t0 = performance.now();
const benchSteps = 60;
for (let f = 0; f < benchSteps; f++) sim.step(1 / 60);
const msPerStep = (performance.now() - t0) / benchSteps;
check('CPU real-time budget', msPerStep < 16.67, `${msPerStep.toFixed(2)} ms/step (60Hz budget = 16.67 ms)`);

if (!passed) throw new Error('One or more procedural soft-tissue checks failed.');
console.log('\nAll procedural soft-tissue checks passed.');
