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
  private readonly anchorParts: BodyPart[] = [];
  private readonly bindCompliance: number;
  private readonly bindDeadzone: number;
  /** Draped equilibrium shape in anchor-part local frames (calmPose). */
  private readonly calmLocal: Float32Array;
  private readonly calmBlend: number;
  private readonly calmSpeed: number;
  private readonly bindEnabled: boolean;
  private calmReady = false;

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
        // Row warp: concentrate rows around the knee (s = 0.5) without
        // adding vertices — a denser uniform grid (40x26) cleared the
        // facet sag but broke the deep-bend crease metrics, while the
        // plain 28x16 grid leaves ~7mm of facet sag over the patella.
        // Density rho(u) = 1 + 2.2*exp(-((u-0.5)/0.10)^2), integrated
        // and normalised into a monotone warp table: knee-band spacing
        // ~0.4x uniform (sagitta ~0.16x), tube ends ~1.4x. The band
        // needs the density at BEND, not just at rest: the transition
        // rows are anchored to different parts (thigh/shin), so at deep
        // flexion the surface path between them wraps the patella and
        // a long straight cloth chord between the rings cuts through
        // the bulge — short chords are the only cure.
        const WARP_N = 64;
        const warpTable = new Float32Array(WARP_N + 1);
        {
          let acc = 0;
          const rho = (u: number) => 1 + 2.2 * Math.exp(-(((u - 0.5) / 0.1) ** 2));
          let prev = rho(0);
          warpTable[0] = 0;
          for (let i = 1; i <= WARP_N; i++) {
            const u = i / WARP_N;
            const cur = rho(u);
            acc += ((prev + cur) / 2) * (1 / WARP_N);
            warpTable[i] = acc;
            prev = cur;
          }
          for (let i = 0; i <= WARP_N; i++) warpTable[i] /= acc;
        }
        const warpS = (s: number) => {
          const x = Math.min(Math.max(s, 0), 1) * WARP_N;
          const i = Math.min(Math.floor(x), WARP_N - 1);
          const f = x - i;
          return warpTable[i] * (1 - f) + warpTable[i + 1] * f;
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
    this.calmLocal = new Float32Array(n * 3);
    this.calmBlend = opts.calmBlend ?? 0.04;
    this.calmSpeed = opts.calmSpeed ?? 0.02;
    this.bindCompliance = opts.bindCompliance ?? 5e-6;
    this.bindDeadzone = opts.bindDeadzone ?? 0.004;
    const useAnchors = opts.bindAnchors ?? (opts.preset === 'stockings');
    this.bindEnabled = useAnchors;

    this.pos = new Float32Array(n * 3);
    this.prevPos = new Float32Array(n * 3);
    this.vel = new Float32Array(n * 3);
    this.invMass = new Float32Array(n).fill(1 / 0.005);
    this.norm = new Float32Array(n * 3);
    this.uvs = new Float32Array(n * 2);
    this.strain = new Float32Array(n);
    this.strainCount = new Int32Array(n);
    this.calmVel = new Float32Array(n * 3);
    this.clearance = new Float32Array(n);
    this.anchorRelease = new Uint8Array(n);
    this.foldWeight = new Float32Array(n);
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
      for (const piece of pieces) {
        for (let r = 0; r <= piece.rows; r++) {
          for (let c = 0; c < piece.cols; c++) {
            piece.point(r, c, v);
            let renderLift = 0;
            let conformed = false;
            let genNx = 0;
            let allowance = piece.conform ? FACET_ALLOWANCE : 0;
            if (this.collider.query(v.x, v.y, v.z, this.thickness, 0.06, this.hit)) {
              genNx = this.hit.nx;
              if (piece.conform) {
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
                // Place the vertex exactly at the conform clearance above
                // the real surface, whether it started inside or outside.
                const shift =
                  this.thickness + 0.0005 + allowance - (this.hit.distance + this.thickness);
                v.x += this.hit.nx * shift;
                v.y += this.hit.ny * shift;
                v.z += this.hit.nz * shift;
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
            this.pos[idx * 3] = v.x;
            this.pos[idx * 3 + 1] = v.y;
            this.pos[idx * 3 + 2] = v.z;
            this.prevPos[idx * 3] = v.x;
            this.prevPos[idx * 3 + 1] = v.y;
            this.prevPos[idx * 3 + 2] = v.z;
            this.uvs[idx * 2] = c / piece.cols;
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

  step(dt = 1 / 60): void {
    const { substeps, iterations, gravity, stretchCompliance, bendCompliance, friction, damping, thickness } =
      this.options;
    // Own the collider frame: with an externally-owned collider (the app's
    // SkinnedBody) this is a no-op second call, but for standalone
    // colliders it is the only thing keeping the caches synced to the
    // current pose — without it the contact planes silently freeze at
    // the build pose while the limbs move.
    this.collider.beginStep();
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

      // 2. Stretch & bend iterations
      const eCount = this.edgeA.length;
      const bCount = this.bendA.length;
      for (let iter = 0; iter < iterations; iter++) {
        const fwd = ((sub + iter) & 1) === 0;
        for (let k = 0; k < eCount; k++) {
          const e = fwd ? k : eCount - 1 - k;
          this.solveDist(this.edgeA[e], this.edgeB[e], this.edgeRest[e], alphaStretch, this.lambdaStretch, e);
        }
        for (let k = 0; k < bCount; k++) {
          const e = fwd ? k : bCount - 1 - k;
          this.solveDist(this.bendA[e], this.bendB[e], this.bendRest[e], alphaBend, this.lambdaBend, e);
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
          const len = Math.hypot(
            this.pos[b3] - this.pos[a3],
            this.pos[b3 + 1] - this.pos[a3 + 1],
            this.pos[b3 + 2] - this.pos[a3 + 2],
          );
          if (len > this.edgeRest[e] * 1.8) {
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
          const pi = this.anchorPart[i];
          if (pi < 0) continue;
          const w = this.invMass[i];
          if (w === 0) continue;
          const idx = i * 3;
          const m = this.anchorParts[pi].matrix.elements;
          let lx = this.anchorLocal[idx];
          const ly = this.anchorLocal[idx + 1];
          let lz = this.anchorLocal[idx + 2];
          // Fold lift, anchor side: at deep flexion the fold band's
          // home ring expands radially so the tether pulls the cloth
          // OUT to the lifted silhouette instead of fighting it.
          if (this.foldWeight[i] > 0.02 && this.foldPair[i] >= 0) {
            const lift = FOLD_LIFT_MAX * this.foldWeight[i] * this.foldActivation[this.foldPair[i]];
            const radial = Math.hypot(lx, lz);
            if (lift > 0 && radial > 1e-6) {
              const f = (radial + lift) / radial;
              lx *= f;
              lz *= f;
            }
          }
          const tx = m[0] * lx + m[4] * ly + m[8] * lz + m[12];
          const ty = m[1] * lx + m[5] * ly + m[9] * lz + m[13];
          const tz = m[2] * lx + m[6] * ly + m[10] * lz + m[14];
          const dx = this.pos[idx] - tx;
          const dy = this.pos[idx + 1] - ty;
          const dz = this.pos[idx + 2] - tz;
          const dist = Math.hypot(dx, dy, dz);
          if (dist > this.bindDeadzone) {
            const k = (w / (w + alphaBind)) * ((dist - this.bindDeadzone) / dist);
            this.pos[idx] -= dx * k;
            this.pos[idx + 1] -= dy * k;
            this.pos[idx + 2] -= dz * k;
          }
        }
      }


      // 3. Body contact projection (BVH refresh twice per frame, cached plane otherwise)
      const refreshBvh = sub === 0 || sub === Math.floor(substeps / 2);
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

        if (refreshBvh) {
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
        const tLen = Math.hypot(tx, ty, tz);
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
      for (let e = 0; e < eCount; e++) {
        const a = this.edgeA[e];
        const b = this.edgeB[e];
        const rest = this.edgeRest[e];
        const a3 = a * 3;
        const b3 = b * 3;
        const ex = this.pos[b3] - this.pos[a3];
        const ey = this.pos[b3 + 1] - this.pos[a3 + 1];
        const ez = this.pos[b3 + 2] - this.pos[a3 + 2];
        const len = Math.hypot(ex, ey, ez);
        if (len < rest * 1.25 || len < 0.03) continue;
        const probe = thickness + (this.clearance[a] + this.clearance[b]) / 2;
        for (const t of [0.25, 0.5, 0.75]) {
          const mx = this.pos[a3] + ex * t;
          const my = this.pos[a3 + 1] + ey * t;
          const mz = this.pos[a3 + 2] + ez * t;
          if (!this.collider.query(mx, my, mz, probe, 0.05, this.hit)) continue;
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
        for (let t = 0; t < triCount; t++) {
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
          curMax = Math.hypot(abx, aby, abz);
          const bcx = this.pos[c3] - this.pos[b3];
          const bcy = this.pos[c3 + 1] - this.pos[b3 + 1];
          const bcz = this.pos[c3 + 2] - this.pos[b3 + 2];
          const lbc = Math.hypot(bcx, bcy, bcz);
          if (lbc > curMax) curMax = lbc;
          const cax = this.pos[a3] - this.pos[c3];
          const cay = this.pos[a3 + 1] - this.pos[c3 + 1];
          const caz = this.pos[a3 + 2] - this.pos[c3 + 2];
          const lca = Math.hypot(cax, cay, caz);
          if (lca > curMax) curMax = lca;
          if (curMax < this.triRestMax[t] * 1.25 || curMax < 0.03) continue;
          const mx = (this.pos[a3] + this.pos[b3] + this.pos[c3]) / 3;
          const my = (this.pos[a3 + 1] + this.pos[b3 + 1] + this.pos[c3 + 1]) / 3;
          const mz = (this.pos[a3 + 2] + this.pos[b3 + 2] + this.pos[c3 + 2]) / 3;
          const probe =
            thickness + (this.clearance[ia] + this.clearance[ib] + this.clearance[ic]) / 3;
          if (!this.collider.query(mx, my, mz, probe, 0.05, this.hit)) continue;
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
          const probe = thickness + this.clearance[i] + bonus;
          if (!this.collider.query(this.pos[idx], this.pos[idx + 1], this.pos[idx + 2], probe, 0.02, this.hit)) continue;
          if (this.hit.distance >= 0) continue;
          const push = -this.hit.distance;
          this.pos[idx] += this.hit.nx * push;
          this.pos[idx + 1] += this.hit.ny * push;
          this.pos[idx + 2] += this.hit.nz * push;
          this.prevPos[idx] += this.hit.nx * push;
          this.prevPos[idx + 1] += this.hit.ny * push;
          this.prevPos[idx + 2] += this.hit.nz * push;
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
        const sp = Math.hypot(this.calmVel[idx], this.calmVel[idx + 1], this.calmVel[idx + 2]);
        const gate = 1 - sp / gateSpan;
        if (gate <= 0) continue;
        const wgt = this.calmBlend * (gate > 1 ? 1 : gate);
        const m = this.anchorParts[pi].matrix.elements;
        let lx = this.calmLocal[idx];
        const ly = this.calmLocal[idx + 1];
        let lz = this.calmLocal[idx + 2];
        if (this.foldWeight[i] > 0.02 && this.foldPair[i] >= 0) {
          const lift = FOLD_LIFT_MAX * this.foldWeight[i] * this.foldActivation[this.foldPair[i]];
          const radial = Math.hypot(lx, lz);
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

  private solveDist(
    i0: number,
    i1: number,
    rest: number,
    alphaTilde: number,
    lambdas: Float32Array,
    lambdaIdx: number,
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
    const dLambda = (-c - alphaTilde * lambdas[lambdaIdx]) / (wSum + alphaTilde);
    lambdas[lambdaIdx] += dLambda;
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
