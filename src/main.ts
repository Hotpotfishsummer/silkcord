import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { JOINT_LIMITS, SkinnedBody } from './body/skinnedBody';
import { ProceduralTorsoBody } from './body/proceduralTorso';
import { buildSubdividedVrmSkin } from './body/vrmSubdiv';
import { detectSelfCollisions } from './body/selfCollision';
import { BodyView } from './render/bodyView';
import { ClothView } from './render/clothView';
import { DamageTexture } from './render/damageTexture';
import { SkinDrag } from './ui/skinDrag';
import { createHighPerfWebGLRenderer, probeGpuCapabilities } from './render/gpuContext';
import { DiagRecorder } from './ui/diagRecorder';
import { RopeTube } from './render/ropeTube';
import { SoftTissueView } from './render/softTissueView';
import { Cloth } from './sim/cloth';
import { RenderSurface } from './sim/renderSurface';
import { coupleRopesAndCloth } from './sim/coupling';
import { SoftTissueSim } from './sim/softTissue';
import { SoftTissueGpuAccelerator } from './sim/softTissueGpu';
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
import { PressureMap } from './sim/pressureMap';
import { PressureMapView } from './render/pressureMapView';
import { measureRemainingRom, type RomDirection } from './sim/rom';
import { PATTERN_INFO, patternPose } from './sim/patterns';
import { Rope } from './sim/rope';
import { buildPanel, type Settings } from './ui/panel';
import { applyShowcasePreset, buildHud } from './ui/hud';
import { getInitialLang, MESSAGES, saveLang, type Lang } from './ui/i18n';
import { createJointControls } from './ui/jointControls';
import { clonePath, decomposePreset, generatePathWrap, spanOpts, type RopePath } from './sim/path';
import { createPathEditor } from './ui/pathEditor';
import { createTissueControls } from './ui/tissueControls';
import './ui/styles.css';

const FIXED_DT = 1 / 60;
const MAX_JOINT_SPEED = 2;

const body = await SkinnedBody.load('/models/fem_vroid.vrm');

const renderer = createHighPerfWebGLRenderer();
document.body.appendChild(renderer.domElement);
const gpuCaps = await probeGpuCapabilities(renderer);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x20242b);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.05, 50);
camera.position.set(0.9, 1.2, 2.2);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.95, 0);
controls.update();

scene.add(new THREE.HemisphereLight(0xf6f8ff, 0x3b404c, 1.05));

const sun = new THREE.DirectionalLight(0xfff7ed, 2.05);
sun.position.set(2.2, 4.0, 3.0);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = -2;
sun.shadow.camera.right = 2;
sun.shadow.camera.top = 2.5;
sun.shadow.camera.bottom = -0.5;
sun.shadow.bias = -0.0004;
scene.add(sun);

// Cool studio rim light to sculpt anatomical contours and rope creases cleanly
const rimLight = new THREE.DirectionalLight(0xbcd6ff, 0.85);
rimLight.position.set(-2.4, 2.2, -2.5);
scene.add(rimLight);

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

// 1:1 Phong-subdivided VRM soft-tissue setup (default recommended mode)
const vrmSubdiv = buildSubdividedVrmSkin(body.skinMesh);
const vrmPosedPos = new Float32Array(vrmSubdiv.data.restPositions.length);
const vrmPosedNorm = new Float32Array(vrmSubdiv.data.restNormals.length);
vrmSubdiv.skinToWorld(vrmPosedPos, vrmPosedNorm);

const vrmSoftTissue = new SoftTissueSim(vrmSubdiv.data, vrmPosedPos, vrmPosedNorm);
const vrmGpuAccel = await SoftTissueGpuAccelerator.create(vrmSubdiv.data, vrmPosedPos, vrmPosedNorm);
const vrmSoftTissueView = new SoftTissueView(vrmSoftTissue, vrmSubdiv.data);
scene.add(vrmSoftTissueView.mesh);

// Procedural parametric mannequin setup
const proceduralBody = new ProceduralTorsoBody();
const procSoftTissue = new SoftTissueSim(
  proceduralBody.data,
  proceduralBody.posedPositions,
  proceduralBody.posedNormals,
);
const procGpuAccel = await SoftTissueGpuAccelerator.create(
  proceduralBody.data,
  proceduralBody.posedPositions,
  proceduralBody.posedNormals,
);
const procSoftTissueView = new SoftTissueView(procSoftTissue, proceduralBody.data);
procSoftTissueView.mesh.visible = false;
scene.add(procSoftTissueView.mesh);

const tissueControls = createTissueControls({
  scene,
  camera,
  domElement: renderer.domElement,
  orbitControls: controls,
  sim: vrmSoftTissue,
});

function activeSoftTissue(): SoftTissueSim {
  return settings.bodyMode === 'procedural' ? procSoftTissue : vrmSoftTissue;
}

function activeGpuAccel(): SoftTissueGpuAccelerator | null {
  return settings.bodyMode === 'procedural' ? procGpuAccel : vrmGpuAccel;
}

function activeCollider() {
  if (settings.bodyMode === 'vrm_soft') return vrmSoftTissue;
  if (settings.bodyMode === 'procedural') return procSoftTissue;
  return body.collider;
}

function activeParts() {
  return settings.bodyMode === 'procedural' ? proceduralBody.parts : body.parts;
}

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

/**
 * Strain sheen (Filament's elongation-driven fabric look): the cloth view
 * feeds a per-vertex `aStrain` attribute; stretched fabric gets glossier
 * (roughness -> 0.22), slightly brighter, and — for transparent fabrics
 * like stockings — thinner (alpha down), priced by uClothSheen strength.
 */
const clothSheenUniform = { value: 0.7 };
const clothDamageUniform = { value: 1 };
const damageTexture = new DamageTexture();
const damageTexUniform = { value: damageTexture.texture };
clothMaterial.defines = { USE_UV: '' };
clothMaterial.onBeforeCompile = (shader) => {
  shader.uniforms.uClothSheen = clothSheenUniform;
  shader.uniforms.uClothDamage = clothDamageUniform;
  shader.uniforms.uDamageTex = damageTexUniform;
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute float aStrain;\nattribute float aDamage;\nvarying float vStrain;\nvarying float vDamage;')
    .replace('#include <begin_vertex>', '#include <begin_vertex>\nvStrain = aStrain;\nvDamage = aDamage;');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vStrain;\nvarying float vDamage;\nuniform float uClothSheen;\nuniform float uClothDamage;\nuniform sampler2D uDamageTex;')
    .replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      {
        float strainN = clamp(vStrain / 0.30, 0.0, 1.0);
        diffuseColor.a *= 1.0 - strainN * 0.45 * uClothSheen;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 1.3 + vec3(0.04), strainN * uClothSheen * 0.55);
        // Garment damage: runs thin the fabric, saturated damage tears
        // through (discard), with a darkened tear lip at the boundary.
        float dmg = vDamage * uClothDamage;
        if (dmg > 1.15) discard;
        diffuseColor.a *= 1.0 - smoothstep(0.3, 1.0, dmg) * 0.85;
        float lip = smoothstep(0.8, 1.0, dmg) * (1.0 - smoothstep(1.0, 1.15, dmg));
        diffuseColor.rgb *= 1.0 - lip * 0.45;
        // UV damage texture: painted tears/ladders (yarn remaining).
        float yarn = mix(1.0, texture2D(uDamageTex, vUv).r, uClothDamage);
        if (yarn < 0.04) discard;
        diffuseColor.a *= smoothstep(0.04, 0.55, yarn);
      }`,
    )
    .replace(
      '#include <roughnessmap_fragment>',
      `#include <roughnessmap_fragment>
      roughnessFactor = mix(roughnessFactor, 0.22, clamp(vStrain / 0.25, 0.0, 1.0) * uClothSheen);`,
    );
};
clothMaterial.customProgramCacheKey = () => 'cloth-sheen-v3';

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
  turnPos: [],
  turnTight: [],
  crossFlip: false,
  ropeRadius: 0.005,
  clothPreset: 'none',
  clothDenier: 40,
  clothSheen: 0.7,
  clothDamage: true,
  clothDamageStrength: 1,
  skinDrag: true,
  tightness: 0.9,
  friction: 0.75,
  skinSoftness: 0.7,
  showTension: false,
  showPressure: false,
  pressureMapMode: 'off',
  showJointHandles: true,
  bodyMode: 'vrm_soft',
  tissueTool: 'drag',
  tissueView: 'clay',
  tissueRadius: 0.068,
  tissueStiffness: 1.0,
  tissueDamping: 0.22,
  tissueBulge: 0.75,
  tissueCreep: 1.0,
  torsoBust: 1.05,
  torsoWaist: 1.0,
  torsoHips: 1.05,
  torsoThigh: 1.0,
  gpuCompute: vrmGpuAccel !== null,
  gpuStatus: vrmGpuAccel
    ? `WebGPU Compute · ${vrmGpuAccel.adapterName}`
    : `${gpuCaps.webgl2 ? 'WebGL2' : 'WebGL'} GPU Shader · ${gpuCaps.webglRenderer}`,
  renderCap: 'off',
  fpsReadout: '-- fps',
  perfReadout: '--',
  diagRecord: false,
  pathEditorOn: false,
  pathAddMode: false,
  customPathName: '',
  pathNameField: '',
  nodePartLabel: '',
  nodeT: 0,
  nodeThetaDeg: 0,
  nodeLift: 0,
  nodeTight: 1,
  spanSlack: 1.05,
  spanTie: false,
  spanCinch: 1,
};

interface RopeEntry {
  rope: Rope;
  tube: RopeTube;
  /** Decaying window peak of the robust (top-3 mean) contact pressure, Pa. */
  peakEma?: number;
  /** Set when this rope was built from a user RopePath (phase-2 editor). */
  path?: RopePath;
  /** Tie ids this entry registered (span ties), removed when it is rebuilt. */
  tieIds?: string[];
  /** True while the path editor owns this entry: stepping is paused. */
  editing?: boolean;
}

const entries: RopeEntry[] = [];
/** Session-wide historical pressure accumulation (risk-zone map). */
const pressureMap = new PressureMap();
const pressureMapView = new PressureMapView();
scene.add(pressureMapView.object);
pressureMapView.syncParts(body.parts);
/** Active rope ties constraining the pose (e.g. the double column tie of a figure-8 wrist binding). */
let activeTies: Tie[] = [];
/** Phase-2 path editor state: the entry being edited (its rope is paused). */
let editEntry: RopeEntry | null = null;
let pathEditorOn = false;
let pathEntrySeq = 0;
let cloth: Cloth | null = null;
let clothView: ClothView | null = null;
/** Fixed steps since the GPU accelerator last delivered a fresh frame. */
let gpuStaleSteps = 0;
/** Why GPU compute fell back to CPU (null while GPU is in use). Kept so the
 * status line keeps showing the reason instead of syncTissueParams
 * overwriting it with the generic WebGL line on the next slider input. */
let gpuFallbackReason: string | null = null;
/** Diagnostic log recorder (panel toggle -> JSON download on stop). */
const diag = new DiagRecorder();

const skinDrag = new SkinDrag({
  dom: renderer.domElement,
  camera,
  getCloth: () => (cloth && clothView ? { cloth, mesh: clothView.mesh } : null),
  isEnabled: () => settings.skinDrag && settings.clothPreset !== 'none',
  tearLimitM: () => 0.154 * Math.sqrt(Math.max(20, settings.clothDenier) / 20),
  onTear: (u, v, pullDirV) => {
    if (!settings.clothDamage) return;
    damageTexture.paintTear(u, v, 0.02, 0.05, pullDirV);
    paintedTears.push({ u, v });
    if (cloth) {
      for (let i = 0; i < cloth.vertexCount; i++) {
        if (Math.abs(cloth.uvs[i * 2] - u) < 0.02 && Math.abs(cloth.uvs[i * 2 + 1] - v) < 0.05) {
          cloth.damage[i] = Math.max(cloth.damage[i], 1.2);
          tornVerts.add(i);
        }
      }
    }
  },
  setControlsEnabled: (enabled) => {
    controls.enabled = enabled;
  },
});

function rebuildCloth(): void {
  diag.event('cloth-rebuild', {
    preset: settings.clothPreset,
    denier: settings.clothDenier,
  });
  if (clothView) {
    scene.remove(clothView.mesh);
    clothView.dispose();
    clothView = null;
  }
  cloth = null;
  if (settings.clothPreset === 'none') return;

  // Hand the cloth a snapshot of the surface its collider actually
  // measures against (each collider exposes it as renderMesh: the mesh
  // collider's skinned mesh, the soft-tissue sim's deformed mesh).
  // Tight garments conform to that surface. Snapshotting any OTHER
  // surface (e.g. the rigid skinToWorld mesh while the collider is the
  // deformable tissue) makes the per-vertex lift fight the collider —
  // on the thigh, where tissue sag is largest, that crumples the
  // garment. Consistency between the two is the invariant that matters.
  let renderSurface: RenderSurface | undefined;
  if (settings.clothPreset === 'stockings') {
    const rm = (activeCollider() as { renderMesh?: { positions: Float32Array; normals: Float32Array; indices: Uint32Array } }).renderMesh;
    if (rm) renderSurface = new RenderSurface(rm.positions, rm.normals, rm.indices);
  }
  cloth = new Cloth(activeCollider(), activeParts(), {
    preset: settings.clothPreset,
    denier: settings.clothDenier,
    renderSurface,
  });
  // Stockings get the Filament look: near-black knit, sheerer at low denier
  // (coverage grows with denier, as in its shader model).
  if (settings.clothPreset === 'stockings') {
    clothMaterial.color.setHex(0x1f1a17);
    clothMaterial.roughness = 0.55;
    clothMaterial.transparent = true;
    clothMaterial.opacity = THREE.MathUtils.clamp(0.35 + settings.clothDenier * 0.0045, 0, 0.95);
  } else {
    clothMaterial.color.setHex(0x6c829c);
    clothMaterial.roughness = 0.88;
    clothMaterial.transparent = false;
    clothMaterial.opacity = 1;
  }
  clothMaterial.needsUpdate = true;
  clothView = new ClothView(cloth, clothMaterial);
  scene.add(clothView.mesh);
  damageTexture.reset();
  tornVerts.clear();
  runVerts.clear();
  paintedTears.length = 0;
}

/** Verts whose damage already painted a tear / a run into the texture. */
const tornVerts = new Set<number>();
const runVerts = new Set<number>();
const paintedTears: { u: number; v: number }[] = [];

/**
 * Damage-field thresholds paint into the UV texture: crossing 0.55
 * draws a faint run, crossing 1.0 tears a hole with ladders (merged
 * by per-channel minimum, so nearby tears join). One paint per frame
 * region keeps rope-cinch tears from spamming the canvas.
 */
function scanDamageTears(): void {
  if (!cloth || !settings.clothDamage) return;
  for (let i = 0; i < cloth.vertexCount; i++) {
    const d = cloth.damage[i];
    if (d >= 1 && !tornVerts.has(i)) {
      tornVerts.add(i);
      const u = cloth.uvs[i * 2];
      const v = cloth.uvs[i * 2 + 1];
      if (!paintedTears.some((t) => Math.abs(t.u - u) < 0.02 && Math.abs(t.v - v) < 0.05)) {
        paintedTears.push({ u, v });
        damageTexture.paintTear(u, v, 0.012, 0.03);
      }
    } else if (d >= 0.55 && !runVerts.has(i) && !tornVerts.has(i)) {
      runVerts.add(i);
      damageTexture.paintRun(cloth.uvs[i * 2], cloth.uvs[i * 2 + 1]);
    }
  }
}

function syncTissueParams(): void {
  for (const sim of [vrmSoftTissue, procSoftTissue]) {
    sim.config.stiffness = settings.tissueStiffness;
    sim.config.damping = settings.tissueDamping;
    sim.config.bulgeStrength = settings.tissueBulge;
    sim.config.creepRate = settings.tissueCreep;
  }
  tissueControls.setMode(settings.tissueTool);
  tissueControls.setRadius(settings.tissueRadius);
  vrmSoftTissueView.setMode(settings.tissueView);
  procSoftTissueView.setMode(settings.tissueView);
  const accel = activeGpuAccel();
  if (settings.gpuCompute) gpuFallbackReason = null; // (re-)enabled: retry GPU
  // The WGSL compile root cause resolves async and may land after the
  // fallback already engaged with the cascade message — adopt it.
  if (gpuFallbackReason && accel?.errorReason.startsWith('WGSL compile')) {
    gpuFallbackReason = accel.errorReason;
  }
  if (settings.gpuCompute && !accel) {
    settings.gpuCompute = false;
    gpuFallbackReason = 'WebGPU unavailable for this body mode';
  }
  settings.gpuStatus = gpuFallbackReason
    ? `CPU Fallback (${gpuFallbackReason})`
    : settings.gpuCompute && accel
      ? `WebGPU Compute · ${accel.adapterName}`
      : `${gpuCaps.webgl2 ? 'WebGL2' : 'WebGL'} GPU Shader · ${gpuCaps.webglRenderer}`;
  panel.updateDisplay();
}

function applyBodyMode(): void {
  const mode = settings.bodyMode;
  diag.event('body-mode', { mode });
  const isVrmSoft = mode === 'vrm_soft';
  const isVrmOrig = mode === 'vrm';
  const isProc = mode === 'procedural';

  body.root.visible = !isProc;
  bodyView.mesh.visible = isVrmOrig;
  vrmSoftTissueView.mesh.visible = isVrmSoft;
  procSoftTissueView.mesh.visible = isProc;

  const isSoft = isVrmSoft || isProc;
  tissueControls.setSim(activeSoftTissue());
  tissueControls.setEnabled(isSoft);
  jointControls.setVisible(!isProc && settings.showJointHandles && !pathEditorOn);
  pressureMapView.syncParts(activeParts());

  if (isVrmSoft) {
    vrmSubdiv.skinToWorld(vrmPosedPos, vrmPosedNorm);
    vrmSoftTissue.setRestSurface(vrmPosedPos, vrmPosedNorm);
    vrmSoftTissue.reset();
    vrmGpuAccel?.syncRestSurface(vrmSubdiv.data, vrmPosedPos, vrmPosedNorm);
    vrmGpuAccel?.reset(vrmPosedPos);
  } else if (isProc) {
    procSoftTissue.reset();
    procGpuAccel?.reset(proceduralBody.posedPositions);
  }
  gpuStaleSteps = 0;
  syncTissueParams();
  panel.setTorsoShapeEnabled(isProc);
  rebuildCloth();
  rebuild();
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
  hud.setPressureVisible(settings.showPressure || settings.pressureMapMode !== 'off');
  pressureMapView.setVisible(settings.pressureMapMode !== 'off');
  clothSheenUniform.value = settings.clothSheen;
  clothDamageUniform.value = settings.clothDamage ? 1 : 0;
  jointControls.setVisible(settings.bodyMode === 'vrm' && settings.showJointHandles && !pathEditorOn);
}

function clearRopes(): void {
  for (const { rope, tube } of entries) {
    rope.dispose();
    tube.dispose();
    scene.remove(tube.mesh);
  }
  entries.length = 0;
  activeTies = [];
  pressureMap.reset();
  if (editEntry) {
    // The edited rope is gone: detach the editor (its mode flag is reset by
    // setPathEditor so joint handles come back consistently).
    editEntry = null;
    setPathEditor(false);
  }
}

function addRope(): void {
  if (settings.bodyMode !== 'procedural') applyPatternContext(false);
  // Keep the per-turn arrays in sync with the effective turn count (a pattern
  // context may have just changed it): positions re-space evenly, tightness
  // values survive by index. The panel does the same on turns changes; this
  // is the safety net for pattern-driven changes.
  if (settings.turnPos.length > 0 || settings.turnTight.length > 0) {
    const n = Math.max(1, Math.round(settings.turns));
    if (settings.turnPos.length !== n) {
      settings.turnPos = Array.from(
        { length: n },
        (_, k) => settings.from + (settings.to - settings.from) * ((k + 0.5) / n),
      );
    }
    if (settings.turnTight.length !== n) {
      const prev = settings.turnTight;
      settings.turnTight = Array.from({ length: n }, (_, k) => prev[k] ?? 1);
    }
  }
  const isLargeTorso = settings.pattern === 'torso_harness' || settings.pattern === 'arms_torso';
  const rope = new Rope(activeCollider(), activeParts(), settings, {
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

// ---------------------------------------------------------------------------
// Phase-2 user rope paths
// ---------------------------------------------------------------------------

/** Builds (or rebuilds, when `existing` is given) the rope for a user path. */
function buildPathRope(pathData: RopePath, existing?: RopeEntry): RopeEntry {
  if (existing) {
    // Dispose first: span ties are re-registered below under the same ids,
    // so the old ones must be gone before the new ones are pushed.
    existing.rope.dispose();
    existing.tube.dispose();
    scene.remove(existing.tube.mesh);
    if (existing.tieIds) {
      const old = existing.tieIds;
      activeTies = activeTies.filter((t) => !old.includes(t.id));
    }
  }
  const generated = generatePathWrap(activeParts(), pathData, settings.ropeRadius, 0.01);
  const rope = new Rope(activeCollider(), activeParts(), {
    part: pathData.nodes[0].part,
    pattern: 'helix',
    turns: 1,
    from: 0,
    to: 1,
    interference: pathData.interference,
    knot: pathData.knot ?? 'none',
  }, {
    radius: settings.ropeRadius,
    segmentLength: 0.01,
    friction: settings.friction,
    skinCompliance: settings.skinSoftness * 1e-4,
    tightness: settings.tightness,
    cinchDuration: 0.6,
    particleMass: 0.002,
    bindAnchors: true,
    preGenerated: generated,
  });
  const tube = new RopeTube(rope.particleCount, rope.radius, ropeMaterial);
  scene.add(tube.mesh);

  // Span ties: a cross-part segment with tie=true becomes a pose-level
  // max-distance constraint between the endpoint parts (anchored at the
  // nodes' axial fractions, limit measured in the current pose).
  const entryId = existing ? (existing.tieIds?.[0]?.split(':')[1] ?? String(++pathEntrySeq)) : String(++pathEntrySeq);
  const tieIds: string[] = [];
  for (let i = 0; i < pathData.nodes.length - 1; i++) {
    const a = pathData.nodes[i];
    const b = pathData.nodes[i + 1];
    if (a.part === b.part) continue;
    const opts = spanOpts(pathData, i);
    if (!opts.tie) continue;
    const id = `pathspan:${entryId}:${i}`;
    activeTies.push(makeTie(body.parts, id, a.part, a.t, b.part, b.t, opts.cinch));
    tieIds.push(id);
  }

  if (existing) {
    existing.rope = rope;
    existing.tube = tube;
    existing.path = clonePath(pathData);
    existing.tieIds = tieIds;
    existing.peakEma = undefined;
    tube.mesh.visible = !existing.editing;
    return existing;
  }
  const entry: RopeEntry = { rope, tube, path: clonePath(pathData), tieIds };
  entries.push(entry);
  return entry;
}

function starterPath(): RopePath {
  const part = settings.part;
  return {
    version: 1,
    name: MESSAGES[currentLang].pathEditor.newPathName,
    interference: settings.interference ?? 0.002,
    knot: 'none',
    nodes: [
      { part, t: settings.from, theta: 0, lift: 0, tight: 1 },
      { part, t: (settings.from + settings.to) / 2, theta: Math.PI * 2, lift: 0, tight: 1 },
      { part, t: settings.to, theta: Math.PI * 4, lift: 0, tight: 1 },
    ],
  };
}

function editorHintText(name: string): string {
  return MESSAGES[currentLang].pathEditor.hint.replace('{name}', name);
}

function setPathEditor(on: boolean): void {
  pathEditorOn = on;
  settings.pathEditorOn = on;
  if (on) {
    editEntry = [...entries].reverse().find((e) => e.path) ?? null;
    if (!editEntry) editEntry = buildPathRope(starterPath());
    editEntry.editing = true;
    editEntry.tube.mesh.visible = false;
    pathEditor.setPath(editEntry.path!);
    pathEditor.setAddMode(settings.pathAddMode);
    pathEditor.setVisible(true);
    jointControls.setVisible(false);
    hud.setEditorHint(editorHintText(editEntry.path!.name));
  } else {
    if (editEntry) {
      editEntry.editing = false;
      editEntry.tube.mesh.visible = true;
    }
    editEntry = null;
    pathEditor.setVisible(false);
    pathEditor.setPath(null);
    jointControls.setVisible(settings.bodyMode === 'vrm' && settings.showJointHandles);
    hud.setEditorHint(null);
  }
  panel.updateDisplay();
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
      if (settings.bodyMode === 'vrm_soft') {
        vrmSubdiv.skinToWorld(vrmPosedPos, vrmPosedNorm);
        vrmSoftTissue.setRestSurface(vrmPosedPos, vrmPosedNorm);
        vrmSoftTissue.reset();
        vrmGpuAccel?.syncRestSurface(vrmSubdiv.data, vrmPosedPos, vrmPosedNorm);
        vrmGpuAccel?.reset(vrmPosedPos);
      }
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
    onNewCustomPath: () => {
      hud.setActivePreset(null);
      buildPathRope(starterPath());
      setPathEditor(true);
    },
    onBuildCustomPath: (pathData) => {
      hud.setActivePreset(null);
      buildPathRope(clonePath(pathData));
    },
    onDecomposeCopy: () => {
      hud.setActivePreset(null);
      try {
        const copy = decomposePreset(activeParts(), settings, settings.ropeRadius, 0.01);
        copy.name = `${MESSAGES[currentLang].patterns[settings.pattern] ?? settings.pattern} ${MESSAGES[currentLang].pathEditor.copySuffix}`;
        panel.addCustomPath(copy);
        buildPathRope(copy);
        setPathEditor(true);
      } catch {
        // Bundle / figure-8 patterns cannot be decomposed into a path.
      }
    },
    onTogglePathEditor: (on) => setPathEditor(on),
    onPathAddMode: (on) => pathEditor.setAddMode(on),
    onPathUndo: () => pathEditor.undo(),
    onPathRedo: () => pathEditor.redo(),
    onPathDeleteNode: () => pathEditor.deleteSelectedNode(),
    onPathInsertMidpoint: () => pathEditor.insertMidpoint(),
    onPathAddTurn: () => pathEditor.addTurn(),
    onPathReverseSegment: () => pathEditor.reverseSegment(),
    onPathNodeEdit: (props) => pathEditor.setSelectedNode(props),
    onPathSpanEdit: (props) => pathEditor.setSelectedSpan(props),
    onPathSaveRequest: () => {
      const current = pathEditor.getPath();
      if (current) {
        if (settings.pathNameField.trim()) current.name = settings.pathNameField.trim();
        panel.addCustomPath(current);
      }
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
        pressureZone: pressureMap.worst(),
        garment: cloth
          ? {
              label:
                settings.clothPreset === 'stockings'
                  ? `${msg.clothPresets.stockings} ${settings.clothDenier}D`
                  : (msg.clothPresets[settings.clothPreset] ?? settings.clothPreset),
              thicknessMm: cloth.thickness * 1000,
              ropeDiameterMm: settings.ropeRadius * 2000,
            }
          : null,
        garmentDamage: cloth && settings.clothDamage ? cloth.damageStats() : null,
      });
      const fill = (tpl: string, values: Record<string, number | string>): string =>
        Object.entries(values).reduce((s, [k, v]) => s.replace(`{${k}}`, String(v)), tpl);
      const format = (f: Finding): string => {
        const icon = f.severity === 'ok' ? '✓' : f.severity === 'note' ? '•' : '⚠';
        const v = f.values;
        switch (f.code) {
          case 'pressure':
            return v.garment
              ? `${icon} ${fill(msg.report.pressureGarment, { peak: v.peakKpa, skin: v.skinPeakKpa, garment: v.garment, pct: v.attenuationPct, band: msg.report.pressureBands[String(v.band)] ?? String(v.band) })}`
              : `${icon} ${fill(msg.report.pressure, { peak: v.peakKpa, band: msg.report.pressureBands[String(v.band)] ?? String(v.band) })}`;
          case 'pressure-zone':
            return v.garment
              ? `${icon} ${fill(msg.report.pressureZoneGarment, { part: msg.parts[String(v.part)] ?? String(v.part), peak: v.peakKpa, skin: v.skinPeakKpa, garment: v.garment, pct: v.attenuationPct, skinDose: v.skinDoseKpaS })}`
              : `${icon} ${fill(msg.report.pressureZone, { part: msg.parts[String(v.part)] ?? String(v.part), peak: v.peakKpa, dose: v.doseKpaS })}`;
          case 'garment-damage':
            return `${icon} ${fill(msg.report.garmentDamage, { max: v.maxDamage, damaged: v.damagedPct, hole: v.holePct })}`;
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
    onBodyModeChange: applyBodyMode,
    onTissueParamChange: syncTissueParams,
    onTorsoShapeChange: () => {
      proceduralBody.rebuild({
        bust: settings.torsoBust,
        waist: settings.torsoWaist,
        hips: settings.torsoHips,
        thigh: settings.torsoThigh,
      });
      procSoftTissue.setRestSurface(proceduralBody.posedPositions, proceduralBody.posedNormals);
      procSoftTissue.reset();
      procGpuAccel?.syncRestSurface(
        proceduralBody.data,
        proceduralBody.posedPositions,
        proceduralBody.posedNormals,
      );
      procGpuAccel?.reset(proceduralBody.posedPositions);
      if (settings.bodyMode === 'procedural') rebuild();
    },
    onJiggleImpulse: () => {
      if (settings.bodyMode === 'vrm') {
        settings.bodyMode = 'vrm_soft';
        applyBodyMode();
      }
      const accel = activeGpuAccel();
      if (settings.gpuCompute && accel && accel.isHealthy) {
        accel.queueImpulse(0.45, -0.32, 0.38);
      } else {
        activeSoftTissue().applyImpulse(0.45, -0.32, 0.38);
      }
    },
    onResetTissue: () => {
      activeSoftTissue().reset();
      const restP =
        settings.bodyMode === 'procedural' ? proceduralBody.posedPositions : vrmPosedPos;
      activeGpuAccel()?.reset(restP);
    },
    onDiagToggle: (on) => {
      if (on) {
        const bundle = performance
          .getEntriesByType('resource')
          .map((e) => e.name)
          .find((n) => /index-[\w-]+\.js/.test(n));
        diag.start({
          userAgent: navigator.userAgent,
          webglRenderer: gpuCaps.webglRenderer,
          webgpuAdapter: gpuCaps.webgpuAdapter,
          accelAdapter: activeGpuAccel()?.adapterName ?? null,
          devicePixelRatio: window.devicePixelRatio,
          canvas: [renderer.domElement.width, renderer.domElement.height],
          bundle: bundle ? bundle.split('/').pop() : null,
          settings: {
            bodyMode: settings.bodyMode,
            renderCap: settings.renderCap,
            gpuCompute: settings.gpuCompute,
            clothPreset: settings.clothPreset,
            clothDenier: settings.clothDenier,
            tissueStiffness: settings.tissueStiffness,
            tissueDamping: settings.tissueDamping,
            tissueBulge: settings.tissueBulge,
            tissueCreep: settings.tissueCreep,
          },
        });
      } else if (diag.recording) {
        diag.stopAndDownload();
      }
    },
    onDiagMark: () => diag.mark(),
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
    if (pathEditorOn && editEntry?.path) hud.setEditorHint(editorHintText(editEntry.path.name));
  },
  onSelectPreset: (preset) => {
    applyShowcasePreset(settings, preset);
    applyPatternContext(false);
    Object.assign(applied, settings.pose);
    body.setPose(applied);
    body.update();
    if (settings.bodyMode === 'vrm_soft') {
      vrmSubdiv.skinToWorld(vrmPosedPos, vrmPosedNorm);
      vrmSoftTissue.setRestSurface(vrmPosedPos, vrmPosedNorm);
      vrmSoftTissue.reset();
      vrmGpuAccel?.syncRestSurface(vrmSubdiv.data, vrmPosedPos, vrmPosedNorm);
      vrmGpuAccel?.reset(vrmPosedPos);
    }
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

const pathEditor = createPathEditor({
  scene,
  camera,
  domElement: renderer.domElement,
  orbitControls: controls,
  getParts: () => activeParts(),
  getRaycastTargets: () => [body.root],
  getRopeRadius: () => settings.ropeRadius,
  onCommit: (pathData) => {
    if (editEntry) buildPathRope(pathData, editEntry);
  },
  onSelectionChange: (sel) => {
    panel.setEditorSelection(sel, pathEditor.getPath());
  },
  initialLang,
});

body.setPose(settings.pose);
body.update();
applyBodyMode();
jointControls.setVisible(settings.bodyMode !== 'procedural' && settings.showJointHandles);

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
let lastSyncedProcVer = -1;
let lastSyncedVrmVer = -1;
let gpuStepCounter = 0;
let lastRefitPoseVer = -1;
let fpsFrames = 0;
let fpsWindowStart = performance.now();
// Per-phase frame cost (ms/frame, averaged over the fps window) so a low
// fps report says WHERE the time goes: pose solve+skin sync / tissue /
// rope+cloth / views+render. Auto-degrade 120->60 once if the machine
// clearly cannot sustain the 120 Hz target (3 steps/frame spiral).
const perfAcc = { pose: 0, tissue: 0, clothRope: 0, render: 0 };
let lastFrameMs = 16;
// Cloth quality governor: sim rate is fixed at 60 Hz; when the cloth+rope
// step cost overruns the frame budget (limb motion spikes contact work),
// trade cloth substeps for cost instead of letting fps collapse. Tiers
// descend fast, ascend slowly (hysteresis), 1 s cooldown between changes.
const CLOTH_SUBSTEP_TIERS = [8, 6, 5, 4];
let clothTier = 0;
let clothTierChangedAt = 0;
let clothCalmWindows = 0;
let lastRenderAt = 0;
// Diagnostic recorder (panel toggle -> JSON download on stop) + the
// per-window counters it samples: GPU dispatch vs readback delivery
// (lag), sim steps per frame, long tasks.
let gpuDispatchedTotal = 0;
let gpuDeliveredTotal = 0;
let stepsWin = 0;
let longTaskCountWin = 0;
let longTaskMaxWin = 0;
try {
  new PerformanceObserver((list) => {
    for (const e of list.getEntries()) {
      longTaskCountWin++;
      longTaskMaxWin = Math.max(longTaskMaxWin, e.duration);
    }
  }).observe({ entryTypes: ['longtask'] });
} catch { /* longtask unsupported (Safari/Firefox) */ }
window.addEventListener('error', (e) => {
  diag.event('window-error', { message: String(e.message).slice(0, 300) });
});
window.addEventListener('unhandledrejection', (e) => {
  diag.event('unhandled-rejection', { message: String(e.reason).slice(0, 300) });
});
const origConsoleError = console.error.bind(console);
console.error = (...args: unknown[]) => {
  diag.event('console-error', {
    message: args.map((a) => String(a)).join(' ').slice(0, 300),
  });
  origConsoleError(...args);
};

function stepActiveSoftTissue(
  sim: SoftTissueSim,
  accel: SoftTissueGpuAccelerator | null,
  stepDt: number,
): void {
  sim.config.substeps = 3;
  if (settings.gpuCompute && accel && accel.isHealthy) {
    gpuStepCounter++;
    gpuDispatchedTotal++;
    accel.dispatchStep(
      stepDt,
      sim.config,
      tissueControls.getGpuToolState(),
      entries.map((e) => e.rope),
    );
    if (accel.consumeLatest(sim.renderMesh.positions, sim.compression, sim.bulge, sim.creep)) {
      gpuStaleSteps = 0;
      gpuDeliveredTotal++;
      // BVH refit cadence: cloth contact resolves against this BVH, and
      // a stale surface during limb motion is what broke the stockings
      // in GPU mode (pose moves every step, collider lagged up to 6).
      // With cloth present refit every step while the pose is changing,
      // every 2nd step otherwise; ropes alone tolerate every 2nd; with
      // neither, every 6th is enough for rendering-adjacent queries.
      const poseVer =
        settings.bodyMode === 'procedural' ? proceduralBody.surfaceVersion : body.poseVersion;
      const poseMoving = poseVer !== lastRefitPoseVer;
      lastRefitPoseVer = poseVer;
      const refitBvh = cloth
        ? poseMoving || gpuStepCounter % 2 === 0
        : entries.length > 0
          ? gpuStepCounter % 2 === 0
          : gpuStepCounter % 6 === 0;
      sim.commitExternalUpdate(refitBvh);
    } else if (++gpuStaleSteps > 120) {
      // Watchdog: the GPU pipeline accepted dispatches for ~1-2 s of sim
      // time without ever delivering a frame (readback stall / silent
      // driver failure). The tissue would sit frozen at its rest shape —
      // no sag, no jiggle, no rope indentation — with no error surfaced.
      // Fall back to the CPU solver, which continues from the last
      // delivered positions, and say so on the status line.
      gpuFallbackReason = 'GPU readback stalled';
      diag.event('gpu-fallback', { reason: gpuFallbackReason });
      settings.gpuCompute = false;
      settings.gpuStatus = `CPU Fallback (${gpuFallbackReason})`;
      gpuStaleSteps = 0;
      panel.updateDisplay();
    }
  } else {
    if (settings.gpuCompute && accel && !accel.isHealthy) {
      gpuFallbackReason = accel.errorReason || 'WebGPU error';
      diag.event('gpu-fallback', { reason: gpuFallbackReason });
      settings.gpuCompute = false;
      settings.gpuStatus = `CPU Fallback (${gpuFallbackReason})`;
      panel.updateDisplay();
    } else if (
      gpuFallbackReason &&
      accel?.errorReason.startsWith('WGSL compile') &&
      gpuFallbackReason !== accel.errorReason
    ) {
      // Async compilation info landed after the fallback engaged with
      // the cascade message — upgrade the status line to the root cause.
      gpuFallbackReason = accel.errorReason;
      settings.gpuStatus = `CPU Fallback (${gpuFallbackReason})`;
      panel.updateDisplay();
    }
    tissueControls.applyActiveForce();
    sim.applyRopeContacts(entries.map((e) => e.rope));
    sim.step(stepDt);
  }
}

function frame(): void {
  const frameT0 = performance.now();
  const stepDt = FIXED_DT;
  // Spiral guard: when a frame overruns badly (cloth cost spike), running
  // the full catch-up step count blocks the main thread, which starves
  // GPU readback callbacks and makes the collider staler still. Cap
  // steps by last frame's cost — brief slow-motion beats a death spiral.
  const baseMaxSteps = 4;
  const maxSubFrames =
    lastFrameMs > 40 ? 1 : lastFrameMs > 25 ? Math.min(2, baseMaxSteps) : baseMaxSteps;
  accumulator += Math.min(clock.getDelta(), 0.05);

  let steps = 0;
  let tissueMs = 0;
  let clothRopeMs = 0;
  skinDrag.clearOffsets(cloth);
  while (accumulator >= stepDt && steps < maxSubFrames) {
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
    slewPose(applied, feasibleTarget, MAX_JOINT_SPEED * stepDt, slewHold.scales(feasibleTarget));
    // Safety projection of the slewed pose (the slew path between two
    // feasible poses can still cut a corner through a constraint, and
    // coupled joints shift the boundary as the pose moves). This is also
    // what makes a binding actually restrict motion instead of just
    // decorating the body. The slew hold creeps keys the projection had
    // to push back, so the correction cannot set up a step-rate fight.
    const slewedPose = { ...applied };
    solvePoseConstraints(body, applied, { ties: activeTies, iterations: 5, limits: JOINT_LIMITS });
    slewHold.observe(slewedPose, applied, feasibleTarget);
    if (settings.bodyMode === 'procedural') {
      proceduralBody.setPose(applied);
      proceduralBody.update();
      const ver = proceduralBody.surfaceVersion;
      if (ver !== lastSyncedProcVer) {
        procSoftTissue.setRestSurface(proceduralBody.posedPositions, proceduralBody.posedNormals);
        procGpuAccel?.syncRestSurface(
          proceduralBody.data,
          proceduralBody.posedPositions,
          proceduralBody.posedNormals,
        );
        lastSyncedProcVer = ver;
      }
      const tTissue0 = performance.now();
      stepActiveSoftTissue(procSoftTissue, procGpuAccel, stepDt);
      tissueMs += performance.now() - tTissue0;
    } else if (settings.bodyMode === 'vrm_soft') {
      body.setPose(applied);
      body.updatePartsOnly();
      const ver = body.poseVersion;
      if (ver !== lastSyncedVrmVer) {
        vrmSubdiv.skinToWorld(vrmPosedPos, vrmPosedNorm);
        vrmSoftTissue.setRestSurface(vrmPosedPos, vrmPosedNorm);
        vrmGpuAccel?.syncRestSurface(vrmSubdiv.data, vrmPosedPos, vrmPosedNorm);
        lastSyncedVrmVer = ver;
      }
      const tTissue0 = performance.now();
      stepActiveSoftTissue(vrmSoftTissue, vrmGpuAccel, stepDt);
      tissueMs += performance.now() - tTissue0;
    } else {
      body.setPose(applied);
      body.update();
    }
    const tCloth0 = performance.now();
    for (const entry of entries) {
      if (!entry.editing) entry.rope.step(stepDt);
    }
    if (cloth) {
      cloth.step(stepDt);
      if (settings.clothDamage) {
        cloth.computeStrain();
        cloth.accumulateStrainDamage(stepDt, settings.clothDamageStrength);
      }
      if (entries.length > 0) {
        coupleRopesAndCloth(
          entries.map((e) => e.rope),
          cloth,
          2,
          settings.clothDamage
            ? { dt: stepDt, strength: settings.clothDamageStrength }
            : undefined,
        );
      }
    }
    clothRopeMs += performance.now() - tCloth0;
    accumulator -= stepDt;
    steps++;
  }
  if (steps === maxSubFrames) accumulator = 0;
  stepsWin += steps;
  const stepsEnd = performance.now();
  perfAcc.tissue += tissueMs;
  perfAcc.clothRope += clothRopeMs;
  perfAcc.pose += Math.max(0, stepsEnd - frameT0 - tissueMs - clothRopeMs);

  const now = performance.now();
  // Render cap is decoupled from the fixed 60 Hz sim: skipping a render
  // never skips physics (the accumulator above already ran).
  const capInterval =
    settings.renderCap === '60' ? 1000 / 60 : settings.renderCap === '120' ? 1000 / 120 : 0;
  const doRender = capInterval === 0 || now - lastRenderAt >= capInterval - 1;
  if (doRender) {
    lastRenderAt = now;
    fpsFrames++;
  }
  if (now - fpsWindowStart >= 500) {
    const fps = Math.round((fpsFrames * 1000) / (now - fpsWindowStart));
    const inv = 1 / Math.max(1, fpsFrames);
    settings.fpsReadout =
      `${fps} fps · 物理60Hz` +
      (cloth ? ` · 布料子步${CLOTH_SUBSTEP_TIERS[clothTier]}` : '');
    settings.perfReadout =
      `姿态${(perfAcc.pose * inv).toFixed(1)} 组织${(perfAcc.tissue * inv).toFixed(1)} ` +
      `布绳${(perfAcc.clothRope * inv).toFixed(1)} 渲染${(perfAcc.render * inv).toFixed(1)} ms`;
    if (diag.recording) {
      const poseNz: Record<string, number> = {};
      for (const [k, v] of Object.entries(settings.pose)) {
        if (Math.abs(v) > 0.001) poseNz[k] = Math.round(v * 1000) / 1000;
      }
      const mem = (performance as unknown as { memory?: { usedJSHeapSize: number } }).memory;
      diag.sample({
        fps,
        renderCap: settings.renderCap,
        clothSubsteps: cloth ? CLOTH_SUBSTEP_TIERS[clothTier] : null,
        stepsPerFrame: Math.round((stepsWin * inv) * 100) / 100,
        poseMs: Math.round(perfAcc.pose * inv * 10) / 10,
        tissueMs: Math.round(perfAcc.tissue * inv * 10) / 10,
        clothRopeMs: Math.round(perfAcc.clothRope * inv * 10) / 10,
        renderMs: Math.round(perfAcc.render * inv * 10) / 10,
        bodyMode: settings.bodyMode,
        gpuCompute: settings.gpuCompute,
        gpuStatus: settings.gpuStatus,
        gpuDispatched: gpuDispatchedTotal,
        gpuDelivered: gpuDeliveredTotal,
        gpuStaleSteps,
        clothPreset: settings.clothPreset,
        clothDenier: settings.clothDenier,
        ropeCount: entries.length,
        pattern: settings.pattern,
        longTasks: longTaskCountWin,
        longTaskMaxMs: Math.round(longTaskMaxWin),
        ...(mem ? { heapMB: Math.round(mem.usedJSHeapSize / 1048576) } : {}),
        pose: poseNz,
      });
    }
    const clothPerStepWin = stepsWin > 0 ? perfAcc.clothRope / stepsWin : 0;
    const stepsWinSnapshot = stepsWin;
    stepsWin = 0;
    longTaskCountWin = 0;
    longTaskMaxWin = 0;
    perfAcc.pose = perfAcc.tissue = perfAcc.clothRope = perfAcc.render = 0;
    // Governor: average cloth+rope cost per sim step this window.
    if (cloth && stepsWinSnapshot > 0 && now - clothTierChangedAt > 1000) {
      const clothPerStep = clothPerStepWin;
      if (clothPerStep > 11 && clothTier < CLOTH_SUBSTEP_TIERS.length - 1) {
        clothTier++;
        cloth.setQuality(clothTier);
        clothTierChangedAt = now;
        clothCalmWindows = 0;
        diag.event('cloth-quality', { tier: clothTier, substeps: CLOTH_SUBSTEP_TIERS[clothTier], clothPerStep });
      } else if (clothPerStep < 6 && clothTier > 0) {
        if (++clothCalmWindows >= 3) {
          clothTier--;
          cloth.setQuality(clothTier);
          clothTierChangedAt = now;
          clothCalmWindows = 0;
          diag.event('cloth-quality', { tier: clothTier, substeps: CLOTH_SUBSTEP_TIERS[clothTier], clothPerStep });
        }
      } else {
        clothCalmWindows = 0;
      }
    }
    panel.updateGpuStatusDisplay();
    fpsFrames = 0;
    fpsWindowStart = now;
  }

  if (doRender) {
    if (settings.bodyMode === 'procedural') {
      procSoftTissueView.update();
    } else if (settings.bodyMode === 'vrm_soft') {
      vrmSoftTissueView.update();
    } else {
      bodyView.applyIndentation(entries.map((e) => e.rope));
      bodyView.update();
    }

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
      // Historical pressure map: splat this sample window (6 frames = 0.1s)
      // into the per-part accumulation grids (peak + pressure×time dose).
      // Per-particle lambda pressure spikes far above the sustained level,
      // so samples are clipped to 2x the rope's robust peak (the top-3 EMA
      // computed just above): zone location and dose ratios stay meaningful
      // without one-step spikes dominating the historical peak.
      for (const e of entries) {
        if (e.editing) continue;
        const cap = Math.max(500, 2 * (e.peakEma ?? 0));
        for (const s of e.rope.pressureSamples()) {
          pressureMap.record(s.part, s.t, s.theta, Math.min(s.pressurePa, cap), 0.1);
        }
      }
      if (settings.pressureMapMode !== 'off') {
        pressureMapView.update(pressureMap, settings.pressureMapMode);
      }
    }
    scanDamageTears();
    skinDrag.applyOffsets(cloth);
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
    pathEditor.update();
    pressureMapView.updateMatrices();
    renderer.render(scene, camera);
    perfAcc.render += performance.now() - stepsEnd;
  }
  lastFrameMs = performance.now() - frameT0;

  requestAnimationFrame(frame);
}

frame();
