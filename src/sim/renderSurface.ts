import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';

export interface RenderSurfaceHit {
  /** Signed distance from the query point to the surface (negative = inside). */
  distance: number;
  /** Outward unit normal at the closest point (barycentric-interpolated). */
  nx: number;
  ny: number;
  nz: number;
}

const _pt = new THREE.Vector3();
const _target: { point: THREE.Vector3; distance: number; faceIndex: number } = {
  point: new THREE.Vector3(),
  distance: 0,
  faceIndex: 0,
};
const _vA = new THREE.Vector3();
const _vB = new THREE.Vector3();
const _vC = new THREE.Vector3();
const _bary = new THREE.Vector3();

/**
 * A posed snapshot of the surface the user actually SEES, queryable for
 * signed distance. In the default vrm_soft display mode the rendered body
 * is a Phong-subdivided skin whose curved surface bulges outward from the
 * flat collision mesh by up to ~2.5mm on high-curvature areas (calf,
 * ankle, knee) — enough to swallow a 1-2mm-thick stocking whole. Tight
 * garments sample this surface at build time and carry the difference as
 * a per-vertex clearance, so they conform to the rendered body, not just
 * the collision proxy (the Filament principle: one surface truth).
 *
 * The snapshot is taken at the pose in effect when the garment is built;
 * the bulge field is a local curvature property and is approximately
 * pose-invariant, so the stored clearances stay valid as the body moves.
 */
export class RenderSurface {
  private readonly bvh: MeshBVH;
  private readonly positions: Float32Array;
  private readonly normals: Float32Array;
  private readonly indices: Uint32Array;

  constructor(positions: Float32Array, normals: Float32Array, indices: Uint32Array) {
    // Copy ALL buffers, indices included. The caller's index array is
    // typically shared with a live collider's BVH geometry, and the
    // MeshBVH build below reorders its geometry's index buffer IN PLACE
    // (non-indirect primitiveBuffer === geometry.index.array). Building
    // over the shared array scrambles the live BVH's primitive order —
    // its node bounds then describe other triangles until its next
    // refit, and any cloth conformed in that window is born shredded.
    this.positions = new Float32Array(positions);
    this.normals = new Float32Array(normals);
    this.indices = new Uint32Array(indices);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));
    geo.setIndex(new THREE.BufferAttribute(this.indices, 1));
    this.bvh = new MeshBVH(geo);
  }

  query(x: number, y: number, z: number, maxDist: number, out: RenderSurfaceHit): boolean {
    _pt.set(x, y, z);
    const hit = this.bvh.closestPointToPoint(_pt, _target, 0, maxDist);
    if (!hit) return false;
    const tri = hit.faceIndex * 3;
    const i0 = this.indices[tri] * 3;
    const i1 = this.indices[tri + 1] * 3;
    const i2 = this.indices[tri + 2] * 3;
    _vA.set(this.positions[i0], this.positions[i0 + 1], this.positions[i0 + 2]);
    _vB.set(this.positions[i1], this.positions[i1 + 1], this.positions[i1 + 2]);
    _vC.set(this.positions[i2], this.positions[i2 + 1], this.positions[i2 + 2]);
    THREE.Triangle.getBarycoord(hit.point, _vA, _vB, _vC, _bary);
    let nx =
      this.normals[i0] * _bary.x + this.normals[i1] * _bary.y + this.normals[i2] * _bary.z;
    let ny =
      this.normals[i0 + 1] * _bary.x + this.normals[i1 + 1] * _bary.y + this.normals[i2 + 1] * _bary.z;
    let nz =
      this.normals[i0 + 2] * _bary.x + this.normals[i1 + 2] * _bary.y + this.normals[i2 + 2] * _bary.z;
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len;
    ny /= len;
    nz /= len;
    out.distance =
      (x - hit.point.x) * nx + (y - hit.point.y) * ny + (z - hit.point.z) * nz;
    out.nx = nx;
    out.ny = ny;
    out.nz = nz;
    return true;
  }
}
