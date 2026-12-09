# 从 Filament 借鉴：silkcord 贴身衣服层设计笔记

来源：同目录 `ANALYSIS.md`（对 play.liyue.io/filament 的静态分析，2026-12-09）。
本文只记可落到 silkcord 现有代码（`src/sim/cloth.ts`、`src/sim/coupling.ts`、
`src/sim/rope.ts`、VRM 身体）的设计决策与参数，供实现贴身衣服时直接引用。

## 1. 统一材质参数（预设制）

Filament 全局材质只有 `{color, skirt, denier, elastic}`，denier 同时进物理与
shader（覆盖率 `.86+.006*denier`、密度 `.246+.0060*denier`）。

silkcord 对应做法：衣服预设 = 一个对象打包
`{ stretchCompliance, bendCompliance, friction(对皮肤/对绳), thickness, shader 参数 }`，
预设命名用面料语义（如「棉 T」「丝袜 20D/80D」「紧身衣」），面板只选预设，
高级参数折叠。避免用户面对五个互相耦合的滑杆。

## 2. 预平衡 calmPose（静止保形）

Filament 裙子加载时先在重力下预垂放，把平衡形存为 calmPose，安静期按平滑
权重把 pos/prev 混回平衡形。效果：静止不飘、不抖，算力省。

silkcord 对应做法：衣服穿上/绑法生成后跑一段无头预垂放，缓存平衡位形；
每帧在绳索/姿势无变化且残差小时，向平衡形做小权重回拉（注意 prev 同步混合
以保留速度）。与姿势侧的 feasible-target 投影是同一思想在布料侧的对应物，
可共用「静止判定」信号（awake 计数）。

## 3. 抓取在约束迭代内求解

Filament 的 pinch pin（射线拾三角形 + 重心坐标）在每次约束迭代内部施加，
所以拖布跟手、不橡皮筋。silkcord 若加布料/绳索直接抓取工具，pin 必须进
XPBD 迭代循环（每子步每迭代），不能迭代后补一脚。

## 4. UV 累积贴图 = 风险区图谱

Filament 每条腿一张 1024×1536 Canvas2D 作 integrity 贴图（R 完好 / G 撕裂唇 /
B 磨损），损伤是 UV 空间持久累积状态。

silkcord 对应做法（第一轮调研遗留的「风险区图谱」）：在身体/衣服 UV 空间维护
一张累积贴图，每帧把接触粒子的压力按 UV 坐标 splat 进去，存历史峰值与
超时累积（压力×时长）；验证报告与热力图读它。这张图同时可作衣服磨损/
绳痕的渲染输入。一张图，三个用途。

## 5. 渲染/模拟网格解耦

Filament 渲染网格顶点按 4 权重绑定低模模拟节点位移（类蒙皮），模拟网格
（裙子约 18 扇区×19 行的环）远粗于渲染网格。

silkcord 对应做法：贴身衣服模拟网格按身体部位取中等密度即可，渲染用 VRM
服装原网格 + 位移绑定；不要为了视觉密度把 XPBD 粒子数拉爆。法线接缝要做
闭合处理（它的 closeNormalSeam），否则 UV 接缝处会出现光照裂缝。

## 6. 解析碰撞体的适用边界

Filament 身体碰撞是解析 hull（半径=角度/高度函数）+ 衬垫，比 BVH 便宜一个
量级，但前提是姿势基本固定。silkcord 关节要动，衣服层仍走 BVH/胶囊；
仅躯干这类近刚性部位可考虑局部解析近似。不要整体照搬。

## 7. 求解器路线确认

Filament 用经典 Verlet + PBD stiffness 式松弛（3 迭代、交替遍历消接缝偏置），
靠预平衡 + 专用约束（褶裥角度排序防互穿）换稳定。silkcord 已是 XPBD，无需
换路线；可借鉴的是「专用约束」思路：贴身衣服的典型失效（袖口滑脱、领口翻折）
优先用一条针对性约束解决，而不是全局加迭代。
