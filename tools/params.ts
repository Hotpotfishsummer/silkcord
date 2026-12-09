// @ts-nocheck -- headless verification tool; runs under tsx, verified by execution.
/**
 * Phase-1 parameter-deepening verification (per-turn helix positions and
 * tightness, crisscross/hishi crossing flip):
 *  1. Backward compatibility — with the new spec fields absent, the helix,
 *     crisscross and hishi generators reproduce the pre-change point sets
 *     exactly (particle counts and coordinate sums captured 2026-12-09
 *     before the change).
 *  2. turnPos — each turn's measured axial centre lands on the requested
 *     position instead of the even from..to interpolation.
 *  3. turnTight — differential per-turn radius against the un-profiled wrap.
 *     Multipliers blend linearly between turn centres (full strength at the
 *     centre), so a turn's MEAN delta is ~2/3 of the naive centre delta:
 *     a 2x turn averages ~1.3mm deeper, a 0.5x turn ~0.7mm shallower, and a
 *     1x turn next to a 2x neighbour picks up a small blended delta.
 *  4. crossFlip — crisscross and hishi point sets mirror exactly (z -> -z).
 *  5. Rope-level smoke — a profiled helix builds and settles on the
 *     placeholder body with all positions finite.
 * Run: npm run poe:params
 */
import * as THREE from 'three';
import { PlaceholderBody } from '../src/body/placeholder';
import { Rope } from '../src/sim/rope';
import { partByName } from '../src/sim/ties';
import { generateWrap } from '../src/sim/wrap';

let failures = 0;
function check(name, ok, detail) {
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures++;
}

function part(name, length, ra, rb) {
  return { name, matrix: new THREE.Matrix4(), length, radiusA: ra, radiusB: rb };
}
const forearm = part('forearmL', 0.25, 0.033, 0.023);
const torso = part('torso', 0.5, 0.115, 0.11);
const PARTS = [forearm, torso];
const RADIUS = 0.005;
const SEG = 0.01;

function digest(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) sum += arr[i];
  return { count: arr.length / 3, sum };
}

// ---- 1. backward compatibility -------------------------------------------
const BASELINE = {
  helix: { resting: { count: 59, sum: 7.248513376 }, tight: { count: 59, sum: 7.24624941 } },
  crisscross: { resting: { count: 133, sum: 16.311058032 }, tight: { count: 133, sum: 16.29235412 } },
  hishi: { resting: { count: 345, sum: 86.134424739 }, tight: { count: 345, sum: 86.127696353 } },
};
{
  const spec = { part: 'forearmL', turns: 3, from: 0.2, to: 0.8, interference: 0.002 };
  for (const pattern of ['helix', 'crisscross']) {
    const w = generateWrap(PARTS, { ...spec, pattern }, RADIUS, SEG);
    for (const key of ['resting', 'tight']) {
      const d = digest(key === 'resting' ? w.restingWorld : w.tightWorld);
      const b = BASELINE[pattern][key === 'resting' ? 'resting' : 'tight'];
      check(
        `baseline ${pattern}/${key}`,
        d.count === b.count && Math.abs(d.sum - b.sum) < 1e-4,
        `count ${d.count} (want ${b.count}), sum ${d.sum.toFixed(6)} (want ${b.sum})`,
      );
    }
  }
  const h = generateWrap(
    PARTS,
    { part: 'torso', pattern: 'hishi', turns: 2, from: 0.15, to: 0.85, interference: 0.002 },
    RADIUS,
    SEG,
  );
  for (const key of ['resting', 'tight']) {
    const d = digest(key === 'resting' ? h.restingWorld : h.tightWorld);
    const b = BASELINE.hishi[key];
    check(
      `baseline hishi/${key}`,
      d.count === b.count && Math.abs(d.sum - b.sum) < 1e-4,
      `count ${d.count} (want ${b.count}), sum ${d.sum.toFixed(6)} (want ${b.sum})`,
    );
  }
}

// ---- helpers for per-turn measurement -------------------------------------
function perTurn(arr, turns) {
  // Unwrap the polar angle point by point; turn k owns u in [k, k+1).
  const stats = Array.from({ length: turns }, () => ({ t: 0, r: 0, n: 0 }));
  let prev = Math.atan2(arr[2], arr[0]);
  let unwrapped = prev;
  for (let i = 0; i < arr.length; i += 3) {
    const x = arr[i];
    const y = arr[i + 1];
    const z = arr[i + 2];
    const a = Math.atan2(z, x);
    if (i > 0) {
      let d = a - prev;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      unwrapped += d;
      prev = a;
    }
    const k = Math.min(turns - 1, Math.max(0, Math.floor(unwrapped / (Math.PI * 2))));
    stats[k].t += y;
    stats[k].r += Math.hypot(x, z);
    stats[k].n++;
  }
  return stats.map((s) => ({ t: s.n ? s.t / s.n : NaN, r: s.n ? s.r / s.n : NaN, n: s.n }));
}

// ---- 2. turnPos ------------------------------------------------------------
{
  const want = [0.3, 0.52, 0.74];
  const w = generateWrap(
    PARTS,
    { part: 'forearmL', pattern: 'helix', turns: 3, from: 0.2, to: 0.8, interference: 0.002, turnPos: want },
    RADIUS,
    SEG,
  );
  const stats = perTurn(w.tightWorld, 3);
  // A turn's points span centre +/- half a turn of axial travel, so the mean
  // y of the turn's points sits at the centre only if travel is symmetric;
  // with piecewise-linear anchors the mid-turn point is exactly at u=k+0.5.
  // Use the point nearest each turn centre phase instead of the mean.
  const centres = [];
  let prev = Math.atan2(w.tightWorld[2], w.tightWorld[0]);
  let unwrapped = prev;
  for (let i = 0; i < w.tightWorld.length; i += 3) {
    const a = Math.atan2(w.tightWorld[i + 2], w.tightWorld[i]);
    if (i > 0) {
      let d = a - prev;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      unwrapped += d;
      prev = a;
    }
    const u = unwrapped / (Math.PI * 2);
    for (let k = 0; k < 3; k++) {
      if (Math.abs(u - (k + 0.5)) < 0.03) centres[k] = w.tightWorld[i + 1] / forearm.length;
    }
  }
  const errs = want.map((v, k) => Math.abs((centres[k] ?? NaN) - v));
  check(
    'turnPos centres',
    errs.every((e) => e < 0.02),
    `want ${want.join('/')}, got ${centres.map((c) => (c ?? NaN).toFixed(3)).join('/')}`,
  );
  void stats;
}

// ---- 3. turnTight (differential) ------------------------------------------
{
  const base = { part: 'forearmL', pattern: 'helix', turns: 3, from: 0.2, to: 0.8, interference: 0.002 };
  const plain = generateWrap(PARTS, base, RADIUS, SEG);
  const prof = generateWrap(PARTS, { ...base, turnTight: [0.5, 2, 1] }, RADIUS, SEG);
  const a = perTurn(plain.tightWorld, 3);
  const b = perTurn(prof.tightWorld, 3);
  const diffs = b.map((s, k) => (s.r - a[k].r) * 1000); // mm; negative = deeper
  check(
    'turnTight differential radius',
    Math.abs(diffs[0] - 0.66) < 0.35 && Math.abs(diffs[1] + 1.36) < 0.35 && Math.abs(diffs[2] + 0.25) < 0.35,
    `per-turn delta mm ${diffs.map((d) => d.toFixed(2)).join(' / ')} (want ~+0.66 / ~-1.36 / ~-0.25, centre-blended)`,
  );
}

// ---- 4. crossFlip mirror ----------------------------------------------------
function mirrored(plainArr, flipArr) {
  if (plainArr.length !== flipArr.length) return false;
  const key = (x, y, z) => `${x.toFixed(5)},${y.toFixed(5)},${z.toFixed(5)}`;
  const set = new Set();
  for (let i = 0; i < plainArr.length; i += 3) set.add(key(plainArr[i], plainArr[i + 1], plainArr[i + 2]));
  for (let i = 0; i < flipArr.length; i += 3) {
    if (!set.has(key(flipArr[i], flipArr[i + 1], -flipArr[i + 2]))) return false;
  }
  return true;
}
{
  const spec = { part: 'forearmL', turns: 3, from: 0.2, to: 0.8, interference: 0.002 };
  const plain = generateWrap(PARTS, { ...spec, pattern: 'crisscross' }, RADIUS, SEG);
  const flip = generateWrap(PARTS, { ...spec, pattern: 'crisscross', crossFlip: true }, RADIUS, SEG);
  check(
    'crossFlip crisscross mirror',
    mirrored(plain.tightWorld, flip.tightWorld) && digest(flip.tightWorld).sum !== digest(plain.tightWorld).sum,
    `counts ${plain.tightWorld.length / 3} vs ${flip.tightWorld.length / 3}`,
  );
  const hp = generateWrap(
    PARTS,
    { part: 'torso', pattern: 'hishi', turns: 2, from: 0.15, to: 0.85, interference: 0.002 },
    RADIUS,
    SEG,
  );
  const hf = generateWrap(
    PARTS,
    { part: 'torso', pattern: 'hishi', turns: 2, from: 0.15, to: 0.85, interference: 0.002, crossFlip: true },
    RADIUS,
    SEG,
  );
  check('crossFlip hishi mirror', mirrored(hp.tightWorld, hf.tightWorld), `counts ${hp.tightWorld.length / 3} vs ${hf.tightWorld.length / 3}`);
}

// ---- 5. Rope-level smoke -----------------------------------------------------
{
  const body = new PlaceholderBody();
  body.setPose({ shoulderL: 0, shoulderR: 0, elbowL: 0, elbowR: 0, hipL: 0, hipR: 0, kneeL: 0, kneeR: 0, spine: 0 });
  body.update();
  const part = partByName(body.parts, 'forearmL');
  const rope = new Rope(body.parts, part, {
    part: 'forearmL', pattern: 'helix', turns: 3, from: 0.2, to: 0.8, interference: 0.002,
    turnPos: [0.3, 0.52, 0.74], turnTight: [0.5, 2, 1],
  }, {
    radius: RADIUS, segmentLength: SEG, friction: 0.5, particleMass: 0.002,
    tightness: 0.95, cinchDuration: 0.6, pinEnds: true, bindAnchors: true, gravity: 0,
  });
  for (let s = 0; s < 120; s++) rope.step(1 / 60);
  const pos = rope.positions();
  let finite = true;
  for (let i = 0; i < pos.length; i++) if (!Number.isFinite(pos[i])) finite = false;
  check('profiled helix rope settles finite', finite && rope.particleCount > 50, `particles ${rope.particleCount}`);
}

console.log(failures === 0 ? '\nparams checks passed' : `\n${failures} params check(s) FAILED`);
process.exit(failures === 0 ? 0 : 1);
