// @ts-nocheck -- headless verification tool; runs under tsx, verified by execution.
/**
 * Historical pressure map (risk-zone map) verification:
 *  1. Unit: record() splats peak + dose into the right part/bin; theta
 *     wraps; worst()/topZones()/partPeak() read back; reset() clears.
 *  2. Integration: a forearm helix under a steady 2.5N tail-extraction
 *     pull (the knots fixture load) feeds rope.pressureSamples() into a
 *     PressureMap every step for 6s. The worst zone must sit on forearmL
 *     with a sane peak, and its dose must keep growing while loaded.
 *  3. The validation report surfaces the zone as a 'pressure-zone' finding.
 * Run: npm run poe:pressure-map
 */
import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { radiusAt } from '../src/body/types';
import { PRESSURE_MAP_PEAK_SCALE_PA, PressureMapView, pressureGridColors } from '../src/render/pressureMapView';
import { PressureMap } from '../src/sim/pressureMap';
import { Rope } from '../src/sim/rope';
import { buildValidationReport } from '../src/sim/validate';

let failures = 0;
function check(name, ok, detail) {
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures++;
}

// ---- 1. unit ---------------------------------------------------------------------
{
  const map = new PressureMap();
  for (let k = 0; k < 10; k++) map.record('forearmL', 0.5, 0.3, 5000, 0.1);
  map.record('forearmL', 0.5, 0.3 - Math.PI * 2, 3000, 0.1); // same bin via theta wrap
  map.record('thighL', 0.2, 2.0, 9000, 0.1);
  const worst = map.worst();
  const zones = map.topZones(2);
  check(
    'record/worst/topZones',
    worst && worst.part === 'thighL' && worst.peakPa === 9000 && map.partPeak('forearmL') === 5000 && zones.length === 2,
    `worst ${worst?.part} ${worst?.peakPa}Pa, forearmL peak ${map.partPeak('forearmL')}Pa`,
  );
  const forearmZone = zones.find((z) => z.part === 'forearmL');
  check(
    'dose accumulates (peak x time)',
    forearmZone && Math.abs(forearmZone.dosePaS - (5000 * 1.0 + 3000 * 0.1)) < 1,
    `dose ${forearmZone?.dosePaS.toFixed(0)} Pa·s (want 5300)`,
  );
  map.reset();
  check('reset clears', map.worst() === null && map.partPeak('forearmL') === 0, '');
}

// ---- 2. integration under load ------------------------------------------------------
{
  const REST = { shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0, spine: 0 };
  const body = new PlaceholderBody();
  body.setPose({ ...REST });
  body.update();
  const rope = new Rope(body.parts, body.parts, {
    part: 'forearmL', pattern: 'helix', turns: 2, from: 0.2, to: 0.85, interference: 0.002,
  }, {
    radius: 0.005, segmentLength: 0.01, friction: 0.5, particleMass: 0.002,
    tightness: 0.95, cinchDuration: 0.6, pinEnds: false, bindAnchors: true, gravity: 0,
  });
  for (let s = 0; s < 120; s++) rope.step(1 / 60);

  const map = new PressureMap();
  const tail = rope.particleCount - 1;
  let doseMid = 0;
  for (let step = 0; step < 360; step++) {
    const p = rope.positions();
    const tip = new THREE.Vector3(p[tail * 3], p[tail * 3 + 1], p[tail * 3 + 2]);
    const prev = new THREE.Vector3(p[(tail - 3) * 3], p[(tail - 3) * 3 + 1], p[(tail - 3) * 3 + 2]);
    const tangent = tip.sub(prev).normalize();
    rope.setParticleForce(tail, tangent.x * 2.5, tangent.y * 2.5, tangent.z * 2.5);
    rope.step(1 / 60);
    for (const s of rope.pressureSamples()) map.record(s.part, s.t, s.theta, s.pressurePa, 1 / 60);
    if (step === 179) doseMid = map.worst()?.dosePaS ?? 0;
  }
  const worst = map.worst();
  check(
    'loaded wrap accumulates on forearmL',
    worst && worst.part === 'forearmL' && worst.peakPa > 200 && worst.dosePaS > doseMid * 1.3,
    `worst ${worst?.part} peak ${(worst?.peakPa ?? 0).toFixed(0)}Pa dose ${(worst?.dosePaS ?? 0).toFixed(0)} Pa·s (mid ${(doseMid).toFixed(0)})`,
  );

  // ---- 3. report integration ---------------------------------------------------------
  const report = buildValidationReport({
    ropes: [{ peakPressurePa: 100, maxDepthMm: 0, knot: null }],
    ties: [],
    selfCollision: null,
    pressureZone: worst ? { part: worst.part, peakPa: worst.peakPa, dosePaS: worst.dosePaS } : null,
  });
  const finding = report.findings.find((f) => f.code === 'pressure-zone');
  check(
    'validation report shows pressure-zone',
    !!finding && finding.values.part === 'forearmL',
    finding ? `severity ${finding.severity}, peak ${finding.values.peakKpa} kPa, dose ${finding.values.doseKpaS} kPa·s` : 'finding missing',
  );
}

// ---- 4. on-body view: color math + overlay geometry --------------------------------
{
  const BINS = 16 * 24;
  const out = new Float32Array(BINS * 4);
  pressureGridColors(null, 'peak', 0, out);
  let maxAlpha = 0;
  for (let i = 0; i < BINS; i++) maxAlpha = Math.max(maxAlpha, out[i * 4 + 3]);
  check('empty grid renders transparent', maxAlpha === 0, '');

  const grid = { peak: new Float32Array(BINS), dose: new Float32Array(BINS) };
  grid.peak[5] = PRESSURE_MAP_PEAK_SCALE_PA;
  grid.peak[6] = PRESSURE_MAP_PEAK_SCALE_PA / 2;
  pressureGridColors(grid, 'peak', 0, out);
  const hot = [out[5 * 4], out[5 * 4 + 1], out[5 * 4 + 2], out[5 * 4 + 3]];
  const mid = [out[6 * 4], out[6 * 4 + 1], out[6 * 4 + 2], out[6 * 4 + 3]];
  check(
    'ramp endpoints (full=red, half=green)',
    Math.abs(hot[0] - 1) < 1e-6 && Math.abs(hot[1] - 0.2) < 1e-6 && Math.abs(hot[3] - 0.9) < 1e-6 &&
      Math.abs(mid[0] - 0.3) < 1e-6 && Math.abs(mid[1] - 0.95) < 1e-6 && Math.abs(mid[3] - 0.575) < 1e-6,
    `hot rgba ${hot.map((v) => v.toFixed(2)).join('/')}, mid ${mid.map((v) => v.toFixed(2)).join('/')}`,
  );

  const REST = { shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0, spine: 0 };
  const body2 = new PlaceholderBody();
  body2.setPose({ ...REST });
  body2.update();
  const view = new PressureMapView();
  view.syncParts(body2.parts);
  const map2 = new PressureMap();
  map2.record('forearmL', 0.5, 0.3, 9000, 0.5);
  view.update(map2, 'peak');
  const fi = body2.parts.findIndex((p) => p.name === 'forearmL');
  const mesh = view.object.children[fi];
  const colorAttr = mesh.geometry.getAttribute('color');
  let viewMaxAlpha = 0;
  for (let i = 0; i < colorAttr.count; i++) viewMaxAlpha = Math.max(viewMaxAlpha, colorAttr.getW(i));
  const part = body2.parts[fi];
  const posAttr = mesh.geometry.getAttribute('position');
  const vi = 8 * 24; // ring ai=8, sector gi=0
  const rad = Math.hypot(posAttr.getX(vi), posAttr.getZ(vi));
  const wantRad = radiusAt(part, 8.5 / 16) + 0.0045;
  view.updateMatrices();
  const mOk = mesh.matrix.elements.every((v, i) => Math.abs(v - part.matrix.elements[i]) < 1e-9);
  check(
    'overlay mesh follows part (geometry + matrix)',
    colorAttr.itemSize === 4 && viewMaxAlpha > 0.8 && Math.abs(rad - wantRad) < 1e-4 && mOk,
    `maxAlpha ${viewMaxAlpha.toFixed(2)}, vertex radius ${(rad * 1000).toFixed(1)}mm (want ${(wantRad * 1000).toFixed(1)}mm)`,
  );
  view.dispose();
}

console.log(failures === 0 ? '\npressure-map checks passed' : `\n${failures} pressure-map check(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
