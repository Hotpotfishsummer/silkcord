import * as THREE from 'three';
import { radiusAt, type BodyPart } from '../body/types';

/**
 * Template knots (per the knot-modeling research, 2026-12-08): no
 * mainstream simulator has a knot primitive — knots are authored as a
 * loose centerline template spliced into the chain, plus PERSISTENT
 * segment-pair constraints inside the core (never rediscovered contacts:
 * broadphase misses are what kill simulated knots), XPBD friction with a
 * stick latch whose release is priced by the locking region's capstan
 * factor e^(mu * sum phi). This module authors the templates in the
 * wrapped part's local cylindrical frame and finds the pair indices;
 * `Rope` solves the pairs.
 *
 * MVP templates, both spliced onto the end of a single-part helix wrap:
 *  - 'lark': a lark's-head-style finish — the tail makes a flat loop
 *    around the part, tucks radially under the loop's own start strand,
 *    and exits back over it. One locking crossing (sum phi ~ pi): holds
 *    moderate load, can slip when single-end loaded hard (as the real
 *    hitch does).
 *  - 'hitch': one half-hitch-style lock — the tail circles the standing
 *    (previous) turn's strand in the radial/axial plane, tucking between
 *    that strand and the surface.
 *  - 'hitch2': two such hitches in sequence — the classic double-column
 *    finish; sum phi ~ 2pi across its locking pairs, so the latch release
 *    threshold is far higher and it should hold where 'lark' slips.
 *  - 'square' / 'granny': scheme-A controlled comparison (2026-12-11) —
 *    the same two half-hitch loops, differing ONLY in the second loop's
 *    chirality: square reverses it (right-over-left, then left-over-
 *    right), granny repeats it. Particle count and sum phi are identical,
 *    so the capstan latch pricing cannot distinguish them by construction;
 *    any dynamic difference must come from pair geometry/friction
 *    direction, and the topology classification is reported separately.
 *    These are square/granny-STYLE single-tail finishes, not true bends
 *    (a real square knot joins two free ends).
 * Templates are approximations of the real topology (a particle chain
 * has no material frame, so twist-dependent detail is out of scope).
 */

export type KnotKind = 'lark' | 'hitch' | 'hitch2' | 'square' | 'granny';

export interface KnotPair {
  /** Particle indices in the generated path. */
  a: number;
  b: number;
  /** Contact wrap angle at this crossing (rad), feeds the capstan latch pricing. */
  phi: number;
  /** Part of the locking region: latch release is priced with e^(mu * sum phi_locking). */
  locking: boolean;
  /** Chirality of the half-knot loop this crossing belongs to (+1 / -1). */
  sign: 1 | -1;
}

export interface KnotMeta {
  kind: KnotKind;
  pairs: KnotPair[];
  /** Particle index range [coreStart, coreEnd] occupied by the knot core. */
  coreStart: number;
  coreEnd: number;
  /** Sum of phi over locking pairs (capstan exponent for latch release). */
  lockingPhi: number;
  /** Per-half-knot chirality signs, in tying order (double-half finishes). */
  halfChirality: (1 | -1)[];
}

/**
 * Static topology classification for double-half finishes: opposite
 * chirality = square (reef), same chirality = granny. This is a
 * topological fact about the authored template, independent of whether
 * the dynamics distinguish the two under load.
 */
export function classifyDoubleHalf(meta: KnotMeta): 'square' | 'granny' | null {
  if (meta.halfChirality.length !== 2) return null;
  return meta.halfChirality[0] === meta.halfChirality[1] ? 'granny' : 'square';
}

interface Site {
  /** Index into the appended core points (tight variant). */
  coreLocal: number;
  /** Position of the OTHER strand's centre at the crossing (tight, local frame). */
  otherPos: THREE.Vector3;
  /** Search the other strand among base-path particles (true) or core particles (false). */
  otherIsBase: boolean;
  phi: number;
  locking: boolean;
  sign: 1 | -1;
}

const cyl = (r: number, y: number, theta: number): THREE.Vector3 =>
  new THREE.Vector3(r * Math.cos(theta), y, r * Math.sin(theta));

/**
 * Appends a knot core to a single-part helix path (both variants) and
 * returns the extended paths plus the pair metadata. All authoring is in
 * the part's local frame, continuing from the base path's last point.
 */
export function appendKnot(
  part: BodyPart,
  spec: { from: number; to: number; turns: number; interference: number },
  kind: KnotKind,
  ropeRadius: number,
  segmentLength: number,
  baseTight: THREE.Vector3[],
  baseRest: THREE.Vector3[],
): { tight: THREE.Vector3[]; rest: THREE.Vector3[]; meta: KnotMeta } {
  const R = ropeRadius;
  const end = baseTight[baseTight.length - 1];
  const thetaE = Math.atan2(end.z, end.x);
  const yE = end.y;
  const pitch = ((spec.to - spec.from) * part.length) / Math.max(1, spec.turns);
  const surfAt = (y: number): number =>
    radiusAt(part, THREE.MathUtils.clamp(y / part.length, 0, 1)) + R;
  const rideAt = (y: number): number => surfAt(y) - spec.interference;

  const core: THREE.Vector3[] = [];
  const sites: Site[] = [];
  const halfChirality: (1 | -1)[] = [];
  const push = (p: THREE.Vector3): number => {
    core.push(p);
    return core.length - 1;
  };

  if (kind === 'lark') {
    // 1. Flat loop around the part, slightly past the last wrap turn.
    const loopStart = core.length;
    const dTheta = segmentLength / Math.max(0.01, surfAt(yE));
    let theta = thetaE;
    let y = yE;
    const loopSteps = Math.floor((Math.PI * 2 * 0.92) / dTheta);
    for (let s = 0; s <= loopSteps; s++) {
      theta = thetaE + s * dTheta;
      y = yE + pitch * 0.3 * (s / loopSteps);
      push(cyl(rideAt(y), y, theta));
    }
    const loopMid = loopStart + Math.floor(loopSteps / 2);
    // 2. Tuck: dive radially under the loop's start strand, moving back
    //    down toward its axial band.
    let tuckMid = -1;
    const tuckSteps = 6;
    for (let s = 1; s <= tuckSteps; s++) {
      const u = s / tuckSteps;
      theta += dTheta * 0.8;
      const yy = y - pitch * 0.22 * u;
      const r = rideAt(yy) + (surfAt(yy) + 0.2 * R - rideAt(yy)) * Math.sin((u * Math.PI) / 2);
      const idx = push(cyl(r, yy, theta));
      if (s === Math.floor(tuckSteps / 2)) tuckMid = idx;
      y = yy;
    }
    // 3. Exit back over the loop, tail lying along the wrap direction.
    const exitSteps = 7;
    let exitMid = -1;
    for (let s = 1; s <= exitSteps; s++) {
      const u = s / exitSteps;
      theta += dTheta * 0.8;
      const yy = y + pitch * 0.1 * u;
      const r = surfAt(yy) + 0.2 * R + (rideAt(yy) + 0.3 * R - surfAt(yy) - 0.2 * R) * u;
      const idx = push(cyl(r, yy, theta));
      if (s === Math.floor(exitSteps / 2)) exitMid = idx;
      y = yy;
    }
    const loopStartPos = core[loopStart + 1].clone();
    sites.push({ coreLocal: tuckMid, otherPos: loopStartPos, otherIsBase: false, phi: Math.PI, locking: true, sign: 1 });
    sites.push({ coreLocal: tuckMid + 2, otherPos: end.clone(), otherIsBase: true, phi: Math.PI / 2, locking: true, sign: 1 });
    sites.push({ coreLocal: exitMid, otherPos: core[loopMid].clone(), otherIsBase: false, phi: Math.PI / 2, locking: false, sign: 1 });
  } else {
    // Half-hitch lock(s): the tail circles the standing (previous) turn's
    // strand in the radial/axial plane at a nearly constant angle.
    const loops = kind === 'hitch' ? 1 : 2;
    let theta = thetaE;
    let y = yE;
    for (let loop = 0; loop < loops; loop++) {
      // Square reverses the second half-knot's chirality; granny and
      // hitch2 repeat it. dir flips both the circle direction and the
      // angular feed, mirroring the loop.
      const dir: 1 | -1 = kind === 'square' && loop === 1 ? -1 : 1;
      halfChirality.push(dir);
      const thetaC = theta + 0.18 * dir;
      // Standing strand centre at thetaC: the wrap strand one turn back
      // from the tail's angle — always anchored on the wrap end (yE),
      // not on the previous loop's exit height.
      const yStand = yE - pitch + (thetaC - thetaE) * (pitch / (Math.PI * 2));
      const cR = rideAt(yStand);
      const rho = 2 * R * 0.92;
      // Approach: from the path end to the top of the strand circle.
      const approachSteps = 3;
      const startPt = loop === 0 ? end.clone() : core[core.length - 1].clone();
      for (let s = 1; s <= approachSteps; s++) {
        const u = s / approachSteps;
        const th = theta + (thetaC - theta) * u;
        const r = THREE.MathUtils.lerp(Math.hypot(startPt.x, startPt.z), cR, u);
        const yy = THREE.MathUtils.lerp(startPt.y, yStand + rho, u);
        push(cyl(r, yy, th));
      }
      // Circle around the strand: offset (dr, dy) = rho * (sin psi, cos psi),
      // psi 0 -> 2pi: above -> out -> below -> tucked inside -> above.
      const dPsi = 0.55;
      let tuckIdx = -1;
      let belowIdx = -1;
      for (let psi = dPsi; psi < Math.PI * 2 - 1e-6; psi += dPsi) {
        const r = cR + rho * Math.sin(dir * psi);
        const yy = yStand + rho * Math.cos(dir * psi);
        const idx = push(cyl(r, yy, thetaC));
        if (Math.abs(psi - Math.PI * 1.5) < dPsi / 2 + 0.01) tuckIdx = idx;
        if (Math.abs(psi - Math.PI) < dPsi / 2 + 0.01) belowIdx = idx;
      }
      push(cyl(cR, yStand + rho, thetaC));
      const centre = cyl(cR, yStand, thetaC);
      if (tuckIdx >= 0) sites.push({ coreLocal: tuckIdx, otherPos: centre, otherIsBase: true, phi: Math.PI, locking: true, sign: dir });
      if (belowIdx >= 0) sites.push({ coreLocal: belowIdx, otherPos: centre, otherIsBase: true, phi: Math.PI / 2, locking: true, sign: dir });
      theta = thetaC + 0.37 * dir;
      y = yStand + rho;
    }
    // Exit tail: a few points axially along the surface.
    for (let s = 1; s <= 4; s++) {
      theta += 0.06;
      y += segmentLength * 0.8;
      push(cyl(rideAt(y) + 0.4 * R, y, theta));
    }
  }

  // Resting (loose) variant: same angular/axial layout pushed slightly
  // radially out. Kept CLOSE to the tight template on purpose: the core
  // forms by cinch contraction plus the solver's forming guide, and a
  // far-inflated loose blob unrolls instead of wrapping the strand.
  const restCore = core.map((p) => {
    const r = Math.hypot(p.x, p.z);
    const surf = surfAt(p.y);
    const rOut = surf + (r - surf) * 1.2 + R * 0.3;
    const theta = Math.atan2(p.z, p.x);
    return cyl(rOut, yE + (p.y - yE) * 1.06, theta);
  });

  // Resolve pair indices by nearest-particle search in the tight path.
  const baseCount = baseTight.length;
  const full = [...baseTight, ...core];
  const nearest = (pos: THREE.Vector3, from: number, to: number): number => {
    let best = -1;
    let bestD = Infinity;
    for (let i = from; i <= to; i++) {
      const d = full[i].distanceToSquared(pos);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    }
    return best;
  };
  const pairs: KnotPair[] = [];
  for (const site of sites) {
    const a = baseCount + site.coreLocal;
    const b = site.otherIsBase
      ? nearest(site.otherPos, Math.max(0, baseCount - 90), baseCount - 1)
      : nearest(site.otherPos, baseCount, baseCount + core.length - 1);
    if (b >= 0 && b !== a) pairs.push({ a, b, phi: site.phi, locking: site.locking, sign: site.sign });
  }
  const lockingPhi = pairs.filter((p) => p.locking).reduce((s, p) => s + p.phi, 0);

  return {
    tight: full,
    rest: [...baseRest, ...restCore],
    meta: { kind, pairs, coreStart: baseCount, coreEnd: baseCount + core.length - 1, lockingPhi, halfChirality },
  };
}
