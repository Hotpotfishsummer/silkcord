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
    futomomoPreset: string;
    shinjuPreset: string;
    takatekotePreset: string;
    hishiPreset: string;
    mermaidPreset: string;
    ebiPreset: string;
    hogtiePreset: string;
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
  knotTitle: string;
  knotStates: Record<string, string>;
  romTitle: string;
  reportTitle: string;
  report: {
    overallOk: string;
    overallNote: string;
    overallWarn: string;
    pressure: string;
    pressureGarment: string;
    pressureZone: string;
    pressureZoneGarment: string;
    garmentDamage: string;
    knotLocked: string;
    knotFriction: string;
    knotSlipping: string;
    knotNone: string;
    penetration: string;
    tie: string;
    selfCollision: string;
    noRopes: string;
    pressureBands: Record<string, string>;
  };
  romNone: string;
  guiTitle: string;
  folders: {
    wrap: string;
    cloth: string;
    physics: string;
    pose: string;
    softTissue: string;
    perTurn: string;
    pathEdit: string;
    nodeInspector: string;
    spanInspector: string;
  };
  labels: {
    pattern: string;
    knot: string;
    part: string;
    turns: string;
    from: string;
    to: string;
    interference: string;
    crossFlip: string;
    turnPos: string;
    turnTight: string;
    enablePerTurn: string;
    resetPerTurn: string;
    disablePerTurn: string;
    ropeRadius: string;
    rebuild: string;
    addRope: string;
    clearRopes: string;
    tightness: string;
    friction: string;
    skinSoftness: string;
    showTension: string;
    showPressure: string;
    pressureMapMode: string;
    clothPreset: string;
    clothDenier: string;
    clothSheen: string;
    clothDamage: string;
    clothDamageStrength: string;
    skinDrag: string;
    repairCloth: string;
    demoCorset: string;
    measureRom: string;
    validateReport: string;
    raiseArm: string;
    wristsFront: string;
    resetPose: string;
    showJointHandles: string;
    bodyMode: string;
    tissueTool: string;
    tissueView: string;
    tissueRadius: string;
    tissueStiffness: string;
    tissueDamping: string;
    tissueBulge: string;
    tissueCreep: string;
    torsoBust: string;
    torsoWaist: string;
    torsoHips: string;
    torsoThigh: string;
    jiggleImpulse: string;
    resetTissue: string;
    gpuCompute: string;
    gpuStatus: string;
    renderCap: string;
    fpsReadout: string;
    perfReadout: string;
    diagRecord: string;
    diagMark: string;
    pathEditorOn: string;
    pathAddMode: string;
    newPath: string;
    customPath: string;
    buildCustom: string;
    decomposeCopy: string;
    deleteCustom: string;
    exportPath: string;
    importPath: string;
    pathName: string;
    saveToLibrary: string;
    nodePart: string;
    nodeT: string;
    nodeTheta: string;
    nodeLift: string;
    nodeTight: string;
    deleteNode: string;
    insertMidpoint: string;
    addTurn: string;
    reverseSegment: string;
    spanSlack: string;
    spanTie: string;
    spanCinch: string;
    pathUndo: string;
    pathRedo: string;
  };
  tooltips: {
    pattern: string;
    knot: string;
    part: string;
    turns: string;
    from: string;
    to: string;
    interference: string;
    crossFlip: string;
    perTurn: string;
    ropeRadius: string;
    tightness: string;
    friction: string;
    skinSoftness: string;
    showTension: string;
    showPressure: string;
    showJointHandles: string;
    pathEditor: string;
    decomposeCopy: string;
  };
  pathEditor: {
    hint: string;
    newPathName: string;
    copySuffix: string;
  };
  patterns: Record<string, string>;
  knots: Record<string, string>;
  parts: Record<string, string>;
  clothPresets: Record<string, string>;
  pressureMapModes: Record<string, string>;
  bodyModes: Record<string, string>;
  tissueTools: Record<string, string>;
  tissueViews: Record<string, string>;
  renderCapModes: Record<string, string>;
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
      futomomoPreset: '太股缚',
      shinjuPreset: '真珠缚',
      takatekotePreset: '高手小手缚',
      hishiPreset: '龟甲缚',
      mermaidPreset: '人鱼缚',
      ebiPreset: '海老缚',
      hogtiePreset: '驷马缚（组合）',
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
    knotTitle: '绳结状态',
    knotStates: { locked: '已锁定', 'friction-held': '摩擦保持', slipping: '正在滑脱' },
    romTitle: '剩余活动范围',
    reportTitle: '验证报告',
    report: {
      overallOk: '总体：通过',
      overallNote: '总体：有注意事项',
      overallWarn: '总体：有警告',
      pressure: '峰值压力 {peak} kPa（{band}）',
      pressureGarment: '峰值压力 {peak} kPa → 皮肤 {skin} kPa（{garment} 衰减 {pct}%，{band}）',
      pressureZone: '历史压力峰值区 {part}：{peak} kPa（累积剂量 {dose} kPa·s）',
      pressureZoneGarment: '历史压力峰值区 {part}：{peak} → 皮肤 {skin} kPa（{garment} 衰减 {pct}%，皮肤剂量 {skinDose} kPa·s）',
      garmentDamage: '服装损伤：最重 {max}，损伤区 {damaged}%（破洞 {hole}%）',
      knotLocked: '绳结 {kind}：已锁定（{latched}/{locking}）',
      knotFriction: '绳结 {kind}：仅摩擦保持，最大滑移 {slip} mm',
      knotSlipping: '绳结 {kind}：正在滑脱，最大滑移 {slip} mm',
      knotNone: '无收尾绳结：仅靠摩擦与绑附保持',
      penetration: '最大压入深度 {mm} mm',
      tie: '连接约束：最差残余 {mm} mm（共 {count} 条）',
      selfCollision: '自碰撞：{a} ↔ {b} · {mm} mm',
      noRopes: '当前没有绳索',
      pressureBands: {
        light: '轻压带',
        comfort: '舒适带',
        'above-comfort': '超出舒适带',
        discomfort: '不适带',
        high: '过高',
      },
    },
    romNone: '当前无约束限制（90° 内）',
    guiTitle: '仿真参数控制',
    folders: {
      wrap: '缠绕设置（需重建绳索）',
      cloth: '布料模拟（Cloth）',
      physics: '物理参数（实时生效）',
      pose: '人体姿态调整',
      softTissue: '软组织实验体（代码生成躯干）',
      perTurn: '逐圈调节（仅单部位螺旋）',
      pathEdit: '路径编辑（自定义绑法）',
      nodeInspector: '当前节点',
      spanInspector: '当前段（跨部位）',
    },
    labels: {
      pattern: '缠绕模式',
      knot: '收尾绳结',
      part: '目标部位',
      turns: '缠绕圈数',
      from: '起始位置',
      to: '结束位置',
      interference: '预紧过盈量',
      crossFlip: '交叉方向翻转',
      turnPos: '第 %d 圈位置',
      turnTight: '第 %d 圈松紧',
      enablePerTurn: '启用逐圈调节',
      resetPerTurn: '重置为等距等紧',
      disablePerTurn: '关闭逐圈调节',
      ropeRadius: '绳索半径',
      rebuild: '重建绳索',
      addRope: '追加一条绳索 (多部位叠加)',
      clearRopes: '清空所有绳索',
      tightness: '收紧倍率',
      friction: '摩擦系数',
      skinSoftness: '皮肤柔软度',
      showTension: '显示张力热力图',
      showPressure: '显示压力热力图',
      pressureMapMode: '历史压力图（上身）',
      clothPreset: '布料服装',
      clothDenier: '丝袜丹尼尔 (D)',
      clothSheen: '应变光泽/变薄',
      clothDamage: '衣服撕裂（绳索磨损）',
      skinDrag: '皮肤/丝袜拖拽',
      clothDamageStrength: '损伤速率',
      repairCloth: '修复服装（重置损伤）',
      demoCorset: '演示：束腰布带 + 绳索耦合',
      measureRom: '测量剩余活动范围',
      validateReport: '生成验证报告',
      raiseArm: '预设：抬起左臂',
      wristsFront: '预设：双手前伸',
      resetPose: '重置默认姿态',
      showJointHandles: '显示关节拖拽控件',
      bodyMode: '躯体来源',
      tissueTool: '鼠标交互工具',
      tissueView: '表面可视化',
      tissueRadius: '作用半径 (m)',
      tissueStiffness: '软组织弹性刚度',
      tissueDamping: '阻尼（越低越晃）',
      tissueBulge: '挤压溢出隆起',
      tissueCreep: '粘弹性残余勒痕',
      torsoBust: '体型：胸部丰满度',
      torsoWaist: '体型：腰围倍率',
      torsoHips: '体型：臀围倍率',
      torsoThigh: '体型：大腿围倍率',
      jiggleImpulse: '一键晃动测试（施加脉冲）',
      resetTissue: '重置软组织与残痕',
      gpuCompute: '启用 GPU 加速（WebGPU 计算）',
      gpuStatus: '当前 GPU 后端',
      renderCap: '渲染帧率上限（物理固定 60Hz）',
      fpsReadout: '实时帧率',
      perfReadout: '帧耗时分解',
      diagRecord: '诊断日志记录',
      diagMark: '标记当前时刻',
      pathEditorOn: '路径编辑模式',
      pathAddMode: '加点模式',
      newPath: '新建路径',
      customPath: '自定义绑法库',
      buildCustom: '添加到场景',
      decomposeCopy: '当前预设转编辑副本',
      deleteCustom: '删除所选绑法',
      exportPath: '导出所选 (.json)',
      importPath: '导入绑法 (.json)',
      pathName: '保存名称',
      saveToLibrary: '保存编辑结果到库',
      nodePart: '部位',
      nodeT: '轴向位置 t',
      nodeTheta: '环绕角 θ (°)',
      nodeLift: '抬升 lift',
      nodeTight: '收紧倍率',
      deleteNode: '删除节点',
      insertMidpoint: '段中点插点',
      addTurn: '本段加一圈',
      reverseSegment: '反转本段绕向',
      spanSlack: '跨越段松弛',
      spanTie: '注册连接带',
      spanCinch: '连接带收紧',
      pathUndo: '撤销',
      pathRedo: '重做',
    },
    tooltips: {
      pattern: '选择绳索的缠绕几何路径',
      knot: '在绳尾拼接模板绳结（仅单部位螺旋缠绕）：云雀结较弱、双半结最牢',
      part: '单部位缠绕模式下绑定的身体部位',
      turns: '沿目标部位缠绕的圈数',
      from: '沿骨骼轴向的起始比例 (0~0.9)',
      to: '沿骨骼轴向的结束比例 (0.1~1.0)',
      interference: '绳索初始半径缩减量（米），越大勒得越紧',
      crossFlip: '镜像交叉缚/龟甲缚的对角走向，翻转交叉处谁在上（仅交叉缚与龟甲缚）',
      perTurn: '逐圈设置螺旋每圈的轴向位置与松紧倍率（1=全局过盈量）；改圈数/起止后点重置。需重建绳索',
      ropeRadius: '绳索横截面半径（米）',
      tightness: '实时缩放绳索静止长度（<1 更紧，>1 更松）',
      friction: '绳索与皮肤表面的静/动摩擦系数',
      skinSoftness: '皮肤法向柔顺度，越大勒痕越深',
      showTension: '按每段绳索应变率显示蓝-绿-红张力热力图',
      showPressure: '按每段绳索对身体的接触压力显示蓝-绿-红压力热力图（红色 = 9.8 kPa 以上）',
      showJointHandles: '在 3D 人物关节上显示可拖拽控件，用鼠标直接拖动调整姿势',
      pathEditor: '手动编辑绳索路径：拖动橙色节点改走向，加点模式下点击身体落点；编辑中的绳暂停模拟',
      decomposeCopy: '把当前预设（螺旋/交叉/龟甲/真珠等单部位绑法）反解为可编辑的路径副本并存入库',
    },
    pathEditor: {
      hint: '正在编辑：{name}（已暂停模拟）\n拖动橙色节点改路径；加点模式下点击身体落点；长按节点后滚轮微调 t，Alt+滚轮调 θ',
      newPathName: '自定义路径',
      copySuffix: '副本',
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
      takatekote: '高手小手缚 (TK)',
      hishi: '龟甲缚 (Hishi)',
      mermaid: '人鱼缚 (Mermaid)',
      ebi: '海老缚（虾缚）',
    },
    knots: {
      none: '无结（仅重叠收尾）',
      lark: '云雀结 (Lark\u2019s Head)',
      hitch: '半结锁 (Half Hitch)',
      hitch2: '双半结锁 (Two Half Hitches)',
      square: '方结式收尾（反向双半结）',
      granny: '奶奶结式收尾（同向双半结）',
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
      stockings: '丝袜（紧身）',
    },
    pressureMapModes: {
      off: '关',
      peak: '峰值',
      dose: '剂量',
    },
    bodyModes: {
      vrm_soft: 'VRM 1:1 细分软组织版（推荐）',
      vrm: 'VRM 原版白模',
      procedural: '代码生成参数化人台（可调体型）',
    },
    tissueTools: {
      drag: '拖拽皮肤（拉扯+回弹）',
      poke: '按压皮肤（凹陷+溢出+残痕）',
      off: '关闭（仅旋转视角）',
    },
    tissueViews: {
      clay: '白模 + 勒痕着暗/微红',
      softness: '皮下软度/厚度热图',
      crease: '压痕(红) / 溢出隆起(青)',
    },
    renderCapModes: {
      off: '不限（跟随显示器）',
      '60': '60 FPS（省电）',
      '120': '120 FPS',
    },
    poseKeys: {
      shoulderL: '左肩外展',
      shoulderL_fwd: '左肩前屈',
      elbowL: '左肘弯曲',
      shoulderL_rot: '左肩旋转（+内旋）',
      elbowL_rot: '左前臂旋转（+旋前）',
      shoulderR: '右肩外展',
      shoulderR_fwd: '右肩前屈',
      elbowR: '右肘弯曲',
      shoulderR_rot: '右肩旋转（+内旋）',
      elbowR_rot: '右前臂旋转（+旋前）',
      hipL: '左髋屈曲',
      hipL_abd: '左髋外展（+）/内收',
      kneeL: '左膝弯曲',
      hipL_rot: '左髋旋转（+内旋）',
      hipR: '右髋屈曲',
      hipR_abd: '右髋外展（+）/内收',
      kneeR: '右膝弯曲',
      hipR_rot: '右髋旋转（+内旋）',
      spine: '脊柱前倾',
    },
    jointHandles: {
      spine: '胸部 · 拖动调整脊柱前倾',
      shoulderL: '左肘 · 只调左肩外展（蓝点）',
      shoulderL_fwd: '左肩前屈 · 只调前屈/后伸（蓝点，肘旁）',
      elbowL: '左腕 · 拖动弯曲左肘',
      shoulderR: '右肘 · 只调右肩外展（蓝点）',
      shoulderR_fwd: '右肩前屈 · 只调前屈/后伸（蓝点，肘旁）',
      elbowR: '右腕 · 拖动弯曲右肘',
      hipL: '左膝 · 只调左髋屈曲（蓝点）',
      hipL_abd: '左髋外展 · 只调外展/内收（蓝点，膝旁）',
      kneeL: '左踝 · 拖动弯曲左膝',
      hipR: '右膝 · 只调右髋屈曲（蓝点）',
      hipR_abd: '右髋外展 · 只调外展/内收（蓝点，膝旁）',
      kneeR: '右踝 · 拖动弯曲右膝',
      shoulderL_rot: '左肩旋转 · 绕上臂轴拖动（紫点）',
      shoulderR_rot: '右肩旋转 · 绕上臂轴拖动（紫点）',
      elbowL_rot: '左前臂旋转 · 绕前臂轴拖动（紫点）',
      elbowR_rot: '右前臂旋转 · 绕前臂轴拖动（紫点）',
      hipL_rot: '左髋旋转 · 绕大腿轴拖动（紫点）',
      hipR_rot: '右髋旋转 · 绕大腿轴拖动（紫点）',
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
      futomomoPreset: 'Futomomo',
      shinjuPreset: 'Shinju',
      takatekotePreset: 'Takatekote (TK)',
      hishiPreset: 'Hishi',
      mermaidPreset: 'Mermaid Tie',
      ebiPreset: 'Ebi (Shrimp)',
      hogtiePreset: 'Hogtie (Combo)',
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
    knotTitle: 'Knot Status',
    knotStates: { locked: 'Locked', 'friction-held': 'Friction-held', slipping: 'Slipping' },
    romTitle: 'Remaining Range of Motion',
    reportTitle: 'Validation Report',
    report: {
      overallOk: 'Overall: Pass',
      overallNote: 'Overall: Notes',
      overallWarn: 'Overall: Warnings',
      pressure: 'Peak pressure {peak} kPa ({band})',
      pressureGarment: 'Peak pressure {peak} kPa → skin {skin} kPa ({garment} attenuates {pct}%, {band})',
      pressureZone: 'Historical peak zone {part}: {peak} kPa (dose {dose} kPa·s)',
      pressureZoneGarment: 'Historical peak zone {part}: {peak} → skin {skin} kPa ({garment} attenuates {pct}%, skin dose {skinDose} kPa·s)',
      garmentDamage: 'Garment damage: worst {max}, damaged area {damaged}% (torn through {hole}%)',
      knotLocked: 'Knot {kind}: locked ({latched}/{locking})',
      knotFriction: 'Knot {kind}: friction-held only, max slip {slip} mm',
      knotSlipping: 'Knot {kind}: slipping, max slip {slip} mm',
      knotNone: 'No finishing knot: held by friction and binding only',
      penetration: 'Max indentation {mm} mm',
      tie: 'Connector ties: worst residual {mm} mm ({count} ties)',
      selfCollision: 'Self-collision: {a} ↔ {b} · {mm} mm',
      noRopes: 'No ropes in the scene',
      pressureBands: {
        light: 'light',
        comfort: 'comfort band',
        'above-comfort': 'above comfort',
        discomfort: 'discomfort band',
        high: 'high',
      },
    },
    romNone: 'No constraint limits movement (within 90°)',
    guiTitle: 'XPBD Tie Simulator',
    folders: {
      wrap: 'Wrap (requires rebuild)',
      cloth: 'Cloth Simulation',
      physics: 'Physics (live)',
      pose: 'Pose',
      softTissue: 'Soft Tissue Lab (Procedural Torso)',
      perTurn: 'Per-turn tuning (single-part helix only)',
      pathEdit: 'Path Editor (Custom Bindings)',
      nodeInspector: 'Selected Node',
      spanInspector: 'Selected Span (cross-part)',
    },
    labels: {
      pattern: 'Pattern',
      knot: 'Finishing Knot',
      part: 'Body Part',
      turns: 'Turns',
      from: 'Start (from)',
      to: 'End (to)',
      interference: 'Interference (m)',
      crossFlip: 'Flip crossing direction',
      turnPos: 'Turn %d position',
      turnTight: 'Turn %d tightness',
      enablePerTurn: 'Enable per-turn tuning',
      resetPerTurn: 'Reset to even spacing',
      disablePerTurn: 'Disable per-turn tuning',
      ropeRadius: 'Rope Radius (m)',
      rebuild: 'Rebuild Rope',
      addRope: 'Add Rope (Multi-Part)',
      clearRopes: 'Clear All Ropes',
      tightness: 'Tightness Scale',
      friction: 'Friction',
      skinSoftness: 'Skin Softness',
      showTension: 'Tension Heatmap',
      showPressure: 'Pressure Heatmap',
      pressureMapMode: 'Pressure Map (on body)',
      clothPreset: 'Garment',
      clothDenier: 'Stocking Denier (D)',
      clothSheen: 'Strain Sheen/Thinning',
      clothDamage: 'Garment Tearing (rope wear)',
      skinDrag: 'Skin / Stocking Drag',
      clothDamageStrength: 'Damage Rate',
      repairCloth: 'Repair Garment (reset damage)',
      demoCorset: 'Demo: Cinched Corset + Rope',
      measureRom: 'Measure Remaining ROM',
      validateReport: 'Build Validation Report',
      raiseArm: 'Demo: Raise Left Arm',
      wristsFront: 'Demo: Wrists Front',
      resetPose: 'Reset Pose',
      showJointHandles: 'Show Joint Handles',
      bodyMode: 'Body Source',
      tissueTool: 'Surface Tool',
      tissueView: 'Surface Shading',
      tissueRadius: 'Tool Radius (m)',
      tissueStiffness: 'Tissue Stiffness',
      tissueDamping: 'Tissue Damping',
      tissueBulge: 'Volume Bulge',
      tissueCreep: 'Viscoelastic Creep',
      torsoBust: 'Shape: Bust',
      torsoWaist: 'Shape: Waist',
      torsoHips: 'Shape: Hips',
      torsoThigh: 'Shape: Thighs',
      jiggleImpulse: 'Jiggle Test Impulse',
      resetTissue: 'Reset Tissue & Creases',
      gpuCompute: 'GPU Compute (WebGPU)',
      gpuStatus: 'Active GPU Backend',
      renderCap: 'Render FPS Cap (physics fixed 60Hz)',
      fpsReadout: 'Live FPS',
      perfReadout: 'Frame breakdown',
      diagRecord: 'Diagnostic log',
      diagMark: 'Mark this moment',
      pathEditorOn: 'Path Edit Mode',
      pathAddMode: 'Add-Point Mode',
      newPath: 'New Path',
      customPath: 'Custom Binding Library',
      buildCustom: 'Add to Scene',
      decomposeCopy: 'Edit a Copy of Current Preset',
      deleteCustom: 'Delete Selected Binding',
      exportPath: 'Export Selected (.json)',
      importPath: 'Import Binding (.json)',
      pathName: 'Save Name',
      saveToLibrary: 'Save Edited Path to Library',
      nodePart: 'Part',
      nodeT: 'Axial position t',
      nodeTheta: 'Wrap angle θ (°)',
      nodeLift: 'Lift',
      nodeTight: 'Tightness ×',
      deleteNode: 'Delete Node',
      insertMidpoint: 'Insert Midpoint',
      addTurn: 'Add a Turn Here',
      reverseSegment: 'Reverse Segment Winding',
      spanSlack: 'Span slack',
      spanTie: 'Register Tie',
      spanCinch: 'Tie cinch',
      pathUndo: 'Undo',
      pathRedo: 'Redo',
    },
    tooltips: {
      pattern: 'Geometric wrapping pattern around the body',
      knot: 'Template knot spliced onto the rope tail (single-part helix only): lark\u2019s head is weaker, two half hitches lock hardest',
      part: 'Target body segment for single-part patterns',
      turns: 'Number of turns along the segment',
      from: 'Normalized start position along segment (0–0.9)',
      to: 'Normalized end position along segment (0.1–1.0)',
      interference: 'Radial pre-tension offset in meters',
      crossFlip: 'Mirror the diagonals of crisscross / hishi, flipping which strand crosses on top (those two patterns only)',
      perTurn: 'Per-turn axial position and tightness multiplier for the helix (1 = global interference). Reset after changing turns or span. Requires rebuild',
      ropeRadius: 'Cross-sectional rope radius in meters',
      tightness: 'Live rest-length multiplier (<1 tighter, >1 looser)',
      friction: 'Surface friction between rope and skin',
      skinSoftness: 'Skin compliance; higher values produce deeper indentation',
      showTension: 'Color rope segments by strain (blue → green → red)',
      showPressure: 'Color rope segments by contact pressure on the body (red = 9.8 kPa and above)',
      showJointHandles: 'Show draggable 3D joint handles on the character for direct posing',
      pathEditor: 'Edit a rope path by hand: drag the orange nodes, or click the body in add-point mode. The rope being edited is paused',
      decomposeCopy: 'Decompose the current preset (single-part patterns: helix, crisscross, hishi, shinju…) into an editable path copy and save it to the library',
    },
    pathEditor: {
      hint: 'Editing: {name} (simulation paused)\nDrag the orange nodes to reshape; in add-point mode, click the body to drop a point; long-press a node, then wheel = t, Alt+wheel = θ',
      newPathName: 'Custom path',
      copySuffix: 'copy',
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
      takatekote: 'Takatekote (TK)',
      hishi: 'Hishi (Tortoiseshell)',
      mermaid: 'Mermaid Tie',
      ebi: 'Ebi (Shrimp Tie)',
    },
    knots: {
      none: 'None (overlap only)',
      lark: 'Lark\u2019s Head',
      hitch: 'Half Hitch',
      hitch2: 'Two Half Hitches',
      square: 'Square-style finish (reversed halves)',
      granny: 'Granny-style finish (same-direction halves)',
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
      stockings: 'Stockings (tight)',
    },
    pressureMapModes: {
      off: 'Off',
      peak: 'Peak',
      dose: 'Dose',
    },
    bodyModes: {
      vrm_soft: 'VRM 1:1 Subdivided Soft-Tissue (Recommended)',
      vrm: 'VRM Original Base Mesh',
      procedural: 'Procedural Parametric Mannequin',
    },
    tissueTools: {
      drag: 'Drag Skin (Shear + Bounce)',
      poke: 'Poke Skin (Indent + Bulge + Creep)',
      off: 'Off (Orbit Only)',
    },
    tissueViews: {
      clay: 'Clay + Crease AO / Tint',
      softness: 'Subcutaneous Softness Map',
      crease: 'Compression (Red) / Bulge (Cyan)',
    },
    renderCapModes: {
      off: 'Unlimited (display rate)',
      '60': '60 FPS (power saving)',
      '120': '120 FPS',
    },
    poseKeys: {
      shoulderL: 'L Shoulder Abduct',
      shoulderL_fwd: 'L Shoulder Forward',
      elbowL: 'L Elbow Bend',
      shoulderL_rot: 'L Shoulder Rotation (+internal)',
      elbowL_rot: 'L Forearm Rotation (+pronation)',
      shoulderR: 'R Shoulder Abduct',
      shoulderR_fwd: 'R Shoulder Forward',
      elbowR: 'R Elbow Bend',
      shoulderR_rot: 'R Shoulder Rotation (+internal)',
      elbowR_rot: 'R Forearm Rotation (+pronation)',
      hipL: 'L Hip Flex',
      hipL_abd: 'L Hip Abduct (+)/Adduct',
      kneeL: 'L Knee Bend',
      hipL_rot: 'L Hip Rotation (+internal)',
      hipR: 'R Hip Flex',
      hipR_abd: 'R Hip Abduct (+)/Adduct',
      kneeR: 'R Knee Bend',
      hipR_rot: 'R Hip Rotation (+internal)',
      spine: 'Spine Bend',
    },
    jointHandles: {
      spine: 'Chest · Drag to bend spine',
      shoulderL: 'L Elbow · L shoulder abduction only (blue)',
      shoulderL_fwd: 'L Shoulder Flexion only (blue, beside elbow)',
      elbowL: 'L Wrist · Drag to bend L elbow',
      shoulderR: 'R Elbow · R shoulder abduction only (blue)',
      shoulderR_fwd: 'R Shoulder Flexion only (blue, beside elbow)',
      elbowR: 'R Wrist · Drag to bend R elbow',
      hipL: 'L Knee · L hip flexion only (blue)',
      hipL_abd: 'L Hip Abduction only (blue, beside knee)',
      kneeL: 'L Ankle · Drag to bend L knee',
      hipR: 'R Knee · R hip flexion only (blue)',
      hipR_abd: 'R Hip Abduction only (blue, beside knee)',
      kneeR: 'R Ankle · Drag to bend R knee',
      shoulderL_rot: 'L Shoulder Rotation · Drag around the upper arm (violet)',
      shoulderR_rot: 'R Shoulder Rotation · Drag around the upper arm (violet)',
      elbowL_rot: 'L Forearm Rotation · Drag around the forearm (violet)',
      elbowR_rot: 'R Forearm Rotation · Drag around the forearm (violet)',
      hipL_rot: 'L Hip Rotation · Drag around the thigh (violet)',
      hipR_rot: 'R Hip Rotation · Drag around the thigh (violet)',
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
