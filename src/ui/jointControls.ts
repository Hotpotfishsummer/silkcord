import * as THREE from 'three';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { SkinnedBody } from '../body/skinnedBody';
import { MESSAGES, type Lang } from './i18n';

export interface JointControlSpec {
  id: string;
  controlBone: string;
  endBone: string;
}

const JOINT_SPECS: JointControlSpec[] = [
  { id: 'spine', controlBone: 'J_Bip_C_Spine', endBone: 'J_Bip_C_UpperChest' },
  { id: 'shoulderL', controlBone: 'J_Bip_L_UpperArm', endBone: 'J_Bip_L_LowerArm' },
  { id: 'elbowL', controlBone: 'J_Bip_L_LowerArm', endBone: 'J_Bip_L_Hand' },
  { id: 'shoulderR', controlBone: 'J_Bip_R_UpperArm', endBone: 'J_Bip_R_LowerArm' },
  { id: 'elbowR', controlBone: 'J_Bip_R_LowerArm', endBone: 'J_Bip_R_Hand' },
  { id: 'hipL', controlBone: 'J_Bip_L_UpperLeg', endBone: 'J_Bip_L_LowerLeg' },
  { id: 'kneeL', controlBone: 'J_Bip_L_LowerLeg', endBone: 'J_Bip_L_Foot' },
  { id: 'hipR', controlBone: 'J_Bip_R_UpperLeg', endBone: 'J_Bip_R_LowerLeg' },
  { id: 'kneeR', controlBone: 'J_Bip_R_LowerLeg', endBone: 'J_Bip_R_Foot' },
];

const COLOR_IDLE = 0x38bdf8;
const COLOR_HOVER = 0xfbbf24;
const COLOR_ACTIVE = 0xf97316;

interface HandleEntry {
  spec: JointControlSpec;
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

  for (const spec of JOINT_SPECS) {
    const group = new THREE.Group();
    const dotMat = new THREE.MeshBasicMaterial({
      color: COLOR_IDLE,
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

    const entry: HandleEntry = { spec, group, hitMesh, dotMesh, ringMesh, dotMat, ringMat };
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

  function refreshHandleStyles(): void {
    for (const h of handles) {
      const isActive = h === active;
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
        h.dotMat.color.setHex(COLOR_IDLE);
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
    return hitToEntry.get(hits[0].object) ?? null;
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || !visible) return;
    const hit = pickHandle(e.clientX, e.clientY);
    if (!hit) return;

    e.stopImmediatePropagation();
    active = hit;
    hovered = hit;
    orbitControls.enabled = false;
    domElement.style.cursor = 'grabbing';

    camera.getWorldDirection(camDir);
    dragPlane.setFromNormalAndCoplanarPoint(camDir, hit.group.position);
    refreshHandleStyles();
    showTooltip(hit, e.clientX, e.clientY);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (active) {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      if (raycaster.ray.intersectPlane(dragPlane, planeHit)) {
        body.solveJointTarget(active.spec.controlBone, active.spec.endBone, planeHit, pose);
        onPoseChange();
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
    if (!active) return;
    active = null;
    orbitControls.enabled = true;
    domElement.style.cursor = hovered ? 'grab' : '';
    if (!hovered) hideTooltip();
    refreshHandleStyles();
  };

  // Capture phase so we intercept before OrbitControls attaches to pointerdown.
  domElement.addEventListener('pointerdown', onPointerDown, true);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  return {
    setVisible(nextVisible: boolean) {
      visible = nextVisible;
      root.visible = nextVisible;
      if (!nextVisible) {
        if (active) endDrag();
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
        body.getBoneWorldPosition(h.spec.endBone, tempPos);
        h.group.position.copy(tempPos);
        h.ringMesh.quaternion.copy(camera.quaternion);
      }
    },
    dispose() {
      domElement.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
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
