# 外部资源索引（带批注）

2026-12-09 整理。来源：一份通用 AI 推荐清单经逐项核对后的有用子集，加上
silkcord 前几轮调研已验证的项目。每条注明「对我们有什么用 / 对应哪个模块」，
已评估不采用的集中在文末，避免重复评估。

## 一、绳艺知识与安全（价值最高，直接喂验证层）

### Animated Knots by Grog — https://www.animatedknots.com/
- 逐帧动画拆解数百种绳结，含方结（Square Knot)、8 字结、双半结、套索结等，
  每结有明确的穿绕顺序与收尾方式。
- **对我们**：`src/sim/knots.ts` 模板编结数据的第一来源。待办的方结/外科结
  （granny）模板与 reef-vs-granny 验收测试，按它的步骤定交叉次序与手性。

### TheDuchy — https://theduchy.com
- 2000 年至今的绳艺教学站，200+ 图文/视频教程：单柱缚、双柱缚、蛙缚、
  胸缚、龟甲缚（Hishi Karada）等，结构讲解与安全提示并重，部分免费。
- **对我们**:`src/sim/patterns.ts` 绑法结构的对照校准（圈数、茎干走向、
  收尾位置）；其安全条目可交叉核对我们的姿势与收紧默认值。

### Shibari Study — https://shibaristudy.com
- 订阅制系统课程（1200+ 教程），含悬吊力学与神经压迫安全课。
- **对我们**：悬吊暂不在范围内；其神经安全内容是**风险区图谱**的资料来源
  之一（见下条）。只取安全/力学部分即可，不必整体订阅。

### r/shibari Wiki — https://www.reddit.com/r/shibari/wiki/index
- 社区整理的免费入门与安全资料，含神经安全图解（nerve diagrams）。
- **对我们**：风险区图谱的解剖输入 — 桡神经（上臂外侧螺旋沟）、腓总神经
  （腓骨头）、尺神经（肘内侧）等易压迫点位，需要映射到身体 UV/部位坐标，
  与压力分级（`src/sim/pressure.ts`）合成「部位 × 压力 × 时长」的风险输出。
  这是验证报告从服装压力文献外推升级到绳艺专门数据的关键一步。

## 二、开发参考（已验证，按需查）

### GarmentCode — https://github.com/maria-korosteleva/GarmentCode
- 参数化服装版型 DSL + 数据集。做衣服层版型来源的第一参考。
  详见 `filament/CLOTHING-NOTES.md` 的预设制思路。

### PositionBasedDynamics — https://github.com/InteractiveComputerGraphics/PositionBasedDynamics
- PBD/XPBD 规范实现（C++/pyPBD, MIT）：布料、Cosserat 杆、SDF 碰撞、
  长程附着（LRA）。我们手写约束遇到疑难时对照它的公式与参数。

### MuJoCo — https://github.com/google-deepmind/mujoco
- `src/sim/ties.ts` 的连接带语义（单边最大距离 tendon）即源于此；
  查 tendon/equality 文档比查二手文章可靠。

### three-mesh-bvh — https://github.com/gkjohnson/three-mesh-bvh
- 我们的碰撞核心依赖（v0.10.0 在用）。BVH refit / closestPointToPoint
  的行为边界以它的 issue 区为准。

### Newton — https://developer.nvidia.com/blog/newton-adds-contact-rich-manipulation-and-locomotion-capabilities-for-industrial-robotics
- Warp GPU 物理（XPBD/VBD 多求解器）。若将来走 WebGPU 路线时的架构参考，
  现在只登记，不投入。

### Filament（织物实验室）— https://play.liyue.io/filament/
- 同目录 `filament/` 下有完整静态分析与原始快照：贴身衣服手感与材质
  表达的产品级参照。

### Starlight Stage（星幕）— http://starlight-stage-75a.pages.dev/
- 同目录 `starlight-stage/` 下有完整分析与原始快照（bundle/贴图/
  模型/音效）：可撕丝袜/裙的布料交互舞台，denier 驱动的材质系统
  与 AI 造型师。参考-only，不分发；其 denier 参数形态已影响我们
  的 stockingFabric 预设。

### behnamazimi/knots — https://github.com/behnamazimi/knots
- 浏览器绳结先例（MIT，TS/three.js，位置式 Cosserat + guide-pin
  KnotDefs）：在 worker 里烘焙系结过程再回放。
- **对我们**：证明「活载荷浏览器绳结」此前无人做成——我们的模板结
  + 摩擦闩锁是新颖点也是风险点；其 KnotDef 数据形态可对照
  knots.ts 的模板作者化。

### Kinetiq Jiggle Bones — https://doc.thirdrez.com/docs/kinetiq-engine/physics/jiggle-bones
- 浏览器动画工具的骨骼链 Verlet 次级运动（裙摆/头发/配饰 + Breasts/
  Butt/Belly volume bones），可烘焙关键帧导出。详见同目录
  `kinetiq/ANALYSIS.md`。
- **对我们**：预设包 + Stiffness/Gravity/Air Drag/Blend 四滑杆的面板
  形态、Max Stretch 防橡皮筋、材质调参经验值——将来服装层扩展到
  裙摆/头发链时的直接参照。它无碰撞、无身体曲线约束，正是我们
  BVH 碰撞 + bind anchors 已覆盖的差异点；烘焙导出不采用。

### tinyNeDO — https://github.com/wrong-nebula/tinyNeDO
- WebGPU 神经物理求解器（26.8 KB FP16 权重、3 层多重网格 V-cycle
  学习型优化器；布料/四面体软体/Cosserat 杆/ABD 刚体，Apache-2.0，
  2026-12-07 新仓库）。详见同目录 `tinynedo/ANALYSIS.md`。
- **对我们**：只借架构不换求解器——零读回 GPU 耦合（对照我们 GPU
  组织读回滞后致布料崩坏）、GPU Mesh-to-SDF 烘焙（`bodySdf.ts` 的
  升级路径）、Planar-DAT 自接触（绳-绳碰撞参照）。学习型黑箱与
  可行性验证的压力可测量性冲突，明确不采用其求解器本体。

### blender-clothing skill — https://claudecode.directory/skills/el4cteo/blender-skills/blender-clothing
- Blender 游戏服装制作技能（提取+外扩、权重转移、隐藏身体面、
  垂放、morph 同步、穿模检查）。详见同目录
  `blender-clothing/ANALYSIS.md`。
- **对我们**：ease/厚度经验值校准宽松服装起点；法线射线 poke check
  可补 z-buffer 覆盖探针的背向盲区；隐藏被覆盖皮肤登记为可选
  渲染模式（默认不开，压力可视化需要完整皮肤）。

### FORCE (force-gpu) — https://github.com/rock-biter/force
- WebGPU-first 物理引擎（刚体/粒子/绳/布/软体统一粒子系统，MIT，
  v0.2.1 早期）。详见同目录 `force-gpu/ANALYSIS.md`。
- **对我们**：架构参照——与渲染器共享同一 GPU device 零拷贝
  （对照我们 WebGPU 组织 + WebGL 渲染 + CPU 布料靠读回同步的
  滞后来源）、粒子空间排序、prepare/add/remove 槽位复用、
  tie() 跨体弹簧。无网格碰撞无测量输出，不引入依赖。

### Knots Made Easy — https://knots-made-easy.pages.dev/
- 模拟绳索逐步自系 10 种结的教学站（拉点编排 + 物理跟随）。
  详见同目录 `knots-made-easy/ANALYSIS.md`。
- **对我们**：编排式系结方法论；方结 6 步、丁香结 7 步的拆解
  与 Animated Knots 交叉核对我们待定的方结/外科结模板手性。

### 04-tangle — https://github.com/acher249/codevember-2026/tree/main/04-tangle
- PBD 绳团作品：7 绳 × 320 粒子真自碰撞（32,768 桶空间哈希、
  格径=绳直径）、Rapier 珠双向耦合、平行传输管蒙皮、弧长
  编织纹理 shader。详见同目录 `tangle/ANALYSIS.md`。
- **对我们**：绳-绳/绳-自碰撞（已知缺口）的第一实现参照，
  参数现成；平行传输标架与编织 shader 为绳渲染可借项。

### DLO 参数辨识 — https://arxiv.org/abs/2612.14008v1
- Cosserat 杆沿弧长变化的刚度/质量剖面辨识（虚拟场 + 线性最小
  二乘；形状预测误差 ~1% 绳长）。详见同目录
  `dlo-identification/ANALYSIS.md`。
- **对我们**：绳材预设应含剖面化刚度与静止曲率（绳记忆）的
  学术依据；~1% 是将来用真绳观测校准参数时的精度目标。方法
  本身不移植。

### 绳结模拟报道（80 Level）— https://80.lv/articles/exploring-rope-physics-knot-tying-simulation-in-3d
- 工程师 J 在 UE5/Blender 做 Shibari sim 的绳结模拟：粗实心杆段
  链 + 摩擦成结 + 隐藏约束锁滑。详见同目录
  `rope-knot-sim-80lv/ANALYSIS.md`。
- **对我们**：公开可见的最接近同类项目，架构与我们独立收敛
  （杆段厚度↔2R pair 约束、隐藏锁↔stick latch）；印证模板+
  闩锁路线。附带指针：Naughty Dog GDC 2021 绳索技术、ZOZO's
  Contact Solver（无穿透接触）。

### Knot Jam — https://knotjam.com
- 浏览器实时 3D 绳结物理（定向 Cosserat 杆 XPBD，Rust/WASM +
  WebGPU 编织渲染 + 社区结库，闭源）。详见同目录
  `knot-jam/ANALYSIS.md`。
- **对我们**：接触变形渲染（压力→绳截面压扁）、摩擦热启动、
  拖动自适应子步、应变视图、可分享链接。其涌现摩擦锁定靠
  材料标架+WASM，与我们模板闩锁互为路线对照；SAB worker
  并行受 GitHub Pages 无响应头所限，登记为托管约束。

### Vidarchan stockings — https://vidar.games/posts/vidarchan-stockings/
- Unity URP 丝袜捏拉撕裂（方法学自 Filament，撕裂规则学自
  Sakura Rabbit《A Thread of Silk》），另有 three.js 可玩版
  https://vidar.games/play/snag-studio/ 。详见同目录
  `vidar-stockings/ANALYSIS.md`。
- **对我们**：UV 损伤贴图三通道（剩余纱/开口/聚集纱）+ 逐通道
  min 合并、抽丝梯 12–22 lane、撕裂生长/合并规则、开口内皮肤
  隆起 2.6mm + 纱下光衰减 36%、20D 拖距极限 15.4cm 标定。
  逐顶点损伤场画不出梯（分辨率差两数量级），二期叠贴图层。

## 三、人体模型与动作（中期储备）

### MakeHuman / MPFB — http://www.makehumancommunity.org
- 参数化人体生成（开源）。将来验证「不同体型 × 同一绑法」时用它批量
  生成身体，替代目前单个 VRM 的泛化不足。

### SMPL / SMPL-X — https://smpl-x.is.tue.mpg.de
- 学界标准参数化人体。**注意许可**：研究免费、商用需授权，不是 OSI
  开源。只作数据/姿态分布参考，不直接进产品。

### Mixamo — https://www.mixamo.com
- 自动绑骨 + 动作库。将来做动态验证（姿势转换、挣扎）时取动作片段
  驱动身体，替代手编 slew 曲线。

### Blender — https://www.blender.org
- 离线工具：布料/软体模拟 + Shrinkwrap。用途是离线编绳结模板与衣服
  版型、做对照渲染，不进运行时。

## 四、已评估不采用（附理由，勿重复评估）

| 资源 | 结论 |
|---|---|
| Ammo.js / Bullet SoftBody | 绳索软体不稳定且慢，勒紧验证不如自研 XPBD |
| Verlet-js | 玩具级，主要 2D，规模与功能远低于现有求解器 |
| Rapier（作主求解器） | 仅刚体关节，无绳/布求解；现只用于 placeholder 与验证脚本 |
| PoseMy.Art / JustSketchMe / MagicPoser | 绘画摆姿工具，与本应用功能重叠，仅可作 UI 参考 |
| Three.js 官方 cloth 示例 | Verlet 基线示例，我们的布料已远超其规模 |
