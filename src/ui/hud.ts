import { MESSAGES, type Lang } from './i18n';
import type { Settings } from './panel';
import { PATTERN_INFO, patternPose } from '../sim/patterns';
import type { WrapPattern } from '../sim/wrap';

export type ShowcasePresetId =
  | 'forearmCrisscross'
  | 'wristsFigure8'
  | 'thighsFigure8'
  | 'torsoHelix'
  | 'futomomoPreset'
  | 'shinjuPreset'
  | 'takatekotePreset'
  | 'hishiPreset'
  | 'mermaidPreset'
  | 'ebiPreset'
  | 'hogtiePreset';

/** One-click binding buttons map to a pattern; part/pose/params come from PATTERN_INFO. */
const BINDING_PRESETS: Partial<Record<ShowcasePresetId, WrapPattern>> = {
  futomomoPreset: 'futomomo',
  shinjuPreset: 'shinju',
  takatekotePreset: 'takatekote',
  hishiPreset: 'hishi',
  mermaidPreset: 'mermaid',
  ebiPreset: 'ebi',
};

export interface HudCallbacks {
  onLangChange: (lang: Lang) => void;
  onSelectPreset: (preset: ShowcasePresetId) => void;
  onResetCamera: () => void;
}

export interface HudHandle {
  setLang: (lang: Lang) => void;
  setActivePreset: (preset: ShowcasePresetId | null) => void;
  setTensionVisible: (visible: boolean) => void;
  setPressureVisible: (visible: boolean) => void;
  setCollisionWarning: (hit: { a: string; b: string; depthMm: number } | null) => void;
  setKnotStatus: (
    report: { kind: string; state: string; maxSlipMm: number; latchedLocking: number; lockingPairs: number } | null,
  ) => void;
  setRomReport: (lines: string[] | null) => void;
  setValidationReport: (lines: string[] | null) => void;
  /** Phase-2 path-editor mode hint (null hides it). */
  setEditorHint: (text: string | null) => void;
  destroy: () => void;
}

const PRESET_IDS: ShowcasePresetId[] = [
  'forearmCrisscross',
  'wristsFigure8',
  'thighsFigure8',
  'torsoHelix',
  'futomomoPreset',
  'shinjuPreset',
  'takatekotePreset',
  'hishiPreset',
  'mermaidPreset',
  'ebiPreset',
  'hogtiePreset',
];

export function applyShowcasePreset(settings: Settings, preset: ShowcasePresetId): void {
  for (const key of Object.keys(settings.pose)) {
    settings.pose[key] = 0;
  }

  const bindingPattern = BINDING_PRESETS[preset];
  if (bindingPattern) {
    const info = PATTERN_INFO[bindingPattern];
    settings.pattern = bindingPattern;
    settings.part = info.fixedPart ?? info.allowedParts?.[0] ?? settings.part;
    if (info.turns !== undefined) settings.turns = info.turns;
    if (info.from !== undefined) settings.from = info.from;
    if (info.to !== undefined) settings.to = info.to;
    Object.assign(settings.pose, patternPose(info, settings.part));
    return;
  }

  switch (preset) {
    case 'hogtiePreset':
      // Wrists behind the back + shins folded up; main adds the ankle rope.
      settings.pose.shoulderL = -0.05;
      settings.pose.shoulderR = -0.05;
      settings.pose.shoulderL_fwd = -0.5;
      settings.pose.shoulderR_fwd = -0.5;
      settings.pose.shoulderL_rot = 0.3;
      settings.pose.shoulderR_rot = 0.3;
      settings.pose.elbowL = 2.0;
      settings.pose.elbowR = 2.0;
      settings.pose.hipL = 0.25;
      settings.pose.hipR = 0.25;
      settings.pose.kneeL = 2.0;
      settings.pose.kneeR = 2.0;
      settings.pattern = 'figure8_wrists';
      settings.part = 'forearmL';
      settings.turns = 3;
      settings.from = 0.65;
      settings.to = 0.92;
      break;
    case 'forearmCrisscross':
      settings.pose.shoulderL = 0.15;
      settings.pose.shoulderL_fwd = 0.25;
      settings.pose.elbowL = 0.45;
      settings.pattern = 'crisscross';
      settings.part = 'forearmL';
      settings.turns = 3;
      settings.from = 0.2;
      settings.to = 0.8;
      break;
    case 'wristsFigure8':
      settings.pose.shoulderL = -0.2;
      settings.pose.shoulderL_fwd = 0.5;
      settings.pose.shoulderL_rot = 0.5;
      settings.pose.elbowL = 2.0;
      settings.pose.shoulderR = -0.2;
      settings.pose.shoulderR_fwd = 0.5;
      settings.pose.shoulderR_rot = 0.5;
      settings.pose.elbowR = 2.0;
      settings.pattern = 'figure8_wrists';
      settings.part = 'forearmL';
      settings.turns = 3;
      settings.from = 0.65;
      settings.to = 0.92;
      break;
    case 'thighsFigure8':
      settings.pose.hipL = -0.12;
      settings.pose.hipR = -0.12;
      settings.pattern = 'figure8_thighs';
      settings.part = 'thighL';
      settings.turns = 3;
      settings.from = 0.25;
      settings.to = 0.75;
      break;
    case 'torsoHelix':
      settings.pose.shoulderL = 0.45;
      settings.pose.shoulderR = 0.45;
      settings.pattern = 'helix';
      settings.part = 'torso';
      settings.turns = 4;
      settings.from = 0.15;
      settings.to = 0.85;
      break;
  }
}

export function buildHud(
  initialLang: Lang,
  initialShowTension: boolean,
  callbacks: HudCallbacks,
): HudHandle {
  let lang = initialLang;
  let activePreset: ShowcasePresetId | null = 'forearmCrisscross';
  let legendMode: 'tension' | 'pressure' | null = initialShowTension ? 'tension' : null;
  let collisionHit: { a: string; b: string; depthMm: number } | null = null;

  const topLeft = document.createElement('div');
  topLeft.className = 'hud-top-left';

  const card = document.createElement('div');
  card.className = 'hud-card';

  const header = document.createElement('div');
  header.className = 'hud-header';

  const titleWrap = document.createElement('div');
  const titleEl = document.createElement('h1');
  titleEl.className = 'hud-title';
  const subtitleEl = document.createElement('p');
  subtitleEl.className = 'hud-subtitle';
  titleWrap.append(titleEl, subtitleEl);

  const langSwitch = document.createElement('div');
  langSwitch.className = 'lang-switch';
  const zhBtn = document.createElement('button');
  zhBtn.type = 'button';
  zhBtn.className = 'lang-btn';
  zhBtn.textContent = '中文';
  zhBtn.addEventListener('click', () => callbacks.onLangChange('zh'));

  const enBtn = document.createElement('button');
  enBtn.type = 'button';
  enBtn.className = 'lang-btn';
  enBtn.textContent = 'EN';
  enBtn.addEventListener('click', () => callbacks.onLangChange('en'));

  langSwitch.append(zhBtn, enBtn);
  header.append(titleWrap, langSwitch);

  const presetLabel = document.createElement('p');
  presetLabel.className = 'hud-section-label';
  presetLabel.style.marginTop = '10px';

  const presetGrid = document.createElement('div');
  presetGrid.className = 'preset-grid';
  const presetButtons = new Map<ShowcasePresetId, HTMLButtonElement>();
  for (const id of PRESET_IDS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset-btn';
    btn.addEventListener('click', () => callbacks.onSelectPreset(id));
    presetGrid.appendChild(btn);
    presetButtons.set(id, btn);
  }

  // Collapsible quick-preset card, collapsed by default.
  const collapseBtn = document.createElement('button');
  collapseBtn.type = 'button';
  collapseBtn.className = 'lang-btn';
  collapseBtn.textContent = '▸';
  collapseBtn.title = '展开/收起快捷绑法';
  let hudCollapsed = true;
  const applyCollapse = () => {
    presetLabel.style.display = hudCollapsed ? 'none' : '';
    presetGrid.style.display = hudCollapsed ? 'none' : '';
    subtitleEl.style.display = hudCollapsed ? 'none' : '';
    collapseBtn.textContent = hudCollapsed ? '▸' : '▾';
  };
  collapseBtn.addEventListener('click', () => {
    hudCollapsed = !hudCollapsed;
    applyCollapse();
  });
  header.appendChild(collapseBtn);
  card.append(header, presetLabel, presetGrid);
  topLeft.appendChild(card);
  applyCollapse();

  const bottomLeft = document.createElement('div');
  bottomLeft.className = 'hud-bottom-left';

  const legend = document.createElement('div');
  legend.className = 'tension-legend';
  const legendTitle = document.createElement('div');
  legendTitle.className = 'hud-section-label';
  legendTitle.style.marginBottom = '2px';
  const tensionBar = document.createElement('div');
  tensionBar.className = 'tension-bar';
  const tensionTicks = document.createElement('div');
  tensionTicks.className = 'tension-ticks';
  const tickLow = document.createElement('span');
  const tickMid = document.createElement('span');
  const tickHigh = document.createElement('span');
  tensionTicks.append(tickLow, tickMid, tickHigh);
  legend.append(legendTitle, tensionBar, tensionTicks);

  const toolbar = document.createElement('div');
  toolbar.className = 'hud-toolbar';
  const hintEl = document.createElement('span');
  hintEl.className = 'hud-controls-hint';
  const resetCamBtn = document.createElement('button');
  resetCamBtn.type = 'button';
  resetCamBtn.className = 'hud-action-btn';
  resetCamBtn.addEventListener('click', callbacks.onResetCamera);
  toolbar.append(hintEl, resetCamBtn);

  const collisionWarning = document.createElement('div');
  collisionWarning.className = 'hidden';
  collisionWarning.style.cssText =
    'background:rgba(160,30,30,0.88);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:300px;';

  let knotReport: { kind: string; state: string; maxSlipMm: number; latchedLocking: number; lockingPairs: number } | null =
    null;
  const knotStatus = document.createElement('div');
  knotStatus.className = 'hidden';
  knotStatus.style.cssText =
    'color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:300px;';

  let romLines: string[] | null = null;
  const romReport = document.createElement('div');
  romReport.className = 'hidden';
  romReport.style.cssText =
    'background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;';

  let validationLines: string[] | null = null;
  const validationReport = document.createElement('div');
  validationReport.className = 'hidden';
  validationReport.style.cssText =
    'background:rgba(20,24,32,0.88);color:#e8ecf2;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;';

  let editorHintText: string | null = null;
  const editorHint = document.createElement('div');
  editorHint.className = 'hidden';
  editorHint.style.cssText =
    'background:rgba(146,64,14,0.92);color:#fff;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px;max-width:320px;white-space:pre-line;line-height:1.5;';

  bottomLeft.append(collisionWarning, knotStatus, romReport, validationReport, editorHint, legend, toolbar);
  document.body.append(topLeft, bottomLeft);

  function renderEditorHint(): void {
    if (editorHintText) {
      editorHint.classList.remove('hidden');
      editorHint.textContent = editorHintText;
    } else {
      editorHint.classList.add('hidden');
      editorHint.textContent = '';
    }
  }

  function renderValidationReport(): void {
    if (validationLines && validationLines.length > 0) {
      validationReport.classList.remove('hidden');
      validationReport.textContent = `${MESSAGES[lang].reportTitle}\n${validationLines.join('\n')}`;
    } else {
      validationReport.classList.add('hidden');
    }
  }

  function renderRomReport(): void {
    if (romLines && romLines.length > 0) {
      romReport.classList.remove('hidden');
      romReport.textContent = `${MESSAGES[lang].romTitle}\n${romLines.join('\n')}`;
    } else {
      romReport.classList.add('hidden');
    }
  }

  function renderKnotStatus(): void {
    const msg = MESSAGES[lang];
    if (knotReport) {
      knotStatus.classList.remove('hidden');
      const bg =
        knotReport.state === 'locked'
          ? 'rgba(24,110,52,0.88)'
          : knotReport.state === 'slipping'
            ? 'rgba(160,30,30,0.88)'
            : 'rgba(150,105,20,0.88)';
      knotStatus.style.background = bg;
      const kindName = msg.knots[knotReport.kind] ?? knotReport.kind;
      const stateName = msg.knotStates[knotReport.state] ?? knotReport.state;
      knotStatus.textContent =
        `🪢 ${msg.knotTitle}: ${kindName} · ${stateName} (${knotReport.latchedLocking}/${knotReport.lockingPairs})` +
        (knotReport.maxSlipMm > 0.05 ? ` · max slip ${knotReport.maxSlipMm.toFixed(1)} mm` : '');
    } else {
      knotStatus.classList.add('hidden');
    }
  }

  function renderCollisionWarning(): void {
    const msg = MESSAGES[lang];
    if (collisionHit) {
      collisionWarning.classList.remove('hidden');
      const nameOf = (key: string) => msg.parts[key] ?? key;
      collisionWarning.textContent =
        `⚠ ${msg.collisionWarningTitle}: ${nameOf(collisionHit.a)} ↔ ${nameOf(collisionHit.b)} · ${collisionHit.depthMm.toFixed(0)} mm`;
    } else {
      collisionWarning.classList.add('hidden');
    }
  }

  function sync(): void {
    const msg = MESSAGES[lang];
    document.documentElement.lang = msg.htmlLang;
    document.title = msg.pageTitle;

    titleEl.textContent = msg.appTitle;
    subtitleEl.textContent = msg.appSubtitle;
    zhBtn.classList.toggle('active', lang === 'zh');
    enBtn.classList.toggle('active', lang === 'en');

    presetLabel.textContent = msg.quickDemosTitle;
    for (const id of PRESET_IDS) {
      const btn = presetButtons.get(id)!;
      btn.textContent = msg.presets[id];
      btn.classList.toggle('active', activePreset === id);
    }

    legend.classList.toggle('hidden', legendMode === null);
    if (legendMode === 'pressure') {
      legendTitle.textContent = msg.pressureLegendTitle;
      tickLow.textContent = msg.pressureLow;
      tickMid.textContent = msg.pressureMid;
      tickHigh.textContent = msg.pressureHigh;
    } else {
      legendTitle.textContent = msg.tensionLegendTitle;
      tickLow.textContent = msg.tensionLow;
      tickMid.textContent = msg.tensionMid;
      tickHigh.textContent = msg.tensionHigh;
    }

    hintEl.textContent = msg.controlsHint;
    resetCamBtn.textContent = msg.resetCamera;
    renderCollisionWarning();
    renderKnotStatus();
    renderRomReport();
    renderValidationReport();
  }

  sync();

  return {
    setLang(nextLang: Lang) {
      if (nextLang === lang) return;
      lang = nextLang;
      sync();
    },
    setActivePreset(preset: ShowcasePresetId | null) {
      activePreset = preset;
      sync();
    },
    setTensionVisible(visible: boolean) {
      legendMode = visible ? 'tension' : legendMode === 'tension' ? null : legendMode;
      sync();
    },
    setPressureVisible(visible: boolean) {
      legendMode = visible ? 'pressure' : legendMode === 'pressure' ? null : legendMode;
      sync();
    },
    setCollisionWarning(hit: { a: string; b: string; depthMm: number } | null) {
      collisionHit = hit;
      renderCollisionWarning();
    },
    setKnotStatus(
      report: { kind: string; state: string; maxSlipMm: number; latchedLocking: number; lockingPairs: number } | null,
    ) {
      knotReport = report;
      renderKnotStatus();
    },
    setRomReport(lines: string[] | null) {
      romLines = lines;
      renderRomReport();
    },
    setValidationReport(lines: string[] | null) {
      validationLines = lines;
      renderValidationReport();
    },
    setEditorHint(text: string | null) {
      editorHintText = text;
      renderEditorHint();
    },
    destroy() {
      topLeft.remove();
      bottomLeft.remove();
    },
  };
}
