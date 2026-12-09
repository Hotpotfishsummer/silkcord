import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import type { BodyMesh } from '../body/types';
import type { ProceduralMeshData } from '../body/proceduralTorso';
import type { BodyCollider, ContactHit } from './collider';

export interface SoftTissueConfig {
  /** Elastic stiffness multiplier (higher = firmer, lower = softer/more jiggly). */
  stiffness: number;
  /** Velocity damping factor (lower = bouncier oscillation, higher = more damped). */
  damping: number;
  /** Gravity sag scale on soft regions (0 = none, 1 = natural). */
  gravityScale: number;
  /** Volume-preserving flanking bulge strength when compressed. */
  bulgeStrength: number;
  /** Viscoelastic creep accumulation rate (0 = purely elastic, 1 = realistic crease memory). */
  creepRate: number;
  /** Viscoelastic crease recovery time constant in seconds. */
  creepRecoverySec: number;
  /** Number of XPBD substeps per fixed frame. */
  substeps: number;
}

export const DEFAULT_SOFT_TISSUE_CONFIG: SoftTissueConfig = {
  stiffness: 1.0,
  damping: 0.22,
  gravityScale: 0.45,
  bulgeStrength: 0.75,
  creepRate: 1.0,
  creepRecoverySec: 4.5,
  substeps: 3,
};

export interface TissueRopeSource {
  positions(): Float32Array;
  contactDepths(): Float32Array;
  radius: number;
}

export interface TissueStats {
  maxDisplacementMm: number;
  maxCompressionMm: number;
  maxBulgeMm: number;
  maxCreepMm: number;
  rmsVelocity: number;
}

const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _nA = new THREE.Vector3();
const _nB = new THREE.Vector3();
const _nC = new THREE.Vector3();
const _bary = new THREE.Vector3();
const _queryPt = new THREE.Vector3();
const _hitTarget = { point: new THREE.Vector3(), distance: 0, faceIndex: 0 };

/**
 * Surface-embedded XPBD soft-tissue solver implementing `BodyCollider`.
 *
 * Models subcutaneous flesh over a kinematic posed body surface with:
 * - Bone-anchor elastic tethers (inertia jiggle + underdamped bounce)
 * - Surface membrane edge constraints (tangential drag/shear + wave propagation)
 * - Local volume-preserving flanking bulge under compression
 * - Inner bone-core compression limits (zero blow-up / inversion)
 * - Viscoelastic creep memory (lingering creases that recover slowly)
 * - Incremental `MeshBVH.refit()` so ropes & raycasts interact with the live deformed flesh
 */
export class SoftTissueSim implements BodyCollider {
  readonly renderMesh: BodyMesh;
  readonly config: SoftTissueConfig;

  /** Per-vertex current inward compression depth (metres, >= 0). */
  readonly compression: Float32Array;
  /** Per-vertex current outward bulge displacement (metres, >= 0). */
  readonly bulge: Float32Array;
  /** Per-vertex viscoelastic residual crease depth (metres, >= 0). */
  readonly creep: Float32Array;

  private readonly data: ProceduralMeshData;
  private readonly vertCount: number;
  private readonly restPos: Float32Array;
  private readonly restNorm: Float32Array;
  private readonly pos: Float32Array;
  private readonly prevPos: Float32Array;
  private readonly prevStepPos: Float32Array;
  private readonly vel: Float32Array;
  private readonly norm: Float32Array;
  private readonly extForce: Float32Array;
  private readonly tmpBulge: Float32Array;
  private readonly activeVerts: Uint32Array;

  private readonly bvhGeom: THREE.BufferGeometry;
  private readonly bvh: MeshBVH;

  constructor(
    data: ProceduralMeshData,
    initialRestPos: Float32Array,
    initialRestNorm: Float32Array,
    config: Partial<SoftTissueConfig> = {},
  ) {
    this.data = data;
    this.config = { ...DEFAULT_SOFT_TISSUE_CONFIG, ...config };
    this.vertCount = data.restPositions.length / 3;

    this.restPos = new Float32Array(initialRestPos);
    this.restNorm = new Float32Array(initialRestNorm);
    this.pos = new Float32Array(initialRestPos);
    this.prevPos = new Float32Array(initialRestPos);
    this.prevStepPos = new Float32Array(initialRestPos);
    this.vel = new Float32Array(this.vertCount * 3);
    this.norm = new Float32Array(initialRestNorm);
    this.extForce = new Float32Array(this.vertCount * 3);
    this.compression = new Float32Array(this.vertCount);
    this.bulge = new Float32Array(this.vertCount);
    this.creep = new Float32Array(this.vertCount);
    this.tmpBulge = new Float32Array(this.vertCount);

    const active: number[] = [];
    for (let i = 0; i < this.vertCount; i++) {
      if (data.softness[i] > 0.01) active.push(i);
    }
    this.activeVerts = new Uint32Array(active);

    this.renderMesh = {
      positions: this.pos,
      normals: this.norm,
      indices: data.indices,
    };

    this.bvhGeom = new THREE.BufferGeometry();
    this.bvhGeom.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.bvhGeom.setIndex(new THREE.BufferAttribute(data.indices, 1));
    this.bvh = new MeshBVH(this.bvhGeom, { indirect: false });
  }

  /** Syncs the kinematic target surface from the underlying body pose. */
  setRestSurface(posedPositions: Float32Array, posedNormals: Float32Array): void {
    this.restPos.set(posedPositions);
    this.restNorm.set(posedNormals);
  }

  /** Resets all dynamic soft-tissue deformation, velocity, and residual creases. */
  reset(): void {
    this.pos.set(this.restPos);
    this.prevPos.set(this.restPos);
    this.prevStepPos.set(this.restPos);
    this.norm.set(this.restNorm);
    this.vel.fill(0);
    this.extForce.fill(0);
    this.compression.fill(0);
    this.bulge.fill(0);
    this.creep.fill(0);
    this.bvh.refit();
  }

  /** Applies an instantaneous velocity impulse (e.g. body jiggle/shake test) weighted by softness. */
  applyImpulse(vx: number, vy: number, vz: number): void {
    const soft = this.data.softness;
    const thick = this.data.thickness;
    for (let k = 0; k < this.activeVerts.length; k++) {
      const i = this.activeVerts[k];
      const w = soft[i] * Math.min(1.5, thick[i] / 0.018);
      const i3 = i * 3;
      this.vel[i3] += vx * w;
      this.vel[i3 + 1] += vy * w;
      this.vel[i3 + 2] += vz * w;
    }
  }

  /**
   * Applies a smooth Wendland-C2 localized drag force pulling skin from `anchor` toward `target`.
   * Call every frame while the user drags the mouse on the body surface.
   */
  applyDrag(
    anchorX: number,
    anchorY: number,
    anchorZ: number,
    targetX: number,
    targetY: number,
    targetZ: number,
    radius = 0.075,
    strength = 420,
  ): void {
    const rSq = radius * radius;
    const dxT = targetX - anchorX;
    const dyT = targetY - anchorY;
    const dzT = targetZ - anchorZ;
    const soft = this.data.softness;

    for (let k = 0; k < this.activeVerts.length; k++) {
      const i = this.activeVerts[k];
      const i3 = i * 3;
      const rx = this.pos[i3] - anchorX;
      const ry = this.pos[i3 + 1] - anchorY;
      const rz = this.pos[i3 + 2] - anchorZ;
      const dSq = rx * rx + ry * ry + rz * rz;
      if (dSq >= rSq) continue;
      const q = Math.sqrt(dSq) / radius;
      const w = (1 - q) * (1 - q) * (1 - q) * (1 + 3 * q); // Wendland C2
      const gain = strength * w * (0.25 + 0.75 * soft[i]);
      this.extForce[i3] += dxT * gain;
      this.extForce[i3 + 1] += dyT * gain;
      this.extForce[i3 + 2] += dzT * gain;
    }
  }

  /**
   * Applies a smooth inward normal press (finger/probe poke) at `point` along `-normal`.
   */
  applyPoke(
    px: number,
    py: number,
    pz: number,
    nx: number,
    ny: number,
    nz: number,
    radius = 0.045,
    pressure = 14,
  ): void {
    const rSq = radius * radius;
    const soft = this.data.softness;

    for (let k = 0; k < this.activeVerts.length; k++) {
      const i = this.activeVerts[k];
      const i3 = i * 3;
      const rx = this.pos[i3] - px;
      const ry = this.pos[i3 + 1] - py;
      const rz = this.pos[i3 + 2] - pz;
      const dSq = rx * rx + ry * ry + rz * rz;
      if (dSq >= rSq) continue;
      const q = Math.sqrt(dSq) / radius;
      const w = (1 - q) * (1 - q);
      const mag = pressure * w * (0.3 + 0.7 * soft[i]);
      this.extForce[i3] -= nx * mag;
      this.extForce[i3 + 1] -= ny * mag;
      this.extForce[i3 + 2] -= nz * mag;
    }
  }

  /**
   * Injects bidirectional rope contact indentation forces into the soft-tissue layer.
   * Ropes press vertices inward along local surface normals, exciting bulge and creep.
   */
  applyRopeContacts(ropes: readonly TissueRopeSource[]): void {
    if (ropes.length === 0) return;

    let minX = Infinity, minY = Infinity, minZ = Infinity;
    let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
    let maxInfluence = 0;
    let activeContacts = 0;

    for (const rope of ropes) {
      const depths = rope.contactDepths();
      const rPos = rope.positions();
      const inf = rope.radius * 2.4;
      for (let i = 0; i < depths.length; i++) {
        if (depths[i] <= 1e-5) continue;
        const x = rPos[i * 3];
        const y = rPos[i * 3 + 1];
        const z = rPos[i * 3 + 2];
        if (x < minX) minX = x;
        if (y < minY) minY = y;
        if (z < minZ) minZ = z;
        if (x > maxX) maxX = x;
        if (y > maxY) maxY = y;
        if (z > maxZ) maxZ = z;
        if (inf > maxInfluence) maxInfluence = inf;
        activeContacts++;
      }
    }
    if (activeContacts === 0) return;

    minX -= maxInfluence;
    minY -= maxInfluence;
    minZ -= maxInfluence;
    maxX += maxInfluence;
    maxY += maxInfluence;
    maxZ += maxInfluence;

    const soft = this.data.softness;
    for (let k = 0; k < this.activeVerts.length; k++) {
      const v = this.activeVerts[k];
      const v3 = v * 3;
      const vx = this.restPos[v3];
      const vy = this.restPos[v3 + 1];
      const vz = this.restPos[v3 + 2];
      if (vx < minX || vx > maxX || vy < minY || vy > maxY || vz < minZ || vz > maxZ) continue;

      let maxIndent = 0;
      for (const rope of ropes) {
        const depths = rope.contactDepths();
        const rPos = rope.positions();
        const coreR = rope.radius * 2.1;
        const coreRSq = coreR * coreR;
        for (let i = 0; i < depths.length; i++) {
          const d = depths[i];
          if (d <= 1e-5) continue;
          const p3 = i * 3;
          const dx = vx - rPos[p3];
          const dy = vy - rPos[p3 + 1];
          const dz = vz - rPos[p3 + 2];
          const dSq = dx * dx + dy * dy + dz * dz;
          if (dSq >= coreRSq) continue;
          const w = 1 - dSq / coreRSq;
          const ind = d * w * w;
          if (ind > maxIndent) maxIndent = ind;
        }
      }

      if (maxIndent > 1e-5) {
        const forceMag = maxIndent * 2400 * (0.35 + 0.65 * soft[v]);
        this.extForce[v3] -= this.restNorm[v3] * forceMag;
        this.extForce[v3 + 1] -= this.restNorm[v3 + 1] * forceMag;
        this.extForce[v3 + 2] -= this.restNorm[v3 + 2] * forceMag;
      }
    }
  }

  /** Steps the XPBD soft-tissue simulation forward by `dt` seconds and updates normals + BVH. */
  step(dt: number): void {
    if (dt <= 0) return;
    this.prevStepPos.set(this.pos);

    const substeps = Math.max(1, this.config.substeps);
    const h = dt / substeps;
    const h2 = h * h;

    const soft = this.data.softness;
    const thick = this.data.thickness;
    const edges = this.data.edges;
    const restLens = this.data.edgeRestLengths;
    const nbrOff = this.data.neighborOffsets;
    const nbrs = this.data.neighbors;

    // Velocity damping per substep
    const dampFactor = Math.exp(-this.config.damping * 9.5 * h);
    const gravY = -9.81 * 0.14 * this.config.gravityScale;
    const stiffMult = Math.max(0.1, this.config.stiffness);

    // Pinned vertices immediately track restPos
    for (let i = 0; i < this.vertCount; i++) {
      if (soft[i] <= 0.01) {
        const i3 = i * 3;
        this.pos[i3] = this.restPos[i3];
        this.pos[i3 + 1] = this.restPos[i3 + 1];
        this.pos[i3 + 2] = this.restPos[i3 + 2];
        this.vel[i3] = 0;
        this.vel[i3 + 1] = 0;
        this.vel[i3 + 2] = 0;
      }
    }

    for (let s = 0; s < substeps; s++) {
      // 1. Semi-implicit integration of active soft-tissue vertices
      for (let k = 0; k < this.activeVerts.length; k++) {
        const i = this.activeVerts[k];
        const i3 = i * 3;
        this.prevPos[i3] = this.pos[i3];
        this.prevPos[i3 + 1] = this.pos[i3 + 1];
        this.prevPos[i3 + 2] = this.pos[i3 + 2];

        const gScale = soft[i] * soft[i] * Math.min(1.5, thick[i] / 0.02);
        const vx = (this.vel[i3] + this.extForce[i3] * h) * dampFactor;
        const vy = (this.vel[i3 + 1] + (gravY * gScale + this.extForce[i3 + 1]) * h) * dampFactor;
        const vz = (this.vel[i3 + 2] + this.extForce[i3 + 2] * h) * dampFactor;

        this.pos[i3] += vx * h;
        this.pos[i3 + 1] += vy * h;
        this.pos[i3 + 2] += vz * h;
      }

      // 2. Compute local volume-preserving flanking bulge target from active elastic compression
      this.tmpBulge.fill(0);
      const bulgeK = this.config.bulgeStrength;
      if (bulgeK > 0) {
        for (let k = 0; k < this.activeVerts.length; k++) {
          const i = this.activeVerts[k];
          const i3 = i * 3;
          const dn =
            (this.pos[i3] - this.restPos[i3]) * this.restNorm[i3] +
            (this.pos[i3 + 1] - this.restPos[i3 + 1]) * this.restNorm[i3 + 1] +
            (this.pos[i3 + 2] - this.restPos[i3 + 2]) * this.restNorm[i3 + 2];
          const activeComp = Math.max(0, -dn - this.creep[i]);
          if (activeComp <= 1e-4) continue;
          const start = nbrOff[i];
          const end = nbrOff[i + 1];
          const deg = end - start;
          if (deg > 0) {
            const share = (activeComp * bulgeK * 0.55) / deg;
            for (let p = start; p < end; p++) {
              const j = nbrs[p];
              if (soft[j] > 0.05) {
                this.tmpBulge[j] += share * soft[j];
              }
            }
          }
        }
      }

      // 3. Bone-anchor elastic tether constraint (normal + tangential compliance)
      for (let k = 0; k < this.activeVerts.length; k++) {
        const i = this.activeVerts[k];
        const i3 = i * 3;
        const nx = this.restNorm[i3];
        const ny = this.restNorm[i3 + 1];
        const nz = this.restNorm[i3 + 2];

        // Target shifts inward by viscoelastic creep and outward by flanking volume bulge
        const bulgeOffset = Math.min(this.tmpBulge[i], thick[i] * 0.35);
        const netOffset = bulgeOffset - this.creep[i];
        const tx = this.restPos[i3] + nx * netOffset;
        const ty = this.restPos[i3 + 1] + ny * netOffset;
        const tz = this.restPos[i3 + 2] + nz * netOffset;

        const dx = this.pos[i3] - tx;
        const dy = this.pos[i3 + 1] - ty;
        const dz = this.pos[i3 + 2] - tz;

        // Decompose into normal and tangential displacement
        const dn = dx * nx + dy * ny + dz * nz;
        const tdx = dx - dn * nx;
        const tdy = dy - dn * ny;
        const tdz = dz - dn * nz;

        // Softness & thickness set natural frequency (~4-8 Hz on soft lobes -> lively jiggle)
        const mob = soft[i] * (0.45 + 0.55 * Math.min(1.4, thick[i] / 0.02));
        const alphaNorm = (0.0016 * mob * mob) / stiffMult;
        const alphaTang = (0.0010 * mob * mob) / stiffMult;

        const wNorm = 1 / (1 + alphaNorm / h2);
        const wTang = 1 / (1 + alphaTang / h2);

        this.pos[i3] -= dn * nx * wNorm + tdx * wTang;
        this.pos[i3 + 1] -= dn * ny * wNorm + tdy * wTang;
        this.pos[i3 + 2] -= dn * nz * wNorm + tdz * wTang;
      }

      // 3. Surface membrane edge strain constraint (couples neighboring skin during drag/indent)
      const alphaEdge = 0.00045 / stiffMult;
      const edgeDenomAdd = alphaEdge / h2;
      const edgeCount = restLens.length;
      for (let e = 0; e < edgeCount; e++) {
        const a = edges[e * 2];
        const b = edges[e * 2 + 1];
        const wa = soft[a];
        const wb = soft[b];
        const wSum = wa + wb;
        if (wSum <= 1e-4) continue;

        const a3 = a * 3;
        const b3 = b * 3;
        const dx = this.pos[b3] - this.pos[a3];
        const dy = this.pos[b3 + 1] - this.pos[a3 + 1];
        const dz = this.pos[b3 + 2] - this.pos[a3 + 2];
        const len = Math.hypot(dx, dy, dz);
        if (len < 1e-7) continue;

        const diff = (len - restLens[e]) / (len * (wSum + edgeDenomAdd));
        const ca = wa * diff;
        const cb = wb * diff;

        this.pos[a3] += dx * ca;
        this.pos[a3 + 1] += dy * ca;
        this.pos[a3 + 2] += dz * ca;
        this.pos[b3] -= dx * cb;
        this.pos[b3 + 1] -= dy * cb;
        this.pos[b3 + 2] -= dz * cb;
      }

      // 4. Inner bone-core compression limit (never penetrate deeper than 85% of subcutaneous thickness)
      for (let k = 0; k < this.activeVerts.length; k++) {
        const i = this.activeVerts[k];
        const i3 = i * 3;
        const nx = this.restNorm[i3];
        const ny = this.restNorm[i3 + 1];
        const nz = this.restNorm[i3 + 2];
        const dx = this.pos[i3] - this.restPos[i3];
        const dy = this.pos[i3 + 1] - this.restPos[i3 + 1];
        const dz = this.pos[i3 + 2] - this.restPos[i3 + 2];
        const dn = dx * nx + dy * ny + dz * nz;

        const maxIn = thick[i] * 0.85;
        if (dn < -maxIn) {
          const push = -maxIn - dn;
          this.pos[i3] += nx * push;
          this.pos[i3 + 1] += ny * push;
          this.pos[i3 + 2] += nz * push;
        }
      }

      // 5. Safety max-stretch clamp & velocity update
      const invH = 1 / h;
      for (let k = 0; k < this.activeVerts.length; k++) {
        const i = this.activeVerts[k];
        const i3 = i * 3;

        const ox = this.pos[i3] - this.restPos[i3];
        const oy = this.pos[i3 + 1] - this.restPos[i3 + 1];
        const oz = this.pos[i3 + 2] - this.restPos[i3 + 2];
        const dist = Math.hypot(ox, oy, oz);
        const maxDisp = Math.max(0.012, thick[i] * 2.2);
        if (dist > maxDisp) {
          const scale = maxDisp / dist;
          this.pos[i3] = this.restPos[i3] + ox * scale;
          this.pos[i3 + 1] = this.restPos[i3 + 1] + oy * scale;
          this.pos[i3 + 2] = this.restPos[i3 + 2] + oz * scale;
        }

        this.vel[i3] = (this.pos[i3] - this.prevPos[i3]) * invH;
        this.vel[i3 + 1] = (this.pos[i3 + 1] - this.prevPos[i3 + 1]) * invH;
        this.vel[i3 + 2] = (this.pos[i3 + 2] - this.prevPos[i3 + 2]) * invH;
      }
    }

    // Clear per-frame external forces after substeps
    this.extForce.fill(0);

    // 6. Update diagnostic compression/bulge & viscoelastic creep state
    const creepRate = this.config.creepRate;
    const loadAlpha = 1 - Math.exp(-dt * 2.2 * creepRate);
    const recoverDecay = Math.exp(-dt / Math.max(0.3, this.config.creepRecoverySec));

    for (let i = 0; i < this.vertCount; i++) {
      const i3 = i * 3;
      const dn =
        (this.pos[i3] - this.restPos[i3]) * this.restNorm[i3] +
        (this.pos[i3 + 1] - this.restPos[i3 + 1]) * this.restNorm[i3 + 1] +
        (this.pos[i3 + 2] - this.restPos[i3 + 2]) * this.restNorm[i3 + 2];

      const comp = dn < 0 ? -dn : 0;
      this.compression[i] = comp;
      this.bulge[i] = dn > 0 ? dn : 0;

      if (creepRate > 0 && soft[i] > 0.05) {
        const activeComp = Math.max(0, comp - this.creep[i]);
        const targetCreep =
          activeComp > 0.001 ? Math.min(thick[i] * 0.42, comp * 0.52) : 0;
        if (targetCreep > this.creep[i]) {
          this.creep[i] += (targetCreep - this.creep[i]) * loadAlpha;
        } else {
          this.creep[i] *= recoverDecay;
          if (this.creep[i] < 1e-6) this.creep[i] = 0;
        }
      } else {
        this.creep[i] = 0;
      }
    }

    // 7. Recompute smooth vertex normals and refit BVH for live collision & raycasting
    this.recomputeNormals();
    this.bvh.refit();
  }

  /**
   * Commits externally computed positions (e.g. from the WebGPU compute accelerator),
   * updating smooth normals and optionally refitting the collision BVH.
   */
  commitExternalUpdate(refitBvh = true): void {
    this.prevStepPos.set(this.pos);
    this.recomputeNormals();
    if (refitBvh) this.bvh.refit();
  }

  /** Raycasts against the live deformed soft-tissue mesh via BVH. */
  raycast(ray: THREE.Ray): { point: THREE.Vector3; normal: THREE.Vector3; distance: number } | null {
    const hit = this.bvh.raycastFirst(ray, THREE.FrontSide);
    if (!hit || hit.faceIndex == null) return null;
    const tri = hit.faceIndex * 3;
    const i0 = this.data.indices[tri];
    const i1 = this.data.indices[tri + 1];
    const i2 = this.data.indices[tri + 2];
    const i0_3 = i0 * 3;
    const i1_3 = i1 * 3;
    const i2_3 = i2 * 3;
    _vA.set(this.pos[i0_3], this.pos[i0_3 + 1], this.pos[i0_3 + 2]);
    _vB.set(this.pos[i1_3], this.pos[i1_3 + 1], this.pos[i1_3 + 2]);
    _vC.set(this.pos[i2_3], this.pos[i2_3 + 1], this.pos[i2_3 + 2]);
    THREE.Triangle.getBarycoord(hit.point, _vA, _vB, _vC, _bary);

    const nx =
      this.norm[i0_3] * _bary.x + this.norm[i1_3] * _bary.y + this.norm[i2_3] * _bary.z;
    const ny =
      this.norm[i0_3 + 1] * _bary.x + this.norm[i1_3 + 1] * _bary.y + this.norm[i2_3 + 1] * _bary.z;
    const nz =
      this.norm[i0_3 + 2] * _bary.x + this.norm[i1_3 + 2] * _bary.y + this.norm[i2_3 + 2] * _bary.z;
    const normal = new THREE.Vector3(nx, ny, nz).normalize();
    return { point: hit.point.clone(), normal, distance: hit.distance };
  }

  /** Summary metrics for HUD display and headless verification. */
  stats(): TissueStats {
    let maxDisp = 0;
    let maxComp = 0;
    let maxBulge = 0;
    let maxCreep = 0;
    let vSqSum = 0;

    for (let i = 0; i < this.vertCount; i++) {
      const i3 = i * 3;
      const d = Math.hypot(
        this.pos[i3] - this.restPos[i3],
        this.pos[i3 + 1] - this.restPos[i3 + 1],
        this.pos[i3 + 2] - this.restPos[i3 + 2],
      );
      if (d > maxDisp) maxDisp = d;
      if (this.compression[i] > maxComp) maxComp = this.compression[i];
      if (this.bulge[i] > maxBulge) maxBulge = this.bulge[i];
      if (this.creep[i] > maxCreep) maxCreep = this.creep[i];
      vSqSum +=
        this.vel[i3] * this.vel[i3] +
        this.vel[i3 + 1] * this.vel[i3 + 1] +
        this.vel[i3 + 2] * this.vel[i3 + 2];
    }

    return {
      maxDisplacementMm: maxDisp * 1000,
      maxCompressionMm: maxComp * 1000,
      maxBulgeMm: maxBulge * 1000,
      maxCreepMm: maxCreep * 1000,
      rmsVelocity: Math.sqrt(vSqSum / Math.max(1, this.activeVerts.length)),
    };
  }

  // --- BodyCollider implementation ---
  beginStep(): void {
    // BVH is already kept up-to-date by `step()`.
  }

  endStep(): void {
    // Previous step positions are captured at the beginning of `step()`.
  }

  query(
    x: number,
    y: number,
    z: number,
    ropeRadius: number,
    maxDist: number,
    out: ContactHit,
  ): boolean {
    _queryPt.set(x, y, z);
    const hit = this.bvh.closestPointToPoint(
      _queryPt,
      _hitTarget,
      0,
      ropeRadius + Math.max(0.015, maxDist + 0.004),
    );
    if (!hit) return false;

    const tri = hit.faceIndex * 3;
    const i0 = this.data.indices[tri];
    const i1 = this.data.indices[tri + 1];
    const i2 = this.data.indices[tri + 2];
    const i0_3 = i0 * 3;
    const i1_3 = i1 * 3;
    const i2_3 = i2 * 3;

    _vA.set(this.pos[i0_3], this.pos[i0_3 + 1], this.pos[i0_3 + 2]);
    _vB.set(this.pos[i1_3], this.pos[i1_3 + 1], this.pos[i1_3 + 2]);
    _vC.set(this.pos[i2_3], this.pos[i2_3 + 1], this.pos[i2_3 + 2]);

    THREE.Triangle.getBarycoord(hit.point, _vA, _vB, _vC, _bary);
    const u = _bary.x;
    const v = _bary.y;
    const w = _bary.z;

    _nA.set(this.norm[i0_3], this.norm[i0_3 + 1], this.norm[i0_3 + 2]);
    _nB.set(this.norm[i1_3], this.norm[i1_3 + 1], this.norm[i1_3 + 2]);
    _nC.set(this.norm[i2_3], this.norm[i2_3 + 1], this.norm[i2_3 + 2]);

    let nx = _nA.x * u + _nB.x * v + _nC.x * w;
    let ny = _nA.y * u + _nB.y * v + _nC.y * w;
    let nz = _nA.z * u + _nB.z * v + _nC.z * w;
    const nLen = Math.hypot(nx, ny, nz) || 1;
    nx /= nLen;
    ny /= nLen;
    nz /= nLen;

    const dx = x - hit.point.x;
    const dy = y - hit.point.y;
    const dz = z - hit.point.z;
    const signedDist = dx * nx + dy * ny + dz * nz - ropeRadius;
    if (signedDist >= maxDist) return false;

    out.distance = signedDist;
    out.nx = nx;
    out.ny = ny;
    out.nz = nz;

    const prevX =
      this.prevStepPos[i0_3] * u + this.prevStepPos[i1_3] * v + this.prevStepPos[i2_3] * w;
    const prevY =
      this.prevStepPos[i0_3 + 1] * u +
      this.prevStepPos[i1_3 + 1] * v +
      this.prevStepPos[i2_3 + 1] * w;
    const prevZ =
      this.prevStepPos[i0_3 + 2] * u +
      this.prevStepPos[i1_3 + 2] * v +
      this.prevStepPos[i2_3 + 2] * w;
    out.vx = hit.point.x - prevX;
    out.vy = hit.point.y - prevY;
    out.vz = hit.point.z - prevZ;

    const soft = this.data.softness;
    const thick = this.data.thickness;
    out.softness = 0.25 + 1.55 * (soft[i0] * u + soft[i1] * v + soft[i2] * w);
    out.maxIndent = (thick[i0] * u + thick[i1] * v + thick[i2] * w) * 0.5;
    return true;
  }

  private recomputeNormals(): void {
    const pos = this.pos;
    const norm = this.norm;
    const idx = this.data.indices;
    norm.fill(0);

    for (let t = 0; t < idx.length; t += 3) {
      const a = idx[t] * 3;
      const b = idx[t + 1] * 3;
      const c = idx[t + 2] * 3;
      const abx = pos[b] - pos[a];
      const aby = pos[b + 1] - pos[a + 1];
      const abz = pos[b + 2] - pos[a + 2];
      const acx = pos[c] - pos[a];
      const acy = pos[c + 1] - pos[a + 1];
      const acz = pos[c + 2] - pos[a + 2];

      const fnx = aby * acz - abz * acy;
      const fny = abz * acx - abx * acz;
      const fnz = abx * acy - aby * acx;

      norm[a] += fnx;
      norm[a + 1] += fny;
      norm[a + 2] += fnz;
      norm[b] += fnx;
      norm[b + 1] += fny;
      norm[b + 2] += fnz;
      norm[c] += fnx;
      norm[c + 1] += fny;
      norm[c + 2] += fnz;
    }

    for (let i = 0; i < norm.length; i += 3) {
      const len = Math.hypot(norm[i], norm[i + 1], norm[i + 2]);
      if (len > 1e-8) {
        norm[i] /= len;
        norm[i + 1] /= len;
        norm[i + 2] /= len;
      }
    }
  }
}
