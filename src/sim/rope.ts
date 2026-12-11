import * as THREE from 'three';
import { radiusAt, type BodyPart } from '../body/types';
import { BodyContactCollider } from './capsuleContact';
import type { BodyCollider, ContactHit } from './collider';
import { generateWrap, type GeneratedWrap, type WrapSpec } from './wrap';

export interface RopeOptions {
  radius: number;
  segmentLength: number;
  friction: number;
  /** XPBD stretch compliance (m/N). Smaller = less stretch; 1e-6 gives <0.5% stretch. */
  stretchCompliance?: number;
  /** XPBD bending compliance (m/N). Larger = softer bending. */
  bendCompliance?: number;
  /** XPBD skin contact compliance (m/N). 0 = rigid surface, >0 = soft tissue indentation. */
  skinCompliance?: number;
  /** Maximum skin indentation depth in metres (hard bone stop). */
  maxIndent?: number;
  /** Target tightness scale (e.g. 0.90 = 10% cinched tighter). */
  tightness?: number;
  /** Seconds over which rest lengths smoothly cinch from initial to target tightness. */
  cinchDuration?: number;
  particleMass: number;
  /** Number of XPBD substeps per frame. */
  substeps?: number;
  /** Constraint solver iterations per substep. */
  iterations?: number;
  /** Velocity damping per frame (0..1, higher = less damping). */
  damping?: number;
  gravity?: number;
  /**
   * Pin both end particles to their body parts (default true, the wrap behaviour).
   * Set false for free-ended ropes, e.g. force-loaded capstan tests where the ends
   * are pulled by `setParticleForce` instead of being anchored.
   */
  pinEnds?: boolean;
  /**
   * Structural bind anchors (app wraps): each particle generated on a body
   * surface is softly tethered to that spot in the part's local frame, so a
   * binding follows its limb instead of relying on friction alone — friction
   * by itself loses a wrap within millimetres of migration along a tapered
   * limb, because the slack kills the normal force that feeds the friction
   * budget. Also enables capsule fallback ejection for buried particles.
   */
  bindAnchors?: boolean;
  /**
   * A pre-generated wrap (e.g. from a user RopePath via generatePathWrap).
   * When set, the constructor skips generateWrap AND the conform snap:
   * particles keep their authored positions, like knot-core particles —
   * bind anchors and contact settle them onto the real surface.
   */
  preGenerated?: GeneratedWrap;
  /** XPBD compliance of the bind tether (m/N). */
  bindCompliance?: number;
  /** Free play around the bound position before the tether engages (m). */
  bindDeadzone?: number;
  /** Rope-on-rope friction inside knot cores. Default: body friction x 1.25. */
  knotFriction?: number;
}

export const DEFAULT_ROPE: RopeOptions = {
  radius: 0.005,
  segmentLength: 0.01,
  friction: 0.5,
  stretchCompliance: 1e-6,
  bendCompliance: 5e-3,
  skinCompliance: 0,
  maxIndent: 0.004,
  tightness: 0.92,
  cinchDuration: 0.6,
  particleMass: 0.002,
  substeps: 10,
  iterations: 4,
  damping: 0.92,
  gravity: -9.81,
  pinEnds: true,
  bindCompliance: 2e-6,
  bindDeadzone: 0.003,
};

/** How far outside the surface the rope starts, so its first contact is a clean one. */
const START_CLEARANCE = 0.0002;

/**
 * A rope wrapped around one or more body parts, simulated with pure-TS XPBD,
 * midpoint anti-penetration, rope-on-rope self-friction, and Coulomb surface friction.
 */
export class Rope {
  readonly radius: number;
  readonly particleCount: number;

  private readonly collider: BodyCollider;
  private readonly options: Required<Omit<RopeOptions, 'preGenerated'>> & Pick<RopeOptions, 'preGenerated'>;

  private readonly pos: Float32Array;
  private readonly prevPos: Float32Array;
  private readonly vel: Float32Array;
  /** Persistent per-particle external force (N), applied every step until cleared. */
  private readonly forces: Float32Array;
  private readonly invMass: Float32Array;
  private readonly restLen: Float32Array;
  private readonly bendRestLen: Float32Array;
  private readonly baseRestLen: Float32Array;
  private readonly baseBendRestLen: Float32Array;
  private readonly lambdaStretch: Float32Array;
  private readonly lambdaBend: Float32Array;
  private readonly depths: Float32Array;
  private readonly tensions: Float32Array;
  private readonly sortOrder: Int32Array;
  // Per-particle cached contact plane from BVH (refreshed periodically across substeps).
  private readonly cActive: Uint8Array;
  private readonly cPx: Float32Array;
  private readonly cPy: Float32Array;
  private readonly cPz: Float32Array;
  private readonly cNx: Float32Array;
  private readonly cNy: Float32Array;
  private readonly cNz: Float32Array;
  private readonly cVx: Float32Array;
  private readonly cVy: Float32Array;
  private readonly cVz: Float32Array;
  private readonly cSoft: Float32Array;
  private readonly cMaxInd: Float32Array;
  // Anchored-contact state for force-based Coulomb friction (Müller et al. 2020):
  // a persistent surface anchor per particle, plus the normal lambda accumulated
  // over the current and previous step, so the friction budget scales with the
  // sustained normal load (tension) instead of one substep's positional push.
  private readonly aActive: Uint8Array;
  private readonly aPx: Float32Array;
  private readonly aPy: Float32Array;
  private readonly aPz: Float32Array;
  private readonly lambdaStep: Float32Array;
  private readonly lambdaPrev: Float32Array;
  /** Normal lambda accumulated within the current substep only (midpoint + particle contact). */
  private readonly lambdaSub: Float32Array;
  /** Per-particle normal contact force (N) from the last completed step: lambdaPrev averaged per substep, / dtSub^2. */
  private readonly contactForce: Float32Array;
  /** Per-particle contact pressure (Pa): contactForce / (particle segment length * rope diameter). */
  private readonly pressures: Float32Array;
  /** Per-edge pressure (Pa), averaged from endpoint particles. */
  private readonly edgePress: Float32Array;
  private cinchElapsed = 0;
  private targetTightness: number;
  private currentTightness = 1.0;

  private readonly pinned: {
    index: number;
    part: BodyPart;
    local: THREE.Vector3;
    prevWorld: THREE.Vector3;
    targetWorld: THREE.Vector3;
  }[] = [];

  // Structural bind anchors (see RopeOptions.bindAnchors): per-particle
  // owning part index (-1 = free/bridge point), the bound position in that
  // part's local frame (captured from the tightened wrap path), and its
  // world-space target recomputed once per step.
  private readonly bindParts: readonly BodyPart[];
  private readonly bPart: Int32Array;
  private readonly bLocal: Float32Array;
  private readonly bTarget: Float32Array;
  private hasBind = false;

  // Template-knot state (see sim/knots.ts): persistent authored contact
  // pairs inside the knot core, with a stick latch per pair.
  private readonly knotMeta?: import('./knots').KnotMeta;
  private readonly kA: Int32Array;
  private readonly kB: Int32Array;
  private readonly kLock: Uint8Array;
  private readonly kLatched: Uint8Array;
  /** Latched tangential offset (b - a) projected on the pair's tangent plane. */
  private readonly kAnchor: Float32Array;
  private readonly kStick: Int32Array;
  /** Normal lambda accumulated over the current step, per pair (friction budget). */
  private readonly kLambda: Float32Array;
  /** Accumulated tangential slip per pair (m), for the knot report. */
  private readonly kSlip: Float32Array;
  private knotSlipEvents = 0;
  /** Forming-guide state: end part + core tight positions in its frame. */
  private kPart: BodyPart | null = null;
  private readonly kLocal: Float32Array;
  private readonly kGuide: Float32Array;
  private kGuideActive = false;
  private guideElapsed = 0;
  /** Steps remaining in the post-guide-release settle window (core velocities extra-damped). */
  private knotSettle = 0;

  private readonly hit: ContactHit = { distance: 0, nx: 0, ny: 0, nz: 0, vx: 0, vy: 0, vz: 0 };

  constructor(
    partsOrCollider: readonly BodyPart[] | BodyCollider,
    partOrParts: BodyPart | readonly BodyPart[],
    spec: WrapSpec,
    options: RopeOptions = DEFAULT_ROPE,
  ) {
    this.collider = Array.isArray(partsOrCollider)
      ? new BodyContactCollider(partsOrCollider)
      : (partsOrCollider as BodyCollider);
    const parts: readonly BodyPart[] = Array.isArray(partOrParts)
      ? partOrParts
      : Array.isArray(partsOrCollider)
        ? partsOrCollider
        : [partOrParts as BodyPart];

    this.radius = options.radius;
    this.options = {
      radius: options.radius,
      segmentLength: options.segmentLength,
      friction: options.friction,
      stretchCompliance: options.stretchCompliance ?? DEFAULT_ROPE.stretchCompliance!,
      bendCompliance: options.bendCompliance ?? DEFAULT_ROPE.bendCompliance!,
      skinCompliance: options.skinCompliance ?? DEFAULT_ROPE.skinCompliance!,
      maxIndent: options.maxIndent ?? DEFAULT_ROPE.maxIndent!,
      tightness: options.tightness ?? DEFAULT_ROPE.tightness!,
      cinchDuration: options.cinchDuration ?? DEFAULT_ROPE.cinchDuration!,
      particleMass: options.particleMass,
      substeps: options.substeps ?? DEFAULT_ROPE.substeps!,
      iterations: options.iterations ?? DEFAULT_ROPE.iterations!,
      damping: options.damping ?? DEFAULT_ROPE.damping!,
      gravity: options.gravity ?? DEFAULT_ROPE.gravity!,
      pinEnds: options.pinEnds ?? DEFAULT_ROPE.pinEnds!,
      bindAnchors: options.bindAnchors ?? false,
      bindCompliance: options.bindCompliance ?? DEFAULT_ROPE.bindCompliance!,
      bindDeadzone: options.bindDeadzone ?? DEFAULT_ROPE.bindDeadzone!,
      knotFriction: options.knotFriction ?? (options.friction ?? DEFAULT_ROPE.friction!) * 1.25,
      preGenerated: options.preGenerated,
    };

    const generated = options.preGenerated ?? generateWrap(parts, spec, options.radius, options.segmentLength, START_CLEARANCE);
    const n = generated.restingWorld.length / 3;
    this.particleCount = n;

    this.pos = new Float32Array(n * 3);
    this.prevPos = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.forces = new Float32Array(n * 3);
    this.invMass = new Float32Array(n);
    this.restLen = new Float32Array(Math.max(0, n - 1));
    this.bendRestLen = new Float32Array(Math.max(0, n - 2));
    this.baseRestLen = new Float32Array(Math.max(0, n - 1));
    this.baseBendRestLen = new Float32Array(Math.max(0, n - 2));
    this.lambdaStretch = new Float32Array(Math.max(0, n - 1));
    this.lambdaBend = new Float32Array(Math.max(0, n - 2));
    this.depths = new Float32Array(n);
    this.tensions = new Float32Array(Math.max(0, n - 1));
    this.sortOrder = new Int32Array(n);
    for (let i = 0; i < n; i++) this.sortOrder[i] = i;
    this.cActive = new Uint8Array(n);
    this.cPx = new Float32Array(n);
    this.cPy = new Float32Array(n);
    this.cPz = new Float32Array(n);
    this.cNx = new Float32Array(n);
    this.cNy = new Float32Array(n);
    this.cNz = new Float32Array(n);
    this.cVx = new Float32Array(n);
    this.cVy = new Float32Array(n);
    this.cVz = new Float32Array(n);
    this.cSoft = new Float32Array(n);
    this.cMaxInd = new Float32Array(n);
    this.aActive = new Uint8Array(n);
    this.aPx = new Float32Array(n);
    this.aPy = new Float32Array(n);
    this.aPz = new Float32Array(n);
    this.lambdaStep = new Float32Array(n);
    this.lambdaPrev = new Float32Array(n);
    this.lambdaSub = new Float32Array(n);
    this.contactForce = new Float32Array(n);
    this.pressures = new Float32Array(n);
    this.edgePress = new Float32Array(Math.max(0, n - 1));
    // Anchor candidates are the parts the wrap was generated against, NOT
    // every body part: at rest the forearm hangs within millimetres of the
    // thigh, and nearest-surface attribution across all parts steals inner
    // forearm particles for the thigh.
    this.bindParts = generated.parts.length > 0 ? generated.parts : parts;
    this.bPart = new Int32Array(n).fill(-1);
    this.bLocal = new Float32Array(n * 3);
    this.bTarget = new Float32Array(n * 3);
    this.knotMeta = generated.knot;
    const kp = generated.knot?.pairs.length ?? 0;
    this.kA = new Int32Array(kp);
    this.kB = new Int32Array(kp);
    this.kLock = new Uint8Array(kp);
    this.kLatched = new Uint8Array(kp);
    this.kAnchor = new Float32Array(kp * 3);
    this.kStick = new Int32Array(kp);
    this.kLambda = new Float32Array(kp);
    this.kSlip = new Float32Array(kp);
    this.kLocal = new Float32Array(n * 3);
    this.kGuide = new Float32Array(n * 3);
    if (generated.knot) {
      generated.knot.pairs.forEach((p, i) => {
        this.kA[i] = p.a;
        this.kB[i] = p.b;
        this.kLock[i] = p.locking ? 1 : 0;
      });
    }
    this.targetTightness = this.options.tightness;

    const invM = 1 / this.options.particleMass;
    this.invMass.fill(invM);
    if (this.options.pinEnds) {
      if (n > 0) this.invMass[0] = 0;
      if (n > 1) this.invMass[n - 1] = 0;
    }

    this.collider.beginStep();
    const conformHit: ContactHit = { distance: 0, nx: 0, ny: 0, nz: 0, vx: 0, vy: 0, vz: 0 };
    const tightWorld = new Float32Array(n * 3);

    for (let i = 0; i < n; i++) {
      let x = generated.restingWorld[i * 3];
      let y = generated.restingWorld[i * 3 + 1];
      let z = generated.restingWorld[i * 3 + 2];

      // Knot core particles keep their authored positions: the conform
      // snap would pull the tuck out of the surface, and recomputing the
      // tight spot from the mesh's closest point mangles the template
      // (its tight points sit inside the surface by design).
      // Pre-generated wraps (user paths) keep ALL authored positions for
      // the same reason — and because a span point near the body must not
      // be snapped onto the surface it bridges over.
      if (
        options.preGenerated ||
        (generated.knot && i >= generated.knot.coreStart && i <= generated.knot.coreEnd)
      ) {
        tightWorld[i * 3] = generated.tightWorld[i * 3];
        tightWorld[i * 3 + 1] = generated.tightWorld[i * 3 + 1];
        tightWorld[i * 3 + 2] = generated.tightWorld[i * 3 + 2];
        this.pos[i * 3] = x;
        this.pos[i * 3 + 1] = y;
        this.pos[i * 3 + 2] = z;
        this.prevPos[i * 3] = x;
        this.prevPos[i * 3 + 1] = y;
        this.prevPos[i * 3 + 2] = z;
        continue;
      }

      // Snap initial points onto the real collider surface unless it's a spanning bridge between limbs.
      const isTightSurface =
        spec.pattern === 'helix' || spec.pattern === 'crisscross' || spec.pattern === 'torso_harness';
      const maxSnapDist = isTightSurface ? 0.06 : 0.015;
      if (this.collider.query(x, y, z, options.radius, maxSnapDist, conformHit)) {
        const delta = START_CLEARANCE - conformHit.distance;
        x += conformHit.nx * delta;
        y += conformHit.ny * delta;
        z += conformHit.nz * delta;

        const tightDelta = -spec.interference - conformHit.distance;
        tightWorld[i * 3] = x + conformHit.nx * (tightDelta - delta);
        tightWorld[i * 3 + 1] = y + conformHit.ny * (tightDelta - delta);
        tightWorld[i * 3 + 2] = z + conformHit.nz * (tightDelta - delta);
      } else {
        tightWorld[i * 3] = generated.tightWorld[i * 3];
        tightWorld[i * 3 + 1] = generated.tightWorld[i * 3 + 1];
        tightWorld[i * 3 + 2] = generated.tightWorld[i * 3 + 2];
      }

      this.pos[i * 3] = x;
      this.pos[i * 3 + 1] = y;
      this.pos[i * 3 + 2] = z;
      this.prevPos[i * 3] = x;
      this.prevPos[i * 3 + 1] = y;
      this.prevPos[i * 3 + 2] = z;
    }

    for (let i = 0; i + 1 < n; i++) {
      const len = Math.hypot(
        tightWorld[(i + 1) * 3] - tightWorld[i * 3],
        tightWorld[(i + 1) * 3 + 1] - tightWorld[i * 3 + 1],
        tightWorld[(i + 1) * 3 + 2] - tightWorld[i * 3 + 2],
      );
      this.baseRestLen[i] = len;
      this.restLen[i] = len;
    }

    for (let i = 0; i + 2 < n; i++) {
      const len = Math.hypot(
        tightWorld[(i + 2) * 3] - tightWorld[i * 3],
        tightWorld[(i + 2) * 3 + 1] - tightWorld[i * 3 + 1],
        tightWorld[(i + 2) * 3 + 2] - tightWorld[i * 3 + 2],
      );
      this.baseBendRestLen[i] = len;
      this.bendRestLen[i] = len;
    }

    const invStart = generated.startPart.matrix.clone().invert();
    const invEnd = generated.endPart.matrix.clone().invert();
    if (this.options.pinEnds && n > 0) {
      const world0 = new THREE.Vector3(this.pos[0], this.pos[1], this.pos[2]);
      this.pinned.push({
        index: 0,
        part: generated.startPart,
        local: world0.clone().applyMatrix4(invStart),
        prevWorld: world0.clone(),
        targetWorld: world0.clone(),
      });
    }
    if (this.options.pinEnds && n > 1) {
      const last = (n - 1) * 3;
      const worldN = new THREE.Vector3(this.pos[last], this.pos[last + 1], this.pos[last + 2]);
      this.pinned.push({
        index: n - 1,
        part: generated.endPart,
        local: worldN.clone().applyMatrix4(invEnd),
        prevWorld: worldN.clone(),
        targetWorld: worldN.clone(),
      });
    }

    // Bind-anchor attribution: a particle belongs to the part whose capsule
    // surface its tightened position hugs (within 20mm). Points further from
    // every surface are spanning bridges and stay unanchored.
    if (this.options.bindAnchors) {
      const wp = new THREE.Vector3();
      const inv = new THREE.Matrix4();
      for (let i = 0; i < n; i++) {
        wp.set(tightWorld[i * 3], tightWorld[i * 3 + 1], tightWorld[i * 3 + 2]);
        let best = 0.02;
        let bestPart = -1;
        let bestSigned = 0;
        for (let pi = 0; pi < this.bindParts.length; pi++) {
          const part = this.bindParts[pi];
          const e = part.matrix.elements;
          let ax = e[4];
          let ay = e[5];
          let az = e[6];
          const al = Math.hypot(ax, ay, az) || 1;
          ax /= al;
          ay /= al;
          az /= al;
          const rx = wp.x - e[12];
          const ry = wp.y - e[13];
          const rz = wp.z - e[14];
          let t = (rx * ax + ry * ay + rz * az) / part.length;
          t = Math.max(0, Math.min(1, t));
          const cx = e[12] + ax * t * part.length;
          const cy = e[13] + ay * t * part.length;
          const cz = e[14] + az * t * part.length;
          const axisDist = Math.hypot(wp.x - cx, wp.y - cy, wp.z - cz);
          const signed = axisDist - radiusAt(part, t);
          const surf = Math.abs(signed);
          if (surf < best) {
            best = surf;
            bestPart = pi;
            bestSigned = signed;
          }
        }
        // Knot core particles ARE bind-anchored like the rest of the
        // wrap: the pair constraints hold the knot's internal topology
        // but not its position, and an unanchored core migrates ~2cm
        // down the tapered part under gravity + cinch once the forming
        // guide fades (the visible "knot pops open and scatters").
        // Anchors hold position with the usual 3mm deadzone; whether
        // the knot itself locks or slips is still decided by its pairs.
        // Exception: buried tuck particles (authored centre below the
        // capsule surface) stay unanchored — an anchor would hold them
        // inside the flesh against body contact.
        const inKnotCore =
          generated.knot && i >= generated.knot.coreStart && i <= generated.knot.coreEnd;
        if (bestPart >= 0 && !(inKnotCore && bestSigned < -0.5 * this.options.radius)) {
          inv.copy(this.bindParts[bestPart].matrix).invert();
          const lp = wp.clone().applyMatrix4(inv);
          this.bPart[i] = bestPart;
          this.bLocal[i * 3] = lp.x;
          this.bLocal[i * 3 + 1] = lp.y;
          this.bLocal[i * 3 + 2] = lp.z;
          this.hasBind = true;
        }
      }
    }

    // Forming guide for a template knot: the authored TIGHT core
    // positions, captured in the end part's local frame. During the
    // cinch window the solver tethers core particles to these spots
    // (the guide-pin authoring method from the knot research, applied
    // at spawn time); afterwards the guide lets go and the knot must
    // hold by its own pairs and geometry.
    if (generated.knot) {
      this.kPart = generated.endPart;
      const inv = new THREE.Matrix4().copy(generated.endPart.matrix).invert();
      const v = new THREE.Vector3();
      for (let i = generated.knot.coreStart; i <= generated.knot.coreEnd; i++) {
        v.set(tightWorld[i * 3], tightWorld[i * 3 + 1], tightWorld[i * 3 + 2]).applyMatrix4(inv);
        this.kLocal[i * 3] = v.x;
        this.kLocal[i * 3 + 1] = v.y;
        this.kLocal[i * 3 + 2] = v.z;
      }
    }
  }

  /** Advances the XPBD simulation by `dt` seconds. */
  step(dt = 1 / 60): void {
    const n = this.particleCount;
    if (n === 0) return;

    const {
      substeps,
      iterations,
      gravity,
      stretchCompliance,
      bendCompliance,
      skinCompliance,
      maxIndent,
      cinchDuration,
      friction,
      damping,
      radius,
      bindCompliance,
      bindDeadzone,
    } = this.options;

    // Progressively cinch rest lengths from 1.0 to targetTightness to build uniform tension without snapping.
    if (cinchDuration > 0 && this.cinchElapsed < cinchDuration) {
      this.cinchElapsed = Math.min(cinchDuration, this.cinchElapsed + dt);
      const u = this.cinchElapsed / cinchDuration;
      const smooth = u * u * (3 - 2 * u);
      const scale = 1.0 + (this.targetTightness - 1.0) * smooth;
      this.applyTightnessScale(scale);
    } else if (this.currentTightness !== this.targetTightness) {
      this.applyTightnessScale(this.targetTightness);
    }
    this.lambdaStep.fill(0);
    this.knotSlipEvents = 0;
    const dtSub = dt / substeps;
    const dtSubSq = dtSub * dtSub;
    const alphaStretch = stretchCompliance / dtSubSq;
    const alphaBend = bendCompliance / dtSubSq;
    const stepDamping = Math.pow(damping, 1 / substeps);
    const minSelfDist = radius * 2;
    const minSelfDistSq = minSelfDist * minSelfDist;

    this.collider.beginStep();

    for (const p of this.pinned) {
      const idx = p.index * 3;
      p.prevWorld.set(this.pos[idx], this.pos[idx + 1], this.pos[idx + 2]);
      p.targetWorld.copy(p.local).applyMatrix4(p.part.matrix);
    }

    // Knot forming-guide targets (part matrices are constant during a step).
    // The guide holds the core at its authored spots at full strength
    // through the cinch, then releases. On the real (mesh) body the
    // authored spots are off the core's free equilibrium by up to ~2cm
    // (mesh-vs-capsule deviation, standing-strand migration, gravity
    // sag), and a bare release discharges that in 1-2 steps — core
    // particles jumping 20mm+, the visible "knot pops open". Two
    // companion mechanisms tame the release without touching the
    // forming itself: the core's bind anchors hold its position on the
    // part, and for ~0.33s after release each core particle's
    // per-substep displacement is clamped to 0.3mm (see the clamp after
    // step 6d), so re-seating takes ~10 steps at <=3mm/step. Where the
    // authored template IS the equilibrium (the capsule fixture) the
    // clamp never engages and forming is unchanged. A partial-strength
    // guide fade and post-release velocity damping were both tried and
    // rejected: they interfere with the pairs' seating dynamics in the
    // same window (poe:knots loosening regressed 0.4mm -> 10mm+).
    this.kGuideActive = false;
    if (this.kPart && this.knotMeta) {
      const guideFull = Math.max(this.options.cinchDuration, 0.3);
      const wasActive = this.guideElapsed < guideFull;
      this.guideElapsed = Math.min(guideFull, this.guideElapsed + dt);
      this.kGuideActive = this.guideElapsed < guideFull;
      if (wasActive && !this.kGuideActive) this.knotSettle = 20;
    }
    if (this.knotSettle > 0) this.knotSettle--;
    if (this.kGuideActive && this.kPart && this.knotMeta) {
      const v = new THREE.Vector3();
      for (let i = this.knotMeta.coreStart; i <= this.knotMeta.coreEnd; i++) {
        v.set(this.kLocal[i * 3], this.kLocal[i * 3 + 1], this.kLocal[i * 3 + 2]).applyMatrix4(this.kPart.matrix);
        this.kGuide[i * 3] = v.x;
        this.kGuide[i * 3 + 1] = v.y;
        this.kGuide[i * 3 + 2] = v.z;
      }
    }

    // Bind-anchor world targets (part matrices are constant during a step).
    if (this.hasBind) {
      for (let i = 0; i < n; i++) {
        const pi = this.bPart[i];
        if (pi < 0) continue;
        const m = this.bindParts[pi].matrix.elements;
        const lx = this.bLocal[i * 3];
        const ly = this.bLocal[i * 3 + 1];
        const lz = this.bLocal[i * 3 + 2];
        this.bTarget[i * 3] = m[0] * lx + m[4] * ly + m[8] * lz + m[12];
        this.bTarget[i * 3 + 1] = m[1] * lx + m[5] * ly + m[9] * lz + m[13];
        this.bTarget[i * 3 + 2] = m[2] * lx + m[6] * ly + m[10] * lz + m[14];
      }
    }

    for (let sub = 0; sub < substeps; sub++) {
      const t = (sub + 1) / substeps;

      // Post-guide settle window: snapshot core positions (kGuide is
      // scratch now — the guide is off) so the clamp after 6d can rate-
      // limit how far the core re-seats within this substep.
      if (this.knotSettle > 0 && this.knotMeta && this.hasBind) {
        for (let i = this.knotMeta.coreStart; i <= this.knotMeta.coreEnd; i++) {
          const idx = i * 3;
          this.kGuide[idx] = this.pos[idx];
          this.kGuide[idx + 1] = this.pos[idx + 1];
          this.kGuide[idx + 2] = this.pos[idx + 2];
        }
      }

      // 1. Interpolate pinned endpoints smoothly across substeps.
      for (const p of this.pinned) {
        const idx = p.index * 3;
        this.prevPos[idx] = this.pos[idx];
        this.prevPos[idx + 1] = this.pos[idx + 1];
        this.prevPos[idx + 2] = this.pos[idx + 2];
        this.pos[idx] = p.prevWorld.x + (p.targetWorld.x - p.prevWorld.x) * t;
        this.pos[idx + 1] = p.prevWorld.y + (p.targetWorld.y - p.prevWorld.y) * t;
        this.pos[idx + 2] = p.prevWorld.z + (p.targetWorld.z - p.prevWorld.z) * t;
      }

      // 2. Predict free particles.
      for (let i = 0; i < n; i++) {
        if (this.invMass[i] === 0) continue;
        const idx = i * 3;
        this.prevPos[idx] = this.pos[idx];
        this.prevPos[idx + 1] = this.pos[idx + 1];
        this.prevPos[idx + 2] = this.pos[idx + 2];

        this.vel[idx + 1] += gravity * dtSub;
        const w = this.invMass[i];
        this.vel[idx] += this.forces[idx] * w * dtSub;
        this.vel[idx + 1] += this.forces[idx + 1] * w * dtSub;
        this.vel[idx + 2] += this.forces[idx + 2] * w * dtSub;
        this.pos[idx] += this.vel[idx] * dtSub;
        this.pos[idx + 1] += this.vel[idx + 1] * dtSub;
        this.pos[idx + 2] += this.vel[idx + 2] * dtSub;
      }

      this.lambdaStretch.fill(0);
      this.lambdaBend.fill(0);
      this.lambdaSub.fill(0);

      // 3 & 4. Stretch & bend constraints.
      const edgeCount = n - 1;
      const bendCount = n - 2;
      for (let iter = 0; iter < iterations; iter++) {
        const forward = ((sub + iter) & 1) === 0;
        for (let k = 0; k < edgeCount; k++) {
          const e = forward ? k : edgeCount - 1 - k;
          this.solveDistance(e, e + 1, this.restLen[e], alphaStretch, this.lambdaStretch, e);
        }
        for (let k = 0; k < bendCount; k++) {
          const e = forward ? k : bendCount - 1 - k;
          this.solveDistance(e, e + 2, this.bendRestLen[e], alphaBend, this.lambdaBend, e);
        }
      }

      // 5. Self-collision + rope-on-rope friction via X-axis sweep-and-prune (O(N) average).
      const selfFriction = friction * 0.8;
      const order = this.sortOrder;
      for (let a = 1; a < n; a++) {
        const key = order[a];
        const kx = this.pos[key * 3];
        let b = a - 1;
        while (b >= 0 && this.pos[order[b] * 3] > kx) {
          order[b + 1] = order[b];
          b--;
        }
        order[b + 1] = key;
      }

      for (let a = 0; a < n; a++) {
        const i = order[a];
        const i3 = i * 3;
        const wi = this.invMass[i];
        const xi = this.pos[i3];

        for (let b = a + 1; b < n; b++) {
          const j = order[b];
          const j3 = j * 3;
          const dx = this.pos[j3] - xi;
          if (dx >= minSelfDist) break;
          if (Math.abs(i - j) < 3) continue;

          const wj = this.invMass[j];
          const wSum = wi + wj;
          if (wSum === 0) continue;

          const dy = this.pos[j3 + 1] - this.pos[i3 + 1];
          const dz = this.pos[j3 + 2] - this.pos[i3 + 2];
          const distSq = dx * dx + dy * dy + dz * dz;
          if (distSq >= minSelfDistSq || distSq < 1e-12) continue;

          const dist = Math.sqrt(distSq);
          const pen = minSelfDist - dist;
          const invDist = 1 / dist;
          const nx = dx * invDist;
          const ny = dy * invDist;
          const nz = dz * invDist;

          const corr = pen / wSum;
          if (wi > 0) {
            this.pos[i3] -= nx * corr * wi;
            this.pos[i3 + 1] -= ny * corr * wi;
            this.pos[i3 + 2] -= nz * corr * wi;
          }
          if (wj > 0) {
            this.pos[j3] += nx * corr * wj;
            this.pos[j3 + 1] += ny * corr * wj;
            this.pos[j3 + 2] += nz * corr * wj;
          }

          if (selfFriction > 0) {
            const rvx = (this.pos[j3] - this.prevPos[j3]) - (this.pos[i3] - this.prevPos[i3]);
            const rvy = (this.pos[j3 + 1] - this.prevPos[j3 + 1]) - (this.pos[i3 + 1] - this.prevPos[i3 + 1]);
            const rvz = (this.pos[j3 + 2] - this.prevPos[j3 + 2]) - (this.pos[i3 + 2] - this.prevPos[i3 + 2]);
            const rvn = rvx * nx + rvy * ny + rvz * nz;
            const tx = rvx - rvn * nx;
            const ty = rvy - rvn * ny;
            const tz = rvz - rvn * nz;
            const tLen = Math.hypot(tx, ty, tz);
            if (tLen > 1e-9) {
              const maxSlip = selfFriction * pen;
              const dampScale = tLen <= maxSlip ? 1 : maxSlip / tLen;
              const fCorr = dampScale / wSum;
              if (wi > 0) {
                this.pos[i3] += tx * fCorr * wi;
                this.pos[i3 + 1] += ty * fCorr * wi;
                this.pos[i3 + 2] += tz * fCorr * wi;
              }
              if (wj > 0) {
                this.pos[j3] -= tx * fCorr * wj;
                this.pos[j3 + 1] -= ty * fCorr * wj;
                this.pos[j3 + 2] -= tz * fCorr * wj;
              }
            }
          }
        }
      }

      // 6a. Segment midpoint contact projection (run on BVH refresh substeps to eliminate chord sag).
      const refreshBvh = sub === 0 || sub === Math.floor(substeps / 2);
      if (refreshBvh) {
        for (let i = 0; i + 1 < n; i++) {
          const w0 = this.invMass[i];
          const w1 = this.invMass[i + 1];
          const wSum = w0 + w1;
          if (wSum === 0) continue;

          const a = i * 3;
          const b = (i + 1) * 3;
          const mx = 0.5 * (this.pos[a] + this.pos[b]);
          const my = 0.5 * (this.pos[a + 1] + this.pos[b + 1]);
          const mz = 0.5 * (this.pos[a + 2] + this.pos[b + 2]);

          if (!this.collider.query(mx, my, mz, radius, 0, this.hit)) continue;
          const pen = -this.hit.distance;
          const localMaxIndent = this.hit.maxIndent ?? maxIndent;
          const localCompliance = skinCompliance * (this.hit.softness ?? 1);
          const minPush = Math.max(0, pen - localMaxIndent);
          const wAvg = 0.5 * wSum;
          const compliantPush = localCompliance > 0 ? pen / (1 + localCompliance / (wAvg * dtSubSq)) : pen;
          const push = Math.max(minPush, compliantPush);
          // Each endpoint's share of this projection is push/wSum in lambda units.
          this.lambdaStep[i] += push / wSum;
          this.lambdaStep[i + 1] += push / wSum;
          this.lambdaSub[i] += push / wSum;
          this.lambdaSub[i + 1] += push / wSum;

          const s0 = w0 / wSum;
          const s1 = w1 / wSum;
          if (w0 > 0) {
            this.pos[a] += this.hit.nx * push * s0;
            this.pos[a + 1] += this.hit.ny * push * s0;
            this.pos[a + 2] += this.hit.nz * push * s0;
          }
          if (w1 > 0) {
            this.pos[b] += this.hit.nx * push * s1;
            this.pos[b + 1] += this.hit.ny * push * s1;
            this.pos[b + 2] += this.hit.nz * push * s1;
          }
        }
      }

      // 6b. Particle body surface contact projection + Coulomb friction (cached tangent plane between BVH refreshes).
      this.depths.fill(0);
      for (let i = 0; i < n; i++) {
        const w = this.invMass[i];
        if (w === 0) continue;
        const idx = i * 3;
        const px = this.pos[idx];
        const py = this.pos[idx + 1];
        const pz = this.pos[idx + 2];

        let dist: number;
        let nx: number;
        let ny: number;
        let nz: number;
        let vx: number;
        let vy: number;
        let vz: number;
        let softness: number;
        let partMaxInd: number;

        if (refreshBvh) {
          if (this.collider.query(px, py, pz, radius, 0.008, this.hit)) {
            this.cActive[i] = 1;
            // Reconstruct surface-plus-radius plane point: p - n * hit.distance
            this.cPx[i] = px - this.hit.nx * this.hit.distance;
            this.cPy[i] = py - this.hit.ny * this.hit.distance;
            this.cPz[i] = pz - this.hit.nz * this.hit.distance;
            this.cNx[i] = this.hit.nx;
            this.cNy[i] = this.hit.ny;
            this.cNz[i] = this.hit.nz;
            this.cVx[i] = this.hit.vx;
            this.cVy[i] = this.hit.vy;
            this.cVz[i] = this.hit.vz;
            this.cSoft[i] = this.hit.softness ?? 1;
            this.cMaxInd[i] = this.hit.maxIndent ?? maxIndent;
            if (!this.aActive[i]) {
              this.aActive[i] = 1;
              this.aPx[i] = this.cPx[i];
              this.aPy[i] = this.cPy[i];
              this.aPz[i] = this.cPz[i];
            } else {
              // Keep the anchor glued to the same surface material point: follow
              // the surface displacement at the first refresh of the step, then
              // re-project onto the refreshed plane along its normal.
              if (sub === 0) {
                this.aPx[i] += this.hit.vx;
                this.aPy[i] += this.hit.vy;
                this.aPz[i] += this.hit.vz;
              }
              const ad =
                (this.aPx[i] - this.cPx[i]) * this.hit.nx +
                (this.aPy[i] - this.cPy[i]) * this.hit.ny +
                (this.aPz[i] - this.cPz[i]) * this.hit.nz;
              this.aPx[i] -= this.hit.nx * ad;
              this.aPy[i] -= this.hit.ny * ad;
              this.aPz[i] -= this.hit.nz * ad;
            }
            // Buried deeper than a rope diameter, the mesh's closest point
            // can sit on the far side of the limb and eject the particle
            // *through* it. The capsule core gives an unambiguous radial
            // direction instead; eject along it and drop the stale plane.
            if (this.hasBind && this.hit.distance < -2 * radius && this.ejectDeep(i, px, py, pz)) {
              this.cActive[i] = 0;
              this.aActive[i] = 0;
              continue;
            }
            dist = this.hit.distance;
            nx = this.hit.nx;
            ny = this.hit.ny;
            nz = this.hit.nz;
            vx = this.hit.vx;
            vy = this.hit.vy;
            vz = this.hit.vz;
            softness = this.cSoft[i];
            partMaxInd = this.cMaxInd[i];
          } else {
            this.cActive[i] = 0;
            this.aActive[i] = 0;
            continue;
          }
        } else {
          if (!this.cActive[i]) continue;
          nx = this.cNx[i];
          ny = this.cNy[i];
          nz = this.cNz[i];
          dist = (px - this.cPx[i]) * nx + (py - this.cPy[i]) * ny + (pz - this.cPz[i]) * nz;
          vx = this.cVx[i];
          vy = this.cVy[i];
          vz = this.cVz[i];
          softness = this.cSoft[i];
          partMaxInd = this.cMaxInd[i];
        }

        if (dist >= 0) continue;

        const pen = -dist;
        const localCompliance = skinCompliance * softness;
        const minPush = Math.max(0, pen - partMaxInd);
        const compliantPush =
          localCompliance > 0 ? pen / (1 + localCompliance / (w * dtSubSq)) : pen;
        const push = Math.max(minPush, compliantPush);
        this.lambdaStep[i] += push / w;
        this.lambdaSub[i] += push / w;

        const afterX = px + nx * push;
        const afterY = py + ny * push;
        const afterZ = pz + nz * push;
        const indent = Math.max(0, pen - push);
        this.depths[i] = indent;

        const sustainedNormal =
          localCompliance > 0 ? (indent * w * dtSubSq) / localCompliance : 0;

        if (this.aActive[i]) {
          // Anchored Coulomb friction (Müller et al. 2020): while the tangential
          // offset from the persistent contact anchor fits in the budget
          // mu * this substep's accumulated normal lambda (converted to a
          // positional correction via w), the contact sticks and the offset is
          // cancelled. The anchor persistence is what removes the old
          // per-substep creep: tangential load now has to defeat the full
          // offset, not just one substep's motion. Past the budget the contact
          // switches to dynamic friction: up to `budget` of this substep's
          // incremental tangential motion is opposed, and the anchor re-forms
          // at the slipped position.
          const ox = afterX - this.aPx[i];
          const oy = afterY - this.aPy[i];
          const oz = afterZ - this.aPz[i];
          const on = ox * nx + oy * ny + oz * nz;
          const tx = ox - on * nx;
          const ty = oy - on * ny;
          const tz = oz - on * nz;
          const tLen = Math.hypot(tx, ty, tz);
          const budget = friction * (this.lambdaSub[i] + this.lambdaPrev[i] / substeps) * w;
          if (tLen > 1e-9 && budget > 0 && tLen <= budget) {
            this.pos[idx] = afterX - tx;
            this.pos[idx + 1] = afterY - ty;
            this.pos[idx + 2] = afterZ - tz;
          } else if (budget > 0) {
            const sx = vx / substeps;
            const sy = vy / substeps;
            const sz = vz / substeps;
            const rx = afterX - this.prevPos[idx] - sx;
            const ry = afterY - this.prevPos[idx + 1] - sy;
            const rz = afterZ - this.prevPos[idx + 2] - sz;
            const rn = rx * nx + ry * ny + rz * nz;
            const dx = rx - rn * nx;
            const dy = ry - rn * ny;
            const dz = rz - rn * nz;
            const dLen = Math.hypot(dx, dy, dz);
            let fx = afterX;
            let fy = afterY;
            let fz = afterZ;
            if (dLen > 1e-9) {
              const s = Math.min(1, budget / dLen);
              fx -= dx * s;
              fy -= dy * s;
              fz -= dz * s;
            }
            this.pos[idx] = fx;
            this.pos[idx + 1] = fy;
            this.pos[idx + 2] = fz;
            // Re-anchor at the slipped position (projected onto the plane).
            const ad = (fx - this.cPx[i]) * nx + (fy - this.cPy[i]) * ny + (fz - this.cPz[i]) * nz;
            this.aPx[i] = fx - nx * ad;
            this.aPy[i] = fy - ny * ad;
            this.aPz[i] = fz - nz * ad;
          } else {
            this.pos[idx] = afterX;
            this.pos[idx + 1] = afterY;
            this.pos[idx + 2] = afterZ;
          }
        } else {
          // No anchor yet (contact appeared on a cached plane): incremental
          // per-substep friction against the moving surface.
          const normalImpulse = Math.max(push, sustainedNormal);
          const sx = vx / substeps;
          const sy = vy / substeps;
          const sz = vz / substeps;
          const rx = afterX - this.prevPos[idx] - sx;
          const ry = afterY - this.prevPos[idx + 1] - sy;
          const rz = afterZ - this.prevPos[idx + 2] - sz;

          const rn = rx * nx + ry * ny + rz * nz;
          const tx = rx - rn * nx;
          const ty = ry - rn * ny;
          const tz = rz - rn * nz;
          const tLen = Math.hypot(tx, ty, tz);

          const maxStatic = friction * normalImpulse;
          if (tLen > 1e-9 && maxStatic > 0) {
            const scale = tLen <= maxStatic ? 1 : maxStatic / tLen;
            this.pos[idx] = afterX - tx * scale;
            this.pos[idx + 1] = afterY - ty * scale;
            this.pos[idx + 2] = afterZ - tz * scale;
          } else {
            this.pos[idx] = afterX;
            this.pos[idx + 1] = afterY;
            this.pos[idx + 2] = afterZ;
          }
        }
      }

      // 6c. Structural bind anchors: XPBD tether to the bound spot in the
      // part's local frame, with a deadzone of free play. This is what makes
      // a wrap a binding rather than a loose ring balanced on friction: the
      // limb can move arbitrarily and the wrap's particles keep their place
      // on it, while a few millimetres of give remain for settling.
      if (this.hasBind) {
        const alphaBind = bindCompliance / dtSubSq;
        for (let i = 0; i < n; i++) {
          if (this.bPart[i] < 0) continue;
          const w = this.invMass[i];
          if (w === 0) continue;
          const idx = i * 3;
          const dx = this.pos[idx] - this.bTarget[idx];
          const dy = this.pos[idx + 1] - this.bTarget[idx + 1];
          const dz = this.pos[idx + 2] - this.bTarget[idx + 2];
          const dist = Math.hypot(dx, dy, dz);
          if (dist <= bindDeadzone) continue;
          const corr = ((dist - bindDeadzone) / dist) * (w / (w + alphaBind));
          this.pos[idx] -= dx * corr;
          this.pos[idx + 1] -= dy * corr;
          this.pos[idx + 2] -= dz * corr;
        }
      }

      // 6c2. Knot forming guide (cinch window only): tether core
      // particles to their authored tight spots so the template forms
      // instead of unrolling; the guide releases when the cinch ends.
      if (this.kGuideActive && this.knotMeta) {
        const alphaGuide = 1e-6 / dtSubSq;
        for (let i = this.knotMeta.coreStart; i <= this.knotMeta.coreEnd; i++) {
          const w = this.invMass[i];
          if (w === 0) continue;
          const idx = i * 3;
          const corr = w / (w + alphaGuide);
          this.pos[idx] -= (this.pos[idx] - this.kGuide[idx]) * corr;
          this.pos[idx + 1] -= (this.pos[idx + 1] - this.kGuide[idx + 1]) * corr;
          this.pos[idx + 2] -= (this.pos[idx + 2] - this.kGuide[idx + 2]) * corr;
        }
      }

      // 6d. Template-knot persistent pairs — solved after everything else
      // so they get the last word inside the core (a body-contact push
      // must not silently shove a strand through its crossing).
      if (this.knotMeta) this.solveKnotPairs();

      // 6e. Post-guide settle clamp: in the window after the forming
      // guide releases, limit each core particle to 0.3mm of travel per
      // substep (<=3mm per step) so the core crawls to its free
      // equilibrium instead of snapping there in one step. Gated on
      // bind anchors: the clamp is an app-side dressing aid like the
      // anchors themselves. With anchors off (the poe:knots fixture)
      // the core's ballistic seating is the knot's intrinsic mechanics
      // and must not be rate-limited — suppressing it there cost
      // 0.4mm -> 14.5mm of wrap loosening under extraction.
      if (this.knotSettle > 0 && this.knotMeta && this.hasBind) {
        const maxD = 0.0003;
        for (let i = this.knotMeta.coreStart; i <= this.knotMeta.coreEnd; i++) {
          if (this.invMass[i] === 0) continue;
          const idx = i * 3;
          const dx = this.pos[idx] - this.kGuide[idx];
          const dy = this.pos[idx + 1] - this.kGuide[idx + 1];
          const dz = this.pos[idx + 2] - this.kGuide[idx + 2];
          const d = Math.hypot(dx, dy, dz);
          if (d > maxD) {
            const k = maxD / d;
            this.pos[idx] = this.kGuide[idx] + dx * k;
            this.pos[idx + 1] = this.kGuide[idx + 1] + dy * k;
            this.pos[idx + 2] = this.kGuide[idx + 2] + dz * k;
          }
        }
      }

      // 7. Derive velocities for next substep.
      const invDt = 1 / dtSub;
      for (let i = 0; i < n; i++) {
        if (this.invMass[i] === 0) continue;
        const idx = i * 3;
        this.vel[idx] = (this.pos[idx] - this.prevPos[idx]) * invDt * stepDamping;
        this.vel[idx + 1] = (this.pos[idx + 1] - this.prevPos[idx + 1]) * invDt * stepDamping;
        this.vel[idx + 2] = (this.pos[idx + 2] - this.prevPos[idx + 2]) * invDt * stepDamping;
      }
    }

    // Update per-edge strain for tension visualization.
    for (let i = 0; i + 1 < n; i++) {
      const a = i * 3;
      const b = (i + 1) * 3;
      const len = Math.hypot(
        this.pos[b] - this.pos[a],
        this.pos[b + 1] - this.pos[a + 1],
        this.pos[b + 2] - this.pos[a + 2],
      );
      const rest = this.restLen[i];
      this.tensions[i] = rest > 1e-9 ? Math.max(0, (len - rest) / rest) : 0;
    }

    this.lambdaPrev.set(this.lambdaStep);

    // Contact force / pressure for the completed step. XPBD constraint force is
    // lambda / h^2 with h the substep dt; lambdaPrev sums the per-substep
    // lambdas, so the mean force is (lambdaPrev / substeps) / dtSub^2
    // = lambdaPrev * substeps / dt^2. Pressure divides by the particle's patch
    // area: its share of rope length x the rope diameter as contact width.
    // Cross-check: for a rope under tension T on a cylinder of radius R this
    // reduces to the Laplace law P = T / (R * width). See tools/pressure.ts.
    {
      const forceScale = substeps / (dt * dt);
      const width = 2 * this.options.radius;
      const n = this.particleCount;
      for (let i = 0; i < n; i++) {
        const force = this.lambdaPrev[i] * forceScale;
        this.contactForce[i] = force;
        const left = i > 0 ? this.restLen[i - 1] : 0;
        const right = i < n - 1 ? this.restLen[i] : 0;
        const segLen = left > 0 && right > 0 ? 0.5 * (left + right) : left + right;
        const area = segLen * width;
        this.pressures[i] = area > 1e-12 ? force / area : 0;
      }
      for (let i = 0; i + 1 < n; i++) {
        this.edgePress[i] = 0.5 * (this.pressures[i] + this.pressures[i + 1]);
      }
    }

    this.collider.endStep();
  }

  /**
   * Eject a deeply buried particle along the radial direction of the body
   * capsule whose core it is inside (deepest core penetration wins). Capsule
   * axes stay meaningful where the mesh's closest point does not. Returns
   * false when the particle is inside no capsule core.
   */
  private ejectDeep(i: number, px: number, py: number, pz: number): boolean {
    let bestPen = 0;
    let bx = 0;
    let by = 0;
    let bz = 0;
    let found = false;
    for (const part of this.bindParts) {
      const e = part.matrix.elements;
      let ax = e[4];
      let ay = e[5];
      let az = e[6];
      const al = Math.hypot(ax, ay, az) || 1;
      ax /= al;
      ay /= al;
      az /= al;
      const rx = px - e[12];
      const ry = py - e[13];
      const rz = pz - e[14];
      let t = (rx * ax + ry * ay + rz * az) / part.length;
      t = Math.max(0, Math.min(1, t));
      const cx = e[12] + ax * t * part.length;
      const cy = e[13] + ay * t * part.length;
      const cz = e[14] + az * t * part.length;
      const dx = px - cx;
      const dy = py - cy;
      const dz = pz - cz;
      const axisDist = Math.hypot(dx, dy, dz);
      if (axisDist < 1e-6) continue;
      const rAt = radiusAt(part, t);
      const pen = rAt - axisDist;
      if (pen > bestPen) {
        bestPen = pen;
        const s = (rAt + this.radius) / axisDist;
        bx = cx + dx * s;
        by = cy + dy * s;
        bz = cz + dz * s;
        found = true;
      }
    }
    if (!found) return false;
    const idx = i * 3;
    this.pos[idx] = bx;
    this.pos[idx + 1] = by;
    this.pos[idx + 2] = bz;
    return true;
  }

  /** Backward-compatible alias for `step()`. */
  update(dt = 1 / 60): void {
    this.step(dt);
  }

  positions(): Float32Array {
    return this.pos;
  }

  invMasses(): Float32Array {
    return this.invMass;
  }

  contactDepths(): Float32Array {
    return this.depths;
  }

  edgeTensions(): Float32Array {
    return this.tensions;
  }

  /** Per-particle normal contact force (N) from the last completed step. */
  contactForces(): Float32Array {
    return this.contactForce;
  }

  /** Per-particle contact pressure (Pa) from the last completed step. */
  contactPressures(): Float32Array {
    return this.pressures;
  }

  /**
   * Contact-pressure samples for the historical PressureMap: one entry per
   * particle currently pressing, located in its bind part's local frame
   * (t = axial fraction, theta = angle) from its CURRENT world position.
   * Particles without a bind part (spans, bridges) are skipped.
   */
  pressureSamples(): { part: string; t: number; theta: number; pressurePa: number }[] {
    const out: { part: string; t: number; theta: number; pressurePa: number }[] = [];
    const inv = new THREE.Matrix4();
    const v = new THREE.Vector3();
    for (let i = 0; i < this.particleCount; i++) {
      const p = this.pressures[i];
      if (!(p > 0)) continue;
      const bi = this.bPart[i];
      if (bi < 0) continue;
      const part = this.bindParts[bi];
      v.set(this.pos[i * 3], this.pos[i * 3 + 1], this.pos[i * 3 + 2]).applyMatrix4(inv.copy(part.matrix).invert());
      out.push({
        part: part.name,
        t: THREE.MathUtils.clamp(v.y / part.length, 0, 1),
        theta: Math.atan2(v.z, v.x),
        pressurePa: p,
      });
    }
    return out;
  }

  /** Per-edge contact pressure (Pa), averaged from endpoint particles. */
  edgePressures(): Float32Array {
    return this.edgePress;
  }

  /** Peak per-particle contact pressure (Pa) from the last completed step. */
  peakPressure(): number {
    let peak = 0;
    for (let i = 0; i < this.pressures.length; i++) {
      if (this.pressures[i] > peak) peak = this.pressures[i];
    }
    return peak;
  }

  maxStretch(): number {
    let maxRatio = 0;
    for (let i = 0; i < this.tensions.length; i++) {
      if (this.tensions[i] > maxRatio) maxRatio = this.tensions[i];
    }
    return maxRatio;
  }

  restLength(edgeIndex: number): number {
    return this.restLen[edgeIndex];
  }

  isPinned(particleIndex: number): boolean {
    return this.invMass[particleIndex] === 0;
  }

  /** Sets a persistent external force (N) on one particle, applied every step until cleared. No-op on pinned particles. */
  /**
   * Persistent authored pairs inside a template-knot core. Normal:
   * non-penetration at one rope diameter. Tangential: Coulomb friction
   * while unlatched; once a pair has stuck under load for a sustained
   * run of substeps it LATCHES — its tangential offset is frozen as a
   * constraint, not a per-substep friction budget (plain XPBD friction
   * creeps loose under constant load; the latch is what makes a knot a
   * knot). A latched locking pair releases only when the tangential
   * deviation exceeds a budget priced by the whole locking region's
   * capstan factor, mu_eff = mu * e^(mu * sum phi_locking) (capped x6) —
   * the localized tension drop real knots exhibit across the collar.
   */
  private solveKnotPairs(): void {
    const { pos, prevPos, invMass, radius } = this;
    const meta = this.knotMeta!;
    const mu = this.options.knotFriction;
    const muEffLock = mu * Math.min(6, Math.exp(mu * meta.lockingPhi));
    const rest = radius * 2;
    const count = this.kA.length;
    for (let p = 0; p < count; p++) {
      const a = this.kA[p];
      const b = this.kB[p];
      const wa = invMass[a];
      const wb = invMass[b];
      const wSum = wa + wb;
      if (wSum === 0) continue;
      const ai = a * 3;
      const bi = b * 3;
      let dx = pos[bi] - pos[ai];
      let dy = pos[bi + 1] - pos[ai + 1];
      let dz = pos[bi + 2] - pos[ai + 2];
      let dist = Math.hypot(dx, dy, dz);
      if (dist < 1e-9) continue;
      // Two-sided within a slack band: a dressed knot's crossings are
      // kept IN contact by the surrounding structure (neighbouring
      // strands, the surface, tail tension), which a bare pair cannot
      // see — so beyond rest + slack the pair also pulls together.
      // Without this the core is held by nothing once the forming guide
      // releases, and the loops open instead of locking.
      let pen = 0;
      if (dist > rest + 0.02) {
        // Pair separated far beyond contact: the crossing has been
        // dragged apart — disengaged. Count it as a slip if it was
        // latched, and never yank distant particles together.
        if (this.kLatched[p] === 1) {
          this.kLatched[p] = 0;
          this.knotSlipEvents++;
        }
        this.kStick[p] = 0;
        continue;
      }
      if (dist !== rest) {
        // Two-sided AT rest distance: a dressed crossing sits at one
        // diameter, held in contact by the surrounding structure.
        pen = dist < rest ? rest - dist : 0.002;
        const corr = ((dist - rest) / dist) * (dist < rest ? 0.9 : 0.5);
        pos[ai] += dx * corr * (wa / wSum);
        pos[ai + 1] += dy * corr * (wa / wSum);
        pos[ai + 2] += dz * corr * (wa / wSum);
        pos[bi] -= dx * corr * (wb / wSum);
        pos[bi + 1] -= dy * corr * (wb / wSum);
        pos[bi + 2] -= dz * corr * (wb / wSum);
        // Peak-hold estimate of the pair's sustained engagement depth —
        // the normal-load proxy for the latch release budget.
        this.kLambda[p] = Math.max(this.kLambda[p] * 0.95, pen);
        dx = pos[bi] - pos[ai];
        dy = pos[bi + 1] - pos[ai + 1];
        dz = pos[bi + 2] - pos[ai + 2];
        dist = Math.hypot(dx, dy, dz);
        if (dist < 1e-9) continue;
      }
      const nx = dx / dist;
      const ny = dy / dist;
      const nz = dz / dist;
      // Tangential offset of b relative to a (component ⊥ pair axis).
      const dn = dx * nx + dy * ny + dz * nz;
      const ox = dx - dn * nx;
      const oy = dy - dn * ny;
      const oz = dz - dn * nz;

      if (this.kLatched[p] === 1) {
        const dvx = ox - this.kAnchor[p * 3];
        const dvy = oy - this.kAnchor[p * 3 + 1];
        const dvz = oz - this.kAnchor[p * 3 + 2];
        const dev = Math.hypot(dvx, dvy, dvz);
        const muEff = this.kLock[p] === 1 ? muEffLock : mu;
        const budget = 0.002 + muEff * this.kLambda[p];
        if (dev <= budget) {
          pos[ai] += dvx * (wa / wSum);
          pos[ai + 1] += dvy * (wa / wSum);
          pos[ai + 2] += dvz * (wa / wSum);
          pos[bi] -= dvx * (wb / wSum);
          pos[bi + 1] -= dvy * (wb / wSum);
          pos[bi + 2] -= dvz * (wb / wSum);
        } else {
          this.kLatched[p] = 0;
          this.kStick[p] = 0;
          this.kSlip[p] += Math.min(0.05, dev - budget);
          this.knotSlipEvents++;
        }
        continue;
      }

      // Unlatched: Coulomb friction on this substep's relative motion.
      const rvx = pos[bi] - prevPos[bi] - (pos[ai] - prevPos[ai]);
      const rvy = pos[bi + 1] - prevPos[bi + 1] - (pos[ai + 1] - prevPos[ai + 1]);
      const rvz = pos[bi + 2] - prevPos[bi + 2] - (pos[ai + 2] - prevPos[ai + 2]);
      const rvn = rvx * nx + rvy * ny + rvz * nz;
      const tx = rvx - rvn * nx;
      const ty = rvy - rvn * ny;
      const tz = rvz - rvn * nz;
      const tLen = Math.hypot(tx, ty, tz);
      if (tLen > 1e-9 && pen > 0) {
        const maxSlip = mu * pen;
        const dampScale = tLen <= maxSlip ? 1 : maxSlip / tLen;
        const fCorr = dampScale / wSum;
        pos[ai] += tx * fCorr * wa;
        pos[ai + 1] += ty * fCorr * wa;
        pos[ai + 2] += tz * fCorr * wa;
        pos[bi] -= tx * fCorr * wb;
        pos[bi + 1] -= ty * fCorr * wb;
        pos[bi + 2] -= tz * fCorr * wb;
        if (dampScale >= 1) {
          this.kStick[p]++;
          if (this.kStick[p] >= 24) {
            this.kLatched[p] = 1;
            this.kAnchor[p * 3] = ox;
            this.kAnchor[p * 3 + 1] = oy;
            this.kAnchor[p * 3 + 2] = oz;
          }
        } else {
          this.kStick[p] = 0;
          this.kSlip[p] += tLen - maxSlip;
        }
      } else {
        this.kStick[p] = 0;
      }
    }
  }

  /**
   * Knot state for the validator: 'locked' when every locking pair is
   * latched, 'slipping' when a latch released during the last step,
   * otherwise 'friction-held' (structure present, held by friction only).
   */
  knotReport(): {
    kind: string;
    pairs: number;
    lockingPairs: number;
    latchedLocking: number;
    maxSlipMm: number;
    coreStart: number;
    coreEnd: number;
    state: 'locked' | 'friction-held' | 'slipping';
    /** Static topology class for double-half finishes (square vs granny). */
    topology: 'square' | 'granny' | null;
  } | null {
    const meta = this.knotMeta;
    if (!meta) return null;
    let lockingPairs = 0;
    let latchedLocking = 0;
    let maxSlip = 0;
    for (let p = 0; p < this.kA.length; p++) {
      if (this.kLock[p] === 1) {
        lockingPairs++;
        if (this.kLatched[p] === 1) latchedLocking++;
      }
      if (this.kSlip[p] > maxSlip) maxSlip = this.kSlip[p];
    }
    const state =
      this.knotSlipEvents > 0
        ? 'slipping'
        : lockingPairs > 0 && latchedLocking === lockingPairs
          ? 'locked'
          : 'friction-held';
    return {
      kind: meta.kind,
      pairs: this.kA.length,
      lockingPairs,
      latchedLocking,
      maxSlipMm: Math.round(maxSlip * 10000) / 10,
      coreStart: meta.coreStart,
      coreEnd: meta.coreEnd,
      state,
      topology:
        meta.halfChirality.length === 2
          ? meta.halfChirality[0] === meta.halfChirality[1]
            ? 'granny'
            : 'square'
          : null,
    };
  }

  setParticleForce(index: number, fx: number, fy: number, fz: number): void {
    const idx = index * 3;
    this.forces[idx] = fx;
    this.forces[idx + 1] = fy;
    this.forces[idx + 2] = fz;
  }

  clearParticleForces(): void {
    this.forces.fill(0);
  }

  setFriction(friction: number): void {
    this.options.friction = friction;
  }

  setSkinCompliance(compliance: number): void {
    this.options.skinCompliance = compliance;
  }

  /** Scales all rest lengths relative to the initial tight path (e.g. 0.90 = tighter, 1.05 = looser). */
  setTightness(scale: number): void {
    this.targetTightness = scale;
    if (this.cinchElapsed >= this.options.cinchDuration) {
      this.applyTightnessScale(scale);
    }
  }

  private applyTightnessScale(scale: number): void {
    this.currentTightness = scale;
    for (let i = 0; i < this.restLen.length; i++) this.restLen[i] = this.baseRestLen[i] * scale;
    for (let i = 0; i < this.bendRestLen.length; i++) this.bendRestLen[i] = this.baseBendRestLen[i] * scale;
  }

  dispose(): void {
    // Pure-TS buffers; nothing to unregister from an external physics world.
  }

  private solveDistance(
    i0: number,
    i1: number,
    rest: number,
    alphaTilde: number,
    lambdas: Float32Array,
    lambdaIndex: number,
  ): void {
    const w0 = this.invMass[i0];
    const w1 = this.invMass[i1];
    const wSum = w0 + w1;
    if (wSum === 0) return;

    const a = i0 * 3;
    const b = i1 * 3;
    const dx = this.pos[b] - this.pos[a];
    const dy = this.pos[b + 1] - this.pos[a + 1];
    const dz = this.pos[b + 2] - this.pos[a + 2];
    const len = Math.hypot(dx, dy, dz);
    if (len < 1e-9) return;

    const c = len - rest;
    const dLambda = (-c - alphaTilde * lambdas[lambdaIndex]) / (wSum + alphaTilde);
    lambdas[lambdaIndex] += dLambda;

    const scale = dLambda / len;
    if (w0 > 0) {
      this.pos[a] -= dx * scale * w0;
      this.pos[a + 1] -= dy * scale * w0;
      this.pos[a + 2] -= dz * scale * w0;
    }
    if (w1 > 0) {
      this.pos[b] += dx * scale * w1;
      this.pos[b + 1] += dy * scale * w1;
      this.pos[b + 2] += dz * scale * w1;
    }
  }
}
