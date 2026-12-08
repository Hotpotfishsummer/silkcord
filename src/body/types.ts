import type { Matrix4 } from 'three';

/** Joint angles in radians, keyed by joint name. The body owner defines the key set. */
export type Pose = Readonly<Record<string, number>>;

/**
 * One limb-like region of the body, described as a tapered capsule around an axis.
 *
 * `matrix` is the world transform of the part frame: its origin sits at the proximal end
 * of the axis and its +Y axis points at the distal end.
 */
export interface BodyPart {
  name: string;
  matrix: Matrix4;
  /** Distance from the proximal to the distal end of the axis, in metres. */
  length: number;
  /** Radius at the proximal and distal ends, in metres. */
  radiusA: number;
  radiusB: number;
}

/** World-space render mesh of the whole body. */
export interface BodyMesh {
  positions: Float32Array;
  normals: Float32Array;
  indices: Uint32Array;
}

/**
 * The body as the rope and deformation code sees it. The owner of the collision geometry
 * implements this; everything downstream reads only these members.
 */
export interface BodyProxy {
  parts: BodyPart[];
  mesh: BodyMesh;
  setPose(pose: Pose): void;
  /** Recomputes the part matrices and the render mesh for the current pose. */
  update(): void;
  /**
   * Recomputes only the bone transforms and part matrices for the current
   * pose, skipping the render-mesh / collision-mesh refresh. Used by the pose
   * constraint solver, which evaluates many candidate poses per solve.
   */
  updatePartsOnly(): void;
}

/** The radius of `part` at a fraction `t` of the way along its axis. */
export function radiusAt(part: BodyPart, t: number): number {
  return part.radiusA + (part.radiusB - part.radiusA) * t;
}
