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
}

export interface JointLimits {
  min: number;
  max: number;
}

/** Anatomical angle limits (in radians) per pose key to prevent reverse/unnatural folding. */
export const JOINT_LIMITS: Readonly<Record<string, JointLimits>> = {
  shoulderL: { min: -0.1, max: 1.8 },
  shoulderL_fwd: { min: -0.65, max: 1.8 },
  elbowL: { min: 0, max: 2.2 },
  shoulderR: { min: -0.1, max: 1.8 },
  shoulderR_fwd: { min: -0.65, max: 1.8 },
  elbowR: { min: 0, max: 2.2 },
  hipL: { min: -0.4, max: 1.8 },
  kneeL: { min: 0, max: 2.2 },
  hipR: { min: -0.4, max: 1.8 },
  kneeR: { min: 0, max: 2.2 },
  spine: { min: -0.35, max: 1.1 },
};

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
  { key: 'kneeL', boneName: 'J_Bip_L_LowerLeg', axis: 'x', sign: 1, restOffset: 0 },
  { key: 'hipR', boneName: 'J_Bip_R_UpperLeg', axis: 'x', sign: -1, restOffset: 0 },
  { key: 'kneeR', boneName: 'J_Bip_R_LowerLeg', axis: 'x', sign: 1, restOffset: 0 },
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
  readonly parts: BodyPart[] = [];
  readonly mesh: BodyMesh;
  readonly collider: SkinnedMeshCollider;

  private readonly bones = new Map<string, THREE.Bone>();
  private readonly restQuats = new Map<string, THREE.Quaternion>();
  private readonly partRefs: { part: BodyPart; start: THREE.Bone; end: THREE.Bone }[] = [];
  private readonly pose: Record<string, number> = {};
  private poseDirty = true;

  private constructor(root: THREE.Group, bodySkinMesh: THREE.SkinnedMesh) {
    this.root = root;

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
      for (const m of JOINT_MAP) {
        if (!eulers.has(m.boneName)) eulers.set(m.boneName, { x: 0, y: 0, z: 0 });
        const val = (this.pose[m.key] ?? 0) * m.sign + m.restOffset;
        eulers.get(m.boneName)![m.axis] += val;
      }

      for (const [boneName, e] of eulers) {
        const bone = this.bones.get(boneName);
        const rest = this.restQuats.get(boneName);
        if (!bone || !rest) continue;
        const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(e.x, e.y, e.z, 'XYZ'));
        bone.quaternion.copy(rest).multiply(q);
      }

      this.root.updateMatrixWorld(true);
      this.collider.markDirty();
      this.poseDirty = false;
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

    const mappings = JOINT_MAP.filter((m) => m.boneName === controlBoneName);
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

    // 2-DOF shoulder: Ry(ey) * Rz(ez) in XYZ Euler order.
    const zMap = mappings.find((m) => m.axis === 'z');
    const yMap = mappings.find((m) => m.axis === 'y');
    if (!zMap || !yMap) return;

    const r = Math.hypot(restDir.x, restDir.y);
    if (r > 1e-6) {
      const phi0 = Math.atan2(restDir.y, restDir.x);
      const sinVal = Math.max(-1, Math.min(1, targetDir.y / r));
      const alpha = Math.asin(sinVal);
      const cand1 = wrapPi((alpha - phi0 - zMap.restOffset) / zMap.sign);
      const cand2 = wrapPi((Math.PI - alpha - phi0 - zMap.restOffset) / zMap.sign);

      const lim = JOINT_LIMITS[zMap.key] ?? DEFAULT_LIMIT;
      const cur = outPose[zMap.key] ?? 0;
      const inRange1 = cand1 >= lim.min && cand1 <= lim.max;
      const inRange2 = cand2 >= lim.min && cand2 <= lim.max;
      let chosen: number;
      if (inRange1 && !inRange2) chosen = cand1;
      else if (inRange2 && !inRange1) chosen = cand2;
      else chosen = Math.abs(cand1 - cur) <= Math.abs(cand2 - cur) ? cand1 : cand2;

      outPose[zMap.key] = clampJointAngle(zMap.key, chosen);
    }

    const ez = (outPose[zMap.key] ?? 0) * zMap.sign + zMap.restOffset;
    const d1 = restDir.clone().applyAxisAngle(new THREE.Vector3(0, 0, 1), ez);
    const aXZ = new THREE.Vector3(d1.x, 0, d1.z);
    const bXZ = new THREE.Vector3(targetDir.x, 0, targetDir.z);
    if (aXZ.lengthSq() > 1e-6 && bXZ.lengthSq() > 1e-6) {
      aXZ.normalize();
      bXZ.normalize();
      const yAxis = new THREE.Vector3(0, 1, 0);
      const ey = Math.atan2(yAxis.dot(new THREE.Vector3().crossVectors(aXZ, bXZ)), aXZ.dot(bXZ));
      outPose[yMap.key] = clampJointAngle(yMap.key, wrapPi((ey - yMap.restOffset) / yMap.sign));
    }
  }
}
