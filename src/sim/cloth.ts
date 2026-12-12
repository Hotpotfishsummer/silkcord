import * as THREE from 'three';
import { radiusAt, type BodyPart } from '../body/types';
import type { BodyCollider, ContactHit } from './collider';
import type { RenderSurface, RenderSurfaceHit } from './renderSurface';

export type ClothPreset = 'none' | 'corset_band' | 'skirt_wrap' | 'stockings';

export interface ClothOptions {
  preset: Exclude<ClothPreset, 'none'>;
  /** Stockings only: yarn denier (20 sheer .. 120 opaque/tight). Bundles the fabric parameters. */
  denier?: number;
  /**
   * Tether each vertex to the body-part-local spot it was generated at
   * (the rope solver's bind-anchor idea, applied to cloth). This is the
   * targeted constraint that keeps tight garments from migrating along
   * tapered limbs or shedding at flexing joints. Default: on for stockings.
   */
  bindAnchors?: boolean;
  bindCompliance?: number;
  bindDeadzone?: number;
  /**
   * calmPose pre-drape (Filament): the constructor simulates this many steps
   * so the garment spawns at equilibrium, and caches the draped shape in
   * part-local frames. While the garment is quiet (mean speed below
   * `calmSpeed`), positions blend back toward that shape by `calmBlend`
   * per step, killing residual drift/jitter without touching live motion.
   * Set calmSteps 0 to disable.
   */
  calmSteps?: number;
  calmBlend?: number;
  calmSpeed?: number;
  /**
   * Snapshot of the RENDERED body surface (which can bulge beyond the
   * collision mesh — e.g. the Phong-subdivided skin in vrm_soft mode).
   * Tight (conform) pieces are lifted onto this surface at generation,
   * and the lift is kept as a per-vertex contact clearance so the
   * rendered skin never swallows the garment.
   */
  renderSurface?: RenderSurface;
  thickness?: number;
  stretchCompliance?: number;
  bendCompliance?: number;
  friction?: number;
  substeps?: number;
  /** Kinematic carry by anchor-part motion (default on; see step()). */
  kinematicCarry?: boolean;
  iterations?: number;
  damping?: number;
  gravity?: number;
}

/** A bundled fabric parameter set (Filament-style: one material knob, many coupled values). */
export interface FabricSpec {
  stretchCompliance: number;
  bendCompliance: number;
  friction: number;
  thickness: number;
  /** Edge rest-length scale at generation (< 1 = snug pre-tension). */
  restScale: number;
}

/**
 * Stocking fabric from denier, following the Filament model: higher denier
 * is denser, thicker and tighter (less compliant, snugger rest scale).
 */
export function stockingFabric(denier: number): FabricSpec {
  const d = THREE.MathUtils.clamp(denier, 5, 200);
  return {
    stretchCompliance: 3.2e-5 * Math.pow(20 / d, 0.55),
    bendCompliance: 3e-2,
    friction: 0.55,
    thickness: 0.0007 + d * 0.000011,
    restScale: 0.99 - d * 0.00018,
  };
}

/**
 * Max dynamic fold-lift shell bonus (m) at full knee flexion, before
 * row/sector weights. See step() pass 3d.
 */
const FOLD_LIFT_MAX = 0.01;

const DEFAULT_CLOTH = {
  thickness: 0.0025,
  stretchCompliance: 1e-5,
  bendCompliance: 2e-2,
  friction: 0.65,
  // Substeps/iterations stay 8x3: reducing either measurably breaks
  // coverage/recovery gates (medial 474/326 -> up to 3420px at 4-6
  // substeps; calmPose/stockings-vrm fail at 2 iterations). The
  // 2026-12-10 perf work instead cut BVH query cadence/count
  // (4731 -> ~2300 queries/step in slew) and solver-loop overhead;
  // see tools/cloth-perf.ts.
  substeps: 8,
  iterations: 3,
  damping: 0.9,
  gravity: -9.81,
};

/**
 * Pure-TS XPBD triangular cloth solver sharing `BodyCollider` with the rope solver
 * and supporting bidirectional rope-cloth coupling.
 */
export class Cloth {
  readonly vertexCount: number;
  readonly thickness: number;
  readonly pos: Float32Array;
  readonly prevPos: Float32Array;
  readonly vel: Float32Array;
  readonly invMass: Float32Array;
  readonly norm: Float32Array;
  readonly indices: Uint32Array;
  readonly uvs: Float32Array;
  /** Per-vertex mean structural strain (edge length / rest length − 1); see computeStrain(). */
  readonly strain: Float32Array;
  /**
   * Per-vertex accumulated garment damage (0 = intact, ~0.3 = visible
   * runs/thinning, >=1 = torn through). Driven by rope contact in
   * coupling.ts and by over-threshold strain; rendered by the cloth
   * shader. Phase 1 of the hybrid tearing route: the field + rendering
   * first, structural edge breaking later. Rates are readability-tuned
   * relative indicators, not measured fabric lifetimes.
   */
  readonly damage: Float32Array;
  /** Tear resistance divisor: stockings scale with denier, woven garments are tough. */
  readonly damageResistance: number;
  private readonly strainCount: Int32Array;
  /** Per-vertex smoothed velocity (EMA of the velocity VECTOR) for the calm gate. */
  private readonly calmVel: Float32Array;
  /** Per-vertex extra contact clearance (m) lifting the vertex above the rendered surface. */
  private readonly clearance: Float32Array;
  /** Per-vertex flag: anchor released this substep due to extreme local stretch. */
  private readonly anchorRelease: Uint8Array;
  /** Per-vertex fold-lift weight (stocking knee band; 0 elsewhere). */
  private readonly foldWeight: Float32Array;
  private readonly hasFoldWeights: boolean;
  /** Per-vertex popliteal anchor/calm release weight (back-centre transition rows). */
  private readonly foldRelease: Float32Array;
  /** Per-vertex posterior facet-interior contact weight (calf band). */
  private readonly facetWeight: Float32Array;
  /** Triangle indices needing facet-interior contact (see step pass 3e). */
  private triFacet: Int32Array = new Int32Array(0);
  /** Per-vertex fold pair index (joint whose flexion activates the lift). */
  private readonly foldPair: Int8Array;
  private readonly foldParts: [BodyPart, BodyPart][] = [];
  private readonly foldActivation: Float32Array;
  private readonly rsHit: RenderSurfaceHit = { distance: 0, nx: 0, ny: 1, nz: 0 };

  private readonly collider: BodyCollider;
  private readonly options: typeof DEFAULT_CLOTH;

  private readonly edgeA: Int32Array;
  private readonly edgeB: Int32Array;
  private readonly edgeRest: Float32Array;
  private readonly lambdaStretch: Float32Array;
  /** Per-triangle longest edge length at generation (for stretched-triangle contact). */
  private readonly triRestMax: Float32Array;

  // Bending constraints across opposite vertices of adjacent triangles (i0, i1)
  private readonly bendA: Int32Array;
  private readonly bendB: Int32Array;
  private readonly bendRest: Float32Array;
  private readonly lambdaBend: Float32Array;

  private readonly anchorPart: Int32Array;
  private readonly anchorLocal: Float32Array;
  /** Anchor home targets in world space, recomputed once per step. */
  private readonly anchorTarget: Float32Array;
  private readonly anchorParts: BodyPart[] = [];
  private readonly bindCompliance: number;
  private readonly bindDeadzone: number;
  /** Draped equilibrium shape in anchor-part local frames (calmPose). */
  private readonly calmLocal: Float32Array;
  private readonly calmBlend: number;
  private readonly calmSpeed: number;
  private readonly bindEnabled: boolean;
  private calmReady = false;
  /** Monotonic step counter driving rotating contact refresh. */
  private stepCount = 0;
  /** Anchor-part matrices at the previous step (kinematic carry). */
  private prevPartMatrices = new Float32Array(0);
  private readonly kinematicCarry: boolean;
  private readonly carryDelta = new THREE.Matrix4();
  private readonly carryInv = new THREE.Matrix4();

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

  private readonly hit: ContactHit = { distance: 0, nx: 0, ny: 0, nz: 0, vx: 0, vy: 0, vz: 0 };

  constructor(
    collider: BodyCollider,
    parts: readonly BodyPart[],
    opts: ClothOptions,
  ) {
    this.collider = collider;
    const fabric0 = opts.preset === 'stockings' ? stockingFabric(opts.denier ?? 80) : null;
    this.thickness = opts.thickness ?? fabric0?.thickness ?? DEFAULT_CLOTH.thickness;
    this.options = {
      thickness: this.thickness,
      stretchCompliance: opts.stretchCompliance ?? fabric0?.stretchCompliance ?? DEFAULT_CLOTH.stretchCompliance,
      bendCompliance: opts.bendCompliance ?? fabric0?.bendCompliance ?? DEFAULT_CLOTH.bendCompliance,
      friction: opts.friction ?? fabric0?.friction ?? DEFAULT_CLOTH.friction,
      substeps: opts.substeps ?? DEFAULT_CLOTH.substeps,
      iterations: opts.iterations ?? DEFAULT_CLOTH.iterations,
      damping: opts.damping ?? DEFAULT_CLOTH.damping,
      gravity: opts.gravity ?? DEFAULT_CLOTH.gravity,
    };

    // Garment pieces: each piece is a closed-ring grid over body-part
    // surfaces. Torso presets produce one piece; stockings produce one
    // knit tube per leg (thigh + shin chain), like Filament's stockings.
    interface GarmentPiece {
      cols: number;
      rows: number;
      point: (r: number, c: number, out: THREE.Vector3) => void;
      restScale: (rowA: number) => number;
      /** The body part a grid row was generated against (bind-anchor owner). */
      partAt: (r: number) => BodyPart;
      /**
       * Tight garments (stockings): conform every generated vertex onto
       * the real body surface (surface + clearance along the hit normal),
       * pulling IN as well as pushing out. The capsule the ring is
       * generated on overestimates the real limb by several mm, and the
       * push-out-only snap can never close that gap — the garment hangs
       * loose. Loose pieces (skirt) keep the push-out-only snap.
       */
      conform?: boolean;
      /**
       * Extra facet allowance (m) for a grid row, on top of the base
       * FACET_ALLOWANCE. Stockings add a bump at the thigh->shin
       * transition row, whose triangles straddle the knee kink.
       */
      allowanceAt?: (r: number) => number;
      /** Dynamic fold-lift weight for a grid row (see step() pass 3d). */
      foldWeightAt?: (r: number) => number;
      /** Popliteal release weight for a grid row (anchor/calm let go at flexion). */
      foldReleaseAt?: (r: number) => number;
      /** Posterior facet-interior contact weight for a grid row. */
      facetWeightAt?: (r: number) => number;
      /** Joint parts whose relative flexion activates the fold lift. */
      foldParts?: [BodyPart, BodyPart];
    }
    const pieces: GarmentPiece[] = [];
    if (opts.preset === 'stockings') {
      for (const side of ['L', 'R'] as const) {
        const thigh = parts.find((p) => p.name === `thigh${side}`);
        const shin = parts.find((p) => p.name === `shin${side}`);
        if (!thigh || !shin) throw new Error('Stockings require thigh/shin BodyParts');
        const LEG_COLS = 28;
        const LEG_ROWS = 16;
        // Row placement (legacy warp, reproduced as a table): rows
        // spread away from the knee transition (row 9 at shin
        // t=0.26), which keeps transition-edge rest lengths long
        // enough to survive deep flexion without extreme stretch.
        // Denser knee/calf row placements were tried 2026-12-10 and
        // measurably worsened deep-bend penetration (short
        // transition edges stretch several-fold and snap vertices
        // into the fold walls), so coverage of the calf profile is
        // handled by radial conform generation + the facet-interior
        // contact pass instead of row density.
        const ROW_S = [
          0, 0.045, 0.09, 0.135, 0.18, 0.226, 0.281, 0.368, 0.5,
          0.632, 0.719, 0.774, 0.82, 0.865, 0.91, 0.955, 1,
        ];
        const warpS = (u: number) => {
          const x = Math.min(Math.max(u, 0), 1) * LEG_ROWS;
          const i = Math.min(Math.floor(x), LEG_ROWS - 1);
          const f = x - i;
          return ROW_S[i] * (1 - f) + ROW_S[i + 1] * f;
        };
        pieces.push({
          cols: LEG_COLS,
          rows: LEG_ROWS,
          point: (r, c, out) => {
            const s = warpS(r / LEG_ROWS);
            const part = s < 0.5 ? thigh : shin;
            // Thigh-high top band: starts at t=0.16, below the hip crease —
            // starting higher puts the top ring inside the pelvis/torso
            // contact zone where it gets squeezed between the two surfaces.
            // The sections reach t=0.96 / t=0.02 so the last rings hug
            // the joint line from both sides and the patella chord
            // between them stays short at deep flexion.
            const t = s < 0.5 ? 0.16 + (s / 0.5) * 0.8 : 0.02 + ((s - 0.5) / 0.5) * 0.9;
            const ang = (c / LEG_COLS) * Math.PI * 2;
            const rad = radiusAt(part, t);
            out.set(rad * Math.cos(ang), t * part.length, rad * Math.sin(ang)).applyMatrix4(part.matrix);
          },
          restScale: () => fabric0!.restScale,
          partAt: (r) => (warpS(r / LEG_ROWS) < 0.5 ? thigh : shin),
          conform: true,
          // The transition row's triangles straddle the knee kink and
          // dip ~1.2mm deeper than the base allowance covers (measured,
          // tools/facet-clearance.ts); give rows 7-8 a local bump.
          allowanceAt: (r) => 0.0012 * Math.exp(-(((r - 7.5) / 1.3) ** 2)),
          // Knee-fold band (transition row + proximal shin): where the
          // medial silhouette recedes at deep flexion (pass 3d).
          foldWeightAt: (r) => Math.exp(-(((r - 9) / 2.2) ** 2)),
          // Transition rows whose back-centre vertices get pinched
          // between the thigh-back and shin-back walls at flexion.
          foldReleaseAt: (r) => Math.exp(-(((r - 8.5) / 1.2) ** 2)),
          // Shin rows spanning the calf profile curve.
          facetWeightAt: (r) => (r < 8.5 ? 0 : Math.exp(-(((r - 12) / 3.5) ** 2))),
          foldParts: [thigh, shin],
        });
      }
    } else {
      const torso = parts.find((p) => p.name === 'torso');
      if (!torso) throw new Error('Cloth requires torso BodyPart');
      const isCorset = opts.preset === 'corset_band';
      const cols = isCorset ? 36 : 40;
      const rows = isCorset ? 9 : 11;
      const tMin = isCorset ? 0.12 : -0.58;
      const tMax = isCorset ? 0.62 : 0.08;
      pieces.push({
        cols,
        rows,
        point: (r, c, out) => {
          const vr = r / rows;
          const t = tMin + (tMax - tMin) * vr;
          const baseR = radiusAt(torso, THREE.MathUtils.clamp(t, 0, 1));
          // Flared hem for skirt, snug elliptical fit for corset
          const rx = isCorset ? baseR * 1.26 : baseR * (1.35 + (1 - vr) * 0.45);
          const rz = isCorset ? baseR * 0.94 : baseR * (1.0 + (1 - vr) * 0.45);
          out
            .set(rx * Math.cos((c / cols) * Math.PI * 2), t * torso.length, rz * Math.sin((c / cols) * Math.PI * 2))
            .applyMatrix4(torso.matrix);
        },
        restScale: (rowA) => (!isCorset && rowA >= rows - 1 ? 0.94 : 0.985),
        partAt: () => torso,
      });
    }
    const n = pieces.reduce((sum, p) => sum + p.cols * (p.rows + 1), 0);
    this.vertexCount = n;
    this.anchorPart = new Int32Array(n).fill(-1);
    this.anchorLocal = new Float32Array(n * 3);
    this.anchorTarget = new Float32Array(n * 3);
    this.calmLocal = new Float32Array(n * 3);
    this.calmBlend = opts.calmBlend ?? 0.06;
    this.calmSpeed = opts.calmSpeed ?? 0.02;
    this.bindCompliance = opts.bindCompliance ?? 5e-6;
    this.bindDeadzone = opts.bindDeadzone ?? 0.004;
    const useAnchors = opts.bindAnchors ?? (opts.preset === 'stockings');
    this.bindEnabled = useAnchors;
    this.kinematicCarry = opts.kinematicCarry ?? true;

    this.pos = new Float32Array(n * 3);
    this.prevPos = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.invMass = new Float32Array(n).fill(1 / 0.005);
    this.norm = new Float32Array(n * 3);
    this.uvs = new Float32Array(n * 2);
    this.strain = new Float32Array(n);
    this.strainCount = new Int32Array(n);
    this.damage = new Float32Array(n);
    this.damageResistance =
      opts.preset === 'stockings' ? Math.pow((opts.denier ?? 80) / 40, 0.8) : 3;
    this.calmVel = new Float32Array(n * 3);
    this.clearance = new Float32Array(n);
    this.anchorRelease = new Uint8Array(n);
    this.foldWeight = new Float32Array(n);
    this.foldRelease = new Float32Array(n);
    this.facetWeight = new Float32Array(n);
    this.hasFoldWeights = pieces.some((p) => p.foldWeightAt !== undefined);
    this.foldPair = new Int8Array(n).fill(-1);
    for (const p of pieces) if (p.foldParts) this.foldParts.push(p.foldParts);
    this.foldActivation = new Float32Array(this.foldParts.length);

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

    // Generate each piece's grid on its body surface and snap to skin + clearance.
    // NOTE on hit semantics: hit.distance already has the probe radius
    // (thickness) subtracted, so the point's true offset above the surface
    // is hit.distance + thickness. (The pre-conform snap forgot the
    // +thickness and overshot every vertex by one thickness.)
    this.collider.beginStep();
    const v = new THREE.Vector3();
    const clearance = this.thickness + 0.002;
    // Facet allowance for conform garments: vertices can sit exactly on
    // the surface while a coarse cloth triangle's INTERIOR still sags
    // below the body's fine, curved skin facets (worst over the patella,
    // ~5mm at the old 28x16 grid). Conform vertices are generated this
    // much prouder — and keep the same extra as contact clearance — so
    // triangle interiors clear the skin too. Combined with the
    // knee-concentrated row warp in the stockings piece (sagitta over
    // the patella ~2mm), 2.5mm of allowance restores the margin; see
    // tools/facet-clearance.ts.
    const FACET_ALLOWANCE = 0.0025;
    {
      let cursor = 0;
      const invM = new THREE.Matrix4();
      const local = new THREE.Vector3();
      const axisPoint = new THREE.Vector3();
      const radialDir = new THREE.Vector3();
      const probePoint = new THREE.Vector3();
      let pieceIndex = 0;
      for (const piece of pieces) {
        for (let r = 0; r <= piece.rows; r++) {
          for (let c = 0; c < piece.cols; c++) {
            piece.point(r, c, v);
            let renderLift = 0;
            let conformed = false;
            let genNx = 0;
            let genNz = 0;
            let allowance = piece.conform ? FACET_ALLOWANCE : 0;
            if (this.collider.query(v.x, v.y, v.z, this.thickness, 0.06, this.hit)) {
              genNx = this.hit.nx;
              genNz = this.hit.nz;
              if (piece.conform) {
                // Radial conform: find the surface along the ray from
                // the part axis through the generated ring point, NOT
                // by closest-point snap. The capsule axis is eccentric
                // (the shin axis sits ~35mm in front of the calf skin,
                // capsule radius only ~43mm), so posterior ring points
                // are born ~36mm INSIDE the leg, where the closest
                // surface is a medial/lateral wall — closest-point
                // snap teleported the back-centre columns onto the
                // posterior corners and left one long chord across
                // the calf peak, interiors ~12mm under the skin while
                // every vertex read +3.6mm proud (the smooth white
                // calf patches, 2026-12-10). The radial ray preserves
                // each column's angle around the limb; bisect the
                // collider's signed distance along it for the exit
                // crossing. Falls back to the closest-point snap if
                // no bracket is found.
                const part = piece.partAt(r);
                // Radial conform only on the shin, where the axis
                // eccentricity is extreme. On the thigh the ring
                // points sit inside the pelvis/torso volume union,
                // and the radial exit crossing belongs to that
                // neighbouring region, not the thigh surface —
                // closest-point snap is correct there.
                const useRadial =
                  part.name.startsWith('shin') &&
                  (r >= 10 ? this.hit.nz < 0.2 : this.hit.nz < -0.2);
                local.copy(v).applyMatrix4(invM.copy(part.matrix).invert());
                axisPoint.set(0, local.y, 0).applyMatrix4(part.matrix);
                radialDir.subVectors(v, axisPoint);
                const s0 = radialDir.length();
                let radialOk = false;
                if (useRadial && s0 > 1e-6) {
                  radialDir.divideScalar(s0);
                  const signedAt = (s: number): number => {
                    probePoint.copy(axisPoint).addScaledVector(radialDir, s);
                    return this.collider.query(probePoint.x, probePoint.y, probePoint.z, 0, 0.08, this.hit)
                      ? this.hit.distance
                      : 1; // no surface within range = outside
                  };
                  let lo = 0;
                  let hi = s0;
                  // Cap the outward search: a genuine limb surface is
                  // within ~2.1x the capsule radius (calf posterior
                  // measures 87mm vs 43mm capsule); a ray that stays
                  // inside past that has entered a neighbouring body
                  // region (pelvis above the thigh top) and must fall
                  // back to closest-point snap instead of placing the
                  // vertex on that region's far surface.
                  const sMax = s0 * 2.3 + 0.01;
                  if (signedAt(s0) < 0) {
                    lo = s0;
                    hi = Math.min(s0 * 1.4 + 0.01, sMax);
                    while (hi < sMax && signedAt(hi) < 0) {
                      lo = hi;
                      hi = Math.min(hi * 1.4 + 0.01, sMax);
                    }
                  }
                  if (signedAt(hi) >= 0 && signedAt(lo) < 0) {
                    for (let it = 0; it < 12; it++) {
                      const mid = (lo + hi) / 2;
                      if (signedAt(mid) < 0) lo = mid;
                      else hi = mid;
                    }
                    const sSurf = (lo + hi) / 2;
                    probePoint.copy(axisPoint).addScaledVector(radialDir, sSurf);
                    if (
                      this.collider.query(probePoint.x, probePoint.y, probePoint.z, 0, 0.08, this.hit) &&
                      // Sanity: the exit crossing must belong to this
                      // limb — near the capsule radius (calf posterior
                      // is +44mm) with a normal facing along the ray.
                      // At bent build poses a ray can exit through a
                      // neighbouring region (thigh across the fold);
                      // those vertices fall back to closest-point snap
                      // (poe:rs-poison builds at hip/knee 1.8 rad).
                      sSurf <= s0 + 0.055 &&
                      this.hit.nx * radialDir.x +
                        this.hit.ny * radialDir.y +
                        this.hit.nz * radialDir.z >
                        0.35
                    ) {
                      radialOk = true;
                      genNx = this.hit.nx;
                      genNz = this.hit.nz;
                      v.copy(probePoint);
                    }
                  }
                }
                if (!radialOk) {
                  // Closest-point fallback: re-query the ring point
                  // (the radial probes overwrote this.hit).
                  piece.point(r, c, v);
                  this.collider.query(v.x, v.y, v.z, this.thickness, 0.06, this.hit);
                  genNx = this.hit.nx;
                  genNz = this.hit.nz;
                  const shift0 = -(this.hit.distance + this.thickness);
                  v.x += this.hit.nx * shift0;
                  v.y += this.hit.ny * shift0;
                  v.z += this.hit.nz * shift0;
                }
                // Row-profile allowance (the knee-kink bump) applies only
                // where the surface faces the body's front (+Z world):
                // the dip it covers is on the patella side, while the
                // same rows bridge the popliteal fossa at the back and
                // extra allowance there just reads as looseness.
                if (piece.allowanceAt) {
                  const front = Math.min(
                    Math.max((this.hit.nz - 0.1) / 0.6, 0),
                    1,
                  );
                  allowance += piece.allowanceAt(r) * front;
                }
                // Place the vertex exactly at the conform clearance
                // above the surface point found above.
                const liftOff = this.thickness + 0.0005 + allowance;
                v.x += this.hit.nx * liftOff;
                v.y += this.hit.ny * liftOff;
                v.z += this.hit.nz * liftOff;
                conformed = true;
              } else {
                const push = clearance - (this.hit.distance + this.thickness);
                if (push > 0) {
                  v.x += this.hit.nx * push;
                  v.y += this.hit.ny * push;
                  v.z += this.hit.nz * push;
                }
              }
            }
            if (conformed && opts.renderSurface) {
              // Lift the vertex onto the RENDERED surface where that
              // surface bulges past the collision surface, and keep the
              // lift as this vertex's extra contact clearance. Guards so
              // a mismatched snapshot can never crumple the garment:
              // only when the render hit's normal agrees with the
              // collider hit's (same surface, not a neighbouring body
              // part across a gap), and the lift is capped at 4mm (the
              // largest genuine render-vs-collision bulge is ~2.5mm).
              const RENDER_MARGIN = 0.0012;
              if (opts.renderSurface.query(v.x, v.y, v.z, 0.03, this.rsHit)) {
                const agree =
                  this.rsHit.nx * this.hit.nx +
                  this.rsHit.ny * this.hit.ny +
                  this.rsHit.nz * this.hit.nz;
                if (agree > 0.3 && this.rsHit.distance < RENDER_MARGIN) {
                  const lift = Math.min(RENDER_MARGIN - this.rsHit.distance, 0.004);
                  v.x += this.rsHit.nx * lift;
                  v.y += this.rsHit.ny * lift;
                  v.z += this.rsHit.nz * lift;
                  renderLift = lift + 0.0005;
                }
              }
            }
            const idx = cursor++;
            this.clearance[idx] = allowance + renderLift;
            // Sector weight: the silhouette that recedes is the
            // medial/lateral one, so weight by |world X normal| at
            // generation — back/front-centre vertices (popliteal
            // crush / patella) get ~no lift and cannot be pushed
            // into the opposing wall of the fold.
            this.foldWeight[idx] = piece.foldWeightAt
              ? piece.foldWeightAt(r) * Math.pow(Math.abs(genNx), 2.5)
              : 0;
            this.foldPair[idx] = piece.foldParts ? this.foldParts.indexOf(piece.foldParts) : -1;
            // Back-sector weight: only the popliteal centre is pinched
            // between the fold walls; medial/lateral vertices keep
            // their anchors (they carry the fold silhouette lift).
            this.foldRelease[idx] = piece.foldReleaseAt
              ? piece.foldReleaseAt(r) *
                Math.min(Math.max((-genNz - 0.55) / 0.45, 0), 1)
              : 0;
            this.facetWeight[idx] = piece.facetWeightAt
              ? Math.max(
                  piece.facetWeightAt(r) *
                    Math.min(Math.max((-genNz - 0.1) / 0.6, 0), 1),
                  // Front transition triangles over the patella at
                  // rest (radial conform shifted the ring enough to
                  // expose 28px there; interior contact restores it).
                  Math.exp(-(((r - 8.5) / 1.5) ** 2)) *
                    Math.min(Math.max((genNz - 0.3) / 0.6, 0), 1),
                )
              : 0;
            this.pos[idx * 3] = v.x;
            this.pos[idx * 3 + 1] = v.y;
            this.pos[idx * 3 + 2] = v.z;
            this.prevPos[idx * 3] = v.x;
            this.prevPos[idx * 3 + 1] = v.y;
            this.prevPos[idx * 3 + 2] = v.z;
            // Pieces tile the U axis so the UV damage texture does not
            // mirror one leg's tears onto the other.
            this.uvs[idx * 2] = (pieceIndex + c / piece.cols) / pieces.length;
            this.uvs[idx * 2 + 1] = r / piece.rows;
            {
              // Every vertex records its generation spot in a part-local
              // frame: the bind tether (when enabled) and the calmPose shape
              // both live in that frame.
              const part = piece.partAt(r);
              let pi = this.anchorParts.indexOf(part);
              if (pi < 0) {
                pi = this.anchorParts.length;
                this.anchorParts.push(part);
              }
              this.anchorPart[idx] = pi;
              local.copy(v).applyMatrix4(invM.copy(part.matrix).invert());
              this.anchorLocal[idx * 3] = local.x;
              this.anchorLocal[idx * 3 + 1] = local.y;
              this.anchorLocal[idx * 3 + 2] = local.z;
            }
          }
        }
        pieceIndex++;
      }
    }

    // Build closed-ring triangle topology + structural/shear & bending edges,
    // per piece with a vertex base offset.
    const triIndices: number[] = [];
    const eA: number[] = [];
    const eB: number[] = [];
    const eRow: number[] = [];
    const ePiece: number[] = [];
    const bA: number[] = [];
    const bB: number[] = [];

    const addEdge = (a: number, b: number, rowA: number, pieceIdx: number) => {
      eA.push(a);
      eB.push(b);
      eRow.push(rowA);
      ePiece.push(pieceIdx);
    };

    {
      let base = 0;
      pieces.forEach((piece, pieceIdx) => {
        const { cols, rows } = piece;
        for (let r = 0; r <= rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cNext = (c + 1) % cols;
            const i00 = base + r * cols + c;
            const i10 = base + r * cols + cNext;
            addEdge(i00, i10, r, pieceIdx);

            // Ring bend across 2-hop neighbors
            const cNext2 = (c + 2) % cols;
            bA.push(i00);
            bB.push(base + r * cols + cNext2);

            if (r < rows) {
              const i01 = base + (r + 1) * cols + c;
              const i11 = base + (r + 1) * cols + cNext;
              triIndices.push(i00, i10, i11, i00, i11, i01);

              addEdge(i00, i01, r, pieceIdx);
              addEdge(i00, i11, r, pieceIdx);
              addEdge(i10, i01, r, pieceIdx);

              if (r + 2 <= rows) {
                bA.push(i00);
                bB.push(base + (r + 2) * cols + c);
              }
            }
          }
        }
        base += cols * (rows + 1);
      });
    }

    this.indices = new Uint32Array(triIndices);
    {
      const facetTris: number[] = [];
      for (let t = 0; t < triIndices.length; t += 3) {
        const w =
          (this.facetWeight[triIndices[t]] +
            this.facetWeight[triIndices[t + 1]] +
            this.facetWeight[triIndices[t + 2]]) /
          3;
        if (w > 0.25) facetTris.push(t / 3);
      }
      this.triFacet = new Int32Array(facetTris);
    }
    this.triRestMax = new Float32Array(triIndices.length / 3);
    for (let t = 0; t < triIndices.length; t += 3) {
      let m = 0;
      for (let e = 0; e < 3; e++) {
        const a = triIndices[t + e] * 3;
        const b = triIndices[t + ((e + 1) % 3)] * 3;
        const len = Math.hypot(
          this.pos[b] - this.pos[a],
          this.pos[b + 1] - this.pos[a + 1],
          this.pos[b + 2] - this.pos[a + 2],
        );
        if (len > m) m = len;
      }
      this.triRestMax[t / 3] = m;
    }
    this.edgeA = new Int32Array(eA);
    this.edgeB = new Int32Array(eB);
    this.edgeRest = new Float32Array(eA.length);
    this.lambdaStretch = new Float32Array(eA.length);

    for (let i = 0; i < eA.length; i++) {
      const a = eA[i] * 3;
      const b = eB[i] * 3;
      const len = Math.hypot(this.pos[b] - this.pos[a], this.pos[b + 1] - this.pos[a + 1], this.pos[b + 2] - this.pos[a + 2]);
      this.edgeRest[i] = len * pieces[ePiece[i]].restScale(eRow[i]);
    }

    this.bendA = new Int32Array(bA);
    this.bendB = new Int32Array(bB);
    this.bendRest = new Float32Array(bA.length);
    this.lambdaBend = new Float32Array(bA.length);

    for (let i = 0; i < bA.length; i++) {
      const a = bA[i] * 3;
      const b = bB[i] * 3;
      this.bendRest[i] = Math.hypot(
        this.pos[b] - this.pos[a],
        this.pos[b + 1] - this.pos[a + 1],
        this.pos[b + 2] - this.pos[a + 2],
      );
    }

    this.prevPartMatrices = new Float32Array(this.anchorParts.length * 16);
    this.anchorParts.forEach((part, pi) => {
      this.prevPartMatrices.set(part.matrix.elements, pi * 16);
    });

    // calmPose pre-drape: settle the garment at the build pose, cache the
    // draped shape in part-local frames, and make it the bind anchors' home
    // (the draped spot, not the raw generation cylinder, is home).
    const calmSteps = opts.calmSteps ?? 60;
    if (calmSteps > 0) {
      for (let s = 0; s < calmSteps; s++) this.step(1 / 60);
      const invM = new THREE.Matrix4();
      const local = new THREE.Vector3();
      const w = new THREE.Vector3();
      for (let i = 0; i < n; i++) {
        const pi = this.anchorPart[i];
        if (pi < 0) continue;
        const part = this.anchorParts[pi];
        w.set(this.pos[i * 3], this.pos[i * 3 + 1], this.pos[i * 3 + 2]);
        local.copy(w).applyMatrix4(invM.copy(part.matrix).invert());
        this.calmLocal[i * 3] = local.x;
        this.calmLocal[i * 3 + 1] = local.y;
        this.calmLocal[i * 3 + 2] = local.z;
        this.anchorLocal[i * 3] = local.x;
        this.anchorLocal[i * 3 + 1] = local.y;
        this.anchorLocal[i * 3 + 2] = local.z;
      }
      this.prevPos.set(this.pos);
      this.vel.fill(0);
    } else {
      this.calmLocal.set(this.anchorLocal);
    }
    this.calmReady = true;

    this.recomputeNormals();
  }

  /** Runtime quality tiers (frame-budget governor). Substeps alone barely
   *  move step cost — BVH contact queries dominate (~2,100/step, mostly the
   *  substep-0 full refresh) — so tiers also rotate the contact refresh:
   *  verts not refreshed this step solve against their carried cached plane
   *  (with the deep-penetration live re-query as safety net). */
  private qualityTier = 0;

  setQuality(tier: number): void {
    this.qualityTier = Math.max(0, Math.min(3, Math.round(tier)));
    this.options.substeps = [8, 6, 5, 4][this.qualityTier];
  }

  get substeps(): number {
    return this.options.substeps;
  }

  step(dt = 1 / 60): void {
    this.stepCount++;
    const { substeps, iterations, gravity, stretchCompliance, bendCompliance, friction, damping, thickness } =
      this.options;
    // Own the collider frame: with an externally-owned collider (the app's
    // SkinnedBody) this is a no-op second call, but for standalone
    // colliders it is the only thing keeping the caches synced to the
    // current pose — without it the contact planes silently freeze at
    // the build pose while the limbs move.
    this.collider.beginStep();
    // Kinematic carry: transform each vertex by its anchor part's
    // motion since the previous step, before any dynamics. The
    // garment is worn on kinematic limbs; without feed-forward the
    // cloth starts every step where the limb WAS, and the (nearly
    // hard) bind-anchor projection plus contact ejection must snap
    // it to where the limb IS — corrections of ~1cm in one substep
    // register as multi-m/s velocity and the fabric visibly breaks
    // up mid-motion, recovering only when still. Carry makes cloth
    // track the limb exactly and leaves the solver only the
    // relative deformation (joint flexion still stretches the
    // transition rows, whose two sides carry with different parts).
    // It also decouples cloth from collider lag: with GPU tissue
    // the collision surface arrives asynchronously and its BVH
    // refit is throttled, so contact alone cannot keep cloth on a
    // moving limb — the part matrices are always current.
    // pos and prevPos get the same rigid delta (relative velocity
    // rotates with the limb); vel/calmVel get the rotation only.
    if (this.kinematicCarry && this.prevPartMatrices.length === this.anchorParts.length * 16) {
      for (let pi = 0; pi < this.anchorParts.length; pi++) {
        const cur = this.anchorParts[pi].matrix;
        const prev = this.carryInv.fromArray(this.prevPartMatrices, pi * 16);
        this.carryDelta.copy(cur).multiply(prev.invert());
        const e = this.carryDelta.elements;
        const moved =
          Math.abs(e[0] - 1) + Math.abs(e[5] - 1) + Math.abs(e[10] - 1) +
          Math.abs(e[1]) + Math.abs(e[2]) + Math.abs(e[4]) +
          Math.abs(e[6]) + Math.abs(e[8]) + Math.abs(e[9]) +
          Math.abs(e[12]) + Math.abs(e[13]) + Math.abs(e[14]);
        if (moved > 1e-7) {
          for (let i = 0; i < this.vertexCount; i++) {
            if (this.anchorPart[i] !== pi) continue;
            const idx = i * 3;
            for (const arr of [this.pos, this.prevPos]) {
              const x = arr[idx];
              const y = arr[idx + 1];
              const z = arr[idx + 2];
              arr[idx] = e[0] * x + e[4] * y + e[8] * z + e[12];
              arr[idx + 1] = e[1] * x + e[5] * y + e[9] * z + e[13];
              arr[idx + 2] = e[2] * x + e[6] * y + e[10] * z + e[14];
            }
            for (const arr of [this.vel, this.calmVel]) {
              const x = arr[idx];
              const y = arr[idx + 1];
              const z = arr[idx + 2];
              arr[idx] = e[0] * x + e[4] * y + e[8] * z;
              arr[idx + 1] = e[1] * x + e[5] * y + e[9] * z;
              arr[idx + 2] = e[2] * x + e[6] * y + e[10] * z;
            }
            // Carry the cached contact plane with the limb too:
            // without this the plane stays at last step's world
            // position while cloth moved with the part, and
            // planeDist reads wrong by the limb's displacement —
            // the rotating contact refresh (half the verts per
            // step) depends on planes staying limb-locked.
            if (this.cActive[i]) {
              const px = this.cPx[i];
              const py = this.cPy[i];
              const pz = this.cPz[i];
              this.cPx[i] = e[0] * px + e[4] * py + e[8] * pz + e[12];
              this.cPy[i] = e[1] * px + e[5] * py + e[9] * pz + e[13];
              this.cPz[i] = e[2] * px + e[6] * py + e[10] * pz + e[14];
              const nx = this.cNx[i];
              const ny = this.cNy[i];
              const nz = this.cNz[i];
              this.cNx[i] = e[0] * nx + e[4] * ny + e[8] * nz;
              this.cNy[i] = e[1] * nx + e[5] * ny + e[9] * nz;
              this.cNz[i] = e[2] * nx + e[6] * ny + e[10] * nz;
            }
          }
        }
        this.prevPartMatrices.set(cur.elements, pi * 16);
      }
    }
    // Fold-lift activation from joint flexion: angle between the two
    // part axes (local +Y = proximal->distal), ramped 0.6..1.6 rad.
    for (let f = 0; f < this.foldParts.length; f++) {
      const [pa, pb] = this.foldParts[f];
      const ea = pa.matrix.elements;
      const eb = pb.matrix.elements;
      const dot = ea[4] * eb[4] + ea[5] * eb[5] + ea[6] * eb[6];
      const angle = Math.acos(Math.min(Math.max(dot, -1), 1));
      this.foldActivation[f] = Math.min(Math.max((angle - 0.6) / 1.0, 0), 1);
    }
    const n = this.vertexCount;
    // Anchor targets are constant across substeps (part matrices and
    // fold activation only change per step): transform homes to world
    // once here instead of 8x in the anchor pass.
    if (this.bindEnabled) {
      for (let i = 0; i < n; i++) {
        const pi = this.anchorPart[i];
        if (pi < 0) continue;
        const idx = i * 3;
        const m = this.anchorParts[pi].matrix.elements;
        let lx = this.anchorLocal[idx];
        const ly = this.anchorLocal[idx + 1];
        let lz = this.anchorLocal[idx + 2];
        if (this.foldWeight[i] > 0.02 && this.foldPair[i] >= 0) {
          const lift = FOLD_LIFT_MAX * this.foldWeight[i] * this.foldActivation[this.foldPair[i]];
          const radial = Math.sqrt(lx * lx + lz * lz);
          if (lift > 0 && radial > 1e-6) {
            const f = (radial + lift) / radial;
            lx *= f;
            lz *= f;
          }
        }
        this.anchorTarget[idx] = m[0] * lx + m[4] * ly + m[8] * lz + m[12];
        this.anchorTarget[idx + 1] = m[1] * lx + m[5] * ly + m[9] * lz + m[13];
        this.anchorTarget[idx + 2] = m[2] * lx + m[6] * ly + m[10] * lz + m[14];
      }
    }
    const dtSub = dt / substeps;
    const dtSubSq = dtSub * dtSub;
    const alphaStretch = stretchCompliance / dtSubSq;
    const alphaBend = bendCompliance / dtSubSq;
    const stepDamping = Math.pow(damping, 1 / substeps);

    for (let sub = 0; sub < substeps; sub++) {
      // 1. Predict
      for (let i = 0; i < n; i++) {
        if (this.invMass[i] === 0) continue;
        const idx = i * 3;
        this.prevPos[idx] = this.pos[idx];
        this.prevPos[idx + 1] = this.pos[idx + 1];
        this.prevPos[idx + 2] = this.pos[idx + 2];

        this.vel[idx + 1] += gravity * dtSub;
        this.pos[idx] += this.vel[idx] * dtSub;
        this.pos[idx + 1] += this.vel[idx + 1] * dtSub;
        this.pos[idx + 2] += this.vel[idx + 2] * dtSub;
      }

      this.lambdaStretch.fill(0);
      this.lambdaBend.fill(0);

      // 2. Stretch & bend iterations (solveDist inlined: this is the
      // hottest loop in the solver — ~5k constraints x iterations x
      // substeps per step — so it runs on hoisted locals, no calls).
      const eCount = this.edgeA.length;
      const bCount = this.bendA.length;
      const pos = this.pos;
      const invMass = this.invMass;
      for (let iter = 0; iter < iterations; iter++) {
        const fwd = ((sub + iter) & 1) === 0;
        for (let k = 0; k < eCount; k++) {
          const e = fwd ? k : eCount - 1 - k;
          const i0 = this.edgeA[e];
          const i1 = this.edgeB[e];
          const w0 = invMass[i0];
          const w1 = invMass[i1];
          const wSum = w0 + w1;
          if (wSum === 0) continue;
          const a = i0 * 3;
          const b = i1 * 3;
          const dx = pos[b] - pos[a];
          const dy = pos[b + 1] - pos[a + 1];
          const dz = pos[b + 2] - pos[a + 2];
          const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (len < 1e-9) continue;
          const c = len - this.edgeRest[e];
          const dLambda =
            (-c - alphaStretch * this.lambdaStretch[e]) / (wSum + alphaStretch);
          this.lambdaStretch[e] += dLambda;
          const scale = dLambda / len;
          if (w0 > 0) {
            pos[a] -= dx * scale * w0;
            pos[a + 1] -= dy * scale * w0;
            pos[a + 2] -= dz * scale * w0;
          }
          if (w1 > 0) {
            pos[b] += dx * scale * w1;
            pos[b + 1] += dy * scale * w1;
            pos[b + 2] += dz * scale * w1;
          }
        }
        for (let k = 0; k < bCount; k++) {
          const e = fwd ? k : bCount - 1 - k;
          const i0 = this.bendA[e];
          const i1 = this.bendB[e];
          const w0 = invMass[i0];
          const w1 = invMass[i1];
          const wSum = w0 + w1;
          if (wSum === 0) continue;
          const a = i0 * 3;
          const b = i1 * 3;
          const dx = pos[b] - pos[a];
          const dy = pos[b + 1] - pos[a + 1];
          const dz = pos[b + 2] - pos[a + 2];
          const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (len < 1e-9) continue;
          const c = len - this.bendRest[e];
          const dLambda =
            (-c - alphaBend * this.lambdaBend[e]) / (wSum + alphaBend);
          this.lambdaBend[e] += dLambda;
          const scale = dLambda / len;
          if (w0 > 0) {
            pos[a] -= dx * scale * w0;
            pos[a + 1] -= dy * scale * w0;
            pos[a + 2] -= dz * scale * w0;
          }
          if (w1 > 0) {
            pos[b] += dx * scale * w1;
            pos[b + 1] += dy * scale * w1;
            pos[b + 2] += dz * scale * w1;
          }
        }
      }

      // Anchor release under extreme local stretch: when the fabric
      // around a vertex is stretched past 1.8x rest (the signature of
      // a joint at deep flexion, where the surface path over the
      // joint grows several-fold), the anchor's fixed home is
      // geometrically incompatible with covering the joint — real
      // knit SLIDES toward the joint from both sides instead. Skip
      // the tether for those vertices this substep and let contact
      // and stretch redistribute them; the surrounding anchored
      // region bounds how far they can migrate.
      if (this.bindEnabled) {
        this.anchorRelease.fill(0);
        for (let e = 0; e < this.edgeA.length; e++) {
          const a = this.edgeA[e];
          const b = this.edgeB[e];
          const a3 = a * 3;
          const b3 = b * 3;
          const ddx = this.pos[b3] - this.pos[a3];
          const ddy = this.pos[b3 + 1] - this.pos[a3 + 1];
          const ddz = this.pos[b3 + 2] - this.pos[a3 + 2];
          const lim = this.edgeRest[e] * 1.8;
          if (ddx * ddx + ddy * ddy + ddz * ddz > lim * lim) {
            this.anchorRelease[a] = 1;
            this.anchorRelease[b] = 1;
          }
        }
      }

      // 2b. Bind anchors (BEFORE contact, so non-penetration — a hard
      // constraint — resolves last each substep; anchors are a soft
      // preference and must not re-insert a vertex contact just ejected,
      // e.g. a thigh-anchored vertex whose home the flexed calf occupies): XPBD tether to each vertex's generation spot in
      // its body part's local frame, with a deadzone so the fabric still
      // drapes and folds locally but cannot migrate along the limb.
      if (this.bindEnabled) {
        const alphaBind = this.bindCompliance / dtSubSq;
        for (let i = 0; i < n; i++) {
          if (this.anchorRelease[i]) continue;
          // Popliteal release: back-centre transition vertices are
          // pinched between the thigh-back and shin-back walls at
          // flexion, and their anchor home (on one wall) lies INSIDE
          // the other wall's volume — the tether then fights contact
          // ejection every substep (measured 24mm penetration and
          // velocity pops at 1.9 rad once radial conform placed a
          // true back-centre column there). Real knit bunches and
          // slides in the crease; let go in proportion to flexion
          // and let contact/stretch place the vertex in the fold
          // gap. Surrounding anchored rows bound the migration.
          if (
            this.foldRelease[i] > 0.02 &&
            this.foldPair[i] >= 0 &&
            this.foldRelease[i] * this.foldActivation[this.foldPair[i]] > 0.1
          ) {
            continue;
          }
          if (this.anchorPart[i] < 0) continue;
          const w = this.invMass[i];
          if (w === 0) continue;
          const idx = i * 3;
          // Target precomputed once per step (incl. fold-lift home
          // ring expansion, so the tether pulls cloth OUT to the
          // lifted silhouette instead of fighting it).
          const tx = this.anchorTarget[idx];
          const ty = this.anchorTarget[idx + 1];
          const tz = this.anchorTarget[idx + 2];
          const dx = this.pos[idx] - tx;
          const dy = this.pos[idx + 1] - ty;
          const dz = this.pos[idx + 2] - tz;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist > this.bindDeadzone) {
            const k = (w / (w + alphaBind)) * ((dist - this.bindDeadzone) / dist);
            this.pos[idx] -= dx * k;
            this.pos[idx + 1] -= dy * k;
            this.pos[idx + 2] -= dz * k;
          }
        }
      }


      // 3. Body contact projection (BVH refresh once per step, cached
      // plane otherwise; deep-penetration requery below catches the
      // cached plane breaking down mid-step. Refreshing twice per
      // step cost ~950 extra BVH queries/step for no measured gain.)
      const refreshBvh = sub === 0;
      // Interior/fold passes (3b/3c) run on a reduced cadence: their
      // corrections are velocity-neutral shape repair, and applying
      // them 8x/step mostly re-queries the same stretched edges.
      const interiorPass = sub === 0 || sub === substeps - 1;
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

        // Fold-band vertices query live every substep at flexion:
        // their cached contact plane belongs to one fold wall while
        // the vertex is being pinched into the other, and the cached
        // plane can read "outside" while the vertex sits ~10mm
        // inside the opposing wall (the deep-bend penetration
        // residual). ~40 vertices, so the extra queries are cheap.
        const refreshDiv = [1, 2, 3, 4][this.qualityTier];
        const liveQuery =
          (refreshBvh && (i + this.stepCount) % refreshDiv === 0) ||
          (sub === Math.floor(substeps / 2) &&
            (i + this.stepCount) % (refreshDiv * 2) === 0) ||
          (this.foldRelease[i] > 0.03 &&
            this.foldPair[i] >= 0 &&
            this.foldActivation[this.foldPair[i]] > 0.3);
        if (liveQuery) {
          if (this.collider.query(px, py, pz, thickness + this.clearance[i], 0.008, this.hit)) {
            this.cActive[i] = 1;
            this.cPx[i] = px - this.hit.nx * this.hit.distance;
            this.cPy[i] = py - this.hit.ny * this.hit.distance;
            this.cPz[i] = pz - this.hit.nz * this.hit.distance;
            this.cNx[i] = this.hit.nx;
            this.cNy[i] = this.hit.ny;
            this.cNz[i] = this.hit.nz;
            this.cVx[i] = this.hit.vx;
            this.cVy[i] = this.hit.vy;
            this.cVz[i] = this.hit.vz;
            dist = this.hit.distance;
            nx = this.hit.nx;
            ny = this.hit.ny;
            nz = this.hit.nz;
            vx = this.hit.vx;
            vy = this.hit.vy;
            vz = this.hit.vz;
          } else {
            this.cActive[i] = 0;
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
          if (dist < -0.0025) {
            // Deep in the surface: the cached plane's approximation has
            // broken down (typical at a flexing joint crease, where the
            // closest point jumps folds). Re-query live and refresh the
            // cache instead of ejecting along a stale plane.
            if (this.collider.query(px, py, pz, thickness + this.clearance[i], 0.008, this.hit)) {
              this.cPx[i] = px - this.hit.nx * this.hit.distance;
              this.cPy[i] = py - this.hit.ny * this.hit.distance;
              this.cPz[i] = pz - this.hit.nz * this.hit.distance;
              this.cNx[i] = this.hit.nx;
              this.cNy[i] = this.hit.ny;
              this.cNz[i] = this.hit.nz;
              this.cVx[i] = this.hit.vx;
              this.cVy[i] = this.hit.vy;
              this.cVz[i] = this.hit.vz;
              dist = this.hit.distance;
              nx = this.hit.nx;
              ny = this.hit.ny;
              nz = this.hit.nz;
              vx = this.hit.vx;
              vy = this.hit.vy;
              vz = this.hit.vz;
            }
          }
        }

        // Friction acts in a 1mm band around the shell, not only on
        // penetration: a vertex resting exactly ON the shell (dist ~ 0)
        // still needs grip, or a snug garment free-slides under gravity
        // between the substeps where it happens to dip below the shell.
        // The normal push itself still only fires on penetration.
        if (dist >= 0.001) continue;
        // Ejection cap per substep (see anchor cap): against a
        // stale/lagged collider surface a full ejection can drag
        // cloth centimetres off the moving limb in one substep.
        const push = dist < 0 ? -dist : 0;
        const afterX = px + nx * push;
        const afterY = py + ny * push;
        const afterZ = pz + nz * push;

        // Coulomb friction against moving body surface
        const rx = afterX - this.prevPos[idx] - vx / substeps;
        const ry = afterY - this.prevPos[idx + 1] - vy / substeps;
        const rz = afterZ - this.prevPos[idx + 2] - vz / substeps;
        const rn = rx * nx + ry * ny + rz * nz;
        const tx = rx - rn * nx;
        const ty = ry - rn * ny;
        const tz = rz - rn * nz;
        const tLen = Math.sqrt(tx * tx + ty * ty + tz * tz);
        // Coulomb budget: mu * this substep's normal correction, plus a
        // small preload term standing in for the garment's tension
        // squeeze. Without the preload a vertex resting exactly on the
        // shell has push ~ 0 and therefore NO grip at all — a snug band
        // then slides off a near-cylinder under gravity alone.
        const maxStatic = friction * (push + 0.0004);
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
        // Inelastic normal-velocity clamp: the ejection push must
        // not register as velocity. Derived velocity is
        // (pos-prevPos)/dtSub, so a 5mm ejection in one substep
        // reads as ~2.4 m/s outward, the next predict overshoots,
        // anchors/stretch snap the vertex back in, and the cycle
        // amplifies into visible break-up during limb motion
        // (measured cloth speeds of 20-60 m/s in the probe). Shift
        // prevPos along the normal so the derived normal velocity
        // equals the surface's own (hit.v* is the surface
        // displacement per step), but only when the vertex is
        // moving INTO the surface relative to it — separation
        // velocity is preserved.
        const dispN =
          (this.pos[idx] - this.prevPos[idx]) * nx +
          (this.pos[idx + 1] - this.prevPos[idx + 1]) * ny +
          (this.pos[idx + 2] - this.prevPos[idx + 2]) * nz;
        const surfDispN = (vx * nx + vy * ny + vz * nz) / substeps;
        if (push > 0.002 && dispN < surfDispN) {
          const adj = dispN - surfDispN;
          this.prevPos[idx] += nx * adj;
          this.prevPos[idx + 1] += ny * adj;
          this.prevPos[idx + 2] += nz * adj;
        }
      }

      // 3b. Edge-sample contact for stretched edges. Body contact
      // acts on vertices only, so a long edge stretched across a
      // convex joint becomes a straight curtain that cuts through
      // the surface bulge between its endpoints — every vertex
      // healthy, the skin still pokes through the edge's middle.
      // The worst case is the inter-part edge at a flexing joint:
      // between the last thigh ring and the first shin ring the
      // endpoints separate to ~14cm at deep knee flexion while the
      // surface path over the patella bulges outward, and the single
      // edge spans it as a chord. For edges stretched past 1.25x
      // rest (and longer than 30mm), sample the edge at t = 0.25 /
      // 0.5 / 0.75 and distribute any penetration correction to the
      // endpoints with barycentric weights, so the edge is pushed
      // out along the bulge's profile, not just at its centre.
      // Unstretched edges keep vertex-only contact, so the extra
      // queries stay proportional to the spanning actually happening.
      for (let e = 0; interiorPass && e < eCount; e++) {
        const a = this.edgeA[e];
        const b = this.edgeB[e];
        const rest = this.edgeRest[e];
        const a3 = a * 3;
        const b3 = b * 3;
        const ex = this.pos[b3] - this.pos[a3];
        const ey = this.pos[b3 + 1] - this.pos[a3 + 1];
        const ez = this.pos[b3 + 2] - this.pos[a3 + 2];
        const len = Math.sqrt(ex * ex + ey * ey + ez * ez);
        if (len < rest * 1.25 || len < 0.03) continue;
        const probe = thickness + (this.clearance[a] + this.clearance[b]) / 2;
        for (const t of [0.25, 0.5, 0.75]) {
          const mx = this.pos[a3] + ex * t;
          const my = this.pos[a3 + 1] + ey * t;
          const mz = this.pos[a3 + 2] + ez * t;
          if (!this.collider.query(mx, my, mz, probe, 0, this.hit)) continue;
          // Deep-cut gate: only a chord spanning a joint bulge sinks
          // centimetres into the body; shallow grazes (a fold's inner
          // layer, a draped patch's slanted boundary) are the vertex
          // contact's business and must not be propped open by this
          // pass — it measurably delayed calmPose recovery.
          if (this.hit.distance >= -0.003) continue;
          // Exact barycentric correction: moving the endpoints by
          // push*(1-t) and push*t moves the sampled point by only
          // push*((1-t)^2+t^2), systematically under-correcting the
          // chord (by 2x at the midpoint). Scale by the reciprocal so
          // the sampled point itself reaches the contact shell.
          const push = -this.hit.distance / ((1 - t) * (1 - t) + t * t);
          // Corrections are applied to prevPos as well: this pass is
          // a shape repair, not an impulse — if it registered as
          // velocity, the calmPose speed gate would read the repaired
          // vertices as "in motion" and never pull them home.
          if (this.invMass[a] > 0) {
            const wa = push * (1 - t);
            this.pos[a3] += this.hit.nx * wa;
            this.pos[a3 + 1] += this.hit.ny * wa;
            this.pos[a3 + 2] += this.hit.nz * wa;
            this.prevPos[a3] += this.hit.nx * wa;
            this.prevPos[a3 + 1] += this.hit.ny * wa;
            this.prevPos[a3 + 2] += this.hit.nz * wa;
          }
          if (this.invMass[b] > 0) {
            const wb = push * t;
            this.pos[b3] += this.hit.nx * wb;
            this.pos[b3 + 1] += this.hit.ny * wb;
            this.pos[b3 + 2] += this.hit.nz * wb;
            this.prevPos[b3] += this.hit.nx * wb;
            this.prevPos[b3 + 1] += this.hit.ny * wb;
            this.prevPos[b3 + 2] += this.hit.nz * wb;
          }
        }
      }

      // 3c. Triangle-centroid contact for stretched triangles. Edge
      // midpoints (3b) do not cover a quad's diagonal: at a flexing
      // joint the quad spanning the joint is non-planar, and one of
      // its triangles can cut the bulge even when all four edges are
      // clear. For triangles whose longest edge stretched past 1.25x
      // rest (and 30mm), query the centroid and distribute any
      // penetration correction to the three vertices.
      {
        const idxArr = this.indices;
        const triCount = idxArr.length / 3;
        for (let t = 0; interiorPass && t < triCount; t++) {
          const ia = idxArr[t * 3];
          const ib = idxArr[t * 3 + 1];
          const ic = idxArr[t * 3 + 2];
          const a3 = ia * 3;
          const b3 = ib * 3;
          const c3 = ic * 3;
          let curMax = 0;
          const abx = this.pos[b3] - this.pos[a3];
          const aby = this.pos[b3 + 1] - this.pos[a3 + 1];
          const abz = this.pos[b3 + 2] - this.pos[a3 + 2];
          curMax = Math.sqrt(abx * abx + aby * aby + abz * abz);
          const bcx = this.pos[c3] - this.pos[b3];
          const bcy = this.pos[c3 + 1] - this.pos[b3 + 1];
          const bcz = this.pos[c3 + 2] - this.pos[b3 + 2];
          const lbc = Math.sqrt(bcx * bcx + bcy * bcy + bcz * bcz);
          if (lbc > curMax) curMax = lbc;
          const cax = this.pos[a3] - this.pos[c3];
          const cay = this.pos[a3 + 1] - this.pos[c3 + 1];
          const caz = this.pos[a3 + 2] - this.pos[c3 + 2];
          const lca = Math.sqrt(cax * cax + cay * cay + caz * caz);
          if (lca > curMax) curMax = lca;
          if (curMax < this.triRestMax[t] * 1.25 || curMax < 0.03) continue;
          const mx = (this.pos[a3] + this.pos[b3] + this.pos[c3]) / 3;
          const my = (this.pos[a3 + 1] + this.pos[b3 + 1] + this.pos[c3 + 1]) / 3;
          const mz = (this.pos[a3 + 2] + this.pos[b3 + 2] + this.pos[c3 + 2]) / 3;
          const probe =
            thickness + (this.clearance[ia] + this.clearance[ib] + this.clearance[ic]) / 3;
          if (!this.collider.query(mx, my, mz, probe, 0, this.hit)) continue;
          if (this.hit.distance >= -0.003) continue; // deep-cut gate, as in 3b
          // Exact centroid correction: moving every vertex by the full
          // push moves the centroid by the full push (push/3 each would
          // move it by only push/3 and leave the triangle interior
          // buried under the bulge it spans).
          const pushThird = -this.hit.distance;
          for (const vIdx of [ia, ib, ic]) {
            if (this.invMass[vIdx] === 0) continue;
            const v3 = vIdx * 3;
            this.pos[v3] += this.hit.nx * pushThird;
            this.pos[v3 + 1] += this.hit.ny * pushThird;
            this.pos[v3 + 2] += this.hit.nz * pushThird;
            this.prevPos[v3] += this.hit.nx * pushThird;
            this.prevPos[v3 + 1] += this.hit.ny * pushThird;
            this.prevPos[v3 + 2] += this.hit.nz * pushThird;
          }
        }
      }

      // 3d. Fold-silhouette lift. At deep knee flexion the stocking's
      // knee band (transition row + proximal shin) is stretched hard
      // around the joint, and its medial silhouette recedes inside the
      // skin's: the cloth vertices sit on their contact shell, but the
      // skin surface between/behind them bulges further toward the
      // midline than the cloth triangles spanning the fold, so from
      // the medial side shin-back skin shows through a band several
      // mm deep (tools/fold-probe-medial.ts: ~4,500 px/leg at 1.9 rad,
      // vs 48 px front / 19 px rear — front/rear probes cannot see
      // it). A static clearance allowance over the band fixes the
      // silhouette but floats the garment at rest (looseness gates
      // fail), so the extra shell is DYNAMIC: it ramps in with the
      // knee flexion angle (0.6..1.6 rad between the thigh/shin
      // axes) and is zero at rest. The anchor and calmPose homes
      // expand radially by the same amount (see those passes), so
      // the tethers pull the cloth out to the lifted silhouette
      // instead of fighting the contact shell — a contact-only
      // bonus measurably loses that fight. Sector weights (set at
      // generation) confine the lift to the medial/lateral
      // silhouette; back/front-centre vertices get ~none, so the
      // popliteal crush is not pried into the opposing wall.
      // Corrections are velocity-neutral (pos + prevPos), like the
      // interior-contact passes above.
      if (this.hasFoldWeights) {
        const FOLD_LIFT = FOLD_LIFT_MAX;
        for (let i = 0; i < n; i++) {
          const wgt = this.foldWeight[i];
          if (wgt < 0.02 || this.invMass[i] === 0) continue;
          const act = this.foldPair[i] >= 0 ? this.foldActivation[this.foldPair[i]] : 0;
          const bonus = FOLD_LIFT * wgt * act;
          if (bonus < 0.0005) continue;
          const idx = i * 3;
          // Reuse the vertex-contact cached plane when available:
          // planeDist is the signed distance to the normal shell, so
          // distance to the lifted shell is planeDist - bonus. This
          // pass was ~1,400 BVH queries/step at flexion (173 weighted
          // verts x 8 substeps) re-asking what vertex contact already
          // measured this step.
          let nx: number, ny: number, nz: number, push: number;
          if (this.cActive[i]) {
            nx = this.cNx[i];
            ny = this.cNy[i];
            nz = this.cNz[i];
            const planeDist =
              (this.pos[idx] - this.cPx[i]) * nx +
              (this.pos[idx + 1] - this.cPy[i]) * ny +
              (this.pos[idx + 2] - this.cPz[i]) * nz;
            push = bonus - planeDist;
            if (push <= 0) continue;
          } else {
            const probe = thickness + this.clearance[i] + bonus;
            if (!this.collider.query(this.pos[idx], this.pos[idx + 1], this.pos[idx + 2], probe, 0, this.hit)) continue;
            if (this.hit.distance >= 0) continue;
            nx = this.hit.nx;
            ny = this.hit.ny;
            nz = this.hit.nz;
            push = -this.hit.distance;
          }
          this.pos[idx] += nx * push;
          this.pos[idx + 1] += ny * push;
          this.pos[idx + 2] += nz * push;
          this.prevPos[idx] += nx * push;
          this.prevPos[idx + 1] += ny * push;
          this.prevPos[idx + 2] += nz * push;
        }
      }

      // 3f. Final fold-band non-penetration projection. Passes
      // 3b/3c/3d run after vertex contact and can push a pinched
      // back-centre vertex back into a fold wall (their corrections
      // are computed against the patella/medial surfaces, blind to
      // the opposing wall). Re-project the ~40 fold-band vertices
      // last, velocity-neutral, so a substep never ends with one
      // buried in the crease.
      if (this.hasFoldWeights) {
        for (let i = 0; i < n; i++) {
          if (this.foldRelease[i] <= 0.03 || this.invMass[i] === 0) continue;
          if (this.foldPair[i] < 0 || this.foldActivation[this.foldPair[i]] <= 0.3) continue;
          const idx = i * 3;
          // Live query required here (do NOT use the cached plane):
          // the vertex may have been pushed into the OPPOSING fold
          // wall by 3b/3c/3d, and the cached plane belongs to the
          // first wall — planeDist reads healthy while the vertex
          // sits ~18mm inside the other wall (measured when this
          // pass briefly used the cache).
          if (
            !this.collider.query(
              this.pos[idx],
              this.pos[idx + 1],
              this.pos[idx + 2],
              thickness + this.clearance[i],
              0,
              this.hit,
            )
          ) {
            continue;
          }
          if (this.hit.distance >= 0) continue;
          const nx = this.hit.nx;
          const ny = this.hit.ny;
          const nz = this.hit.nz;
          const push = -this.hit.distance;
          this.pos[idx] += nx * push;
          this.pos[idx + 1] += ny * push;
          this.pos[idx + 2] += nz * push;
          this.prevPos[idx] += nx * push;
          this.prevPos[idx + 1] += ny * push;
          this.prevPos[idx + 2] += nz * push;
        }
      }

      // 4. Derive velocities
      const invDt = 1 / dtSub;
      for (let i = 0; i < n; i++) {
        if (this.invMass[i] === 0) continue;
        const idx = i * 3;
        this.vel[idx] = (this.pos[idx] - this.prevPos[idx]) * invDt * stepDamping;
        this.vel[idx + 1] = (this.pos[idx + 1] - this.prevPos[idx + 1]) * invDt * stepDamping;
        this.vel[idx + 2] = (this.pos[idx + 2] - this.prevPos[idx + 2]) * invDt * stepDamping;
      }
    }

    // 3e. Posterior facet-interior contact (once per step). Vertex
    // contact + facet allowance leave the calf-band triangle
    // interiors a few mm under the posterior skin profile curve
    // between rows (axial chords ~40-60mm over the calf peak):
    // measured ~580 skin-win px/leg at rest after radial conform
    // fixed the column collapse that caused the original ~8,800.
    // Query the centroid of pre-selected posterior shin triangles
    // and lift the triangle to the contact shell, velocity-neutral
    // (pos + prevPos) like passes 3b/3c. Once per step is enough:
    // it runs during the constructor pre-drape, so anchor/calm
    // homes adopt the lifted shape and stop fighting it. Gated off
    // by knee flexion — at deep bend those triangles face the fold
    // walls and interior pushes would pry into the opposing wall;
    // rear coverage there is already ~10px and the medial
    // silhouette is pass 3d's domain.
    if (this.triFacet.length > 0) {
      // Rotating half per step: centroid lift is a slow shape repair
      // whose result the anchor/calm homes adopt; querying all ~320
      // posterior triangles every step was ~2ms/step for no visible
      // difference vs every-other-step per triangle.
      for (let k = 0; k < this.triFacet.length; k++) {
        if ((k + this.stepCount) % [2, 2, 4, 4][this.qualityTier] !== 0) continue;
        const t = this.triFacet[k] * 3;
        const ia = this.indices[t];
        const ib = this.indices[t + 1];
        const ic = this.indices[t + 2];
        const act = this.foldPair[ia] >= 0 ? this.foldActivation[this.foldPair[ia]] : 0;
        if (act > 0.5) continue;
        const mx = (this.pos[ia * 3] + this.pos[ib * 3] + this.pos[ic * 3]) / 3;
        const my = (this.pos[ia * 3 + 1] + this.pos[ib * 3 + 1] + this.pos[ic * 3 + 1]) / 3;
        const mz = (this.pos[ia * 3 + 2] + this.pos[ib * 3 + 2] + this.pos[ic * 3 + 2]) / 3;
        // Target the skin surface itself, not the vertex shell:
        // lifting centroids all the way to thickness+clearance
        // ratchets the band outward step after step (return-to-rest
        // floating measured 3.9% vs 0.8% gate). Coverage only needs
        // the interior at/above the skin.
        const probe = 0.0005;
        if (!this.collider.query(mx, my, mz, probe, 0, this.hit)) continue;
        if (this.hit.distance >= -0.0002) continue;
        const push = -this.hit.distance * (1 - act);
        for (const vIdx of [ia, ib, ic]) {
          if (this.invMass[vIdx] === 0) continue;
          const v3 = vIdx * 3;
          this.pos[v3] += this.hit.nx * push;
          this.pos[v3 + 1] += this.hit.ny * push;
          this.pos[v3 + 2] += this.hit.nz * push;
          this.prevPos[v3] += this.hit.nx * push;
          this.prevPos[v3 + 1] += this.hit.ny * push;
          this.prevPos[v3 + 2] += this.hit.nz * push;
        }
      }
    }

    // calmPose blend: ease pos and prevPos toward the draped equilibrium
    // shape (same weight on both, so residual velocity is scaled, not
    // redirected). The gate is PER-VERTEX: this solver's resting contact
    // jitter keeps the garment-wide mean speed permanently high, so a
    // global quiet gate would never open — but a vertex that is itself
    // slow (e.g. lodged in a wrong fold) gets pulled home, while vertices
    // in live motion (speed above 10x the quiet threshold) are untouched.
    if (this.calmReady && this.calmBlend > 0) {
      const gateSpan = this.calmSpeed * 10;
      for (let i = 0; i < n; i++) {
        const pi = this.anchorPart[i];
        if (pi < 0) continue;
        const idx = i * 3;
        // Gate on the SMOOTHED velocity vector, not the instantaneous
        // speed: resting contact jitter is high-frequency and cancels in
        // the EMA, so a lodged-but-jittering vertex reads as quiet and
        // gets pulled home, while a vertex in sustained motion (real
        // sliding/draping) keeps a large smoothed velocity and is left
        // alone. Instantaneous speed kept the gate shut forever on
        // exactly the stuck folds calmPose exists to rescue.
        this.calmVel[idx] += (this.vel[idx] - this.calmVel[idx]) * 0.12;
        this.calmVel[idx + 1] += (this.vel[idx + 1] - this.calmVel[idx + 1]) * 0.12;
        this.calmVel[idx + 2] += (this.vel[idx + 2] - this.calmVel[idx + 2]) * 0.12;
        const sp = Math.sqrt(
          this.calmVel[idx] * this.calmVel[idx] +
            this.calmVel[idx + 1] * this.calmVel[idx + 1] +
            this.calmVel[idx + 2] * this.calmVel[idx + 2],
        );
        const gate = 1 - sp / gateSpan;
        if (gate <= 0) continue;
        // Same popliteal release as the anchor pass: the calm home
        // of a pinched back-centre vertex lies inside the opposing
        // fold wall at flexion, so the blend must let go too.
        const release =
          this.foldPair[i] >= 0
            ? this.foldRelease[i] * this.foldActivation[this.foldPair[i]]
            : 0;
        const wgt =
          this.calmBlend * (gate > 1 ? 1 : gate) * (release > 0.03 ? 0 : 1 - Math.min(release, 1));
        if (wgt <= 0) continue;
        const m = this.anchorParts[pi].matrix.elements;
        let lx = this.calmLocal[idx];
        const ly = this.calmLocal[idx + 1];
        let lz = this.calmLocal[idx + 2];
        if (this.foldWeight[i] > 0.02 && this.foldPair[i] >= 0) {
          const lift = FOLD_LIFT_MAX * this.foldWeight[i] * this.foldActivation[this.foldPair[i]];
          const radial = Math.sqrt(lx * lx + lz * lz);
          if (lift > 0 && radial > 1e-6) {
            const f = (radial + lift) / radial;
            lx *= f;
            lz *= f;
          }
        }
        const tx = m[0] * lx + m[4] * ly + m[8] * lz + m[12];
        const ty = m[1] * lx + m[5] * ly + m[9] * lz + m[13];
        const tz = m[2] * lx + m[6] * ly + m[10] * lz + m[14];
        this.pos[idx] += (tx - this.pos[idx]) * wgt;
        this.pos[idx + 1] += (ty - this.pos[idx + 1]) * wgt;
        this.pos[idx + 2] += (tz - this.pos[idx + 2]) * wgt;
        this.prevPos[idx] += (tx - this.prevPos[idx]) * wgt;
        this.prevPos[idx + 1] += (ty - this.prevPos[idx + 1]) * wgt;
        this.prevPos[idx + 2] += (tz - this.prevPos[idx + 2]) * wgt;
      }
    }
    this.collider.endStep();
  }

  /** Mean distance (m) from the current shape to the calmPose equilibrium shape. */
  calmDistance(): number {
    const n = this.vertexCount;
    let sum = 0;
    let count = 0;
    for (let i = 0; i < n; i++) {
      const pi = this.anchorPart[i];
      if (pi < 0) continue;
      const idx = i * 3;
      const m = this.anchorParts[pi].matrix.elements;
      const lx = this.calmLocal[idx];
      const ly = this.calmLocal[idx + 1];
      const lz = this.calmLocal[idx + 2];
      const tx = m[0] * lx + m[4] * ly + m[8] * lz + m[12];
      const ty = m[1] * lx + m[5] * ly + m[9] * lz + m[13];
      const tz = m[2] * lx + m[6] * ly + m[10] * lz + m[14];
      sum += Math.hypot(this.pos[idx] - tx, this.pos[idx + 1] - ty, this.pos[idx + 2] - tz);
      count++;
    }
    return count > 0 ? sum / count : 0;
  }

  /**
   * Per-vertex mean structural strain: for each structural/shear edge,
   * current length / rest length − 1, averaged over the vertex's edges.
   * A worn tight garment reads positive everywhere (it is stretched onto
   * the body by its snug rest scale), with local peaks where the fabric
   * is pulled — the signal the strain-sheen shader renders.
   */
  computeStrain(): void {
    const n = this.vertexCount;
    this.strain.fill(0);
    this.strainCount.fill(0);
    const edges = this.edgeA.length;
    for (let e = 0; e < edges; e++) {
      const a = this.edgeA[e];
      const b = this.edgeB[e];
      const ax = this.pos[a * 3];
      const ay = this.pos[a * 3 + 1];
      const az = this.pos[a * 3 + 2];
      const len = Math.hypot(this.pos[b * 3] - ax, this.pos[b * 3 + 1] - ay, this.pos[b * 3 + 2] - az);
      const s = len / this.edgeRest[e] - 1;
      this.strain[a] += s;
      this.strain[b] += s;
      this.strainCount[a]++;
      this.strainCount[b]++;
    }
    for (let i = 0; i < n; i++) {
      if (this.strainCount[i] > 0) this.strain[i] /= this.strainCount[i];
    }
  }

  /**
   * Strain-driven damage: local mean strain past the knit tear threshold
   * accumulates damage (rope edges and joint creases concentrate strain
   * well past the worn baseline). Call after computeStrain().
   */
  accumulateStrainDamage(dt: number, strength = 1): void {
    const THRESHOLD = 0.35;
    const RATE = 0.6;
    const scale = (RATE * strength * dt) / this.damageResistance;
    for (let i = 0; i < this.vertexCount; i++) {
      const over = this.strain[i] - THRESHOLD;
      if (over > 0) this.damage[i] = Math.min(2, this.damage[i] + over * scale);
    }
  }

  damageStats(): { max: number; damagedPct: number; holePct: number } {
    let max = 0;
    let damaged = 0;
    let holes = 0;
    for (let i = 0; i < this.vertexCount; i++) {
      const d = this.damage[i];
      if (d > max) max = d;
      if (d > 0.3) damaged++;
      if (d >= 1) holes++;
    }
    const n = Math.max(1, this.vertexCount);
    return { max, damagedPct: (damaged / n) * 100, holePct: (holes / n) * 100 };
  }

  /** Recomputes smooth vertex normals after physics + rope coupling. */
  recomputeNormals(): void {
    this.norm.fill(0);
    const idx = this.indices;
    const p = this.pos;
    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t] * 3;
      const b = idx[t + 1] * 3;
      const c = idx[t + 2] * 3;
      const abx = p[b] - p[a];
      const aby = p[b + 1] - p[a + 1];
      const abz = p[b + 2] - p[a + 2];
      const acx = p[c] - p[a];
      const acy = p[c + 1] - p[a + 1];
      const acz = p[c + 2] - p[a + 2];
      const nx = aby * acz - abz * acy;
      const ny = abz * acx - abx * acz;
      const nz = abx * acy - aby * acx;
      this.norm[a] += nx; this.norm[a + 1] += ny; this.norm[a + 2] += nz;
      this.norm[b] += nx; this.norm[b + 1] += ny; this.norm[b + 2] += nz;
      this.norm[c] += nx; this.norm[c + 1] += ny; this.norm[c + 2] += nz;
    }
    for (let i = 0; i < this.vertexCount; i++) {
      const o = i * 3;
      const len = Math.hypot(this.norm[o], this.norm[o + 1], this.norm[o + 2]) || 1;
      this.norm[o] /= len;
      this.norm[o + 1] /= len;
      this.norm[o + 2] /= len;
    }
  }

}
