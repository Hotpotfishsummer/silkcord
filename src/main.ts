import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { SkinnedBody } from './body/skinnedBody';
import { detectSelfCollisions } from './body/selfCollision';
import { BodyView } from './render/bodyView';
import { ClothView } from './render/clothView';
import { RopeTube } from './render/ropeTube';
import { Cloth } from './sim/cloth';
import { coupleRopesAndCloth } from './sim/coupling';
import { slewPose } from './sim/pose';
import { solvePoseConstraints } from './sim/poseSolve';
import {
  DOUBLE_COLUMN_ANKLES,
  DOUBLE_COLUMN_WRISTS,
  futomomoTieSpec,
  hogtieTies,
  makeTie,
  type Tie,
} from './sim/ties';
import { Rope } from './sim/rope';
import { buildPanel, type Settings } from './ui/panel';
import { applyShowcasePreset, buildHud } from './ui/hud';
import { getInitialLang, saveLang } from './ui/i18n';
import { createJointControls } from './ui/jointControls';
import './ui/styles.css';

const FIXED_DT = 1 / 60;
const MAX_JOINT_SPEED = 2;

const body = await SkinnedBody.load('/models/fem_vroid.vrm');

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x20242b);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.05, 50);
camera.position.set(0.9, 1.2, 2.2);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.95, 0);
controls.update();

scene.add(new THREE.HemisphereLight(0xffffff, 0x3a3f4a, 1.1));

const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(2, 4, 3);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -2;
sun.shadow.camera.right = 2;
sun.shadow.camera.top = 2.5;
sun.shadow.camera.bottom = -0.5;
sun.shadow.bias = -0.0005;
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(12, 12),
  new THREE.MeshStandardMaterial({ color: 0x2c313a, roughness: 0.95 }),
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const bodyView = new BodyView(
  body.mesh,
  new THREE.MeshStandardMaterial({ color: 0xe6e1db, roughness: 0.55, metalness: 0.02 }),
);
scene.add(body.root);
scene.add(bodyView.mesh);

const ropeMaterial = new THREE.MeshStandardMaterial({
  color: 0xb08a5a,
  roughness: 0.85,
  vertexColors: true,
});

const clothMaterial = new THREE.MeshStandardMaterial({
  color: 0x6c829c,
  roughness: 0.88,
  metalness: 0.02,
  side: THREE.DoubleSide,
});

const settings: Settings = {
  pose: {
    shoulderL: 0.15,
    shoulderL_fwd: 0.25,
    elbowL: 0.45,
    shoulderR: 0,
    shoulderR_fwd: 0,
    elbowR: 0,
    hipL: 0,
    kneeL: 0,
    hipR: 0,
    kneeR: 0,
    spine: 0,
  },
  pattern: 'crisscross',
  part: 'forearmL',
  turns: 3,
  from: 0.2,
  to: 0.8,
  interference: 0.002,
  ropeRadius: 0.005,
  clothPreset: 'none',
  tightness: 0.9,
  friction: 0.75,
  skinSoftness: 0.7,
  showTension: false,
  showPressure: false,
  showJointHandles: true,
};

interface RopeEntry {
  rope: Rope;
  tube: RopeTube;
}

const entries: RopeEntry[] = [];
/** Active rope ties constraining the pose (e.g. the double column tie of a figure-8 wrist binding). */
let activeTies: Tie[] = [];
let cloth: Cloth | null = null;
let clothView: ClothView | null = null;

function rebuildCloth(): void {
  if (clothView) {
    scene.remove(clothView.mesh);
    clothView.dispose();
    clothView = null;
  }
  cloth = null;
  if (settings.clothPreset === 'none') return;

  cloth = new Cloth(body.collider, body.parts, { preset: settings.clothPreset });
  clothView = new ClothView(cloth, clothMaterial);
  scene.add(clothView.mesh);
}

function syncSimParams(): void {
  for (const { rope } of entries) {
    rope.setTightness(settings.tightness);
    rope.setFriction(settings.friction);
    rope.setSkinCompliance(settings.skinSoftness * 1e-4);
  }
}

function syncDisplay(): void {
  ropeMaterial.color.setHex(settings.showTension || settings.showPressure ? 0xffffff : 0xb08a5a);
  hud.setTensionVisible(settings.showTension);
  hud.setPressureVisible(settings.showPressure);
  jointControls.setVisible(settings.showJointHandles);
}

function clearRopes(): void {
  for (const { rope, tube } of entries) {
    rope.dispose();
    tube.dispose();
    scene.remove(tube.mesh);
  }
  entries.length = 0;
  activeTies = [];
}

function addRope(): void {
  const isLargeTorso = settings.pattern === 'torso_harness' || settings.pattern === 'arms_torso';
  const rope = new Rope(body.collider, body.parts, settings, {
    radius: settings.ropeRadius,
    segmentLength: isLargeTorso ? 0.015 : 0.01,
    friction: settings.friction,
    skinCompliance: settings.skinSoftness * 1e-4,
    tightness: settings.tightness,
    cinchDuration: 0.6,
    particleMass: 0.002,
  });
  const tube = new RopeTube(rope.particleCount, rope.radius, ropeMaterial);
  scene.add(tube.mesh);
  entries.push({ rope, tube });

  // A figure-8 wrist binding is a double column tie: register the pose-level
  // constraint with its limit measured in the pose the wrists are tied in, so
  // the wrists can no longer be dragged apart than the rope allows.
  if (
    settings.pattern === 'figure8_wrists' &&
    !activeTies.some((t) => t.id === DOUBLE_COLUMN_WRISTS.id)
  ) {
    activeTies.push(
      makeTie(
        body.parts,
        DOUBLE_COLUMN_WRISTS.id,
        DOUBLE_COLUMN_WRISTS.partA,
        DOUBLE_COLUMN_WRISTS.atA,
        DOUBLE_COLUMN_WRISTS.partB,
        DOUBLE_COLUMN_WRISTS.atB,
        1,
      ),
    );
  }

  // A futomomo rope registers its knee-lock tie on the wrapped leg, with the
  // limit measured in the folded pose the leg is tied in.
  if (settings.pattern === 'futomomo') {
    const spec = futomomoTieSpec(settings.part.endsWith('R') ? 'R' : 'L');
    if (!activeTies.some((t) => t.id === spec.id)) {
      activeTies.push(makeTie(body.parts, spec.id, spec.partA, spec.atA, spec.partB, spec.atB, 1));
    }
  }

  // An ankle figure-8 is the ankle double column tie.
  if (
    settings.pattern === 'figure8_shins' &&
    !activeTies.some((t) => t.id === DOUBLE_COLUMN_ANKLES.id)
  ) {
    activeTies.push(
      makeTie(
        body.parts,
        DOUBLE_COLUMN_ANKLES.id,
        DOUBLE_COLUMN_ANKLES.partA,
        DOUBLE_COLUMN_ANKLES.atA,
        DOUBLE_COLUMN_ANKLES.partB,
        DOUBLE_COLUMN_ANKLES.atB,
        1,
      ),
    );
  }

  // Hogtie composition: once both column ties exist, the wrist-to-ankle
  // connectors complete the closed chain (limits measured in the current pose).
  const has = (id: string) => activeTies.some((t) => t.id === id);
  if (
    has(DOUBLE_COLUMN_WRISTS.id) &&
    has(DOUBLE_COLUMN_ANKLES.id) &&
    !has('hogtie-connector-l')
  ) {
    for (const tie of hogtieTies(body.parts, 1)) {
      if (!has(tie.id)) activeTies.push(tie);
    }
  }
}

function rebuild(): void {
  clearRopes();
  addRope();
}

const initialLang = getInitialLang();

const panel = buildPanel(
  settings,
  body.parts.map((p) => p.name),
  {
    onRebuild: () => {
      hud.setActivePreset(null);
      rebuild();
    },
    onAddRope: () => {
      hud.setActivePreset(null);
      addRope();
    },
    onClearRopes: () => {
      hud.setActivePreset(null);
      clearRopes();
    },
    onClothChange: () => {
      hud.setActivePreset(null);
      rebuildCloth();
    },
    onDemoCorset: () => {
      hud.setActivePreset(null);
      settings.clothPreset = 'corset_band';
      settings.pattern = 'torso_harness';
      settings.part = 'torso';
      settings.turns = 3;
      settings.from = 0.15;
      settings.to = 0.58;
      settings.tightness = 0.9;
      rebuildCloth();
      rebuild();
      panel.updateDisplay();
    },
    onSimParamChange: syncSimParams,
    onDisplayChange: syncDisplay,
  },
  initialLang,
);

const hud = buildHud(initialLang, settings.showTension, {
  onLangChange: (nextLang) => {
    saveLang(nextLang);
    hud.setLang(nextLang);
    panel.setLang(nextLang);
    jointControls.setLang(nextLang);
  },
  onSelectPreset: (preset) => {
    applyShowcasePreset(settings, preset);
    Object.assign(applied, settings.pose);
    body.setPose(applied);
    body.update();
    rebuild();
    panel.updateDisplay();
    hud.setActivePreset(preset);
  },
  onResetCamera: () => {
    camera.position.set(0.9, 1.2, 2.2);
    controls.target.set(0, 0.95, 0);
    controls.update();
  },
});

const jointControls = createJointControls({
  scene,
  camera,
  domElement: renderer.domElement,
  orbitControls: controls,
  body,
  pose: settings.pose,
  initialLang,
  onPoseChange: () => {
    hud.setActivePreset(null);
    panel.updateDisplay();
  },
});

body.setPose(settings.pose);
body.update();
rebuild();
jointControls.setVisible(settings.showJointHandles);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

const clock = new THREE.Clock();
const applied: Record<string, number> = { ...settings.pose };
let accumulator = 0;
let frameCount = 0;

function frame(): void {
  accumulator += Math.min(clock.getDelta(), 0.1);

  let steps = 0;
  while (accumulator >= FIXED_DT && steps < 4) {
    slewPose(applied, settings.pose, MAX_JOINT_SPEED * FIXED_DT);
    // Project the slewed pose back inside the self-collision limits and any
    // active rope ties: this is what makes a binding actually restrict motion
    // instead of just decorating the body.
    solvePoseConstraints(body, applied, { ties: activeTies, iterations: 5 });
    body.setPose(applied);
    body.update();
    for (const { rope } of entries) rope.step(FIXED_DT);
    if (cloth) {
      cloth.step(FIXED_DT);
      if (entries.length > 0) {
        coupleRopesAndCloth(
          entries.map((e) => e.rope),
          cloth,
          2,
        );
      }
    }
    accumulator -= FIXED_DT;
    steps++;
  }
  if (steps === 4) accumulator = 0;

  bodyView.applyIndentation(entries.map((e) => e.rope));
  bodyView.update();

  // Residual self-collision readout: the solver projects the pose every step,
  // but anything it could not clear is still surfaced in the HUD every few frames.
  if (++frameCount % 6 === 0) {
    const hits = detectSelfCollisions(body.parts);
    const worst = hits[0];
    hud.setCollisionWarning(worst ? { a: worst.a, b: worst.b, depthMm: worst.depth * 1000 } : null);
  }
  clothView?.update();
  for (const { rope, tube } of entries) {
    if (settings.showPressure) {
      // Pressure ramp tops out at 9.8 kPa (top of the discomfort band).
      tube.update(rope.positions(), rope.edgePressures(), 9800);
    } else if (settings.showTension) {
      tube.update(rope.positions(), rope.edgeTensions());
    } else {
      tube.update(rope.positions(), null);
    }
  }
  controls.update();
  jointControls.update();
  renderer.render(scene, camera);

  requestAnimationFrame(frame);
}

frame();
