import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { JOINT_LIMITS, SkinnedBody } from './body/skinnedBody';
import { detectSelfCollisions } from './body/selfCollision';
import { BodyView } from './render/bodyView';
import { ClothView } from './render/clothView';
import { RopeTube } from './render/ropeTube';
import { Cloth } from './sim/cloth';
import { coupleRopesAndCloth } from './sim/coupling';
import { createSlewHold, slewPose } from './sim/pose';
import { solvePoseConstraints } from './sim/poseSolve';
import {
  DOUBLE_COLUMN_ANKLES,
  DOUBLE_COLUMN_WRISTS,
  ebiTies,
  futomomoTieSpec,
  hogtieTies,
  makeTie,
  takatekoteTies,
  tieViolation,
  type Tie,
} from './sim/ties';
import { buildValidationReport, type Finding } from './sim/validate';
import { measureRemainingRom, type RomDirection } from './sim/rom';
import { PATTERN_INFO, patternPose } from './sim/patterns';
import { Rope } from './sim/rope';
import { buildPanel, type Settings } from './ui/panel';
import { applyShowcasePreset, buildHud } from './ui/hud';
import { getInitialLang, MESSAGES, saveLang, type Lang } from './ui/i18n';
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
    shoulderL_rot: 0,
    elbowL_rot: 0,
    shoulderR: 0,
    shoulderR_fwd: 0,
    elbowR: 0,
    shoulderR_rot: 0,
    elbowR_rot: 0,
    hipL: 0,
    hipL_abd: 0,
    kneeL: 0,
    hipL_rot: 0,
    hipR: 0,
    hipR_abd: 0,
    kneeR: 0,
    hipR_rot: 0,
    spine: 0,
  },
  pattern: 'crisscross',
  knot: 'none',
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
  /** Decaying window peak of the robust (top-3 mean) contact pressure, Pa. */
  peakEma?: number;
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
  applyPatternContext(false);
  const isLargeTorso = settings.pattern === 'torso_harness' || settings.pattern === 'arms_torso';
  const rope = new Rope(body.collider, body.parts, settings, {
    radius: settings.ropeRadius,
    segmentLength: isLargeTorso ? 0.015 : 0.01,
    friction: settings.friction,
    skinCompliance: settings.skinSoftness * 1e-4,
    tightness: settings.tightness,
    cinchDuration: 0.6,
    particleMass: 0.002,
    bindAnchors: true,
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
      activeTies.push(makeTie(body.parts, spec.id, spec.partA, spec.atA, spec.partB, spec.atB, 0.9));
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

  const addTiesOnce = (newTies: Tie[]) => {
    for (const t of newTies) {
      if (!activeTies.some((x) => x.id === t.id)) activeTies.push(t);
    }
  };
  if (settings.pattern === 'takatekote') addTiesOnce(takatekoteTies(body.parts, 1));
  // Ebi connectors are cinched below the natural fold distance so the pose
  // solver visibly pulls the ankles in toward the chest harness.
  if (settings.pattern === 'ebi') addTiesOnce(ebiTies(body.parts, 0.7));

  // Hogtie composition: once both column ties exist, the wrist-to-ankle
  // connectors complete the closed chain (limits measured in the current pose).
  const has = (id: string) => activeTies.some((t) => t.id === id);
  if (
    has(DOUBLE_COLUMN_WRISTS.id) &&
    has(DOUBLE_COLUMN_ANKLES.id) &&
    !has('hogtie-connector-l')
  ) {
    for (const tie of hogtieTies(body.parts, 0.9)) {
      if (!has(tie.id)) activeTies.push(tie);
    }
  }
}

function rebuild(): void {
  clearRopes();
  addRope();
}

const initialLang = getInitialLang();
let currentLang: Lang = initialLang;

/**
 * Enforce the selected pattern's binding context (see sim/patterns.ts):
 * the part is forced/filtered to the parts the binding belongs on, and in
 * `full` mode (pattern selection, presets) the pattern's default wrap
 * parameters and its tying pose are applied and snapped in immediately.
 */
function applyPatternContext(full: boolean): void {
  const info = PATTERN_INFO[settings.pattern];
  if (info.fixedPart) settings.part = info.fixedPart;
  else if (info.allowedParts && !info.allowedParts.includes(settings.part)) {
    settings.part = info.allowedParts[0];
  }
  panel.setPartConstraints(
    info.fixedPart ? [info.fixedPart] : (info.allowedParts ?? null),
    !!info.fixedPart,
  );
  if (full) {
    if (info.turns !== undefined) settings.turns = info.turns;
    if (info.from !== undefined) settings.from = info.from;
    if (info.to !== undefined) settings.to = info.to;
    if (info.pose || info.poseFor) {
      for (const k of Object.keys(settings.pose)) settings.pose[k] = 0;
      Object.assign(settings.pose, patternPose(info, settings.part));
      Object.assign(applied, settings.pose);
      body.setPose(applied);
      body.update();
    }
  }
  panel.updateDisplay();
}

const panel = buildPanel(
  settings,
  body.parts.map((p) => p.name),
  {
    onPatternChange: () => {
      hud.setActivePreset(null);
      applyPatternContext(true);
      rebuild();
    },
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
    onMeasureRom: () => {
      const rom = measureRemainingRom(body, applied, { ties: activeTies });
      const fmt = (d: RomDirection): string =>
        d.capped ? '≥90°' : `${d.degrees}°${d.blocker ? ` ⛔ ${d.blocker.replace(/^tie:/, '')}` : ''}`;
      const lines: string[] = [];
      for (const [key, entry] of Object.entries(rom)) {
        if (entry.plus.capped && entry.minus.capped) continue;
        lines.push(`${key}: +${fmt(entry.plus)} / −${fmt(entry.minus)}`);
      }
      hud.setRomReport(lines.length > 0 ? lines.slice(0, 10) : [MESSAGES[currentLang].romNone]);
    },
    onValidate: () => {
      const msg = MESSAGES[currentLang];
      const hits = detectSelfCollisions(body.parts);
      const report = buildValidationReport({
        ropes: entries.map((e) => {
          const depths = e.rope.contactDepths();
          let maxDepth = 0;
          for (let i = 0; i < depths.length; i++) maxDepth = Math.max(maxDepth, depths[i]);
          return { peakPressurePa: e.peakEma ?? 0, maxDepthMm: maxDepth * 1000, knot: e.rope.knotReport() };
        }),
        ties: activeTies.map((t) => ({ id: t.id, violationMm: tieViolation(body.parts, t) * 1000 })),
        selfCollision: hits.length > 0 ? { a: hits[0].a, b: hits[0].b, depthMm: hits[0].depth * 1000 } : null,
      });
      const fill = (tpl: string, values: Record<string, number | string>): string =>
        Object.entries(values).reduce((s, [k, v]) => s.replace(`{${k}}`, String(v)), tpl);
      const format = (f: Finding): string => {
        const icon = f.severity === 'ok' ? '✓' : f.severity === 'note' ? '•' : '⚠';
        const v = f.values;
        switch (f.code) {
          case 'pressure':
            return `${icon} ${fill(msg.report.pressure, { peak: v.peakKpa, band: msg.report.pressureBands[String(v.band)] ?? String(v.band) })}`;
          case 'knot-locked':
            return `${icon} ${fill(msg.report.knotLocked, { kind: msg.knots[String(v.kind)] ?? String(v.kind), latched: v.latched, locking: v.locking })}`;
          case 'knot-friction':
            return `${icon} ${fill(msg.report.knotFriction, { kind: msg.knots[String(v.kind)] ?? String(v.kind), slip: v.maxSlipMm })}`;
          case 'knot-slipping':
            return `${icon} ${fill(msg.report.knotSlipping, { kind: msg.knots[String(v.kind)] ?? String(v.kind), slip: v.maxSlipMm })}`;
          case 'knot-none':
            return `${icon} ${msg.report.knotNone}`;
          case 'penetration':
            return `${icon} ${fill(msg.report.penetration, { mm: v.maxMm })}`;
          case 'tie':
            return `${icon} ${fill(msg.report.tie, { mm: v.worstMm, count: v.count })}`;
          case 'self-collision':
            return `${icon} ${fill(msg.report.selfCollision, { a: msg.parts[String(v.a)] ?? String(v.a), b: msg.parts[String(v.b)] ?? String(v.b), mm: v.depthMm })}`;
          case 'no-ropes':
            return `${icon} ${msg.report.noRopes}`;
          default:
            return icon;
        }
      };
      const overallLine =
        report.overall === 'ok' ? msg.report.overallOk : report.overall === 'note' ? msg.report.overallNote : msg.report.overallWarn;
      hud.setValidationReport([overallLine, ...report.findings.map(format)]);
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
    currentLang = nextLang;
    saveLang(nextLang);
    hud.setLang(nextLang);
    panel.setLang(nextLang);
    jointControls.setLang(nextLang);
  },
  onSelectPreset: (preset) => {
    applyShowcasePreset(settings, preset);
    applyPatternContext(false);
    Object.assign(applied, settings.pose);
    body.setPose(applied);
    body.update();
    rebuild();
    if (preset === 'hogtiePreset') {
      // Second rope: ankle column; addRope auto-adds the hogtie connectors.
      settings.pattern = 'figure8_shins';
      settings.part = 'shinL';
      addRope();
      settings.pattern = 'figure8_wrists';
      settings.part = 'forearmL';
      applyPatternContext(false);
    }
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
const slewHold = createSlewHold();
// Feasible target: the commanded pose projected onto the tie/self-collision
// constraints, recomputed (throttled) whenever the command or the tie set
// changes. The loop slews toward THIS, never toward the raw command: when
// the command is infeasible (cinched tie, limb pressed into the torso),
// chasing it directly makes slew and projection fight every step and the
// limbs tremble at step rate (measured up to 2.6deg on the spine for the
// ebi cinch). A feasible target is reached and then simply held.
let feasibleTarget: Record<string, number> = { ...settings.pose };
let feasibleSig = '';
let lastFeasibleAt = -1000;
let accumulator = 0;
let frameCount = 0;

function frame(): void {
  accumulator += Math.min(clock.getDelta(), 0.1);

  let steps = 0;
  while (accumulator >= FIXED_DT && steps < 4) {
    const sig =
      activeTies.map((t) => t.id).join(',') +
      '|' +
      Object.values(settings.pose)
        .map((v) => v.toFixed(4))
        .join(',');
    if (sig !== feasibleSig && performance.now() - lastFeasibleAt > 80) {
      feasibleTarget = { ...settings.pose };
      solvePoseConstraints(body, feasibleTarget, {
        ties: activeTies,
        iterations: 30,
        tolerance: 0.0008,
        limits: JOINT_LIMITS,
      });
      feasibleSig = sig;
      lastFeasibleAt = performance.now();
    }
    slewPose(applied, feasibleTarget, MAX_JOINT_SPEED * FIXED_DT, slewHold.scales(feasibleTarget));
    // Safety projection of the slewed pose (the slew path between two
    // feasible poses can still cut a corner through a constraint, and
    // coupled joints shift the boundary as the pose moves). This is also
    // what makes a binding actually restrict motion instead of just
    // decorating the body. The slew hold creeps keys the projection had
    // to push back, so the correction cannot set up a step-rate fight.
    const slewedPose = { ...applied };
    solvePoseConstraints(body, applied, { ties: activeTies, iterations: 5, limits: JOINT_LIMITS });
    slewHold.observe(slewedPose, applied, feasibleTarget);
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
    // Below ~4mm the capsule approximation itself is the noise source (the
    // round torso capsule overestimates the elliptical ribcage), so only
    // surface penetrations a viewer could actually see.
    const worst = hits.filter((h) => h.depth > 0.004)[0];
    hud.setCollisionWarning(worst ? { a: worst.a, b: worst.b, depthMm: worst.depth * 1000 } : null);
    hud.setKnotStatus(entries.map((e) => e.rope.knotReport()).find((r) => r) ?? null);
    // Robust pressure peak per rope, decayed over time: lambda pressure
    // is a per-step correction rate, so the report samples a window
    // (top-3 particle mean per sample, max-decayed) instead of one step.
    for (const e of entries) {
      const sorted = Array.from(e.rope.contactPressures()).sort((x, y) => y - x);
      const top = sorted.slice(0, Math.min(3, sorted.length));
      const robust = top.length > 0 ? top.reduce((s, v) => s + v, 0) / top.length : 0;
      e.peakEma = e.peakEma === undefined ? robust : Math.max(e.peakEma * 0.9, robust);
    }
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
