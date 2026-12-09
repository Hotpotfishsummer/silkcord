import * as THREE from 'three';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { getTwistMapping, JOINT_LIMITS, type SkinnedBody } from '../body/skinnedBody';
import { MESSAGES, type Lang } from './i18n';

export interface JointControlSpec {
  /** The single pose key this handle drives — one handle, one parameter. */
  id: string;
  controlBone: string;
  endBone: string;
  /**
   * Optional float offset: the dot sits beside the joint, at `baseBone`'s
   * position plus this offset in the control bone's frame (used when two
   * parameters share one joint, e.g. shoulder abduction vs flexion).
   */
  baseBone?: string;
  offset?: [number, number, number];
}

const JOINT_SPECS: JointControlSpec[] = [
  { id: 'spine', controlBone: 'J_Bip_C_Spine', endBone: 'J_Bip_C_UpperChest' },
  { id: 'shoulderL', controlBone: 'J_Bip_L_UpperArm', endBone: 'J_Bip_L_LowerArm' },
  {
    id: 'shoulderL_fwd',
    controlBone: 'J_Bip_L_UpperArm',
    endBone: 'J_Bip_L_LowerArm',
    baseBone: 'J_Bip_L_LowerArm',
    offset: [0, 0, 0.095],
  },
  { id: 'elbowL', controlBone: 'J_Bip_L_LowerArm', endBone: 'J_Bip_L_Hand' },
  { id: 'shoulderR', controlBone: 'J_Bip_R_UpperArm', endBone: 'J_Bip_R_LowerArm' },
  {
    id: 'shoulderR_fwd',
    controlBone: 'J_Bip_R_UpperArm',
    endBone: 'J_Bip_R_LowerArm',
    baseBone: 'J_Bip_R_LowerArm',
    offset: [0, 0, 0.095],
  },
  { id: 'elbowR', controlBone: 'J_Bip_R_LowerArm', endBone: 'J_Bip_R_Hand' },
  { id: 'hipL', controlBone: 'J_Bip_L_UpperLeg', endBone: 'J_Bip_L_LowerLeg' },
  {
    id: 'hipL_abd',
    controlBone: 'J_Bip_L_UpperLeg',
    endBone: 'J_Bip_L_LowerLeg',
    baseBone: 'J_Bip_L_LowerLeg',
    offset: [0.095, 0, 0],
  },
  { id: 'kneeL', controlBone: 'J_Bip_L_LowerLeg', endBone: 'J_Bip_L_Foot' },
  { id: 'hipR', controlBone: 'J_Bip_R_UpperLeg', endBone: 'J_Bip_R_LowerLeg' },
  {
    id: 'hipR_abd',
    controlBone: 'J_Bip_R_UpperLeg',
    endBone: 'J_Bip_R_LowerLeg',
    baseBone: 'J_Bip_R_LowerLeg',
    offset: [0.095, 0, 0],
  },
  { id: 'kneeR', controlBone: 'J_Bip_R_LowerLeg', endBone: 'J_Bip_R_Foot' },
];

const COLOR_IDLE = 0x38bdf8;
const COLOR_TWIST_IDLE = 0xa78bfa;
const COLOR_HOVER = 0xfbbf24;
const COLOR_ACTIVE = 0xf97316;

/**
 * Twist (axial rotation) handles: the dot floats beside the limb, offset in
 * the twisting bone's own frame, so it visibly orbits the limb axis when the
 * rotation changes. Dragging moves it around that axis.
 */
export interface TwistControlSpec {
  id: string;
  boneName: string;
  baseBone: string;
  partName: string;
  offset: [number, number, number];
}

const TWIST_SPECS: TwistControlSpec[] = [
  { id: 'shoulderL_rot', boneName: 'J_Bip_L_UpperArm', baseBone: 'J_Bip_L_LowerArm', partName: 'upperArmL', offset: [0, 0.075, 0] },
  { id: 'shoulderR_rot', boneName: 'J_Bip_R_UpperArm', baseBone: 'J_Bip_R_LowerArm', partName: 'upperArmR', offset: [0, 0.075, 0] },
  { id: 'elbowL_rot', boneName: 'J_Bip_L_LowerArm', baseBone: 'J_Bip_L_Hand', partName: 'forearmL', offset: [0, 0, 0.095] },
  { id: 'elbowR_rot', boneName: 'J_Bip_R_LowerArm', baseBone: 'J_Bip_R_Hand', partName: 'forearmR', offset: [0, 0, 0.095] },
  { id: 'hipL_rot', boneName: 'J_Bip_L_UpperLeg', baseBone: 'J_Bip_L_LowerLeg', partName: 'thighL', offset: [0, 0, 0.105] },
  { id: 'hipR_rot', boneName: 'J_Bip_R_UpperLeg', baseBone: 'J_Bip_R_LowerLeg', partName: 'thighR', offset: [0, 0, 0.105] },
];

interface HandleEntry {
  spec: JointControlSpec;
  twist?: TwistControlSpec;
  baseColor: number;
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  dotMesh: THREE.Mesh;
  ringMesh: THREE.Mesh;
  dotMat: THREE.MeshBasicMaterial;
  ringMat: THREE.MeshBasicMaterial;
}

export interface JointControlsOptions {
  scene: THREE.Scene;
  camera: THREE.Camera;
  domElement: HTMLElement;
  orbitControls: OrbitControls;
  body: SkinnedBody;
  pose: Record<string, number>;
  initialLang: Lang;
  onPoseChange: () => void;
}

export interface JointControlsHandle {
  setVisible: (visible: boolean) => void;
  setLang: (lang: Lang) => void;
  update: () => void;
  dispose: () => void;
}

export function createJointControls(options: JointControlsOptions): JointControlsHandle {
  const { scene, camera, domElement, orbitControls, body, pose, onPoseChange } = options;

  let lang: Lang = options.initialLang;
  let visible = true;
  let hovered: HandleEntry | null = null;
  let active: HandleEntry | null = null;
  // Long-press arming: hold a handle still for ARM_MS and it stays armed
  // after release; the mouse wheel then fine-adjusts that handle's single
  // parameter until the user clicks empty space, presses Esc, or arms
  // another handle.
  let armed: HandleEntry | null = null;
  let armTimer: ReturnType<typeof setTimeout> | null = null;
  let downX = 0;
  let downY = 0;
  let downMoved = false;
  const ARM_MS = 450;

  const root = new THREE.Group();
  root.name = 'JointControlHandles';
  scene.add(root);

  const hitGeom = new THREE.SphereGeometry(0.042, 12, 12);
  const dotGeom = new THREE.SphereGeometry(0.017, 16, 16);
  const ringGeom = new THREE.RingGeometry(0.022, 0.028, 24);
  const hitMat = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0,
    depthWrite: false,
    depthTest: false,
  });

  const handles: HandleEntry[] = [];
  const hitMeshes: THREE.Mesh[] = [];
  const hitToEntry = new Map<THREE.Object3D, HandleEntry>();

  const allSpecs: { spec: JointControlSpec; twist?: TwistControlSpec; baseColor: number }[] = [
    ...JOINT_SPECS.map((spec) => ({ spec, baseColor: COLOR_IDLE })),
    ...TWIST_SPECS.map((twist) => ({
      spec: { id: twist.id, controlBone: twist.boneName, endBone: twist.baseBone },
      twist,
      baseColor: COLOR_TWIST_IDLE,
    })),
  ];

  for (const { spec, twist, baseColor } of allSpecs) {
    const group = new THREE.Group();
    const dotMat = new THREE.MeshBasicMaterial({
      color: baseColor,
      transparent: true,
      opacity: 0.78,
      depthTest: false,
      depthWrite: false,
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      depthTest: false,
      depthWrite: false,
    });

    const hitMesh = new THREE.Mesh(hitGeom, hitMat);
    hitMesh.renderOrder = 997;
    const dotMesh = new THREE.Mesh(dotGeom, dotMat);
    dotMesh.renderOrder = 999;
    const ringMesh = new THREE.Mesh(ringGeom, ringMat);
    ringMesh.renderOrder = 998;

    group.add(hitMesh, ringMesh, dotMesh);
    root.add(group);

    const entry: HandleEntry = { spec, twist, baseColor, group, hitMesh, dotMesh, ringMesh, dotMat, ringMat };
    handles.push(entry);
    hitMeshes.push(hitMesh);
    hitToEntry.set(hitMesh, entry);
  }

  const tooltip = document.createElement('div');
  tooltip.className = 'joint-tooltip';
  tooltip.style.display = 'none';
  document.body.appendChild(tooltip);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const dragPlane = new THREE.Plane();
  const planeHit = new THREE.Vector3();
  const camDir = new THREE.Vector3();
  const tempPos = new THREE.Vector3();
  const tempQuat = new THREE.Quaternion();
  const tempVec = new THREE.Vector3();

  interface TwistDrag {
    axisOrigin: THREE.Vector3;
    axisDir: THREE.Vector3;
    u: THREE.Vector3;
    v: THREE.Vector3;
    startAngle: number;
    startValue: number;
    signFactor: number;
  }
  let twistDrag: TwistDrag | null = null;

  const wrapPi = (a: number): number => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;

  function twistAngle(d: TwistDrag, p: THREE.Vector3): number {
    tempVec.copy(p).sub(d.axisOrigin);
    return Math.atan2(tempVec.dot(d.v), tempVec.dot(d.u));
  }

  function beginTwistDrag(entry: HandleEntry): void {
    const twist = entry.twist!;
    const mapping = getTwistMapping(twist.id);
    const part = body.parts.find((p) => p.name === twist.partName);
    if (!mapping || !part) return;
    const axisOrigin = body.getBoneWorldPosition(twist.boneName, new THREE.Vector3());
    const axisDir = new THREE.Vector3(0, 1, 0).transformDirection(part.matrix).normalize();
    const handlePos = entry.group.position;
    const u = handlePos.clone().sub(axisOrigin);
    u.addScaledVector(axisDir, -u.dot(axisDir));
    if (u.lengthSq() < 1e-8) u.set(1, 0, 0);
    u.normalize();
    const v = new THREE.Vector3().crossVectors(axisDir, u).normalize();
    // Convert a world rotation about the limb axis into pose-value units:
    // local twist angle = value * mapping.sign, and the bone's local axis
    // may point along or against the part's distal direction.
    const axisVec = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) }[mapping.axis];
    body.getBoneWorldQuaternion(twist.boneName, tempQuat);
    const localAxisWorld = axisVec.clone().applyQuaternion(tempQuat);
    const s = Math.sign(localAxisWorld.dot(axisDir)) || 1;
    twistDrag = {
      axisOrigin,
      axisDir,
      u,
      v,
      startAngle: 0,
      startValue: pose[twist.id] ?? 0,
      signFactor: s / mapping.sign,
    };
    twistDrag.startAngle = twistAngle(twistDrag, handlePos);
    dragPlane.setFromNormalAndCoplanarPoint(axisDir, axisOrigin);
  }

  function updatePointer(clientX: number, clientY: number): void {
    const rect = domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  }

  function showTooltip(entry: HandleEntry, clientX: number, clientY: number): void {
    const labels = MESSAGES[lang].jointHandles;
    tooltip.textContent = labels[entry.spec.id] ?? entry.spec.id;
    tooltip.style.left = `${clientX + 14}px`;
    tooltip.style.top = `${clientY + 14}px`;
    tooltip.style.display = 'block';
  }

  function hideTooltip(): void {
    tooltip.style.display = 'none';
  }

  const projVec = new THREE.Vector3();

  function showValueTooltip(entry: HandleEntry): void {
    const labels = MESSAGES[lang].jointHandles;
    const deg = ((pose[entry.spec.id] ?? 0) * 180) / Math.PI;
    tooltip.textContent = `${labels[entry.spec.id] ?? entry.spec.id} · ${deg.toFixed(0)}°`;
    projVec.copy(entry.group.position).project(camera);
    const rect = domElement.getBoundingClientRect();
    tooltip.style.left = `${rect.left + ((projVec.x + 1) / 2) * rect.width + 14}px`;
    tooltip.style.top = `${rect.top + ((1 - projVec.y) / 2) * rect.height + 14}px`;
    tooltip.style.display = 'block';
  }

  function refreshHandleStyles(): void {
    for (const h of handles) {
      const isActive = h === active || h === armed;
      const isHovered = h === hovered;
      if (isActive) {
        h.dotMat.color.setHex(COLOR_ACTIVE);
        h.dotMat.opacity = 1;
        h.ringMat.opacity = 0.95;
        h.group.scale.setScalar(1.32);
      } else if (isHovered) {
        h.dotMat.color.setHex(COLOR_HOVER);
        h.dotMat.opacity = 0.95;
        h.ringMat.opacity = 0.9;
        h.group.scale.setScalar(1.25);
      } else {
        h.dotMat.color.setHex(h.baseColor);
        h.dotMat.opacity = 0.78;
        h.ringMat.opacity = 0.65;
        h.group.scale.setScalar(1);
      }
    }
  }

  function pickHandle(clientX: number, clientY: number): HandleEntry | null {
    if (!visible) return null;
    updatePointer(clientX, clientY);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(hitMeshes, false);
    if (hits.length === 0) return null;
    // Blue pointing handles win over violet twist handles when their hit
    // spheres overlap (twist dots sit beside the same joints).
    for (const hit of hits) {
      const entry = hitToEntry.get(hit.object);
      if (entry && !entry.twist) return entry;
    }
    return hitToEntry.get(hits[0].object) ?? null;
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || !visible) return;
    const hit = pickHandle(e.clientX, e.clientY);
    if (!hit) {
      // Clicking empty space disarms the wheel-adjust handle.
      if (armed) {
        armed = null;
        refreshHandleStyles();
        hideTooltip();
      }
      return;
    }

    e.stopImmediatePropagation();
    if (armed && armed !== hit) armed = null;
    active = hit;
    hovered = hit;
    orbitControls.enabled = false;
    domElement.style.cursor = 'grabbing';
    downX = e.clientX;
    downY = e.clientY;
    downMoved = false;
    if (armTimer) clearTimeout(armTimer);
    armTimer = setTimeout(() => {
      if (active === hit && !downMoved) {
        armed = hit;
        refreshHandleStyles();
        showValueTooltip(hit);
      }
    }, ARM_MS);

    if (hit.twist) {
      beginTwistDrag(hit);
    } else {
      twistDrag = null;
      camera.getWorldDirection(camDir);
      dragPlane.setFromNormalAndCoplanarPoint(camDir, hit.group.position);
    }
    refreshHandleStyles();
    showTooltip(hit, e.clientX, e.clientY);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (active) {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) downMoved = true;
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      if (raycaster.ray.intersectPlane(dragPlane, planeHit)) {
        if (active.twist && twistDrag) {
          const delta = wrapPi(twistAngle(twistDrag, planeHit) - twistDrag.startAngle);
          const lim = JOINT_LIMITS[active.twist.id] ?? { min: -1.6, max: 1.6 };
          pose[active.twist.id] = THREE.MathUtils.clamp(
            twistDrag.startValue + delta * twistDrag.signFactor,
            lim.min,
            lim.max,
          );
          onPoseChange();
        } else {
          // One handle drives exactly one pose key. Offset handles float
          // beside the joint, so subtract the handle's current offset from
          // the end bone before pointing: the solver aims the LIMB at the
          // pointer, not the floating dot.
          body.getBoneWorldPosition(active.spec.endBone, tempPos);
          tempVec.copy(planeHit).sub(active.group.position).add(tempPos);
          body.solveKeyPoint(active.spec.id, active.spec.controlBone, active.spec.endBone, tempVec, pose);
          onPoseChange();
        }
      }
      showTooltip(active, e.clientX, e.clientY);
      return;
    }

    if (!visible || e.target !== domElement) {
      if (hovered) {
        hovered = null;
        domElement.style.cursor = '';
        hideTooltip();
        refreshHandleStyles();
      }
      return;
    }

    const hit = pickHandle(e.clientX, e.clientY);
    if (hit !== hovered) {
      hovered = hit;
      refreshHandleStyles();
    }
    if (hit) {
      domElement.style.cursor = 'grab';
      showTooltip(hit, e.clientX, e.clientY);
    } else {
      domElement.style.cursor = '';
      hideTooltip();
    }
  };

  const endDrag = () => {
    if (armTimer) {
      clearTimeout(armTimer);
      armTimer = null;
    }
    if (!active) return;
    active = null;
    twistDrag = null;
    orbitControls.enabled = true;
    domElement.style.cursor = hovered ? 'grab' : '';
    if (armed) showValueTooltip(armed);
    else if (!hovered) hideTooltip();
    refreshHandleStyles();
  };

  // Wheel fine-adjustment: while a handle is held down, or after a
  // long-press armed it, the wheel steps its single parameter (Shift =
  // fine). Capture phase + stopImmediatePropagation keeps OrbitControls
  // from zooming at the same time.
  const onWheel = (e: WheelEvent) => {
    const target = active ?? armed;
    if (!target || !visible) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const key = target.spec.id;
    const lim = JOINT_LIMITS[key] ?? { min: -1.6, max: 1.6 };
    const step = (e.deltaY > 0 ? -1 : 1) * (e.shiftKey ? 0.004 : 0.02);
    pose[key] = THREE.MathUtils.clamp((pose[key] ?? 0) + step, lim.min, lim.max);
    onPoseChange();
    showValueTooltip(target);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && armed) {
      armed = null;
      refreshHandleStyles();
      hideTooltip();
    }
  };

  // Capture phase so we intercept before OrbitControls attaches to pointerdown.
  domElement.addEventListener('pointerdown', onPointerDown, true);
  domElement.addEventListener('wheel', onWheel, { capture: true, passive: false });
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  window.addEventListener('keydown', onKeyDown);

  return {
    setVisible(nextVisible: boolean) {
      visible = nextVisible;
      root.visible = nextVisible;
      if (!nextVisible) {
        if (active) endDrag();
        armed = null;
        hovered = null;
        domElement.style.cursor = '';
        hideTooltip();
        refreshHandleStyles();
      }
    },
    setLang(nextLang: Lang) {
      lang = nextLang;
    },
    update() {
      if (!visible) return;
      for (const h of handles) {
        if (h.twist) {
          body.getBoneWorldPosition(h.twist.baseBone, tempPos);
          body.getBoneWorldQuaternion(h.twist.boneName, tempQuat);
          tempVec.set(...h.twist.offset).applyQuaternion(tempQuat);
          h.group.position.copy(tempPos).add(tempVec);
        } else if (h.spec.offset && h.spec.baseBone) {
          body.getBoneWorldPosition(h.spec.baseBone, tempPos);
          body.getBoneWorldQuaternion(h.spec.controlBone, tempQuat);
          tempVec.set(...h.spec.offset).applyQuaternion(tempQuat);
          h.group.position.copy(tempPos).add(tempVec);
        } else {
          body.getBoneWorldPosition(h.spec.endBone, tempPos);
          h.group.position.copy(tempPos);
        }
        h.ringMesh.quaternion.copy(camera.quaternion);
      }
    },
    dispose() {
      if (armTimer) clearTimeout(armTimer);
      domElement.removeEventListener('pointerdown', onPointerDown, true);
      domElement.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      window.removeEventListener('keydown', onKeyDown);
      scene.remove(root);
      tooltip.remove();
      hitGeom.dispose();
      dotGeom.dispose();
      ringGeom.dispose();
      hitMat.dispose();
      for (const h of handles) {
        h.dotMat.dispose();
        h.ringMat.dispose();
      }
    },
  };
}
