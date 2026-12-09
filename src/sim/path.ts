import * as THREE from 'three';
import { radiusAt, type BodyPart } from '../body/types';
import { appendKnot, type KnotKind, type KnotMeta } from './knots';
import { generateWrap, resamplePolyline, type GeneratedWrap, type WrapSpec } from './wrap';

/**
 * User-editable rope paths (phase 2 of the path-editing roadmap).
 *
 * A path is a chain of nodes in PART-LOCAL cylindrical coordinates
 * (part, axial fraction t, unwrapped angle theta, radial lift), so a path
 * follows its parts through any pose by construction — the same frame the
 * wrap generators, template knots and bind anchors already author in.
 * Consecutive nodes on the same part form a surface run (turns and diagonal
 * runs both come from Δtheta); nodes on different parts form a free span
 * (visible connector rope, optionally registered as a tie).
 */

export interface PathNode {
  part: string;
  /** Axial position, 0..1 along the part (proximal -> distal). */
  t: number;
  /** Unwrapped angle in radians; continuous along the chain (may exceed 2π). */
  theta: number;
  /** Radial lift in rope-radius units: 0 = on the surface, ~1 = riding one rope diameter proud. */
  lift: number;
  /** Per-node interference multiplier (default 1), interpolated along segments. */
  tight?: number;
}

export interface SpanOpts {
  /** Rest length = endpoint distance × slack (>= 1). */
  slack: number;
  /** Also register a max-distance tie between the endpoint parts. */
  tie: boolean;
  /** Tie cinch factor (limit measured in the registration pose × cinch). */
  cinch: number;
}

export interface RopePath {
  version: 1;
  name: string;
  nodes: PathNode[];
  /** Per-segment options for CROSS-PART segments, keyed by segment index (nodes[i] -> nodes[i+1]). */
  spans?: Record<number, SpanOpts>;
  /** Tail finish knot; only when the last segment is a same-part run with |Δtheta| >= π. */
  knot?: KnotKind | 'none';
  /** Global radial interference in metres (same semantics as WrapSpec.interference). */
  interference: number;
}

export const DEFAULT_SPAN: SpanOpts = { slack: 1.05, tie: false, cinch: 1 };
export const MAX_PATH_POINTS = 1200;

export function spanOpts(path: RopePath, segIndex: number): SpanOpts {
  return path.spans?.[segIndex] ?? DEFAULT_SPAN;
}

/**
 * A point on a part's surface in the part's LOCAL frame. `radialOffsetM` is
 * added to (part radius + rope radius). The torso uses the same elliptical
 * cross-section as the built-in generators (rx ×1.32, rz ×0.92) so custom
 * paths hug the torso exactly as well as the coded patterns do.
 */
export function surfacePointLocal(
  part: BodyPart,
  t: number,
  theta: number,
  ropeRadius: number,
  radialOffsetM: number,
  out: THREE.Vector3,
): THREE.Vector3 {
  const rb = Math.max(0.005, radiusAt(part, t) + ropeRadius + radialOffsetM);
  const y = t * part.length;
  if (part.name === 'torso') {
    out.set(rb * 1.32 * Math.cos(theta), y, rb * 0.92 * Math.sin(theta));
  } else {
    out.set(rb * Math.cos(theta), y, rb * Math.sin(theta));
  }
  return out;
}

/** Inverse of surfacePointLocal: project a local point back to (t, theta, lift). */
export function projectLocalPoint(
  part: BodyPart,
  p: THREE.Vector3,
  ropeRadius: number,
): { t: number; theta: number; lift: number } {
  const t = THREE.MathUtils.clamp(p.y / part.length, 0, 1);
  let theta: number;
  let rb: number;
  if (part.name === 'torso') {
    const ex = p.x / 1.32;
    const ez = p.z / 0.92;
    theta = Math.atan2(ez, ex);
    rb = Math.hypot(ex, ez);
  } else {
    theta = Math.atan2(p.z, p.x);
    rb = Math.hypot(p.x, p.z);
  }
  const lift = Math.max(0, (rb - radiusAt(part, t) - ropeRadius) / ropeRadius);
  return { t, theta, lift };
}

function findPart(parts: readonly BodyPart[], name: string): BodyPart {
  const p = parts.find((x) => x.name === name);
  if (!p) throw new Error(`unknown body part "${name}"`);
  return p;
}

/** World position of a node (tight selects the cinched surface offset). */
export function nodeWorld(
  parts: readonly BodyPart[],
  node: PathNode,
  ropeRadius: number,
  interference: number,
  tight: boolean,
  clearance: number,
  out: THREE.Vector3,
): THREE.Vector3 {
  const part = findPart(parts, node.part);
  const off = node.lift * ropeRadius + (tight ? -interference * (node.tight ?? 1) : clearance);
  surfacePointLocal(part, node.t, node.theta, ropeRadius, off, out);
  return out.applyMatrix4(part.matrix);
}

interface SampledPath {
  resting: THREE.Vector3[];
  tight: THREE.Vector3[];
  /** Local-frame tight points of the last segment (for knot splicing). */
  tailLocalTight: THREE.Vector3[];
  tailLocalRest: THREE.Vector3[];
  tailPart: BodyPart | null;
}

function samplePath(
  parts: readonly BodyPart[],
  path: RopePath,
  ropeRadius: number,
  segmentLength: number,
  clearance: number,
): SampledPath {
  const resting: THREE.Vector3[] = [];
  const tight: THREE.Vector3[] = [];
  let tailLocalTight: THREE.Vector3[] = [];
  let tailLocalRest: THREE.Vector3[] = [];
  let tailPart: BodyPart | null = null;

  const pushBoth = (rest: THREE.Vector3, tght: THREE.Vector3, skipFirst: boolean) => {
    if (skipFirst && resting.length > 0) return;
    resting.push(rest);
    tight.push(tght);
  };

  for (let i = 0; i < path.nodes.length - 1; i++) {
    const a = path.nodes[i];
    const b = path.nodes[i + 1];
    const first = i === 0;
    if (a.part === b.part) {
      const part = findPart(parts, a.part);
      const segRest: THREE.Vector3[] = [];
      const segTight: THREE.Vector3[] = [];
      // Walk the (t, theta) segment in ~segmentLength arc steps.
      let s = 0;
      let guard = 0;
      for (;;) {
        const t = a.t + (b.t - a.t) * s;
        const th = a.theta + (b.theta - a.theta) * s;
        const lift = a.lift + (b.lift - a.lift) * s;
        const tg = (a.tight ?? 1) + ((b.tight ?? 1) - (a.tight ?? 1)) * s;
        const restOff = clearance + lift * ropeRadius;
        const tightOff = lift * ropeRadius - path.interference * tg;
        segRest.push(surfacePointLocal(part, t, th, ropeRadius, restOff, new THREE.Vector3()));
        segTight.push(surfacePointLocal(part, t, th, ropeRadius, tightOff, new THREE.Vector3()));
        if (s >= 1) break;
        // Arc-length element of the (t, theta) direction at this point.
        const rHere = radiusAt(part, t) + ropeRadius;
        const dt = (b.t - a.t) * part.length;
        const dth = (b.theta - a.theta) * rHere * (part.name === 'torso' ? 1.1 : 1);
        const mag = Math.hypot(dt, dth);
        const ds = mag > 1e-9 ? segmentLength / mag : 1;
        s = Math.min(1, s + Math.max(0.002, ds));
        if (++guard > 4000) break;
      }
      for (let k = 0; k < segRest.length; k++) {
        pushBoth(
          segRest[k].clone().applyMatrix4(part.matrix),
          segTight[k].clone().applyMatrix4(part.matrix),
          !first && k === 0,
        );
      }
      tailLocalRest = segRest;
      tailLocalTight = segTight;
      tailPart = part;
    } else {
      // Cross-part span: quadratic-Bezier sag approximating a catenary.
      const opts = spanOpts(path, i);
      const aR = nodeWorld(parts, a, ropeRadius, path.interference, false, clearance, new THREE.Vector3());
      const bR = nodeWorld(parts, b, ropeRadius, path.interference, false, clearance, new THREE.Vector3());
      const aT = nodeWorld(parts, a, ropeRadius, path.interference, true, clearance, new THREE.Vector3());
      const bT = nodeWorld(parts, b, ropeRadius, path.interference, true, clearance, new THREE.Vector3());
      const spanRest = sampleSpan(aR, bR, opts.slack, segmentLength);
      const spanTight = sampleSpan(aT, bT, 1 + (opts.slack - 1) * 0.35, segmentLength);
      const steps = Math.floor(Math.min(spanRest.length, spanTight.length) / 3);
      for (let k = 0; k < steps; k++) {
        const rp = new THREE.Vector3().fromArray(spanRest, k * 3);
        const tp = new THREE.Vector3().fromArray(spanTight, k * 3);
        pushBoth(rp, tp, !first && k === 0);
      }
      tailLocalRest = [];
      tailLocalTight = [];
      tailPart = null;
    }
  }
  return { resting, tight, tailLocalTight, tailLocalRest, tailPart };
}

/** Samples a sagging span between two world points; sag tuned so arc length ≈ chord × slack. */
function sampleSpan(a: THREE.Vector3, b: THREE.Vector3, slack: number, segmentLength: number): Float32Array {
  const chord = a.distanceTo(b);
  if (chord < 1e-6) return new Float32Array([a.x, a.y, a.z, b.x, b.y, b.z]);
  const target = chord * Math.max(1, slack);
  let sag = (target - chord) * 0.6;
  const pts: THREE.Vector3[] = [];
  const build = (sagAmt: number): THREE.Vector3[] => {
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.y -= sagAmt;
    const out: THREE.Vector3[] = [];
    const N = 40;
    for (let k = 0; k <= N; k++) {
      const u = k / N;
      const p = new THREE.Vector3()
        .copy(a)
        .multiplyScalar((1 - u) * (1 - u))
        .addScaledVector(mid, 2 * (1 - u) * u)
        .addScaledVector(b, u * u);
      out.push(p);
    }
    return out;
  };
  // A few fixed-point iterations: bezier arc length grows monotonically in sag.
  for (let iter = 0; iter < 5; iter++) {
    pts.length = 0;
    pts.push(...build(sag));
    let len = 0;
    for (let k = 1; k < pts.length; k++) len += pts[k].distanceTo(pts[k - 1]);
    if (Math.abs(len - target) < 0.002 || len < 1e-9) break;
    sag *= target / len;
  }
  return resamplePolyline(pts, segmentLength);
}

/**
 * Generates resting/tight world paths for a user RopePath, in the same
 * GeneratedWrap contract the coded generators produce (bind anchors, knot
 * splicing and the Rope constructor consume it unchanged).
 */
export function generatePathWrap(
  parts: readonly BodyPart[],
  path: RopePath,
  ropeRadius: number,
  segmentLength: number,
  clearance = 0.0002,
): GeneratedWrap {
  if (path.nodes.length < 2) throw new Error('RopePath needs at least 2 nodes');
  let sampled = samplePath(parts, path, ropeRadius, segmentLength, clearance);
  if (sampled.resting.length > MAX_PATH_POINTS) {
    const scaled = segmentLength * (sampled.resting.length / MAX_PATH_POINTS);
    sampled = samplePath(parts, path, ropeRadius, scaled, clearance);
  }
  // Drop consecutive duplicates (degenerate zero-length segments would give
  // the solver zero rest lengths); the same mask is applied to both arrays.
  {
    const keepIdx: number[] = [];
    for (let i = 0; i < sampled.tight.length; i++) {
      if (i === 0 || i === sampled.tight.length - 1 || sampled.tight[i].distanceTo(sampled.tight[keepIdx[keepIdx.length - 1]]) > 1e-6) {
        keepIdx.push(i);
      }
    }
    if (keepIdx.length < sampled.tight.length) {
      sampled = {
        ...sampled,
        resting: keepIdx.map((i) => sampled.resting[i]),
        tight: keepIdx.map((i) => sampled.tight[i]),
      };
    }
  }
  const toArr = (pts: THREE.Vector3[]): Float32Array => {
    const out = new Float32Array(pts.length * 3);
    pts.forEach((p, i) => {
      out[i * 3] = p.x;
      out[i * 3 + 1] = p.y;
      out[i * 3 + 2] = p.z;
    });
    return out;
  };

  const usedParts: BodyPart[] = [];
  for (const n of path.nodes) {
    const p = findPart(parts, n.part);
    if (!usedParts.includes(p)) usedParts.push(p);
  }
  const startPart = findPart(parts, path.nodes[0].part);
  const endPart = findPart(parts, path.nodes[path.nodes.length - 1].part);

  let knotMeta: KnotMeta | undefined;
  let restPts = sampled.resting;
  let tightPts = sampled.tight;
  if (path.knot && path.knot !== 'none' && sampled.tailPart && sampled.tailLocalTight.length > 4) {
    // appendKnot authors in the END part's local frame and searches the last
    // ~90 base particles for pair sites, so hand it the whole base path
    // expressed in that frame (distant other-part points are never nearest
    // to the authored sites near the tail).
    const inv = sampled.tailPart.matrix.clone().invert();
    const allTightLocal = tightPts.map((p) => p.clone().applyMatrix4(inv));
    const allRestLocal = restPts.map((p) => p.clone().applyMatrix4(inv));
    const tail = path.nodes[path.nodes.length - 1];
    const prev = path.nodes[path.nodes.length - 2];
    const dTheta = Math.abs(tail.theta - prev.theta);
    const dY = Math.abs(tail.t - prev.t) * sampled.tailPart.length;
    const pseudoSpec = {
      from: Math.min(prev.t, tail.t),
      to: Math.max(prev.t, tail.t),
      turns: Math.max(1, dTheta / (Math.PI * 2)),
      interference: path.interference,
    };
    void dY;
    const knotted = appendKnot(sampled.tailPart, pseudoSpec, path.knot, ropeRadius, segmentLength, allTightLocal, allRestLocal);
    const m = sampled.tailPart.matrix;
    tightPts = knotted.tight.map((p) => p.clone().applyMatrix4(m));
    restPts = knotted.rest.map((p) => p.clone().applyMatrix4(m));
    knotMeta = knotted.meta;
  }

  return {
    restingWorld: toArr(restPts),
    tightWorld: toArr(tightPts),
    startPart,
    endPart,
    parts: usedParts,
    knot: knotMeta,
  };
}

/** World-space preview polyline (tight surface) for the editor; cheap and allocation-light. */
export function samplePathPreview(
  parts: readonly BodyPart[],
  path: RopePath,
  ropeRadius: number,
  segmentLength = 0.01,
): Float32Array {
  const sampled = samplePath(parts, path, ropeRadius, segmentLength, 0.0002);
  const out = new Float32Array(sampled.tight.length * 3);
  sampled.tight.forEach((p, i) => {
    out[i * 3] = p.x;
    out[i * 3 + 1] = p.y;
    out[i * 3 + 2] = p.z;
  });
  return out;
}

// ---------------------------------------------------------------------------
// Validation / serialization
// ---------------------------------------------------------------------------

/** Structural problems with a path (empty list = valid). Part names checked when `parts` given. */
export function validatePath(path: RopePath, parts?: readonly BodyPart[]): string[] {
  const problems: string[] = [];
  if (path.version !== 1) problems.push(`unsupported version ${path.version}`);
  if (!Array.isArray(path.nodes) || path.nodes.length < 2) problems.push('needs at least 2 nodes');
  path.nodes?.forEach((n, i) => {
    if (!n.part) problems.push(`node ${i}: missing part`);
    if (parts && n.part && !parts.some((p) => p.name === n.part)) problems.push(`node ${i}: unknown part "${n.part}"`);
    if (!(n.t >= 0 && n.t <= 1)) problems.push(`node ${i}: t ${n.t} outside [0,1]`);
    if (!(n.lift >= 0)) problems.push(`node ${i}: negative lift`);
    if (!Number.isFinite(n.theta)) problems.push(`node ${i}: theta not finite`);
  });
  if (!(path.interference >= 0)) problems.push('negative interference');
  return problems;
}

/** Clamps t/lift into range in place (editor-side hygiene after drags/imports). */
export function sanitizePath(path: RopePath): void {
  for (const n of path.nodes) {
    n.t = THREE.MathUtils.clamp(n.t, 0, 1);
    n.lift = Math.max(0, n.lift);
  }
}

export function serializePath(path: RopePath): string {
  return JSON.stringify(path);
}

export function parsePath(json: string): RopePath {
  const raw = JSON.parse(json) as RopePath;
  const problems = validatePath(raw);
  if (problems.length > 0) throw new Error(`invalid RopePath: ${problems.join('; ')}`);
  return raw;
}

export function clonePath(path: RopePath): RopePath {
  return JSON.parse(JSON.stringify(path)) as RopePath;
}

// ---------------------------------------------------------------------------
// Preset decomposition ("edit a copy")
// ---------------------------------------------------------------------------

/**
 * Decomposes a coded single-part pattern into an editable RopePath by
 * running its generator, projecting the tight path into the part's local
 * (t, theta, lift) frame and simplifying the polyline (Douglas-Peucker,
 * tolerance grows until the node cap is met). Exact for helix/crisscross
 * (their generators are linear in (t, theta)); approximate for the
 * shinju-family and hishi. Bundle patterns (futomomo/mermaid) and the
 * figure-8 family are NOT single-part surface paths and are rejected.
 */
export function decomposePreset(
  parts: readonly BodyPart[],
  spec: WrapSpec,
  ropeRadius: number,
  segmentLength: number,
): RopePath {
  const pattern = spec.pattern ?? 'helix';
  if (pattern === 'futomomo' || pattern === 'mermaid' || pattern.startsWith('figure8')) {
    throw new Error(`pattern "${pattern}" cannot be decomposed into a single-chain path`);
  }
  const generated = generateWrap(parts, spec, ropeRadius, segmentLength);
  const part = generated.startPart;
  const inv = part.matrix.clone().invert();
  // Project the RESTING path: its radius carries the layer/lift information
  // without the interference offset baked in (the tight path conflates the
  // two — a 0.4R layer under 0.4R of interference reads as lift 0 there).
  const CLEARANCE = 0.0002;
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < generated.restingWorld.length; i += 3) {
    pts.push(new THREE.Vector3(generated.restingWorld[i], generated.restingWorld[i + 1], generated.restingWorld[i + 2]).applyMatrix4(inv));
  }
  // Project to nodes with continuously unwrapped theta.
  const projected: PathNode[] = [];
  let prevTheta = 0;
  let unwrapped = 0;
  pts.forEach((p, idx) => {
    const pr = projectLocalPoint(part, p, ropeRadius);
    if (idx === 0) {
      unwrapped = pr.theta;
    } else {
      let d = pr.theta - prevTheta;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      unwrapped += d;
    }
    prevTheta = pr.theta;
    // projectLocalPoint measures lift from the bare surface; resting points
    // sit CLEARANCE above it, so subtract that before recording the lift.
    const lift = Math.max(0, pr.lift - CLEARANCE / ropeRadius);
    projected.push({ part: part.name, t: pr.t, theta: unwrapped, lift, tight: 1 });
  });
  // Douglas-Peucker in local 3D, growing tolerance until <= 40 nodes.
  let tol = 0.0015;
  let kept = projected;
  for (let attempt = 0; attempt < 8; attempt++) {
    kept = simplify(projected, pts, tol);
    if (kept.length <= 40) break;
    tol *= 1.6;
  }
  return {
    version: 1,
    name: '',
    nodes: kept,
    knot: spec.knot && spec.knot !== 'none' ? spec.knot : 'none',
    interference: spec.interference,
  };
}

function simplify(nodes: PathNode[], pts: THREE.Vector3[], tol: number): PathNode[] {
  if (pts.length <= 2) return nodes;
  const keep = new Uint8Array(pts.length);
  keep[0] = 1;
  keep[pts.length - 1] = 1;
  const stack: [number, number][] = [[0, pts.length - 1]];
  const seg = new THREE.Vector3();
  const ap = new THREE.Vector3();
  while (stack.length > 0) {
    const [i0, i1] = stack.pop()!;
    seg.subVectors(pts[i1], pts[i0]);
    const segLen = seg.length();
    let maxDist = 0;
    let maxIdx = -1;
    for (let i = i0 + 1; i < i1; i++) {
      ap.subVectors(pts[i], pts[i0]);
      const dist = segLen > 1e-9 ? ap.cross(seg).length() / segLen : ap.length();
      // NOTE: ap was crossed in place; recompute for the next point.
      ap.subVectors(pts[i], pts[i0]);
      if (dist > maxDist) {
        maxDist = dist;
        maxIdx = i;
      }
    }
    if (maxIdx >= 0 && maxDist > tol) {
      keep[maxIdx] = 1;
      stack.push([i0, maxIdx], [maxIdx, i1]);
    }
  }
  const out: PathNode[] = [];
  for (let i = 0; i < nodes.length; i++) if (keep[i]) out.push(nodes[i]);
  return out;
}
