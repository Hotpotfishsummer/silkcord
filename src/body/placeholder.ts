import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';
import type { BodyMesh, BodyPart, BodyProxy, Pose } from './types';

export const BODY_FRICTION = 0.5;

const CAP_SEGMENTS = 8;
const RADIAL_SEGMENTS = 16;

interface RigNode {
  name: string;
  parent: number;
  offset: THREE.Vector3;
  rest: THREE.Quaternion;
  /** Name of the pose key driving this joint, or null for a fixed joint. */
  poseKey: string | null;
  length: number;
  radius: number;
}

const DOWN = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
const X_AXIS = new THREE.Vector3(1, 0, 0);

const RIG: RigNode[] = [
  { name: 'torso', parent: -1, offset: new THREE.Vector3(0, 0.9, 0), rest: new THREE.Quaternion(), poseKey: null, length: 0.5, radius: 0.13 },
  { name: 'head', parent: 0, offset: new THREE.Vector3(0, 0.5, 0), rest: new THREE.Quaternion(), poseKey: null, length: 0.1, radius: 0.1 },
  { name: 'upperArmL', parent: 0, offset: new THREE.Vector3(0.185, 0.44, 0), rest: DOWN, poseKey: 'shoulderL', length: 0.28, radius: 0.045 },
  { name: 'forearmL', parent: 2, offset: new THREE.Vector3(0, 0.28, 0), rest: new THREE.Quaternion(), poseKey: 'elbowL', length: 0.26, radius: 0.038 },
  { name: 'upperArmR', parent: 0, offset: new THREE.Vector3(-0.185, 0.44, 0), rest: DOWN, poseKey: 'shoulderR', length: 0.28, radius: 0.045 },
  { name: 'forearmR', parent: 4, offset: new THREE.Vector3(0, 0.28, 0), rest: new THREE.Quaternion(), poseKey: 'elbowR', length: 0.26, radius: 0.038 },
  { name: 'thighL', parent: 0, offset: new THREE.Vector3(0.09, 0, 0), rest: DOWN, poseKey: 'hipL', length: 0.42, radius: 0.065 },
  { name: 'shinL', parent: 6, offset: new THREE.Vector3(0, 0.42, 0), rest: new THREE.Quaternion(), poseKey: 'kneeL', length: 0.42, radius: 0.05 },
  { name: 'thighR', parent: 0, offset: new THREE.Vector3(-0.09, 0, 0), rest: DOWN, poseKey: 'hipR', length: 0.42, radius: 0.065 },
  { name: 'shinR', parent: 8, offset: new THREE.Vector3(0, 0.42, 0), rest: new THREE.Quaternion(), poseKey: 'kneeR', length: 0.42, radius: 0.05 },
];

function capsuleProfile(radius: number, length: number): THREE.Vector2[] {
  const points: THREE.Vector2[] = [];
  for (let i = 0; i <= CAP_SEGMENTS; i++) {
    const a = (i / CAP_SEGMENTS) * (Math.PI / 2);
    points.push(new THREE.Vector2(Math.sin(a) * radius, -Math.cos(a) * radius));
  }
  for (let i = 0; i <= CAP_SEGMENTS; i++) {
    const a = (i / CAP_SEGMENTS) * (Math.PI / 2);
    points.push(new THREE.Vector2(Math.cos(a) * radius, length + Math.sin(a) * radius));
  }
  return points;
}

/**
 * A capsule mannequin standing in for the real body, including stand-in colliders so the
 * rope pipeline can be exercised before the collision module lands.
 */
export class PlaceholderBody implements BodyProxy {
  readonly parts: BodyPart[] = [];
  readonly mesh: BodyMesh;

  private readonly world: RAPIER.World | null;
  private readonly pose: Record<string, number> = {};
  private readonly localPositions: Float32Array[] = [];
  private readonly localNormals: Float32Array[] = [];
  private readonly vertexStart: number[] = [];
  private readonly bodies: RAPIER.RigidBody[] = [];
  private readonly scratch = new THREE.Vector3();
  private readonly scratchQuat = new THREE.Quaternion();

  constructor(world: RAPIER.World | null = null) {
    this.world = world;

    let vertexCount = 0;
    const indices: number[] = [];

    RIG.forEach((node) => {
      const geometry = new THREE.LatheGeometry(capsuleProfile(node.radius, node.length), RADIAL_SEGMENTS);
      this.localPositions.push(new Float32Array(geometry.attributes.position.array));
      this.localNormals.push(new Float32Array(geometry.attributes.normal.array));
      this.vertexStart.push(vertexCount);

      for (const index of geometry.index!.array) indices.push(index + vertexCount);
      vertexCount += geometry.attributes.position.count;

      this.parts.push({
        name: node.name,
        matrix: new THREE.Matrix4(),
        length: node.length,
        radiusA: node.radius,
        radiusB: node.radius,
      });

      if (world) {
        const body = world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased());
        world.createCollider(
          RAPIER.ColliderDesc.capsule(node.length / 2, node.radius)
            .setTranslation(0, node.length / 2, 0)
            .setFriction(BODY_FRICTION)
            .setFrictionCombineRule(RAPIER.CoefficientCombineRule.Average),
          body,
        );
        this.bodies.push(body);
      }
    });

    this.mesh = {
      positions: new Float32Array(vertexCount * 3),
      normals: new Float32Array(vertexCount * 3),
      indices: new Uint32Array(indices),
    };

    this.update();
  }

  setPose(pose: Pose): void {
    for (const key of Object.keys(pose)) this.pose[key] = pose[key];
  }

  /** The placeholder's update is already just part matrices + mesh; no separate heavy step exists. */
  updatePartsOnly(): void {
    this.update();
  }

  update(): void {
    RIG.forEach((node, i) => {
      const matrix = this.parts[i].matrix;

      if (node.parent < 0) {
        matrix.makeRotationFromQuaternion(node.rest).setPosition(node.offset);
      } else {
        const parent = this.parts[node.parent].matrix;
        this.scratchQuat.copy(node.rest);
        if (node.poseKey) {
          const angle = this.pose[node.poseKey] ?? 0;
          if (angle !== 0) this.scratchQuat.multiply(new THREE.Quaternion().setFromAxisAngle(X_AXIS, -angle));
        }
        matrix.compose(node.offset, this.scratchQuat, new THREE.Vector3(1, 1, 1)).premultiply(parent);
      }

      const body = this.bodies[i];
      if (body) {
        matrix.decompose(this.scratch, this.scratchQuat, new THREE.Vector3());
        body.setNextKinematicTranslation(this.scratch);
        body.setNextKinematicRotation(this.scratchQuat);
      }

      this.writeWorldVertices(i, matrix);
    });
  }

  private writeWorldVertices(partIndex: number, matrix: THREE.Matrix4): void {
    const local = this.localPositions[partIndex];
    const localNormals = this.localNormals[partIndex];
    const out = this.mesh.positions;
    const outNormals = this.mesh.normals;
    const start = this.vertexStart[partIndex] * 3;

    for (let i = 0; i < local.length; i += 3) {
      this.scratch.set(local[i], local[i + 1], local[i + 2]).applyMatrix4(matrix);
      out[start + i] = this.scratch.x;
      out[start + i + 1] = this.scratch.y;
      out[start + i + 2] = this.scratch.z;

      this.scratch.set(localNormals[i], localNormals[i + 1], localNormals[i + 2]).applyMatrix4(matrix).normalize();
      outNormals[start + i] = this.scratch.x;
      outNormals[start + i + 1] = this.scratch.y;
      outNormals[start + i + 2] = this.scratch.z;
    }
  }

  part(name: string): BodyPart {
    const part = this.parts.find((p) => p.name === name);
    if (!part) throw new Error(`unknown body part "${name}"`);
    return part;
  }

  dispose(): void {
    if (!this.world) return;
    for (const body of this.bodies) this.world.removeRigidBody(body);
  }
}
