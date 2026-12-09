# Filament（play.liyue.io/filament）静态分析

> 参考资料：原站 https://play.liyue.io/filament/ ，作者 @liyue_ai。
> 2026-12-09 下载其公开页面做静态分析。原始单文件快照及拆分源码在
> 同目录 `raw/` 下，仅作内部参考、不对外分发（仓库后续转 private）。
> 对 silkcord 贴身衣服层的落地笔记见同目录 `CLOTHING-NOTES.md`。

整站只有一个 `index.html`（1,633,693 字节），零外部资源引用
（x.com/liyue_ai 链接除外）。托管：Cloudflare（`Server: cloudflare`、
`CF-Cache-Status: HIT`，边缘缓存直出；script4 是 CF 注入的挑战脚本，非作者代码）。

## 文件构成（已拆分在本目录）

| 文件 | 大小 | 内容 |
|---|---|---|
| script0.js | 688 KB | Three.js **r174** 完整内联（MIT 头） |
| script1.js | 6.6 KB | 前置脚本：游戏/样布/光照覆盖 pass 共享的噪声与覆盖率数据 |
| script2.js | 556 KB | 应用本体：程序化人体、两套布料求解、4 个 ShaderMaterial、UI、音频调度 |
| script3.js | 355 KB | 内嵌 base64 录音：每段 3 个 mono 24 kHz take，首次交互后 WebAudio 解码 |
| style0.css | 12 KB | 全部样式，手写 UI（**无 React/Vue**，#root 只是普通挂载点） |
| 内嵌图片 | ~330 KB | 2 PNG + 1 JPEG（纱线/皮肤纹理类） |

构建方式推断：源码本身即交付物形态（可读标识符、注释完整），Three.js 以整库
内联方式 vendored，疑似单文件打包（single-file 风格）或手工拼装。无框架、无打包
哈希、无 sourcemap。

## 人体模型：完全程序化

- 截面轮廓放样：`torsoSections/torsoSlopes` → `mergedPelvis`、`legColumns`，
  命名直白（seat/cheek/groove/sacrum/belly/iliac/navelHeight）。无外部模型文件。
- 碰撞不用网格：解析式 `dressHull.sample(x, y, ...)`（半径是角度/高度的函数）
  + `seamThickness`、`waistFit(y)` 衬垫修正。快，但只适用于它这种姿势基本固定的
  下半身。

## 布料求解（两套独立系统）

### 裙子 `drape`（script2 line 1663 起）

- 网格：环形闭合包裹网格，列数 = 褶裥地标数 × 18 扇区，19 行（M=18），
  节点索引 `(i+N)%N` 跨背缝闭环。
- 积分：Verlet（pos/prev），逐粒子 `mobility`（类逆质量，按面元面积比钳制
  0.55–1.32 × 行风压响应）；外力含重力、风（逐列 airSpeed/flowDelay/exposure）。
- 约束：PBD 距离松弛 **3 次迭代**，交替正/反遍历消除接缝偏置；每条 link 独立
  stiffness：横向结构 .86、纵向 .95、剪切 .38、跳一弯曲 .21/.35、
  跨整褶"褶裥记忆" .042。
- 抓取：射线拾三角形 + 重心坐标 → pinch pins，**在每次约束迭代内**施加。
- 碰撞：每粒子每迭代 `collide(pos, i, .021+clearance)`（21mm 基础衬垫 + 褶深间隙）。
- calmPose：加载时先在重力下预垂放出平衡形；安静期（awake<.24）把 pos/prev
  按平滑权重混回平衡形 — 用"记忆回弹"代替持续求解保形。
- 褶裥防翻：1D 角度排序约束（hemAngles 周向单调，6 趟）防相邻褶面互穿。
- 渲染解耦：渲染网格顶点按 **4 权重**绑定模拟节点位移（类蒙皮），法线重算后
  做接缝法线闭合（closeNormalSeam）。

### 丝袜（每条腿一套）

- 两张 UV 图表缝合成针织管：重合角点 = 同一物理针脚（riseStitches 按位置去重）。
- 每腿独立 cloth + skin 网格 + 材质 uniforms + 损伤 mask；抓取时皮肤也变形
  （updateContactSkin / updateMeshStrain，应变回写网格）。

## 材质与损伤（Shader 层）

- 全局材质状态极简：`fabric = {color, skirt, denier: 20, elastic: 65}`。
- denier 是真 uniform：覆盖率 `thread*(.86+.006*denier)`、袜密度
  `.246+.0060*denier`、拉伸留纤 `fiberRetention = 1/(1+2.65*extension)` —
  应变（elongation varying）→ 变薄/透光全在 GLSL 里算。
- 损伤：每腿一张 1024×1536 的 2D canvas 作 `integrity` CanvasTexture，
  shader 通道语义 r=完好度、g=撕裂唇（由开口邻域导出）、b=抽丝磨损；
  撕裂往 canvas 上绘制，`holes[]` 记录破洞列表。损伤是 UV 空间的持久状态。

## 驱动与音频

- 固定步长累加器（accumulator + step），帧率不拉长风周期（windEpoch/windTime）。
- 音频：录音采样回放（非纯合成），织物声参数（拖速/张力）调制播放；
  另有背景音乐开关、触觉反馈开关。

## 对 silkcord 的可借鉴点（分析结论）

1. **预平衡 calmPose**：绑法/服装生成后先无头预垂放得到平衡形并存下来，
   静止时混回 — 比持续全求解便宜，且天然抗"静止抖动"（与我们的 feasible-target
   思路互补）。
2. **抓取在约束迭代内求解**：pin 跟手的关键；silkcord 若加布料/绳索抓取应照此。
3. **损伤 canvas 贴图**：UV 空间持久累积 — 正是风险区图谱（历史峰值压力图）
   的现成实现路径。
4. **渲染/模拟网格解耦**（4 权重位移绑定）：高模渲染 + 低模求解，silkcord 目前
   同网格，衣服层可考虑。
5. **解析 hull 碰撞**在固定姿势场景比 BVH 便宜一个量级 — 但它的代价是姿势
   基本不可动；silkcord 的活动关节场景仍需 BVH，此项只可局部借用（如躯干）。
6. 求解器本体是经典 Verlet+PBD stiffness 式（非 XPBD），靠预垂放 + 专用约束
   （褶裥排序、记忆回弹）换稳定与手感 — 印证了"专用约束 > 通用求解器精度"
   的产品路线。
