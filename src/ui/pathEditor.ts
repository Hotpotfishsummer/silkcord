import * as THREE from 'three';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { BodyPart } from '../body/types';
import {
  clonePath, nodeWorld, projectLocalPoint, samplePathPreview, sanitizePath, spanOpts,
  type PathNode, type RopePath, type SpanOpts,
} from '../sim/path';
import type { Lang } from './i18n';

/**
 * Interactive editor for user RopePaths (phase 2). Mirrors JointControls'
 * interaction language — raycast picking, capture-phase pointer handling,
 * long-press arming + wheel single-parameter adjustment — but edits
 * part-local (t, theta, lift) path nodes instead of pose keys.
 *
 * Editing model: drags and wheel ticks mutate the working copy and update
 * the preview line immediately; the owning Rope is rebuilt (onCommit) when
 * the gesture ends (or debounced for the wheel). Every committed action
 * pushes a JSON snapshot onto the undo stack.
 */

export interface PathEditorSelection {
  nodeIndex: number;
  segmentIndex: number;
}

export interface PathEditorOptions {
  scene: THREE.Scene;
  camera: THREE.Camera;
  domElement: HTMLElement;
  orbitControls: OrbitControls;
  getParts: () => readonly BodyPart[];
  getRaycastTargets: () => THREE.Object3D[];
  getRopeRadius: () => number;
  /** The path changed and the owning rope should be rebuilt from it. */
  onCommit: (path: RopePath) => void;
  onSelectionChange: (sel: PathEditorSelection) => void;
  initialLang: Lang;
}

export interface PathEditorHandle {
  setPath: (path: RopePath | null) => void;
  getPath: () => RopePath | null;
  setVisible: (visible: boolean) => void;
  setAddMode: (on: boolean) => void;
  update: () => void;
  undo: () => void;
  redo: () => void;
  deleteSelectedNode: () => void;
  insertMidpoint: () => void;
  addTurn: () => void;
  reverseSegment: () => void;
  setSelectedNode: (props: Partial<PathNode>) => void;
  setSelectedSpan: (props: Partial<SpanOpts>) => void;
  getSelection: () => PathEditorSelection;
  dispose: () => void;
}

const COLOR_NODE = 0xf59e0b;
const COLOR_HOVER = 0xfbbf24;
const COLOR_ACTIVE = 0xef4444;
const ARM_MS = 450;
const UNDO_CAP = 50;

export function createPathEditor(options: PathEditorOptions): PathEditorHandle {
  const { scene, camera, domElement, orbitControls } = options;

  let path: RopePath | null = null;
  let visible = false;
  let addMode = false;
  let selNode = -1;
  let selSeg = -1;
  let undoStack: string[] = [];
  let redoStack: string[] = [];

  const root = new THREE.Group();
  root.name = 'PathEditorHandles';
  root.visible = false;
  scene.add(root);

  const hitGeom = new THREE.SphereGeometry(0.04, 10, 10);
  const dotGeom = new THREE.SphereGeometry(0.014, 14, 14);
  const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, depthTest: false });

  interface NodeHandle {
    group: THREE.Group;
    hitMesh: THREE.Mesh;
    dotMat: THREE.MeshBasicMaterial;
  }
  let handles: NodeHandle[] = [];
  const hitToIndex = new Map<THREE.Object3D, number>();

  const lineGeom = new THREE.BufferGeometry();
  const lineMat = new THREE.LineBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.95, depthTest: false });
  const previewLine = new THREE.Line(lineGeom, lineMat);
  previewLine.renderOrder = 990;
  previewLine.frustumCulled = false;
  root.add(previewLine);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const tmpV = new THREE.Vector3();
  const tmpV2 = new THREE.Vector3();
  const tmpM = new THREE.Matrix4();

  const wrapPi = (a: number): number => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;

  function emitSelection(): void {
    options.onSelectionChange({ nodeIndex: selNode, segmentIndex: selSeg });
  }

  function snapshot(): string {
    return JSON.stringify(path);
  }

  function pushUndo(): void {
    if (!path) return;
    undoStack.push(snapshot());
    if (undoStack.length > UNDO_CAP) undoStack.shift();
    redoStack = [];
  }

  function commit(): void {
    if (!path) return;
    sanitizePath(path);
    rebuildHandles();
    options.onCommit(clonePath(path));
  }

  function rebuildHandles(): void {
    for (const h of handles) {
      root.remove(h.group);
      h.dotMat.dispose();
    }
    handles = [];
    hitToIndex.clear();
    if (!path) return;
    path.nodes.forEach((_, i) => {
      const group = new THREE.Group();
      const dotMat = new THREE.MeshBasicMaterial({ color: COLOR_NODE, transparent: true, opacity: 0.9, depthTest: false, depthWrite: false });
      const hitMesh = new THREE.Mesh(hitGeom, hitMat);
      hitMesh.renderOrder = 996;
      const dot = new THREE.Mesh(dotGeom, dotMat);
      dot.renderOrder = 998;
      group.add(hitMesh, dot);
      root.add(group);
      handles.push({ group, hitMesh, dotMat });
      hitToIndex.set(hitMesh, i);
    });
    refreshStyles();
  }

  function refreshStyles(): void {
    handles.forEach((h, i) => {
      if (i === selNode || i === dragIndex) {
        h.dotMat.color.setHex(COLOR_ACTIVE);
        h.group.scale.setScalar(1.35);
      } else if (i === hoverIndex) {
        h.dotMat.color.setHex(COLOR_HOVER);
        h.group.scale.setScalar(1.2);
      } else {
        h.dotMat.color.setHex(COLOR_NODE);
        h.group.scale.setScalar(1);
      }
    });
  }

  function refreshPreview(): void {
    if (!path || path.nodes.length < 2) {
      lineGeom.setAttribute('position', new THREE.BufferAttribute(new Float32Array(0), 3));
      return;
    }
    const pts = samplePathPreview(options.getParts(), path, options.getRopeRadius());
    lineGeom.setAttribute('position', new THREE.BufferAttribute(pts, 3));
  }

  function updateHandlePositions(): void {
    if (!path) return;
    const parts = options.getParts();
    const r = options.getRopeRadius();
    path.nodes.forEach((node, i) => {
      const h = handles[i];
      if (!h) return;
      nodeWorld(parts, node, r, path!.interference, true, 0.0002, tmpV);
      h.group.position.copy(tmpV);
    });
  }

  // ---- picking -------------------------------------------------------------
  let hoverIndex = -1;
  let dragIndex = -1;
  let armedIndex = -1;
  let armTimer: ReturnType<typeof setTimeout> | null = null;
  let downX = 0;
  let downY = 0;
  let downMoved = false;
  let dragLastRawTheta = 0;
  let dragDirty = false;
  let wheelCommitTimer: ReturnType<typeof setTimeout> | null = null;

  function updatePointer(e: PointerEvent): void {
    const rect = domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
  }

  function pickNode(e: PointerEvent): number {
    updatePointer(e);
    const hits = raycaster.intersectObjects(handles.map((h) => h.hitMesh), false);
    if (hits.length === 0) return -1;
    return hitToIndex.get(hits[0].object) ?? -1;
  }

  /** Ray vs the node's part cylinder; returns the local point on the surface shell. */
  function rayCylinderLocal(part: BodyPart, radius: number): THREE.Vector3 | null {
    const origin = tmpV.set(0, 0, 0).applyMatrix4(part.matrix); // world axis origin
    const axis = tmpV2.set(0, 1, 0).transformDirection(part.matrix).normalize();
    const O = raycaster.ray.origin;
    const D = raycaster.ray.direction;
    const w0 = new THREE.Vector3().subVectors(O, origin);
    const b = D.dot(axis);
    const e = axis.dot(w0);
    const dp = D.clone().addScaledVector(axis, -b);
    const wp = w0.clone().addScaledVector(axis, -e);
    const A = dp.dot(dp);
    const B = 2 * wp.dot(dp);
    const C = wp.dot(wp) - radius * radius;
    let tRay: number;
    const disc = B * B - 4 * A * C;
    if (A < 1e-10) return null;
    if (disc >= 0) {
      const sq = Math.sqrt(disc);
      const t0 = (-B - sq) / (2 * A);
      const t1 = (-B + sq) / (2 * A);
      tRay = t0 > 0 ? t0 : t1;
      if (tRay <= 0) return null;
    } else {
      // Ray misses the silhouette: use the closest-approach point so the
      // drag keeps tracking instead of freezing.
      tRay = -B / (2 * A);
      if (tRay <= 0) return null;
    }
    const world = O.clone().addScaledVector(D, tRay);
    // Radial snap onto the cylinder shell for a stable theta.
    const rel = world.clone().sub(origin);
    const along = rel.dot(axis);
    rel.addScaledVector(axis, -along);
    if (rel.lengthSq() > 1e-12) {
      rel.normalize().multiplyScalar(radius);
      world.copy(origin).addScaledVector(axis, along).add(rel);
    }
    tmpM.copy(part.matrix).invert();
    return world.applyMatrix4(tmpM);
  }

  function dragNodeTo(e: PointerEvent): void {
    if (!path || dragIndex < 0) return;
    const node = path.nodes[dragIndex];
    const parts = options.getParts();
    const part = parts.find((p) => p.name === node.part);
    if (!part) return;
    updatePointer(e);
    // Cylinder radius = the node's current shell radius on this part.
    nodeWorld(parts, node, options.getRopeRadius(), path.interference, true, 0.0002, tmpV);
    tmpM.copy(part.matrix).invert();
    const curLocal = tmpV.clone().applyMatrix4(tmpM);
    const shellR = Math.hypot(curLocal.x, curLocal.z);
    const local = rayCylinderLocal(part, Math.max(0.01, shellR));
    if (!local) return;
    const proj = projectLocalPoint(part, local, options.getRopeRadius());
    node.t = proj.t;
    node.theta += wrapPi(proj.theta - dragLastRawTheta);
    dragLastRawTheta = proj.theta;
    dragDirty = true;
    refreshPreview();
    updateHandlePositions();
  }

  /** Click on the body in add mode: nearest part + (t, theta) with theta unwrapped against the chain. */
  function addPointAt(e: PointerEvent): void {
    if (!path) return;
    updatePointer(e);
    const targets = options.getRaycastTargets();
    const hits = raycaster.intersectObjects(targets, true);
    if (hits.length === 0) return;
    const hitPoint = hits[0].point;
    const parts = options.getParts();
    let bestPart: BodyPart | null = null;
    let bestProj: { t: number; theta: number; lift: number } | null = null;
    let bestDist = Infinity;
    for (const part of parts) {
      tmpM.copy(part.matrix).invert();
      const local = hitPoint.clone().applyMatrix4(tmpM);
      const proj = projectLocalPoint(part, local, options.getRopeRadius());
      // projectLocalPoint's lift derives from the surface metric; reuse it
      // as the distance-to-surface proxy for nearest-part selection.
      const dist = proj.lift * options.getRopeRadius();
      if (dist < bestDist) {
        bestDist = dist;
        bestPart = part;
        bestProj = proj;
      }
    }
    if (!bestPart || !bestProj) return;
    pushUndo();
    // Decide insertion: after the currently selected segment if any,
    // otherwise append. Theta is unwrapped against the previous node.
    const insertAt = selSeg >= 0 ? selSeg + 1 : path.nodes.length;
    const prev = path.nodes[insertAt - 1];
    let theta = bestProj.theta;
    if (prev) theta = prev.theta + wrapPi(theta - prev.theta);
    const node: PathNode = { part: bestPart.name, t: bestProj.t, theta, lift: 0, tight: 1 };
    path.nodes.splice(insertAt, 0, node);
    selNode = insertAt;
    selSeg = insertAt - 1;
    emitSelection();
    commit();
  }

  const onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || !visible || !path) return;
    const idx = pickNode(e);
    if (idx >= 0) {
      e.stopImmediatePropagation();
      if (armedIndex >= 0 && armedIndex !== idx) armedIndex = -1;
      selNode = idx;
      selSeg = idx - 1 >= 0 ? idx - 1 : 0;
      emitSelection();
      dragIndex = idx;
      orbitControls.enabled = false;
      domElement.style.cursor = 'grabbing';
      downX = e.clientX;
      downY = e.clientY;
      downMoved = false;
      dragDirty = false;
      pushUndo();
      const node = path.nodes[idx];
      const part = options.getParts().find((p) => p.name === node.part);
      if (part) {
        tmpM.copy(part.matrix).invert();
        nodeWorld(options.getParts(), node, options.getRopeRadius(), path.interference, true, 0.0002, tmpV);
        const local = tmpV.clone().applyMatrix4(tmpM);
        dragLastRawTheta = Math.atan2(local.z, local.x);
        if (part.name === 'torso') dragLastRawTheta = Math.atan2(local.z / 0.92, local.x / 1.32);
      }
      if (armTimer) clearTimeout(armTimer);
      armTimer = setTimeout(() => {
        if (dragIndex === idx && !downMoved) armedIndex = idx;
      }, ARM_MS);
      refreshStyles();
      return;
    }
    if (addMode) {
      addPointAt(e);
      return;
    }
    // Empty-space click: deselect + disarm.
    if (selNode >= 0 || armedIndex >= 0) {
      selNode = -1;
      selSeg = -1;
      armedIndex = -1;
      emitSelection();
      refreshStyles();
    }
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!visible || !path) return;
    if (dragIndex >= 0) {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) downMoved = true;
      dragNodeTo(e);
      return;
    }
    if (e.target !== domElement) {
      if (hoverIndex >= 0) {
        hoverIndex = -1;
        domElement.style.cursor = '';
        refreshStyles();
      }
      return;
    }
    const idx = pickNode(e);
    if (idx !== hoverIndex) {
      hoverIndex = idx;
      domElement.style.cursor = idx >= 0 ? 'grab' : '';
      refreshStyles();
    }
  };

  const endDrag = () => {
    if (armTimer) {
      clearTimeout(armTimer);
      armTimer = null;
    }
    if (dragIndex < 0) return;
    dragIndex = -1;
    orbitControls.enabled = true;
    domElement.style.cursor = '';
    if (dragDirty) {
      commit();
    } else {
      // A plain click-select: drop the snapshot taken at drag start so the
      // undo stack only holds real edits.
      undoStack.pop();
    }
    dragDirty = false;
    refreshStyles();
  };

  const scheduleWheelCommit = () => {
    if (wheelCommitTimer) clearTimeout(wheelCommitTimer);
    wheelCommitTimer = setTimeout(() => {
      wheelCommitTimer = null;
      commit();
    }, 250);
  };

  const onWheel = (e: WheelEvent) => {
    const idx = dragIndex >= 0 ? dragIndex : armedIndex;
    if (!visible || !path || idx < 0) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (wheelCommitTimer === null) pushUndo(); // one snapshot per wheel burst
    const node = path.nodes[idx];
    const dir = e.deltaY > 0 ? -1 : 1;
    if (e.altKey) {
      node.theta += dir * (e.shiftKey ? 0.002 : 0.017); // ~0.1° / ~1°
    } else {
      node.t = THREE.MathUtils.clamp(node.t + dir * (e.shiftKey ? 0.001 : 0.005), 0, 1);
    }
    refreshPreview();
    updateHandlePositions();
    scheduleWheelCommit();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!visible || !path) return;
    const mod = e.ctrlKey || e.metaKey;
    if (mod && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      if (e.shiftKey) api.redo();
      else api.undo();
    } else if (mod && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      api.redo();
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      if (selNode >= 0) {
        e.preventDefault();
        api.deleteSelectedNode();
      }
    } else if (e.key === 'Escape') {
      armedIndex = -1;
      selNode = -1;
      selSeg = -1;
      emitSelection();
      refreshStyles();
    }
  };

  domElement.addEventListener('pointerdown', onPointerDown, true);
  domElement.addEventListener('wheel', onWheel, { capture: true, passive: false });
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  window.addEventListener('keydown', onKeyDown);

  const api: PathEditorHandle = {
    setPath(next) {
      path = next ? clonePath(next) : null;
      selNode = -1;
      selSeg = -1;
      undoStack = [];
      redoStack = [];
      armedIndex = -1;
      dragIndex = -1;
      rebuildHandles();
      refreshPreview();
      updateHandlePositions();
      emitSelection();
    },
    getPath: () => (path ? clonePath(path) : null),
    setVisible(v) {
      visible = v;
      root.visible = v;
      if (!v && dragIndex >= 0) endDrag();
    },
    setAddMode(on) {
      addMode = on;
    },
    update() {
      if (!visible || !path) return;
      updateHandlePositions();
      refreshPreview();
    },
    undo() {
      if (!path || undoStack.length === 0) return;
      redoStack.push(snapshot());
      path = JSON.parse(undoStack.pop()!) as RopePath;
      selNode = Math.min(selNode, path.nodes.length - 1);
      commit();
      emitSelection();
    },
    redo() {
      if (!path || redoStack.length === 0) return;
      undoStack.push(snapshot());
      path = JSON.parse(redoStack.pop()!) as RopePath;
      selNode = Math.min(selNode, path.nodes.length - 1);
      commit();
      emitSelection();
    },
    deleteSelectedNode() {
      if (!path || selNode < 0 || path.nodes.length <= 2) return;
      pushUndo();
      path.nodes.splice(selNode, 1);
      // Drop span options (indices shift); v1 keeps it simple and clears them.
      path.spans = {};
      selNode = Math.min(selNode, path.nodes.length - 1);
      selSeg = Math.max(0, selNode - 1);
      commit();
      emitSelection();
    },
    insertMidpoint() {
      if (!path || selSeg < 0 || selSeg >= path.nodes.length - 1) return;
      const a = path.nodes[selSeg];
      const b = path.nodes[selSeg + 1];
      pushUndo();
      path.nodes.splice(selSeg + 1, 0, {
        part: a.part === b.part ? a.part : a.part,
        t: (a.t + b.t) / 2,
        theta: (a.theta + b.theta) / 2,
        lift: (a.lift + b.lift) / 2,
        tight: ((a.tight ?? 1) + (b.tight ?? 1)) / 2,
      });
      selNode = selSeg + 1;
      commit();
      emitSelection();
    },
    addTurn() {
      if (!path || selSeg < 0 || selSeg >= path.nodes.length - 1) return;
      const a = path.nodes[selSeg];
      const b = path.nodes[selSeg + 1];
      if (a.part !== b.part) return;
      pushUndo();
      const dTheta = b.theta - a.theta;
      const s = dTheta !== 0 ? Math.sign(dTheta) : 1;
      const mid: PathNode = {
        part: a.part,
        t: (a.t + b.t) / 2,
        theta: a.theta + dTheta / 2 + Math.PI * 2 * s,
        lift: (a.lift + b.lift) / 2,
        tight: ((a.tight ?? 1) + (b.tight ?? 1)) / 2,
      };
      path.nodes.splice(selSeg + 1, 0, mid);
      // Shift every later node by one full turn so the second half of the
      // segment keeps its original winding.
      for (let i = selSeg + 2; i < path.nodes.length; i++) path.nodes[i].theta += Math.PI * 2 * s;
      selNode = selSeg + 1;
      commit();
      emitSelection();
    },
    reverseSegment() {
      if (!path || selSeg < 0 || selSeg >= path.nodes.length - 1) return;
      const a = path.nodes[selSeg];
      const b = path.nodes[selSeg + 1];
      if (a.part !== b.part) return;
      pushUndo();
      const delta = b.theta - a.theta;
      b.theta = a.theta - delta;
      for (let i = selSeg + 2; i < path.nodes.length; i++) path.nodes[i].theta -= 2 * delta;
      commit();
    },
    setSelectedNode(props) {
      if (!path || selNode < 0) return;
      pushUndo();
      Object.assign(path.nodes[selNode], props);
      commit();
    },
    setSelectedSpan(props) {
      if (!path || selSeg < 0) return;
      pushUndo();
      path.spans = path.spans ?? {};
      path.spans[selSeg] = { ...spanOpts(path, selSeg), ...props };
      commit();
    },
    getSelection: () => ({ nodeIndex: selNode, segmentIndex: selSeg }),
    dispose() {
      if (armTimer) clearTimeout(armTimer);
      if (wheelCommitTimer) clearTimeout(wheelCommitTimer);
      domElement.removeEventListener('pointerdown', onPointerDown, true);
      domElement.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      window.removeEventListener('keydown', onKeyDown);
      scene.remove(root);
      hitGeom.dispose();
      dotGeom.dispose();
      hitMat.dispose();
      lineGeom.dispose();
      lineMat.dispose();
      for (const h of handles) h.dotMat.dispose();
    },
  };

  return api;
}
