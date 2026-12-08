export type Lang = 'zh' | 'en';

const STORAGE_KEY = '3d-tie-sim-lang';

export interface I18nMessages {
  htmlLang: string;
  pageTitle: string;
  appTitle: string;
  appSubtitle: string;
  quickDemosTitle: string;
  presets: {
    forearmCrisscross: string;
    wristsFigure8: string;
    thighsFigure8: string;
    torsoHelix: string;
  };
  resetCamera: string;
  controlsHint: string;
  tensionLegendTitle: string;
  tensionLow: string;
  tensionMid: string;
  tensionHigh: string;
  pressureLegendTitle: string;
  pressureLow: string;
  pressureMid: string;
  pressureHigh: string;
  collisionWarningTitle: string;
  guiTitle: string;
  folders: {
    wrap: string;
    cloth: string;
    physics: string;
    pose: string;
  };
  labels: {
    pattern: string;
    part: string;
    turns: string;
    from: string;
    to: string;
    interference: string;
    ropeRadius: string;
    rebuild: string;
    addRope: string;
    clearRopes: string;
    tightness: string;
    friction: string;
    skinSoftness: string;
    showTension: string;
    showPressure: string;
    clothPreset: string;
    demoCorset: string;
    raiseArm: string;
    wristsFront: string;
    resetPose: string;
    showJointHandles: string;
  };
  tooltips: {
    pattern: string;
    part: string;
    turns: string;
    from: string;
    to: string;
    interference: string;
    ropeRadius: string;
    tightness: string;
    friction: string;
    skinSoftness: string;
    showTension: string;
    showPressure: string;
    showJointHandles: string;
  };
  patterns: Record<string, string>;
  parts: Record<string, string>;
  clothPresets: Record<string, string>;
  poseKeys: Record<string, string>;
  jointHandles: Record<string, string>;
}

export const MESSAGES: Record<Lang, I18nMessages> = {
  zh: {
    htmlLang: 'zh-CN',
    pageTitle: '3D 绳索物理仿真器',
    appTitle: '3D 绳索物理仿真',
    appSubtitle: 'XPBD 软体皮肤接触与张力模拟',
    quickDemosTitle: '快速展示预设',
    presets: {
      forearmCrisscross: '左前臂交叉绑',
      wristsFigure8: '双腕 8 字绑',
      thighsFigure8: '双腿 8 字绑',
      torsoHelix: '躯干螺旋绑',
    },
    resetCamera: '重置视角',
    controlsHint: '拖拽关节调姿势 · 空白处左键旋转 · 右键平移 · 滚轮缩放',
    tensionLegendTitle: '绳索张力热力图（应变）',
    tensionLow: '0% 松弛',
    tensionMid: '4% 中等',
    tensionHigh: '8%+ 高张力',
    pressureLegendTitle: '绳索压力热力图（接触压力）',
    pressureLow: '0 kPa 低压',
    pressureMid: '≈4.9 kPa 中等',
    pressureHigh: '9.8 kPa+ 高压',
    collisionWarningTitle: '肢体穿透警告',
    guiTitle: '仿真参数控制',
    folders: {
      wrap: '缠绕设置（需重建绳索）',
      cloth: '布料模拟（Cloth）',
      physics: '物理参数（实时生效）',
      pose: '人体姿态调整',
    },
    labels: {
      pattern: '缠绕模式',
      part: '目标部位',
      turns: '缠绕圈数',
      from: '起始位置',
      to: '结束位置',
      interference: '预紧过盈量',
      ropeRadius: '绳索半径',
      rebuild: '重建绳索',
      addRope: '追加一条绳索 (多部位叠加)',
      clearRopes: '清空所有绳索',
      tightness: '收紧倍率',
      friction: '摩擦系数',
      skinSoftness: '皮肤柔软度',
      showTension: '显示张力热力图',
      showPressure: '显示压力热力图',
      clothPreset: '布料服装',
      demoCorset: '演示：束腰布带 + 绳索耦合',
      raiseArm: '预设：抬起左臂',
      wristsFront: '预设：双手前伸',
      resetPose: '重置默认姿态',
      showJointHandles: '显示关节拖拽控件',
    },
    tooltips: {
      pattern: '选择绳索的缠绕几何路径',
      part: '单部位缠绕模式下绑定的身体部位',
      turns: '沿目标部位缠绕的圈数',
      from: '沿骨骼轴向的起始比例 (0~0.9)',
      to: '沿骨骼轴向的结束比例 (0.1~1.0)',
      interference: '绳索初始半径缩减量（米），越大勒得越紧',
      ropeRadius: '绳索横截面半径（米）',
      tightness: '实时缩放绳索静止长度（<1 更紧，>1 更松）',
      friction: '绳索与皮肤表面的静/动摩擦系数',
      skinSoftness: '皮肤法向柔顺度，越大勒痕越深',
      showTension: '按每段绳索应变率显示蓝-绿-红张力热力图',
      showPressure: '按每段绳索对身体的接触压力显示蓝-绿-红压力热力图（红色 = 9.8 kPa 以上）',
      showJointHandles: '在 3D 人物关节上显示可拖拽控件，用鼠标直接拖动调整姿势',
    },
    patterns: {
      crisscross: '交叉缠绕 (Crisscross)',
      helix: '螺旋缠绕 (Helix)',
      figure8_wrists: '双腕 8 字绑 (Figure-8 Wrists)',
      figure8_thighs: '双腿 8 字绑 (Figure-8 Thighs)',
      figure8_shins: '双踝 8 字绑 (Figure-8 Ankles)',
      torso_harness: '躯干交叉束缚 (Torso Harness)',
      arms_torso: '双臂+躯干连绑 (Arms & Torso)',
      futomomo: '太股缚 (Futomomo)',
      shinju: '真珠缚 (Shinju)',
    },
    parts: {
      torso: '躯干',
      upperArmL: '左上臂',
      forearmL: '左前臂',
      upperArmR: '右上臂',
      forearmR: '右前臂',
      thighL: '左大腿',
      shinL: '左小腿',
      thighR: '右大腿',
      shinR: '右小腿',
    },
    clothPresets: {
      none: '无布料（纯白模）',
      corset_band: '束腰/裹胸布带 (Corset)',
      skirt_wrap: '裹身短裙 (Skirt Wrap)',
    },
    poseKeys: {
      shoulderL: '左肩外展',
      shoulderL_fwd: '左肩前屈',
      elbowL: '左肘弯曲',
      shoulderR: '右肩外展',
      shoulderR_fwd: '右肩前屈',
      elbowR: '右肘弯曲',
      hipL: '左髋屈曲',
      kneeL: '左膝弯曲',
      hipR: '右髋屈曲',
      kneeR: '右膝弯曲',
      spine: '脊柱前倾',
    },
    jointHandles: {
      spine: '胸部 · 拖动调整脊柱前倾',
      shoulderL: '左肘 · 拖动调整左肩/上臂',
      elbowL: '左腕 · 拖动弯曲左肘',
      shoulderR: '右肘 · 拖动调整右肩/上臂',
      elbowR: '右腕 · 拖动弯曲右肘',
      hipL: '左膝 · 拖动调整左髋/大腿',
      kneeL: '左踝 · 拖动弯曲左膝',
      hipR: '右膝 · 拖动调整右髋/大腿',
      kneeR: '右踝 · 拖动弯曲右膝',
    },
  },
  en: {
    htmlLang: 'en',
    pageTitle: '3D Tie Simulator',
    appTitle: '3D Tie Physics Simulator',
    appSubtitle: 'XPBD Soft-Skin Contact & Tension',
    quickDemosTitle: 'Showcase Presets',
    presets: {
      forearmCrisscross: 'Forearm Crisscross',
      wristsFigure8: 'Figure-8 Wrists',
      thighsFigure8: 'Figure-8 Thighs',
      torsoHelix: 'Torso Helix',
    },
    resetCamera: 'Reset View',
    controlsHint: 'Drag joints to pose · Orbit: Left-drag · Pan: Right-drag · Zoom: Scroll',
    tensionLegendTitle: 'Rope Tension Heatmap (Strain)',
    tensionLow: '0% Slack',
    tensionMid: '4% Medium',
    tensionHigh: '8%+ High',
    pressureLegendTitle: 'Rope Pressure Heatmap (Contact Pressure)',
    pressureLow: '0 kPa Low',
    pressureMid: '≈4.9 kPa Medium',
    pressureHigh: '9.8 kPa+ High',
    collisionWarningTitle: 'Limb Penetration Warning',
    guiTitle: 'XPBD Tie Simulator',
    folders: {
      wrap: 'Wrap (requires rebuild)',
      cloth: 'Cloth Simulation',
      physics: 'Physics (live)',
      pose: 'Pose',
    },
    labels: {
      pattern: 'Pattern',
      part: 'Body Part',
      turns: 'Turns',
      from: 'Start (from)',
      to: 'End (to)',
      interference: 'Interference (m)',
      ropeRadius: 'Rope Radius (m)',
      rebuild: 'Rebuild Rope',
      addRope: 'Add Rope (Multi-Part)',
      clearRopes: 'Clear All Ropes',
      tightness: 'Tightness Scale',
      friction: 'Friction',
      skinSoftness: 'Skin Softness',
      showTension: 'Tension Heatmap',
      showPressure: 'Pressure Heatmap',
      clothPreset: 'Garment',
      demoCorset: 'Demo: Cinched Corset + Rope',
      raiseArm: 'Demo: Raise Left Arm',
      wristsFront: 'Demo: Wrists Front',
      resetPose: 'Reset Pose',
      showJointHandles: 'Show Joint Handles',
    },
    tooltips: {
      pattern: 'Geometric wrapping pattern around the body',
      part: 'Target body segment for single-part patterns',
      turns: 'Number of turns along the segment',
      from: 'Normalized start position along segment (0–0.9)',
      to: 'Normalized end position along segment (0.1–1.0)',
      interference: 'Radial pre-tension offset in meters',
      ropeRadius: 'Cross-sectional rope radius in meters',
      tightness: 'Live rest-length multiplier (<1 tighter, >1 looser)',
      friction: 'Surface friction between rope and skin',
      skinSoftness: 'Skin compliance; higher values produce deeper indentation',
      showTension: 'Color rope segments by strain (blue → green → red)',
      showPressure: 'Color rope segments by contact pressure on the body (red = 9.8 kPa and above)',
      showJointHandles: 'Show draggable 3D joint handles on the character for direct posing',
    },
    patterns: {
      crisscross: 'Crisscross',
      helix: 'Helix',
      figure8_wrists: 'Figure-8 Wrists',
      figure8_thighs: 'Figure-8 Thighs',
      figure8_shins: 'Figure-8 Ankles',
      torso_harness: 'Torso Harness',
      arms_torso: 'Arms & Torso',
      futomomo: 'Futomomo',
      shinju: 'Shinju',
    },
    parts: {
      torso: 'Torso',
      upperArmL: 'Left Upper Arm',
      forearmL: 'Left Forearm',
      upperArmR: 'Right Upper Arm',
      forearmR: 'Right Forearm',
      thighL: 'Left Thigh',
      shinL: 'Left Shin',
      thighR: 'Right Thigh',
      shinR: 'Right Shin',
    },
    clothPresets: {
      none: 'None (Base Mesh Only)',
      corset_band: 'Corset Band',
      skirt_wrap: 'Skirt Wrap',
    },
    poseKeys: {
      shoulderL: 'L Shoulder Abduct',
      shoulderL_fwd: 'L Shoulder Forward',
      elbowL: 'L Elbow Bend',
      shoulderR: 'R Shoulder Abduct',
      shoulderR_fwd: 'R Shoulder Forward',
      elbowR: 'R Elbow Bend',
      hipL: 'L Hip Flex',
      kneeL: 'L Knee Bend',
      hipR: 'R Hip Flex',
      kneeR: 'R Knee Bend',
      spine: 'Spine Bend',
    },
    jointHandles: {
      spine: 'Chest · Drag to bend spine',
      shoulderL: 'L Elbow · Drag to move L shoulder',
      elbowL: 'L Wrist · Drag to bend L elbow',
      shoulderR: 'R Elbow · Drag to move R shoulder',
      elbowR: 'R Wrist · Drag to bend R elbow',
      hipL: 'L Knee · Drag to move L hip',
      kneeL: 'L Ankle · Drag to bend L knee',
      hipR: 'R Knee · Drag to move R hip',
      kneeR: 'R Ankle · Drag to bend R knee',
    },
  },
};

export function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'zh' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted environments.
  }
  return 'zh';
}

export function saveLang(lang: Lang): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors.
  }
}
