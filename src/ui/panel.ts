import GUI, { type Controller } from 'lil-gui';
import { JOINT_LIMITS } from '../body/skinnedBody';
import type { ClothPreset } from '../sim/cloth';
import type { WrapPattern } from '../sim/wrap';
import { MESSAGES, type Lang } from './i18n';

export interface Settings {
  pose: Record<string, number>;
  pattern: WrapPattern;
  part: string;
  turns: number;
  from: number;
  to: number;
  interference: number;
  ropeRadius: number;
  clothPreset: ClothPreset;
  tightness: number;
  friction: number;
  skinSoftness: number;
  showTension: boolean;
  showPressure: boolean;
  showJointHandles: boolean;
}

export interface PanelCallbacks {
  onRebuild: () => void;
  onAddRope: () => void;
  onClearRopes: () => void;
  onClothChange: () => void;
  onDemoCorset: () => void;
  onSimParamChange: () => void;
  onDisplayChange: () => void;
}

export interface PanelHandle {
  gui: GUI;
  setLang: (lang: Lang) => void;
  updateDisplay: () => void;
}

const PATTERNS: WrapPattern[] = [
  'crisscross',
  'helix',
  'figure8_wrists',
  'figure8_thighs',
  'figure8_shins',
  'torso_harness',
  'arms_torso',
  'futomomo',
  'shinju',
];
const CLOTH_PRESETS: ClothPreset[] = ['none', 'corset_band', 'skirt_wrap'];

function setOptionLabels(ctrl: Controller, keys: string[], labels: Record<string, string>): void {
  const opts: Record<string, string> = {};
  for (const k of keys) opts[labels[k] ?? k] = k;
  ctrl.options(opts);
}

export function buildPanel(
  settings: Settings,
  partNames: string[],
  callbacks: PanelCallbacks,
  initialLang: Lang = 'zh',
): PanelHandle {
  const gui = new GUI({ title: MESSAGES[initialLang].guiTitle });
  const allControllers: Controller[] = [];

  const wrap = gui.addFolder(MESSAGES[initialLang].folders.wrap);
  const patternCtrl = wrap.add(settings, 'pattern', PATTERNS);
  const partCtrl = wrap.add(settings, 'part', partNames);
  const turnsCtrl = wrap.add(settings, 'turns', 1, 8, 1);
  const fromCtrl = wrap.add(settings, 'from', 0, 0.9, 0.01);
  const toCtrl = wrap.add(settings, 'to', 0.1, 1, 0.01);
  const interferenceCtrl = wrap.add(settings, 'interference', 0, 0.006, 0.0005);
  const radiusCtrl = wrap.add(settings, 'ropeRadius', 0.002, 0.012, 0.001);
  const rebuildCtrl = wrap.add({ rebuild: callbacks.onRebuild }, 'rebuild');
  const addRopeCtrl = wrap.add({ addRope: callbacks.onAddRope }, 'addRope');
  const clearRopesCtrl = wrap.add({ clearRopes: callbacks.onClearRopes }, 'clearRopes');

  const clothFolder = gui.addFolder(MESSAGES[initialLang].folders.cloth);
  const clothPresetCtrl = clothFolder
    .add(settings, 'clothPreset', CLOTH_PRESETS)
    .onChange(callbacks.onClothChange);
  const demoCorsetCtrl = clothFolder.add({ demoCorset: callbacks.onDemoCorset }, 'demoCorset');

  const sim = gui.addFolder(MESSAGES[initialLang].folders.physics);
  const tightnessCtrl = sim
    .add(settings, 'tightness', 0.7, 1.05, 0.005)
    .onChange(callbacks.onSimParamChange);
  const frictionCtrl = sim
    .add(settings, 'friction', 0, 1.2, 0.05)
    .onChange(callbacks.onSimParamChange);
  const softnessCtrl = sim
    .add(settings, 'skinSoftness', 0, 3, 0.1)
    .onChange(callbacks.onSimParamChange);
  const tensionCtrl = sim
    .add(settings, 'showTension')
    .onChange(callbacks.onDisplayChange);
  const pressureCtrl = sim
    .add(settings, 'showPressure')
    .onChange(callbacks.onDisplayChange);

  const pose = gui.addFolder(MESSAGES[initialLang].folders.pose);
  const jointHandlesCtrl = pose
    .add(settings, 'showJointHandles')
    .onChange(callbacks.onDisplayChange);
  allControllers.push(jointHandlesCtrl);
  const poseCtrls: { key: string; ctrl: Controller }[] = [];
  for (const key of Object.keys(settings.pose)) {
    const lim = JOINT_LIMITS[key] ?? { min: -1.6, max: 1.6 };
    const ctrl = pose.add(settings.pose, key, lim.min, lim.max, 0.01);
    poseCtrls.push({ key, ctrl });
    allControllers.push(ctrl);
  }

  const raiseArmCtrl = pose.add(
    {
      raiseArm() {
        settings.pose.shoulderL = 0.6;
        settings.pose.shoulderL_fwd = 0.5;
        settings.pose.elbowL = 1.0;
        for (const p of poseCtrls) p.ctrl.updateDisplay();
      },
    },
    'raiseArm',
  );
  const wristsFrontCtrl = pose.add(
    {
      wristsFront() {
        for (const key of Object.keys(settings.pose)) settings.pose[key] = 0;
        settings.pose.shoulderL = 0.05;
        settings.pose.shoulderL_fwd = 0.75;
        settings.pose.elbowL = 1.15;
        settings.pose.shoulderR = 0.05;
        settings.pose.shoulderR_fwd = 0.75;
        settings.pose.elbowR = 1.15;
        for (const p of poseCtrls) p.ctrl.updateDisplay();
      },
    },
    'wristsFront',
  );
  const resetPoseCtrl = pose.add(
    {
      reset() {
        for (const key of Object.keys(settings.pose)) settings.pose[key] = 0;
        settings.pose.shoulderL = 0.15;
        settings.pose.shoulderL_fwd = 0.25;
        settings.pose.elbowL = 0.45;
        for (const p of poseCtrls) p.ctrl.updateDisplay();
      },
    },
    'reset',
  );

  allControllers.push(
    patternCtrl,
    partCtrl,
    turnsCtrl,
    fromCtrl,
    toCtrl,
    interferenceCtrl,
    radiusCtrl,
    clothPresetCtrl,
    tightnessCtrl,
    frictionCtrl,
    softnessCtrl,
    tensionCtrl,
    pressureCtrl,
  );

  const setLang = (lang: Lang) => {
    const msg = MESSAGES[lang];
    gui.title(msg.guiTitle);
    wrap.title(msg.folders.wrap);
    clothFolder.title(msg.folders.cloth);
    sim.title(msg.folders.physics);
    pose.title(msg.folders.pose);

    patternCtrl.name(msg.labels.pattern);
    partCtrl.name(msg.labels.part);
    turnsCtrl.name(msg.labels.turns);
    fromCtrl.name(msg.labels.from);
    toCtrl.name(msg.labels.to);
    interferenceCtrl.name(msg.labels.interference);
    radiusCtrl.name(msg.labels.ropeRadius);
    rebuildCtrl.name(msg.labels.rebuild);
    addRopeCtrl.name(msg.labels.addRope);
    clearRopesCtrl.name(msg.labels.clearRopes);
    clothPresetCtrl.name(msg.labels.clothPreset);
    demoCorsetCtrl.name(msg.labels.demoCorset);

    tightnessCtrl.name(msg.labels.tightness);
    frictionCtrl.name(msg.labels.friction);
    softnessCtrl.name(msg.labels.skinSoftness);
    tensionCtrl.name(msg.labels.showTension);
    pressureCtrl.name(msg.labels.showPressure);

    raiseArmCtrl.name(msg.labels.raiseArm);
    wristsFrontCtrl.name(msg.labels.wristsFront);
    resetPoseCtrl.name(msg.labels.resetPose);
    jointHandlesCtrl.name(msg.labels.showJointHandles);

    setOptionLabels(patternCtrl, PATTERNS, msg.patterns);
    setOptionLabels(partCtrl, partNames, msg.parts);
    setOptionLabels(clothPresetCtrl, CLOTH_PRESETS, msg.clothPresets);

    for (const p of poseCtrls) p.ctrl.name(msg.poseKeys[p.key] ?? p.key);

    patternCtrl.domElement.title = msg.tooltips.pattern;
    partCtrl.domElement.title = msg.tooltips.part;
    turnsCtrl.domElement.title = msg.tooltips.turns;
    fromCtrl.domElement.title = msg.tooltips.from;
    toCtrl.domElement.title = msg.tooltips.to;
    interferenceCtrl.domElement.title = msg.tooltips.interference;
    radiusCtrl.domElement.title = msg.tooltips.ropeRadius;
    tightnessCtrl.domElement.title = msg.tooltips.tightness;
    frictionCtrl.domElement.title = msg.tooltips.friction;
    softnessCtrl.domElement.title = msg.tooltips.skinSoftness;
    tensionCtrl.domElement.title = msg.tooltips.showTension;
    pressureCtrl.domElement.title = msg.tooltips.showPressure;
    jointHandlesCtrl.domElement.title = msg.tooltips.showJointHandles;
  };

  setLang(initialLang);

  return {
    gui,
    setLang,
    updateDisplay: () => {
      for (const c of allControllers) c.updateDisplay();
    },
  };
}
