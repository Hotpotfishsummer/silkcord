import GUI, { type Controller } from 'lil-gui';
import { JOINT_LIMITS } from '../body/skinnedBody';
import type { ClothPreset } from '../sim/cloth';
import type { KnotKind } from '../sim/knots';
import type { WrapPattern } from '../sim/wrap';
import type { TissueVisualMode } from '../render/softTissueView';
import type { TissueToolMode } from './tissueControls';
import { MESSAGES, type Lang } from './i18n';
import { clonePath, spanOpts, validatePath, type PathNode, type RopePath, type SpanOpts } from '../sim/path';
import type { PathEditorSelection } from './pathEditor';

export type BodyMode = 'vrm_soft' | 'vrm' | 'procedural';
export type RenderCapMode = 'off' | '60' | '120';

export interface Settings {
  pose: Record<string, number>;
  pattern: WrapPattern;
  knot: KnotKind | 'none';
  part: string;
  turns: number;
  from: number;
  to: number;
  interference: number;
  /** Per-turn helix centre positions; empty = even spacing (see WrapSpec.turnPos). */
  turnPos: number[];
  /** Per-turn helix interference multipliers; empty = uniform (see WrapSpec.turnTight). */
  turnTight: number[];
  /** Mirror crisscross / hishi diagonals (see WrapSpec.crossFlip). */
  crossFlip: boolean;
  ropeRadius: number;
  clothPreset: ClothPreset;
  /** Stockings fabric denier (20/40/80/120); only used by the stockings preset. */
  clothDenier: number;
  /** Strain-sheen shader strength 0..1 (stretched fabric: glossier + thinner). */
  clothSheen: number;
  /** Rope-driven garment damage accumulation + tear rendering. */
  clothDamage: boolean;
  clothDamageStrength: number;
  /** Pinch-drag the garment/skin; tearing at the tension limit. */
  skinDrag: boolean;
  tightness: number;
  friction: number;
  skinSoftness: number;
  showTension: boolean;
  showPressure: boolean;
  pressureMapMode: 'off' | 'peak' | 'dose';
  showJointHandles: boolean;
  bodyMode: BodyMode;
  tissueTool: TissueToolMode;
  tissueView: TissueVisualMode;
  tissueRadius: number;
  tissueStiffness: number;
  tissueDamping: number;
  tissueBulge: number;
  tissueCreep: number;
  torsoBust: number;
  torsoWaist: number;
  torsoHips: number;
  torsoThigh: number;
  gpuCompute: boolean;
  gpuStatus: string;
  renderCap: RenderCapMode;
  fpsReadout: string;
  perfReadout: string;
  diagRecord: boolean;
  /** Phase-2 path editor: mode toggles. */
  pathEditorOn: boolean;
  pathAddMode: boolean;
  /** Selected custom binding in the library dropdown. */
  customPathName: string;
  /** Name used when saving the edited path to the library. */
  pathNameField: string;
  /** Node inspector fields (synced from the editor selection). */
  nodePartLabel: string;
  nodeT: number;
  nodeThetaDeg: number;
  nodeLift: number;
  nodeTight: number;
  /** Span inspector fields (synced from the editor selection). */
  spanSlack: number;
  spanTie: boolean;
  spanCinch: number;
}

export interface PanelCallbacks {
  onPatternChange: () => void;
  onRebuild: () => void;
  onAddRope: () => void;
  onClearRopes: () => void;
  onClothChange: () => void;
  onDemoCorset: () => void;
  onMeasureRom: () => void;
  onValidate: () => void;
  onSimParamChange: () => void;
  onDisplayChange: () => void;
  onBodyModeChange: () => void;
  onTissueParamChange: () => void;
  onTorsoShapeChange: () => void;
  onJiggleImpulse: () => void;
  onDiagToggle: (on: boolean) => void;
  onDiagMark: () => void;
  onResetTissue: () => void;
  onNewCustomPath: () => void;
  onBuildCustomPath: (path: RopePath) => void;
  onDecomposeCopy: () => void;
  onTogglePathEditor: (on: boolean) => void;
  onPathAddMode: (on: boolean) => void;
  onPathUndo: () => void;
  onPathRedo: () => void;
  onPathDeleteNode: () => void;
  onPathInsertMidpoint: () => void;
  onPathAddTurn: () => void;
  onPathReverseSegment: () => void;
  onPathNodeEdit: (props: Partial<PathNode>) => void;
  onPathSpanEdit: (props: Partial<SpanOpts>) => void;
  onPathSaveRequest: () => void;
}

export interface PanelHandle {
  gui: GUI;
  setLang: (lang: Lang) => void;
  updateDisplay: () => void;
  updateGpuStatusDisplay: () => void;
  /**
   * Restrict the part dropdown for the selected pattern: `allowed` limits
   * the choices, `fixed` additionally disables the control (single part).
   * Pass allowed=null to restore the full part list.
   */
  setPartConstraints: (allowed: readonly string[] | null, fixed: boolean) => void;
  /** Torso shape sliders only apply to the procedural body; disable elsewhere. */
  setTorsoShapeEnabled: (enabled: boolean) => void;
  /** Adds (or replaces, by name) a custom binding in the library and persists it. */
  addCustomPath: (path: RopePath) => void;
  /** Syncs the node/span inspector fields from the path editor's selection. */
  setEditorSelection: (sel: PathEditorSelection, path: RopePath | null) => void;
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
  'takatekote',
  'hishi',
  'mermaid',
  'ebi',
];
const CLOTH_PRESETS: ClothPreset[] = ['none', 'corset_band', 'skirt_wrap', 'stockings'];
const CLOTH_DENIERS: number[] = [20, 40, 80, 120];
const PRESSURE_MAP_MODES = ['off', 'peak', 'dose'];
const KNOTS: (KnotKind | 'none')[] = ['none', 'lark', 'hitch', 'hitch2', 'square', 'granny'];
const BODY_MODES: BodyMode[] = ['vrm_soft', 'vrm', 'procedural'];
const TISSUE_TOOLS: TissueToolMode[] = ['drag', 'poke', 'off'];
const TISSUE_VIEWS: TissueVisualMode[] = ['clay', 'softness', 'crease'];
const RENDER_CAP_MODES: RenderCapMode[] = ['off', '60', '120'];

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
  // Resizable panel: drag the left edge; width persists.
  {
    const el = gui.domElement;
    const saved = Number(localStorage.getItem('silkcord-panel-width'));
    if (saved >= 280 && saved <= 640) el.style.setProperty('--width', `${saved}px`);
    let resizing = false;
    el.addEventListener('pointerdown', (e) => {
      const rect = el.getBoundingClientRect();
      if (e.clientX - rect.left < 8) {
        resizing = true;
        e.preventDefault();
        e.stopPropagation();
      }
    }, true);
    window.addEventListener('pointermove', (e) => {
      if (!resizing) return;
      const rect = el.getBoundingClientRect();
      const width = Math.round(Math.min(640, Math.max(280, rect.right - e.clientX)));
      el.style.setProperty('--width', `${width}px`);
      localStorage.setItem('silkcord-panel-width', String(width));
    });
    window.addEventListener('pointerup', () => {
      resizing = false;
    });
  }
  const allControllers: Controller[] = [];

  const softTissueFolder = gui.addFolder(MESSAGES[initialLang].folders.softTissue);
  const bodyModeCtrl = softTissueFolder
    .add(settings, 'bodyMode', BODY_MODES)
    .onChange(callbacks.onBodyModeChange);
  const gpuComputeCtrl = softTissueFolder
    .add(settings, 'gpuCompute')
    .onChange(callbacks.onTissueParamChange);
  const renderCapCtrl = softTissueFolder
    .add(settings, 'renderCap', RENDER_CAP_MODES);
  const gpuStatusCtrl = softTissueFolder.add(settings, 'gpuStatus').disable();
  const fpsReadoutCtrl = softTissueFolder.add(settings, 'fpsReadout').disable();
  const perfReadoutCtrl = softTissueFolder.add(settings, 'perfReadout').disable();
  const diagRecordCtrl = softTissueFolder
    .add(settings, 'diagRecord')
    .onChange((on: boolean) => callbacks.onDiagToggle(on));
  const diagMarkCtrl = softTissueFolder.add({ diagMark: callbacks.onDiagMark }, 'diagMark');
  const tissueToolCtrl = softTissueFolder
    .add(settings, 'tissueTool', TISSUE_TOOLS)
    .onChange(callbacks.onTissueParamChange);
  const tissueViewCtrl = softTissueFolder
    .add(settings, 'tissueView', TISSUE_VIEWS)
    .onChange(callbacks.onTissueParamChange);
  const tissueRadiusCtrl = softTissueFolder
    .add(settings, 'tissueRadius', 0.025, 0.14, 0.005)
    .onChange(callbacks.onTissueParamChange);
  const tissueStiffnessCtrl = softTissueFolder
    .add(settings, 'tissueStiffness', 0.25, 2.0, 0.05)
    .onChange(callbacks.onTissueParamChange);
  const tissueDampingCtrl = softTissueFolder
    .add(settings, 'tissueDamping', 0.05, 0.8, 0.02)
    .onChange(callbacks.onTissueParamChange);
  const tissueBulgeCtrl = softTissueFolder
    .add(settings, 'tissueBulge', 0, 1.5, 0.05)
    .onChange(callbacks.onTissueParamChange);
  const tissueCreepCtrl = softTissueFolder
    .add(settings, 'tissueCreep', 0, 2.0, 0.05)
    .onChange(callbacks.onTissueParamChange);
  const torsoBustCtrl = softTissueFolder
    .add(settings, 'torsoBust', 0.5, 1.6, 0.05)
    .onChange(callbacks.onTorsoShapeChange);
  const torsoWaistCtrl = softTissueFolder
    .add(settings, 'torsoWaist', 0.75, 1.35, 0.05)
    .onChange(callbacks.onTorsoShapeChange);
  const torsoHipsCtrl = softTissueFolder
    .add(settings, 'torsoHips', 0.75, 1.35, 0.05)
    .onChange(callbacks.onTorsoShapeChange);
  const torsoThighCtrl = softTissueFolder
    .add(settings, 'torsoThigh', 0.75, 1.35, 0.05)
    .onChange(callbacks.onTorsoShapeChange);
  const jiggleImpulseCtrl = softTissueFolder.add(
    { jiggleImpulse: callbacks.onJiggleImpulse },
    'jiggleImpulse',
  );
  const resetTissueCtrl = softTissueFolder.add(
    { resetTissue: callbacks.onResetTissue },
    'resetTissue',
  );

  const wrap = gui.addFolder(MESSAGES[initialLang].folders.wrap);
  const patternCtrl = wrap.add(settings, 'pattern', PATTERNS);
  patternCtrl.onChange(() => callbacks.onPatternChange());
  const knotCtrl = wrap.add(settings, 'knot', KNOTS);
  knotCtrl.onChange(() => callbacks.onRebuild());
  const partCtrl = wrap.add(settings, 'part', partNames);
  const turnsCtrl = wrap.add(settings, 'turns', 1, 8, 1);
  turnsCtrl.onChange(() => refreshTurnCtrls());
  const fromCtrl = wrap.add(settings, 'from', 0, 0.9, 0.01);
  const toCtrl = wrap.add(settings, 'to', 0.1, 1, 0.01);
  const interferenceCtrl = wrap.add(settings, 'interference', 0, 0.006, 0.0005);
  const crossFlipCtrl = wrap
    .add(settings, 'crossFlip')
    .onChange(() => callbacks.onRebuild());

  const perTurnFolder = wrap.addFolder(MESSAGES[initialLang].folders.perTurn);
  const turnCtrls: Controller[] = [];
  const materializeTurns = (keepTight: boolean) => {
    const n = Math.max(1, Math.round(settings.turns));
    const prevTight = settings.turnTight;
    settings.turnPos = Array.from(
      { length: n },
      (_, k) => settings.from + (settings.to - settings.from) * ((k + 0.5) / n),
    );
    settings.turnTight = Array.from({ length: n }, (_, k) =>
      keepTight && prevTight[k] !== undefined ? prevTight[k] : 1,
    );
  };
  function refreshTurnCtrls() {
    for (const c of turnCtrls) c.destroy();
    turnCtrls.length = 0;
    const msg = MESSAGES[currentLang];
    const n = Math.round(settings.turns);
    if (settings.turnPos.length !== n || settings.turnTight.length !== n || n < 1) return;
    const posObj = settings.turnPos as unknown as Record<string, number>;
    const tightObj = settings.turnTight as unknown as Record<string, number>;
    for (let k = 0; k < n; k++) {
      turnCtrls.push(
        perTurnFolder
          .add(posObj, String(k), 0.02, 0.98, 0.005)
          .name(msg.labels.turnPos.replace('%d', String(k + 1))),
        perTurnFolder
          .add(tightObj, String(k), 0, 2, 0.05)
          .name(msg.labels.turnTight.replace('%d', String(k + 1))),
      );
    }
  }
  const enablePerTurnCtrl = perTurnFolder.add(
    {
      enablePerTurn() {
        materializeTurns(false);
        refreshTurnCtrls();
        callbacks.onRebuild();
      },
    },
    'enablePerTurn',
  );
  const resetPerTurnCtrl = perTurnFolder.add(
    {
      resetPerTurn() {
        materializeTurns(true);
        refreshTurnCtrls();
        callbacks.onRebuild();
      },
    },
    'resetPerTurn',
  );
  const disablePerTurnCtrl = perTurnFolder.add(
    {
      disablePerTurn() {
        settings.turnPos = [];
        settings.turnTight = [];
        refreshTurnCtrls();
        callbacks.onRebuild();
      },
    },
    'disablePerTurn',
  );
  const radiusCtrl = wrap.add(settings, 'ropeRadius', 0.002, 0.012, 0.001);
  const rebuildCtrl = wrap.add({ rebuild: callbacks.onRebuild }, 'rebuild');
  const addRopeCtrl = wrap.add({ addRope: callbacks.onAddRope }, 'addRope');
  const clearRopesCtrl = wrap.add({ clearRopes: callbacks.onClearRopes }, 'clearRopes');
  const measureRomCtrl = wrap.add({ measureRom: callbacks.onMeasureRom }, 'measureRom');
  const validateCtrl = wrap.add({ validateReport: callbacks.onValidate }, 'validateReport');

  const clothFolder = gui.addFolder(MESSAGES[initialLang].folders.cloth);
  const clothPresetCtrl = clothFolder
    .add(settings, 'clothPreset', CLOTH_PRESETS)
    .onChange(callbacks.onClothChange);
  const clothDenierCtrl = clothFolder
    .add(settings, 'clothDenier', CLOTH_DENIERS)
    .onChange(callbacks.onClothChange);
  const clothSheenCtrl = clothFolder
    .add(settings, 'clothSheen', 0, 1, 0.05)
    .onChange(callbacks.onDisplayChange);
  const clothDamageCtrl = clothFolder
    .add(settings, 'clothDamage')
    .onChange(callbacks.onDisplayChange);
  const clothDamageStrengthCtrl = clothFolder
    .add(settings, 'clothDamageStrength', 0, 3, 0.1)
    .onChange(callbacks.onDisplayChange);
  const skinDragCtrl = clothFolder
    .add(settings, 'skinDrag')
    .onChange(callbacks.onDisplayChange);
  const repairClothCtrl = clothFolder.add({ repairCloth: callbacks.onClothChange }, 'repairCloth');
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
  const pressureMapCtrl = sim
    .add(settings, 'pressureMapMode', PRESSURE_MAP_MODES)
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

  // ---- Phase-2 path editor: custom binding library + inspector ----
  const LIB_KEY = 'silkcord.customPaths.v1';
  let library: RopePath[] = (() => {
    try {
      const raw = localStorage.getItem(LIB_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as RopePath[];
      return Array.isArray(parsed) ? parsed.filter((p) => validatePath(p).length === 0) : [];
    } catch {
      return [];
    }
  })();
  const saveLibrary = () => {
    try {
      localStorage.setItem(LIB_KEY, JSON.stringify(library));
    } catch {
      // storage full/blocked: the library simply does not persist
    }
  };

  const pathFolder = gui.addFolder(MESSAGES[initialLang].folders.pathEdit);
  const pathEditorOnCtrl = pathFolder
    .add(settings, 'pathEditorOn')
    .onChange((v: boolean) => callbacks.onTogglePathEditor(v));
  const pathAddModeCtrl = pathFolder
    .add(settings, 'pathAddMode')
    .onChange((v: boolean) => callbacks.onPathAddMode(v));
  const newPathCtrl = pathFolder.add({ newPath: callbacks.onNewCustomPath }, 'newPath');
  const decomposeCtrl = pathFolder.add({ decomposeCopy: callbacks.onDecomposeCopy }, 'decomposeCopy');

  let customPathCtrl: Controller;
  const refreshCustomOptions = () => {
    const names = library.map((p) => p.name);
    if (!names.includes(settings.customPathName)) settings.customPathName = names[0] ?? '';
    const opts: Record<string, string> = {};
    for (const n of names) opts[n] = n;
    customPathCtrl.options(names.length > 0 ? opts : { '': '' });
    customPathCtrl.updateDisplay();
  };
  customPathCtrl = pathFolder.add(settings, 'customPathName', ['']);
  const selectedLibraryPath = () => library.find((p) => p.name === settings.customPathName);
  const buildCustomCtrl = pathFolder.add(
    {
      buildCustom() {
        const p = selectedLibraryPath();
        if (p) callbacks.onBuildCustomPath(clonePath(p));
      },
    },
    'buildCustom',
  );
  const deleteCustomCtrl = pathFolder.add(
    {
      deleteCustom() {
        library = library.filter((p) => p.name !== settings.customPathName);
        saveLibrary();
        refreshCustomOptions();
      },
    },
    'deleteCustom',
  );
  const exportCtrl = pathFolder.add(
    {
      exportPath() {
        const p = selectedLibraryPath();
        if (!p) return;
        const url = URL.createObjectURL(
          new Blob([JSON.stringify(p, null, 1)], { type: 'application/json' }),
        );
        const a = document.createElement('a');
        a.href = url;
        a.download = `${p.name}.ropepath.json`;
        a.click();
        URL.revokeObjectURL(url);
      },
    },
    'exportPath',
  );
  const importFileInput = document.createElement('input');
  importFileInput.type = 'file';
  importFileInput.accept = '.json,application/json';
  importFileInput.style.display = 'none';
  document.body.appendChild(importFileInput);
  const addCustomPathInternal = (pathData: RopePath) => {
    const copy = clonePath(pathData);
    const idx = library.findIndex((p) => p.name === copy.name);
    if (idx >= 0) library[idx] = copy;
    else library.push(copy);
    settings.customPathName = copy.name;
    saveLibrary();
    refreshCustomOptions();
  };
  importFileInput.addEventListener('change', async () => {
    const file = importFileInput.files?.[0];
    importFileInput.value = '';
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text()) as RopePath;
      if (validatePath(parsed).length === 0) addCustomPathInternal(parsed);
    } catch {
      // invalid file: ignore
    }
  });
  const importCtrl = pathFolder.add(
    {
      importPath() {
        importFileInput.click();
      },
    },
    'importPath',
  );
  const pathNameCtrl = pathFolder.add(settings, 'pathNameField');
  const saveLibCtrl = pathFolder.add({ saveToLibrary: callbacks.onPathSaveRequest }, 'saveToLibrary');
  const undoCtrl = pathFolder.add({ pathUndo: callbacks.onPathUndo }, 'pathUndo');
  const redoCtrl = pathFolder.add({ pathRedo: callbacks.onPathRedo }, 'pathRedo');
  refreshCustomOptions();

  const nodeFolder = pathFolder.addFolder(MESSAGES[initialLang].folders.nodeInspector);
  const nodePartCtrl = nodeFolder.add(settings, 'nodePartLabel').disable();
  const nodeTCtrl = nodeFolder
    .add(settings, 'nodeT', 0, 1, 0.005)
    .onChange(() => callbacks.onPathNodeEdit({ t: settings.nodeT }));
  const nodeThetaCtrl = nodeFolder
    .add(settings, 'nodeThetaDeg', -2880, 2880, 1)
    .onChange(() => callbacks.onPathNodeEdit({ theta: (settings.nodeThetaDeg * Math.PI) / 180 }));
  const nodeLiftCtrl = nodeFolder
    .add(settings, 'nodeLift', 0, 3, 0.05)
    .onChange(() => callbacks.onPathNodeEdit({ lift: settings.nodeLift }));
  const nodeTightCtrl = nodeFolder
    .add(settings, 'nodeTight', 0, 2, 0.05)
    .onChange(() => callbacks.onPathNodeEdit({ tight: settings.nodeTight }));
  const deleteNodeCtrl = nodeFolder.add({ deleteNode: callbacks.onPathDeleteNode }, 'deleteNode');
  const insertMidCtrl = nodeFolder.add(
    { insertMidpoint: callbacks.onPathInsertMidpoint },
    'insertMidpoint',
  );
  const addTurnCtrl = nodeFolder.add({ addTurn: callbacks.onPathAddTurn }, 'addTurn');
  const reverseSegCtrl = nodeFolder.add(
    { reverseSegment: callbacks.onPathReverseSegment },
    'reverseSegment',
  );

  const spanFolder = pathFolder.addFolder(MESSAGES[initialLang].folders.spanInspector);
  const spanSlackCtrl = spanFolder
    .add(settings, 'spanSlack', 1, 1.3, 0.01)
    .onChange(() => callbacks.onPathSpanEdit({ slack: settings.spanSlack }));
  const spanTieCtrl = spanFolder
    .add(settings, 'spanTie')
    .onChange(() => callbacks.onPathSpanEdit({ tie: settings.spanTie }));
  const spanCinchCtrl = spanFolder
    .add(settings, 'spanCinch', 0.7, 1, 0.01)
    .onChange(() => callbacks.onPathSpanEdit({ cinch: settings.spanCinch }));

  const editorCtrls: Controller[] = [
    pathEditorOnCtrl,
    pathAddModeCtrl,
    customPathCtrl,
    pathNameCtrl,
    nodePartCtrl,
    nodeTCtrl,
    nodeThetaCtrl,
    nodeLiftCtrl,
    nodeTightCtrl,
    spanSlackCtrl,
    spanTieCtrl,
    spanCinchCtrl,
  ];
  allControllers.push(...editorCtrls);

  allControllers.push(
    patternCtrl,
    knotCtrl,
    partCtrl,
    turnsCtrl,
    fromCtrl,
    toCtrl,
    interferenceCtrl,
    crossFlipCtrl,
    enablePerTurnCtrl,
    resetPerTurnCtrl,
    disablePerTurnCtrl,
    radiusCtrl,
    clothPresetCtrl,
    clothDenierCtrl,
    clothSheenCtrl,
    clothDamageCtrl,
    clothDamageStrengthCtrl,
    skinDragCtrl,
    repairClothCtrl,
    tightnessCtrl,
    frictionCtrl,
    softnessCtrl,
    tensionCtrl,
    pressureCtrl,
    pressureMapCtrl,
    bodyModeCtrl,
    gpuComputeCtrl,
    renderCapCtrl,
    gpuStatusCtrl,
    fpsReadoutCtrl,
    perfReadoutCtrl,
    diagRecordCtrl,
    diagMarkCtrl,
    tissueToolCtrl,
    tissueViewCtrl,
    tissueRadiusCtrl,
    tissueStiffnessCtrl,
    tissueDampingCtrl,
    tissueBulgeCtrl,
    tissueCreepCtrl,
    torsoBustCtrl,
    torsoWaistCtrl,
    torsoHipsCtrl,
    torsoThighCtrl,
  );

  let currentLang: Lang = initialLang;
  let partAllowed: readonly string[] | null = null;
  let partFixed = false;

  const setLang = (lang: Lang) => {
    currentLang = lang;
    const msg = MESSAGES[lang];
    gui.title(msg.guiTitle);
    wrap.title(msg.folders.wrap);
    clothFolder.title(msg.folders.cloth);
    sim.title(msg.folders.physics);
    pose.title(msg.folders.pose);
    softTissueFolder.title(msg.folders.softTissue);

    bodyModeCtrl.name(msg.labels.bodyMode);
    gpuComputeCtrl.name(msg.labels.gpuCompute);
    renderCapCtrl.name(msg.labels.renderCap);
    gpuStatusCtrl.name(msg.labels.gpuStatus);
    fpsReadoutCtrl.name(msg.labels.fpsReadout);
    perfReadoutCtrl.name(msg.labels.perfReadout);
    diagRecordCtrl.name(msg.labels.diagRecord);
    diagMarkCtrl.name(msg.labels.diagMark);
    tissueToolCtrl.name(msg.labels.tissueTool);
    tissueViewCtrl.name(msg.labels.tissueView);
    tissueRadiusCtrl.name(msg.labels.tissueRadius);
    tissueStiffnessCtrl.name(msg.labels.tissueStiffness);
    tissueDampingCtrl.name(msg.labels.tissueDamping);
    tissueBulgeCtrl.name(msg.labels.tissueBulge);
    tissueCreepCtrl.name(msg.labels.tissueCreep);
    torsoBustCtrl.name(msg.labels.torsoBust);
    torsoWaistCtrl.name(msg.labels.torsoWaist);
    torsoHipsCtrl.name(msg.labels.torsoHips);
    torsoThighCtrl.name(msg.labels.torsoThigh);
    jiggleImpulseCtrl.name(msg.labels.jiggleImpulse);
    resetTissueCtrl.name(msg.labels.resetTissue);

    patternCtrl.name(msg.labels.pattern);
    knotCtrl.name(msg.labels.knot);
    partCtrl.name(msg.labels.part);
    turnsCtrl.name(msg.labels.turns);
    fromCtrl.name(msg.labels.from);
    toCtrl.name(msg.labels.to);
    interferenceCtrl.name(msg.labels.interference);
    crossFlipCtrl.name(msg.labels.crossFlip);
    perTurnFolder.title(msg.folders.perTurn);
    enablePerTurnCtrl.name(msg.labels.enablePerTurn);
    resetPerTurnCtrl.name(msg.labels.resetPerTurn);
    disablePerTurnCtrl.name(msg.labels.disablePerTurn);
    radiusCtrl.name(msg.labels.ropeRadius);
    rebuildCtrl.name(msg.labels.rebuild);
    addRopeCtrl.name(msg.labels.addRope);
    clearRopesCtrl.name(msg.labels.clearRopes);
    measureRomCtrl.name(msg.labels.measureRom);
    validateCtrl.name(msg.labels.validateReport);
    clothPresetCtrl.name(msg.labels.clothPreset);
    clothDenierCtrl.name(msg.labels.clothDenier);
    clothSheenCtrl.name(msg.labels.clothSheen);
    clothDamageCtrl.name(msg.labels.clothDamage);
    clothDamageStrengthCtrl.name(msg.labels.clothDamageStrength);
    skinDragCtrl.name(msg.labels.skinDrag);
    repairClothCtrl.name(msg.labels.repairCloth);
    demoCorsetCtrl.name(msg.labels.demoCorset);

    tightnessCtrl.name(msg.labels.tightness);
    frictionCtrl.name(msg.labels.friction);
    softnessCtrl.name(msg.labels.skinSoftness);
    tensionCtrl.name(msg.labels.showTension);
    pressureCtrl.name(msg.labels.showPressure);
    pressureMapCtrl.name(msg.labels.pressureMapMode);
    setOptionLabels(pressureMapCtrl, PRESSURE_MAP_MODES, msg.pressureMapModes);

    raiseArmCtrl.name(msg.labels.raiseArm);
    wristsFrontCtrl.name(msg.labels.wristsFront);
    resetPoseCtrl.name(msg.labels.resetPose);
    jointHandlesCtrl.name(msg.labels.showJointHandles);

    pathFolder.title(msg.folders.pathEdit);
    nodeFolder.title(msg.folders.nodeInspector);
    spanFolder.title(msg.folders.spanInspector);
    pathEditorOnCtrl.name(msg.labels.pathEditorOn);
    pathAddModeCtrl.name(msg.labels.pathAddMode);
    newPathCtrl.name(msg.labels.newPath);
    decomposeCtrl.name(msg.labels.decomposeCopy);
    customPathCtrl.name(msg.labels.customPath);
    buildCustomCtrl.name(msg.labels.buildCustom);
    deleteCustomCtrl.name(msg.labels.deleteCustom);
    exportCtrl.name(msg.labels.exportPath);
    importCtrl.name(msg.labels.importPath);
    pathNameCtrl.name(msg.labels.pathName);
    saveLibCtrl.name(msg.labels.saveToLibrary);
    undoCtrl.name(msg.labels.pathUndo);
    redoCtrl.name(msg.labels.pathRedo);
    nodePartCtrl.name(msg.labels.nodePart);
    nodeTCtrl.name(msg.labels.nodeT);
    nodeThetaCtrl.name(msg.labels.nodeTheta);
    nodeLiftCtrl.name(msg.labels.nodeLift);
    nodeTightCtrl.name(msg.labels.nodeTight);
    deleteNodeCtrl.name(msg.labels.deleteNode);
    insertMidCtrl.name(msg.labels.insertMidpoint);
    addTurnCtrl.name(msg.labels.addTurn);
    reverseSegCtrl.name(msg.labels.reverseSegment);
    spanSlackCtrl.name(msg.labels.spanSlack);
    spanTieCtrl.name(msg.labels.spanTie);
    spanCinchCtrl.name(msg.labels.spanCinch);
    pathEditorOnCtrl.domElement.title = msg.tooltips.pathEditor;
    decomposeCtrl.domElement.title = msg.tooltips.decomposeCopy;

    setOptionLabels(patternCtrl, PATTERNS, msg.patterns);
    setOptionLabels(knotCtrl, KNOTS, msg.knots);
    setOptionLabels(partCtrl, [...(partAllowed ?? partNames)], msg.parts);
    if (partFixed) partCtrl.disable();
    else partCtrl.enable();
    setOptionLabels(clothPresetCtrl, CLOTH_PRESETS, msg.clothPresets);
    setOptionLabels(bodyModeCtrl, BODY_MODES, msg.bodyModes);
    setOptionLabels(tissueToolCtrl, TISSUE_TOOLS, msg.tissueTools);
    setOptionLabels(tissueViewCtrl, TISSUE_VIEWS, msg.tissueViews);
    setOptionLabels(renderCapCtrl, RENDER_CAP_MODES, msg.renderCapModes);

    for (const p of poseCtrls) p.ctrl.name(msg.poseKeys[p.key] ?? p.key);

    patternCtrl.domElement.title = msg.tooltips.pattern;
    knotCtrl.domElement.title = msg.tooltips.knot;
    partCtrl.domElement.title = msg.tooltips.part;
    turnsCtrl.domElement.title = msg.tooltips.turns;
    fromCtrl.domElement.title = msg.tooltips.from;
    toCtrl.domElement.title = msg.tooltips.to;
    interferenceCtrl.domElement.title = msg.tooltips.interference;
    crossFlipCtrl.domElement.title = msg.tooltips.crossFlip;
    perTurnFolder.domElement.title = msg.tooltips.perTurn;
    radiusCtrl.domElement.title = msg.tooltips.ropeRadius;
    tightnessCtrl.domElement.title = msg.tooltips.tightness;
    frictionCtrl.domElement.title = msg.tooltips.friction;
    softnessCtrl.domElement.title = msg.tooltips.skinSoftness;
    tensionCtrl.domElement.title = msg.tooltips.showTension;
    pressureCtrl.domElement.title = msg.tooltips.showPressure;
    jointHandlesCtrl.domElement.title = msg.tooltips.showJointHandles;
    refreshTurnCtrls();
  };

  setLang(initialLang);

  return {
    gui,
    setLang,
    updateDisplay: () => {
      for (const c of allControllers) c.updateDisplay();
      for (const c of turnCtrls) c.updateDisplay();
    },
    updateGpuStatusDisplay: () => {
      gpuStatusCtrl.updateDisplay();
      fpsReadoutCtrl.updateDisplay();
      perfReadoutCtrl.updateDisplay();
    },
    setPartConstraints: (allowed, fixed) => {
      partAllowed = allowed;
      partFixed = fixed;
      setLang(currentLang);
    },
    // Torso shape sliders only reshape the PROCEDURAL body; outside that
    // mode they are inert, so disable them instead of looking broken.
    setTorsoShapeEnabled: (enabled: boolean) => {
      for (const c of [torsoBustCtrl, torsoWaistCtrl, torsoHipsCtrl, torsoThighCtrl]) {
        if (enabled) c.enable();
        else c.disable();
      }
    },
    addCustomPath: (pathData) => {
      addCustomPathInternal(pathData);
    },
    setEditorSelection: (sel, pathData) => {
      const msg = MESSAGES[currentLang];
      if (pathData && sel.nodeIndex >= 0 && sel.nodeIndex < pathData.nodes.length) {
        const node = pathData.nodes[sel.nodeIndex];
        settings.nodePartLabel = msg.parts[node.part] ?? node.part;
        settings.nodeT = node.t;
        settings.nodeThetaDeg = (node.theta * 180) / Math.PI;
        settings.nodeLift = node.lift;
        settings.nodeTight = node.tight ?? 1;
      }
      if (pathData && sel.segmentIndex >= 0 && sel.segmentIndex < pathData.nodes.length - 1) {
        const opts = spanOpts(pathData, sel.segmentIndex);
        settings.spanSlack = opts.slack;
        settings.spanTie = opts.tie;
        settings.spanCinch = opts.cinch;
      }
      if (!settings.pathNameField && pathData) settings.pathNameField = pathData.name;
      for (const c of editorCtrls) c.updateDisplay();
    },
  };
}
