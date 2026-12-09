import * as THREE from 'three';
import type { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { SoftTissueSim } from '../sim/softTissue';
import type { GpuToolState } from '../sim/softTissueGpu';

export type TissueToolMode = 'off' | 'drag' | 'poke';

export interface TissueControlsOptions {
  scene: THREE.Scene;
  camera: THREE.Camera;
  domElement: HTMLElement;
  orbitControls: OrbitControls;
  sim: SoftTissueSim;
}

export interface TissueControlsHandle {
  setMode: (mode: TissueToolMode) => void;
  setRadius: (radius: number) => void;
  setEnabled: (enabled: boolean) => void;
  setSim: (sim: SoftTissueSim) => void;
  /** Applies the currently held drag/poke force into the soft-tissue simulation. */
  applyActiveForce: () => void;
  /** Returns the current drag/poke state packed for the WebGPU compute accelerator. */
  getGpuToolState: () => GpuToolState;
  dispose: () => void;
}

/**
 * Direct viewport interaction for the procedural soft-tissue testbed:
 * - `drag`: grab and pull skin in 3D (tangential shear + elastic rebound on release)
 * - `poke`: press inward along surface normal (indentation + volume bulge + viscoelastic crease)
 */
export function createTissueControls(opts: TissueControlsOptions): TissueControlsHandle {
  const { scene, camera, domElement, orbitControls, sim } = opts;

  let currentSim = sim;
  let mode: TissueToolMode = 'drag';
  let enabled = false;
  let radius = 0.068;

  let active = false;
  const anchor = new THREE.Vector3();
  const target = new THREE.Vector3();
  const hitNormal = new THREE.Vector3(0, 0, 1);
  const dragPlane = new THREE.Plane();
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const camDir = new THREE.Vector3();

  // Subtle visual indicator for active drag/poke contact
  const marker = new THREE.Mesh(
    new THREE.SphereGeometry(0.012, 16, 12),
    new THREE.MeshBasicMaterial({
      color: 0xff7b54,
      transparent: true,
      opacity: 0.75,
      depthTest: false,
    }),
  );
  marker.visible = false;
  marker.renderOrder = 10;
  scene.add(marker);

  const updateRay = (e: PointerEvent) => {
    const rect = domElement.getBoundingClientRect();
    ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
  };

  const onPointerDown = (e: PointerEvent) => {
    if (!enabled || mode === 'off' || e.button !== 0 || !orbitControls.enabled) return;
    updateRay(e);
    const hit = currentSim.raycast(raycaster.ray);
    if (!hit) return;

    active = true;
    orbitControls.enabled = false;
    anchor.copy(hit.point);
    target.copy(hit.point);
    hitNormal.copy(hit.normal);

    camera.getWorldDirection(camDir);
    dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), hit.point);

    marker.position.copy(hit.point);
    (marker.material as THREE.MeshBasicMaterial).color.setHex(
      mode === 'drag' ? 0x54d1ff : 0xff6b54,
    );
    marker.visible = true;
    domElement.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!active) return;
    updateRay(e);
    if (mode === 'drag') {
      raycaster.ray.intersectPlane(dragPlane, target);
      marker.position.copy(target);
    } else if (mode === 'poke') {
      const hit = currentSim.raycast(raycaster.ray);
      if (hit) {
        anchor.copy(hit.point);
        hitNormal.copy(hit.normal);
        marker.position.copy(hit.point);
      }
    }
  };

  const endInteraction = (e?: PointerEvent) => {
    if (!active) return;
    active = false;
    orbitControls.enabled = true;
    marker.visible = false;
    if (e && domElement.hasPointerCapture(e.pointerId)) {
      domElement.releasePointerCapture(e.pointerId);
    }
  };

  domElement.addEventListener('pointerdown', onPointerDown);
  domElement.addEventListener('pointermove', onPointerMove);
  domElement.addEventListener('pointerup', endInteraction);
  domElement.addEventListener('pointercancel', endInteraction);

  return {
    setMode(next) {
      mode = next;
      if (mode === 'off') endInteraction();
    },
    setRadius(r) {
      radius = r;
    },
    setEnabled(next) {
      enabled = next;
      if (!enabled) endInteraction();
    },
    setSim(nextSim) {
      currentSim = nextSim;
      endInteraction();
    },
    applyActiveForce() {
      if (!active || !enabled) return;
      if (mode === 'drag') {
        currentSim.applyDrag(anchor.x, anchor.y, anchor.z, target.x, target.y, target.z, radius, 480);
      } else if (mode === 'poke') {
        currentSim.applyPoke(
          anchor.x,
          anchor.y,
          anchor.z,
          hitNormal.x,
          hitNormal.y,
          hitNormal.z,
          radius * 0.72,
          18,
        );
      }
    },
    getGpuToolState(): GpuToolState {
      if (!active || !enabled || mode === 'off') {
        return {
          mode: 0,
          anchorX: 0,
          anchorY: 0,
          anchorZ: 0,
          targetX: 0,
          targetY: 0,
          targetZ: 0,
          radius,
          strength: 0,
        };
      }
      if (mode === 'drag') {
        return {
          mode: 1,
          anchorX: anchor.x,
          anchorY: anchor.y,
          anchorZ: anchor.z,
          targetX: target.x,
          targetY: target.y,
          targetZ: target.z,
          radius,
          strength: 480,
        };
      }
      return {
        mode: 2,
        anchorX: anchor.x,
        anchorY: anchor.y,
        anchorZ: anchor.z,
        targetX: hitNormal.x,
        targetY: hitNormal.y,
        targetZ: hitNormal.z,
        radius: radius * 0.72,
        strength: 18,
      };
    },
    dispose() {
      endInteraction();
      domElement.removeEventListener('pointerdown', onPointerDown);
      domElement.removeEventListener('pointermove', onPointerMove);
      domElement.removeEventListener('pointerup', endInteraction);
      domElement.removeEventListener('pointercancel', endInteraction);
      scene.remove(marker);
      marker.geometry.dispose();
      (marker.material as THREE.Material).dispose();
    },
  };
}
