/**
 * Signed distance field over a static body mesh, for rope-on-body contact.
 *
 * Rope particles need a distance and an outward normal on every substep. A BVH query per
 * particle is exact but its normal jumps across triangle edges, which makes a wrapped rope
 * jitter; a regular grid is O(1) per query and its trilinear gradient varies smoothly. The
 * field is built once from a posed mesh, so a body that moves needs a rebuild.
 *
 * Inside/outside comes from a single ray, so the mesh has to be closed — a body mesh with
 * open boundaries (eye sockets, mouth) can flip the sign near those openings.
 */
import { Box3, BufferGeometry, DoubleSide, Ray, Vector3 } from 'three';
import { MeshBVH } from 'three-mesh-bvh';

export interface BodySdfOptions {
  /** Grid spacing in metres. */
  cellSize?: number;
  /** Distances further out than this are clamped to it, so anything beyond reads as "no contact". */
  band?: number;
}

export interface SdfSample {
  /** Signed distance to the surface, negative inside the body. */
  distance: number;
  /** Outward unit normal, or zero where the field is clamped flat. */
  nx: number;
  ny: number;
  nz: number;
}

const DEFAULT_CELL_SIZE = 0.01;
const DEFAULT_BAND = 0.05;

export class BodySdf {
  readonly cellSize: number;
  readonly band: number;
  readonly min = new Vector3();
  readonly nx: number;
  readonly ny: number;
  readonly nz: number;
  private readonly data: Float32Array;

  constructor(geometry: BufferGeometry, options: BodySdfOptions = {}) {
    this.cellSize = options.cellSize ?? DEFAULT_CELL_SIZE;
    this.band = options.band ?? DEFAULT_BAND;

    const position = geometry.getAttribute('position');
    const box = new Box3();
    const vertex = new Vector3();
    for (let i = 0; i < position.count; i++) box.expandByPoint(vertex.fromBufferAttribute(position, i));
    const pad = this.band + this.cellSize;
    this.min.copy(box.min).subScalar(pad);
    const size = box.max.clone().sub(box.min).addScalar(2 * pad);
    this.nx = Math.ceil(size.x / this.cellSize) + 1;
    this.ny = Math.ceil(size.y / this.cellSize) + 1;
    this.nz = Math.ceil(size.z / this.cellSize) + 1;

    const bvh = new MeshBVH(geometry, { indirect: true });
    const maxThreshold = this.band + this.cellSize * Math.sqrt(3);
    const point = new Vector3();
    const hit = { point: new Vector3(), distance: 0, faceIndex: 0 };
    // Off-axis so rays do not graze the axis-aligned edges a tessellated mesh tends to have.
    const ray = new Ray(new Vector3(), new Vector3(0.81, 0.37, 0.45).normalize());

    const data = new Float32Array(this.nx * this.ny * this.nz);
    let i = 0;
    for (let iz = 0; iz < this.nz; iz++) {
      point.z = this.min.z + iz * this.cellSize;
      for (let iy = 0; iy < this.ny; iy++) {
        point.y = this.min.y + iy * this.cellSize;
        for (let ix = 0; ix < this.nx; ix++, i++) {
          point.x = this.min.x + ix * this.cellSize;

          const found = bvh.closestPointToPoint(point, hit, 0, maxThreshold);

          // The nearest hit on a closed mesh is a back face exactly when the origin is inside.
          ray.origin.copy(point);
          const first = bvh.raycastFirst(ray, DoubleSide);
          const face = first?.face;
          const inside = face != null && face.normal.dot(ray.direction) > 0;

          // Clamp only outside: a particle that gets dragged deep into the body still needs
          // a gradient to be pushed back out along.
          let distance: number;
          if (found === null) {
            if (!inside) {
              distance = this.band;
            } else {
              const deep = bvh.closestPointToPoint(point, hit);
              distance = deep === null ? this.band : -deep.distance;
            }
          } else {
            distance = inside ? -found.distance : Math.min(found.distance, this.band);
          }
          data[i] = distance;
        }
      }
    }
    this.data = data;
  }

  /** Writes the distance and normal at a world point; returns false when it lies outside the grid. */
  sample(x: number, y: number, z: number, out: SdfSample): boolean {
    const gx = (x - this.min.x) / this.cellSize;
    const gy = (y - this.min.y) / this.cellSize;
    const gz = (z - this.min.z) / this.cellSize;
    if (gx < 0 || gy < 0 || gz < 0 || gx > this.nx - 1 || gy > this.ny - 1 || gz > this.nz - 1) {
      out.distance = this.band;
      out.nx = 0;
      out.ny = 0;
      out.nz = 0;
      return false;
    }

    const ix = Math.min(Math.floor(gx), this.nx - 2);
    const iy = Math.min(Math.floor(gy), this.ny - 2);
    const iz = Math.min(Math.floor(gz), this.nz - 2);
    const fx = gx - ix;
    const fy = gy - iy;
    const fz = gz - iz;

    const d = this.data;
    const strideY = this.nx;
    const strideZ = this.nx * this.ny;
    const i000 = ix + strideY * iy + strideZ * iz;
    const c000 = d[i000];
    const c100 = d[i000 + 1];
    const c010 = d[i000 + strideY];
    const c110 = d[i000 + strideY + 1];
    const c001 = d[i000 + strideZ];
    const c101 = d[i000 + strideZ + 1];
    const c011 = d[i000 + strideZ + strideY];
    const c111 = d[i000 + strideZ + strideY + 1];

    const x00 = c000 + (c100 - c000) * fx;
    const x10 = c010 + (c110 - c010) * fx;
    const x01 = c001 + (c101 - c001) * fx;
    const x11 = c011 + (c111 - c011) * fx;
    const y0 = x00 + (x10 - x00) * fy;
    const y1 = x01 + (x11 - x01) * fy;
    out.distance = y0 + (y1 - y0) * fz;

    const inv = 1 / this.cellSize;
    let dx = ((c100 - c000) * (1 - fy) + (c110 - c010) * fy) * (1 - fz) + ((c101 - c001) * (1 - fy) + (c111 - c011) * fy) * fz;
    let dy = ((c010 - c000) * (1 - fx) + (c110 - c100) * fx) * (1 - fz) + ((c011 - c001) * (1 - fx) + (c111 - c101) * fx) * fz;
    let dz = ((c001 - c000) * (1 - fx) + (c101 - c100) * fx) * (1 - fy) + ((c011 - c010) * (1 - fx) + (c111 - c110) * fx) * fy;
    dx *= inv;
    dy *= inv;
    dz *= inv;

    const length = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (length > 1e-6) {
      out.nx = dx / length;
      out.ny = dy / length;
      out.nz = dz / length;
    } else {
      out.nx = 0;
      out.ny = 0;
      out.nz = 0;
    }
    return true;
  }
}
