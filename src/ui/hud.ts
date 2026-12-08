import { MESSAGES, type Lang } from './i18n';
import type { Settings } from './panel';

export type ShowcasePresetId = 'forearmCrisscross' | 'wristsFigure8' | 'thighsFigure8' | 'torsoHelix';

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
  destroy: () => void;
}

const PRESET_IDS: ShowcasePresetId[] = [
  'forearmCrisscross',
  'wristsFigure8',
  'thighsFigure8',
  'torsoHelix',
];

export function applyShowcasePreset(settings: Settings, preset: ShowcasePresetId): void {
  for (const key of Object.keys(settings.pose)) {
    settings.pose[key] = 0;
  }

  switch (preset) {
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
      settings.pose.shoulderL = 0.05;
      settings.pose.shoulderL_fwd = 0.75;
      settings.pose.elbowL = 1.15;
      settings.pose.shoulderR = 0.05;
      settings.pose.shoulderR_fwd = 0.75;
      settings.pose.elbowR = 1.15;
      settings.pattern = 'figure8_wrists';
      settings.part = 'forearmL';
      settings.turns = 3;
      settings.from = 0.65;
      settings.to = 0.92;
      break;
    case 'thighsFigure8':
      settings.pose.hipL = 0.12;
      settings.pose.hipR = 0.12;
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

  card.append(header, presetLabel, presetGrid);
  topLeft.appendChild(card);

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

  bottomLeft.append(collisionWarning, legend, toolbar);
  document.body.append(topLeft, bottomLeft);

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
    destroy() {
      topLeft.remove();
      bottomLeft.remove();
    },
  };
}
