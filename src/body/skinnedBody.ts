import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SkinnedMeshCollider } from '../sim/meshCollider';
import type { BodyMesh, BodyPart, BodyProxy, Pose } from './types';

interface BonePartDef {
  name: string;
  startBone: string;
  endBone: string;
  radiusA: number;
  radiusB: number;
}

const PART_DEFS: BonePartDef[] = [
  { name: 'torso', startBone: 'J_Bip_C_Hips', endBone: 'J_Bip_C_UpperChest', radiusA: 0.115, radiusB: 0.11 },
  { name: 'upperArmL', startBone: 'J_Bip_L_UpperArm', endBone: 'J_Bip_L_LowerArm', radiusA: 0.042, radiusB: 0.034 },
  { name: 'forearmL', startBone: 'J_Bip_L_LowerArm', endBone: 'J_Bip_L_Hand', radiusA: 0.033, radiusB: 0.023 },
  { name: 'upperArmR', startBone: 'J_Bip_R_UpperArm', endBone: 'J_Bip_R_LowerArm', radiusA: 0.042, radiusB: 0.034 },
  { name: 'forearmR', startBone: 'J_Bip_R_LowerArm', endBone: 'J_Bip_R_Hand', radiusA: 0.033, radiusB: 0.023 },
  { name: 'thighL', startBone: 'J_Bip_L_UpperLeg', endBone: 'J_Bip_L_LowerLeg', radiusA: 0.072, radiusB: 0.05 },
  { name: 'shinL', startBone: 'J_Bip_L_LowerLeg', endBone: 'J_Bip_L_Foot', radiusA: 0.048, radiusB: 0.032 },
  { name: 'thighR', startBone: 'J_Bip_R_UpperLeg', endBone: 'J_Bip_R_LowerLeg', radiusA: 0.072, radiusB: 0.05 },
  { name: 'shinR', startBone: 'J_Bip_R_LowerLeg', endBone: 'J_Bip_R_Foot', radiusA: 0.048, radiusB: 0.032 },
];

interface JointMapping {
  key: string;
  boneName: string;
  axis: 'x' | 'y' | 'z';
  sign: number;
  restOffset: number;
  /**
   * Axial-twist keys compose AFTER the bone's main Euler, in the flexed
   * bone frame — an Euler component would twist about the rest-frame axis
   * instead of the limb's current long axis (measured, tools/vrm-rotation.ts).
   */
  twist?: boolean;
}

export interface JointLimits {
  min: number;
  max: number;
}

/**
 * Joint limits in pose-value units, calibrated on the rig against AAOS
 * goniometry standards (tools/vrm-anatomy.ts; pose values map ~1:1 to real
 * joint angles on this rig): shoulder abduction 170° / adduction to torso
 * contact, flexion 165° / extension 60°, elbow flexion 150°, hip flexion
 * 120° / extension 30°, hip abduction 45° / adduction 30°, knee 145°,
 * rotations per the axial measurements in tools/vrm-rotation.ts.
 */
export const JOINT_LIMITS: Readonly<Record<string, JointLimits>> = {
  shoulderL: { min: -0.55, max: 2.65 },
  shoulderL_fwd: { min: -1.05, max: 2.9 },
  elbowL: { min: 0, max: 2.62 },
  shoulderR: { min: -0.55, max: 2.65 },
  shoulderR_fwd: { min: -1.05, max: 2.9 },
  elbowR: { min: 0, max: 2.62 },
  hipL: { min: -2.1, max: 0.5 },
  kneeL: { min: 0, max: 2.5 },
  hipR: { min: -2.1, max: 0.5 },
  kneeR: { min: 0, max: 2.5 },
  hipL_abd: { min: -0.52, max: 0.79 },
  hipR_abd: { min: -0.52, max: 0.79 },
  // Axial rotation keys (measured on the rig, tools/vrm-rotation.ts):
  // positive = internal rotation for shoulder/hip, pronation for the forearm.
  shoulderL_rot: { min: -1.55, max: 1.55 },
  shoulderR_rot: { min: -1.55, max: 1.55 },
  elbowL_rot: { min: -1.5, max: 1.5 },
  elbowR_rot: { min: -1.5, max: 1.5 },
  hipL_rot: { min: -0.9, max: 0.7 },
  hipR_rot: { min: -0.9, max: 0.7 },
  spine: { min: -0.35, max: 1.1 },
};

/** The axial-twist mapping for a pose key, or null when the key is not a twist key. */
export function getTwistMapping(
  key: string,
): { boneName: string; axis: 'x' | 'y' | 'z'; sign: number } | null {
  const m = JOINT_MAP.find((x) => x.key === key && x.twist);
  return m ? { boneName: m.boneName, axis: m.axis, sign: m.sign } : null;
}

const DEFAULT_LIMIT: JointLimits = { min: -1.6, max: 1.6 };

function clampJointAngle(key: string, value: number): number {
  const lim = JOINT_LIMITS[key] ?? DEFAULT_LIMIT;
  return Math.max(lim.min, Math.min(lim.max, value));
}

// VRM 0.x faces -Z with left arm along -X and right arm along +X.
const JOINT_MAP: JointMapping[] = [
  { key: 'shoulderL', boneName: 'J_Bip_L_UpperArm', axis: 'z', sign: -1, restOffset: 1.25 },
  { key: 'shoulderL_fwd', boneName: 'J_Bip_L_UpperArm', axis: 'y', sign: -1, restOffset: 0 },
  { key: 'elbowL', boneName: 'J_Bip_L_LowerArm', axis: 'y', sign: -1, restOffset: 0 },
  { key: 'shoulderR', boneName: 'J_Bip_R_UpperArm', axis: 'z', sign: 1, restOffset: -1.25 },
  { key: 'shoulderR_fwd', boneName: 'J_Bip_R_UpperArm', axis: 'y', sign: 1, restOffset: 0 },
  { key: 'elbowR', boneName: 'J_Bip_R_LowerArm', axis: 'y', sign: 1, restOffset: 0 },
  { key: 'hipL', boneName: 'J_Bip_L_UpperLeg', axis: 'x', sign: -1, restOffset: 0 },
  { key: 'hipL_abd', boneName: 'J_Bip_L_UpperLeg', axis: 'z', sign: -1, restOffset: 0 },
  { key: 'kneeL', boneName: 'J_Bip_L_LowerLeg', axis: 'x', sign: -1, restOffset: 0 },
  { key: 'hipR', boneName: 'J_Bip_R_UpperLeg', axis: 'x', sign: -1, restOffset: 0 },
  { key: 'hipR_abd', boneName: 'J_Bip_R_UpperLeg', axis: 'z', sign: 1, restOffset: 0 },
  { key: 'kneeR', boneName: 'J_Bip_R_LowerLeg', axis: 'x', sign: -1, restOffset: 0 },
  // Axial rotation (tools/vrm-rotation.ts): UpperArm/LowerArm twist about
  // local X, UpperLeg about local Y. Signs chosen so positive = internal
  // rotation (shoulder/hip) / pronation (forearm) on both sides.
  { key: 'shoulderL_rot', boneName: 'J_Bip_L_UpperArm', axis: 'x', sign: -1, restOffset: 0, twist: true },
  { key: 'shoulderR_rot', boneName: 'J_Bip_R_UpperArm', axis: 'x', sign: -1, restOffset: 0, twist: true },
  { key: 'elbowL_rot', boneName: 'J_Bip_L_LowerArm', axis: 'x', sign: -1, restOffset: 0, twist: true },
  { key: 'elbowR_rot', boneName: 'J_Bip_R_LowerArm', axis: 'x', sign: -1, restOffset: 0, twist: true },
  { key: 'hipL_rot', boneName: 'J_Bip_L_UpperLeg', axis: 'y', sign: 1, restOffset: 0, twist: true },
  { key: 'hipR_rot', boneName: 'J_Bip_R_UpperLeg', axis: 'y', sign: -1, restOffset: 0, twist: true },
  { key: 'spine', boneName: 'J_Bip_C_Spine', axis: 'x', sign: -1, restOffset: 0 },
];

const _pA = new THREE.Vector3();
const _pB = new THREE.Vector3();
const _yAxis = new THREE.Vector3();
const _xAxis = new THREE.Vector3();
const _zAxis = new THREE.Vector3();
const _refAxis = new THREE.Vector3();
const _rotMat = new THREE.Matrix4();

const BONE_SOFTNESS = new Map<string, { softness: number; maxIndent: number }>([
  ['J_Bip_C_Hips', { softness: 1.5, maxIndent: 0.005 }],
  ['J_Bip_C_Spine', { softness: 1.6, maxIndent: 0.005 }],
  ['J_Bip_C_Chest', { softness: 1.4, maxIndent: 0.0045 }],
  ['J_Bip_C_UpperChest', { softness: 1.1, maxIndent: 0.0035 }],
  ['J_Bip_L_UpperLeg', { softness: 1.5, maxIndent: 0.005 }],
  ['J_Bip_R_UpperLeg', { softness: 1.5, maxIndent: 0.005 }],
  ['J_Bip_L_LowerLeg', { softness: 0.7, maxIndent: 0.0025 }],
  ['J_Bip_R_LowerLeg', { softness: 0.7, maxIndent: 0.0025 }],
  ['J_Bip_L_Foot', { softness: 0.25, maxIndent: 0.0012 }],
  ['J_Bip_R_Foot', { softness: 0.25, maxIndent: 0.0012 }],
  ['J_Bip_L_UpperArm', { softness: 1.0, maxIndent: 0.0032 }],
  ['J_Bip_R_UpperArm', { softness: 1.0, maxIndent: 0.0032 }],
  ['J_Bip_L_LowerArm', { softness: 0.55, maxIndent: 0.002 }],
  ['J_Bip_R_LowerArm', { softness: 0.55, maxIndent: 0.002 }],
  ['J_Bip_L_Hand', { softness: 0.25, maxIndent: 0.0012 }],
  ['J_Bip_R_Hand', { softness: 0.25, maxIndent: 0.0012 }],
]);

function materialName(mesh: THREE.Mesh): string {
  const mat = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
  return mat?.name ?? '';
}

/**
 * Anime female base mesh loaded from `fem_vroid.vrm`, implementing `BodyProxy` and exposing
 * a `SkinnedMeshCollider` over the continuous `Body_00_SKIN` mesh for exact surface contact
 * and vertex-level rope indentation.
 */
export class SkinnedBody implements BodyProxy {
  readonly root: THREE.Group;
  readonly skinMesh: THREE.SkinnedMesh;
  readonly parts: BodyPart[] = [];
  readonly mesh: BodyMesh;
  readonly collider: SkinnedMeshCollider;

  private readonly bones = new Map<string, THREE.Bone>();
  private readonly restQuats = new Map<string, THREE.Quaternion>();
  private readonly partRefs: { part: BodyPart; start: THREE.Bone; end: THREE.Bone }[] = [];
  private readonly pose: Record<string, number> = {};
  private poseDirty = true;
  private skinVersion = 0;

  private constructor(root: THREE.Group, bodySkinMesh: THREE.SkinnedMesh) {
    this.root = root;
    this.skinMesh = bodySkinMesh;

    // Collect bones and their T-pose rest quaternions.
    root.traverse((obj) => {
      if ((obj as THREE.Bone).isBone) {
        const bone = obj as THREE.Bone;
        this.bones.set(bone.name, bone);
        this.restQuats.set(bone.name, bone.quaternion.clone());
      }
    });

    const claySkin = new THREE.MeshStandardMaterial({
      color: 0xe8e2dc,
      roughness: 0.58,
      metalness: 0.02,
    });
    const clayFeature = new THREE.MeshStandardMaterial({
      color: 0xc2bcb6,
      roughness: 0.65,
      metalness: 0.02,
    });

    root.traverse((obj) => {
      if (!(obj as THREE.SkinnedMesh).isSkinnedMesh) return;
      const sm = obj as THREE.SkinnedMesh;
      const matName = materialName(sm);

      if (sm === bodySkinMesh) {
        // Rendered by BodyView so vertex-level rope indentation is visible.
        sm.visible = false;
      } else if (matName.includes('HAIR')) {
        // Hide hair cards for a clean base-body mannequin.
        sm.visible = false;
      } else if (matName.includes('Face_00_SKIN')) {
        sm.material = claySkin;
        sm.castShadow = true;
        sm.receiveShadow = true;
        sm.frustumCulled = false;
      } else if (matName.includes('EyeHighlight')) {
        sm.visible = false;
      } else {
        sm.material = clayFeature;
        sm.castShadow = true;
        sm.receiveShadow = true;
        sm.frustumCulled = false;
      }
    });

    this.collider = new SkinnedMeshCollider(bodySkinMesh, BONE_SOFTNESS);
    this.mesh = this.collider.renderMesh;

    for (const def of PART_DEFS) {
      const start = this.bones.get(def.startBone);
      const end = this.bones.get(def.endBone);
      if (!start || !end) {
        throw new Error(`Missing bone for part "${def.name}": ${def.startBone} -> ${def.endBone}`);
      }
      const part: BodyPart = {
        name: def.name,
        matrix: new THREE.Matrix4(),
        length: 0.22,
        radiusA: def.radiusA,
        radiusB: def.radiusB,
      };
      this.parts.push(part);
      this.partRefs.push({ part, start, end });
    }

    this.update();
  }

  static async load(url = '/models/fem_vroid.vrm'): Promise<SkinnedBody> {
    const loader = new GLTFLoader();
    const gltf = await loader.loadAsync(url);
    const root = gltf.scene;

    // Rotate VRM 0.x from -Z forward to +Z forward so it faces the camera.
    root.rotation.y = Math.PI;
    root.updateMatrixWorld(true);

    let bodySkin: THREE.SkinnedMesh | null = null;
    root.traverse((obj) => {
      if ((obj as THREE.SkinnedMesh).isSkinnedMesh) {
        const sm = obj as THREE.SkinnedMesh;
        if (materialName(sm).includes('Body_00_SKIN')) {
          bodySkin = sm;
        }
      }
    });

    if (!bodySkin) {
      throw new Error(`Could not find Body_00_SKIN SkinnedMesh in ${url}`);
    }

    return new SkinnedBody(root, bodySkin);
  }

  setPose(pose: Pose): void {
    for (const key of Object.keys(pose)) {
      const clamped = clampJointAngle(key, pose[key]);
      if (this.pose[key] !== clamped) {
        this.pose[key] = clamped;
        this.poseDirty = true;
      }
    }
  }

  /** Monotonically increasing counter bumped whenever the pose updates. */
  get poseVersion(): number {
    return this.skinVersion;
  }

  update(): void {
    this.applyPoseToParts();
    this.collider.beginStep();
    this.collider.refreshRenderMesh();
  }

  updatePartsOnly(): void {
    this.applyPoseToParts();
  }

  private applyPoseToParts(): void {
    if (this.poseDirty) {
      const eulers = new Map<string, { x: number; y: number; z: number }>();
      const twists = new Map<string, THREE.Quaternion>();
      const axisVec = {
        x: new THREE.Vector3(1, 0, 0),
        y: new THREE.Vector3(0, 1, 0),
        z: new THREE.Vector3(0, 0, 1),
      };
      for (const m of JOINT_MAP) {
        const val = (this.pose[m.key] ?? 0) * m.sign + m.restOffset;
        if (m.twist) {
          const acc = twists.get(m.boneName) ?? new THREE.Quaternion();
          acc.multiply(new THREE.Quaternion().setFromAxisAngle(axisVec[m.axis], val));
          twists.set(m.boneName, acc);
        } else {
          if (!eulers.has(m.boneName)) eulers.set(m.boneName, { x: 0, y: 0, z: 0 });
          eulers.get(m.boneName)![m.axis] += val;
        }
      }

      for (const boneName of new Set([...eulers.keys(), ...twists.keys()])) {
        const bone = this.bones.get(boneName);
        const rest = this.restQuats.get(boneName);
        if (!bone || !rest) continue;
        const e = eulers.get(boneName) ?? { x: 0, y: 0, z: 0 };
        // ZYX order: the swing-plane rotation (y) is applied in the frame
        // already elevated by z — under XYZ the shoulder's "forward" key only
        // re-aimed the abduction plane instead of flexing (measured in
        // tools/vrm-anatomy.ts). Single-axis bones are unaffected by order.
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(e.x, e.y, e.z, 'ZYX'));
        bone.quaternion.copy(rest).multiply(q);
        const tw = twists.get(boneName);
        if (tw) bone.quaternion.multiply(tw);
      }

      this.root.updateMatrixWorld(true);
      this.collider.markDirty();
      this.poseDirty = false;
      this.skinVersion++;
    }

    for (const { part, start, end } of this.partRefs) {
      _pA.setFromMatrixPosition(start.matrixWorld);
      _pB.setFromMatrixPosition(end.matrixWorld);
      _yAxis.subVectors(_pB, _pA);
      const len = _yAxis.length();
      part.length = len;
      if (len > 1e-6) _yAxis.divideScalar(len);
      else _yAxis.set(0, 1, 0);

      _refAxis.setFromMatrixColumn(start.matrixWorld, 2).normalize();
      if (Math.abs(_refAxis.dot(_yAxis)) > 0.95) _refAxis.set(1, 0, 0);
      _xAxis.crossVectors(_yAxis, _refAxis).normalize();
      _zAxis.crossVectors(_xAxis, _yAxis).normalize();

      _rotMat.makeBasis(_xAxis, _yAxis, _zAxis);
      part.matrix.copy(_rotMat).setPosition(_pA);
    }
  }

  part(name: string): BodyPart {
    const part = this.parts.find((p) => p.name === name);
    if (!part) throw new Error(`unknown body part "${name}"`);
    return part;
  }

  /** Copies the world-space position of `boneName` into `out`. */
  getBoneWorldPosition(boneName: string, out: THREE.Vector3): THREE.Vector3 {
    const bone = this.bones.get(boneName);
    if (!bone) throw new Error(`unknown bone "${boneName}"`);
    return out.setFromMatrixPosition(bone.matrixWorld);
  }

  /** Copies the world-space orientation of `boneName` into `out`. */
  getBoneWorldQuaternion(boneName: string, out: THREE.Quaternion): THREE.Quaternion {
    const bone = this.bones.get(boneName);
    if (!bone) throw new Error(`unknown bone "${boneName}"`);
    return bone.getWorldQuaternion(out);
  }

  /**
   * Solves the pose angle(s) on `controlBoneName` so that the vector from `controlBoneName`
   * to `endBoneName` points as close as possible to `worldTarget`, writing clamped values
   * into `outPose`.
   */
  solveJointTarget(
    controlBoneName: string,
    endBoneName: string,
    worldTarget: THREE.Vector3,
    outPose: Record<string, number>,
  ): void {
    const bone = this.bones.get(controlBoneName);
    const endBone = this.bones.get(endBoneName);
    const rest = this.restQuats.get(controlBoneName);
    if (!bone || !endBone || !rest || !bone.parent) return;

    // Pointing IK drives flexion/abduction keys only — axial twist keys on
    // the same bone must not enter this solver (they are dragged separately).
    const mappings = JOINT_MAP.filter((m) => m.boneName === controlBoneName && !m.twist);
    if (mappings.length === 0) return;

    const controlPos = _pA.setFromMatrixPosition(bone.matrixWorld);
    const endPos = _pB.setFromMatrixPosition(endBone.matrixWorld);

    const targetVec = _yAxis.subVectors(worldTarget, controlPos);
    const currentVec = _xAxis.subVectors(endPos, controlPos);
    if (targetVec.lengthSq() < 1e-8 || currentVec.lengthSq() < 1e-8) return;

    // Express rest-pose limb direction in `bone`'s local space (invariant to `bone` rotation).
    const boneWorldQuat = new THREE.Quaternion();
    bone.getWorldQuaternion(boneWorldQuat);
    const restDir = currentVec.clone().applyQuaternion(boneWorldQuat.invert()).normalize();

    // Express target direction in `bone`'s rest-pose local space (parentWorld * rest).
    const parentWorldQuat = new THREE.Quaternion();
    bone.parent.getWorldQuaternion(parentWorldQuat);
    const restWorldQuat = parentWorldQuat.multiply(rest);
    const targetDir = targetVec.clone().applyQuaternion(restWorldQuat.invert()).normalize();

    const wrapPi = (v: number) => {
      let a = (v + Math.PI) % (2 * Math.PI);
      if (a < 0) a += 2 * Math.PI;
      return a - Math.PI;
    };

    if (mappings.length === 1) {
      const m = mappings[0];
      const u =
        m.axis === 'x'
          ? new THREE.Vector3(1, 0, 0)
          : m.axis === 'y'
            ? new THREE.Vector3(0, 1, 0)
            : new THREE.Vector3(0, 0, 1);

      const a = restDir.clone().addScaledVector(u, -restDir.dot(u));
      const b = targetDir.clone().addScaledVector(u, -targetDir.dot(u));
      if (a.lengthSq() < 1e-6 || b.lengthSq() < 1e-6) return;
      a.normalize();
      b.normalize();

      const sinTheta = u.dot(new THREE.Vector3().crossVectors(a, b));
      const cosTheta = a.dot(b);
      const theta = Math.atan2(sinTheta, cosTheta);
      const poseVal = wrapPi((theta - m.restOffset) / m.sign);
      outPose[m.key] = clampJointAngle(m.key, poseVal);
      return;
    }

    // Multi-axis pointing (shoulder z+y, hip x+z): Gauss-Seidel projection
    // in the rest-local frame. Each pass rotates the working direction
    // toward the target about one mapping axis at a time; dragging re-calls
    // this with fresh body state on every pointer move, so residuals
    // self-correct. Components apply in x, then y, then z order, matching
    // the ZYX Euler composition in applyPoseToParts.
    const axisVec = (axis: 'x' | 'y' | 'z'): THREE.Vector3 =>
      axis === 'x' ? new THREE.Vector3(1, 0, 0) : axis === 'y' ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1);
    const ordered = [...mappings].sort((a, b) => a.axis.localeCompare(b.axis));
    const components = new Map<string, number>();
    for (const m of ordered) {
      components.set(m.key, (outPose[m.key] ?? 0) * m.sign + m.restOffset);
    }
    // Exact forward direction for the current components (x applied first,
    // then y, then z — the ZYX composition). Recomputed after every update
    // so the projection steps work on true kinematics, not an incremental
    // approximation.
    const computeDir = (): THREE.Vector3 => {
      const d = restDir.clone();
      for (const m of ordered) {
        d.applyAxisAngle(axisVec(m.axis), components.get(m.key)!);
      }
      return d;
    };
    // A component's effective rotation axis in the output frame is its own
    // axis pushed through the components composed OUTSIDE it (for ey that
    // is Rz(ez)·ŷ, not ŷ). Projecting onto the rest-frame axis instead
    // stalls the shoulder whenever elevation and flexion combine.
    const effectiveAxis = (m: JointMapping): THREE.Vector3 => {
      const u = axisVec(m.axis);
      for (const o of ordered) {
        if (o.axis > m.axis) u.applyAxisAngle(axisVec(o.axis), components.get(o.key)!);
      }
      return u;
    };
    // Outermost component first (z, then y, then x): projecting the
    // innermost swing first can park the limb along an axis where the
    // outer components lose all leverage (e.g. arm pointing straight
    // forward makes the z projection degenerate).
    const solveOrder = [...ordered].reverse();
    for (let pass = 0; pass < 4; pass++) {
      for (const m of solveOrder) {
        const dir = computeDir();
        const u = effectiveAxis(m);
        const a = dir.clone().addScaledVector(u, -dir.dot(u));
        const b = targetDir.clone().addScaledVector(u, -targetDir.dot(u));
        if (a.lengthSq() < 1e-6 || b.lengthSq() < 1e-6) continue;
        a.normalize();
        b.normalize();
        const theta = Math.atan2(u.dot(new THREE.Vector3().crossVectors(a, b)), a.dot(b));
        const eOld = components.get(m.key)!;
        const value = clampJointAngle(m.key, wrapPi((eOld + theta - m.restOffset) / m.sign));
        components.set(m.key, value * m.sign + m.restOffset);
        outPose[m.key] = value;
      }
    }
  }

  /**
   * Single-parameter pointing: like solveJointTarget, but ONLY `key`'s
   * value may change. The bone's other swing keys stay at their current
   * values and enter only through the kinematics (their components are
   * held fixed while the requested component is projected onto the
   * target direction about its effective axis). One drag handle drives
   * exactly one pose parameter.
   */
  solveKeyPoint(
    key: string,
    controlBoneName: string,
    endBoneName: string,
    worldTarget: THREE.Vector3,
    outPose: Record<string, number>,
  ): void {
    const bone = this.bones.get(controlBoneName);
    const endBone = this.bones.get(endBoneName);
    const rest = this.restQuats.get(controlBoneName);
    if (!bone || !endBone || !rest || !bone.parent) return;

    const mappings = JOINT_MAP.filter((m) => m.boneName === controlBoneName && !m.twist);
    const target = mappings.find((m) => m.key === key);
    if (!target) return;

    const controlPos = _pA.setFromMatrixPosition(bone.matrixWorld);
    const endPos = _pB.setFromMatrixPosition(endBone.matrixWorld);
    const targetVec = _yAxis.subVectors(worldTarget, controlPos);
    const currentVec = _xAxis.subVectors(endPos, controlPos);
    if (targetVec.lengthSq() < 1e-8 || currentVec.lengthSq() < 1e-8) return;

    const boneWorldQuat = new THREE.Quaternion();
    bone.getWorldQuaternion(boneWorldQuat);
    const restDir = currentVec.clone().applyQuaternion(boneWorldQuat.invert()).normalize();
    const parentWorldQuat = new THREE.Quaternion();
    bone.parent.getWorldQuaternion(parentWorldQuat);
    const restWorldQuat = parentWorldQuat.multiply(rest);
    const targetDir = targetVec.clone().applyQuaternion(restWorldQuat.invert()).normalize();

    const wrapPi = (v: number) => {
      let a = (v + Math.PI) % (2 * Math.PI);
      if (a < 0) a += 2 * Math.PI;
      return a - Math.PI;
    };
    const axisVec = (axis: 'x' | 'y' | 'z'): THREE.Vector3 =>
      axis === 'x' ? new THREE.Vector3(1, 0, 0) : axis === 'y' ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1);
    const ordered = [...mappings].sort((a, b) => a.axis.localeCompare(b.axis));
    const components = new Map<string, number>();
    for (const m of ordered) {
      components.set(m.key, (outPose[m.key] ?? 0) * m.sign + m.restOffset);
    }
    const computeDir = (): THREE.Vector3 => {
      const d = restDir.clone();
      for (const m of ordered) {
        d.applyAxisAngle(axisVec(m.axis), components.get(m.key)!);
      }
      return d;
    };
    const u = axisVec(target.axis);
    for (const o of ordered) {
      if (o.axis > target.axis) u.applyAxisAngle(axisVec(o.axis), components.get(o.key)!);
    }
    for (let pass = 0; pass < 4; pass++) {
      const dir = computeDir();
      const a = dir.clone().addScaledVector(u, -dir.dot(u));
      const b = targetDir.clone().addScaledVector(u, -targetDir.dot(u));
      if (a.lengthSq() < 1e-6 || b.lengthSq() < 1e-6) break;
      a.normalize();
      b.normalize();
      const theta = Math.atan2(u.dot(new THREE.Vector3().crossVectors(a, b)), a.dot(b));
      const eOld = components.get(key)!;
      const value = clampJointAngle(key, wrapPi((eOld + theta - target.restOffset) / target.sign));
      components.set(key, value * target.sign + target.restOffset);
      outPose[key] = value;
    }
  }
}
