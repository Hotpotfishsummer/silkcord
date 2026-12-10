# Kinetiq Engine — Jiggle Bones 参考分析

来源：https://doc.thirdrez.com/docs/kinetiq-engine/physics/jiggle-bones
（Thirdrez 的浏览器动画工具 Kinetiq，Jiggle Bones 为 Builder Pro 功能，
v1.1 起可 Bake to Timeline，v1.9 修复 Second Life `.anim` 导出。）
2026-12-10 由 potfish 指定查阅，整理对 silkcord 有用的部分。

## 它是什么

骨骼链次级运动（secondary motion）：每根 jiggle 骨在世界空间放一个
Verlet 粒子（骨尖位置），父子粒子间刚度约束 + 惯性（位置差）+ 重力 +
阻尼，迭代求解后把粒子位置写回骨骼旋转。覆盖裙摆、头发、披风、
配饰，以及 Breasts / Butt / Belly 等「volume bones」预设。调好后可
烘焙成普通关键帧导出（FBX / GLB / BVH / .anim），这是它与我们的
根本差异：它是**动画生产工具**，我们是**交互式可行性验证**，烘焙
导出对我们无直接用途。

## 可借鉴的参数与 UX 模式

- **预设包（preset bundles）**：Hair / Breasts / Butt / Tail / Cape /
  Skirt 六个一键预设 + Custom；每组四个滑杆 Stiffness / Gravity /
  Air Drag / Blend。对应我们的 `stockingFabric(denier)` 单参数预设
  思路——将来做头发/裙摆/配饰链时，预设包 + 四滑杆是现成的面板形态。
- **Blend（物理↔动画混合比）**：0 = 纯动画，1 = 纯物理。我们软组织
  的 calmPose 混合、绑锚权重是同类机制；若将来给 VRM 的 J_Sec_*
  次级骨（Bust 等）加链式物理，Blend 是控制「物理味浓度」的标准旋钮。
- **Max Stretch**：链最大伸长限，防橡皮筋伪影。对应我们软组织的
  `maxDisp` 位移钳制、布料的 anchorRelease（1.8× 拉伸释放）——同一
  设计模式在三个系统里出现，说明它是必需件而非可选优化。
- **材质调参表**（文档给的经验值）：重布（长外套）= 低刚度 + 高阻尼
  + 高重力；轻布（丝、头发）= 高刚度 + 低重力；金属配饰 = 高刚度 +
  低阻尼 + 高重力。裙摆链示例：Stiffness 0.3、Damping 0.4（约 1 秒
  衰减）。将来加裙摆/头发链时可作初始值。
- **迭代次数作性能旋钮**：文档明确说 CPU 侧 TS 模拟、30+ 骨会压
  低端设备，降迭代数或预览时禁用部分链。我们的子步数/目标帧率
  自动降级是同一思路；若加骨骼链，应同样暴露迭代数并纳入降级策略。

## 它的已知局限 = 我们的既有优势（定位参照）

- **无碰撞**：链不与身体或其他链碰撞，裙摆会穿腿；他们把
  cannon-es / Rapier 集成列为路线图（估 8–15 小时）。silkcord 的
  布料/绳索/软组织已有 BVH 网格碰撞，这是我们相对同类浏览器工具
  的实质差异点，验证报告的说服力正来自于此。
- **无身体曲线约束**：刚度只对链自身静止形状，不贴合身体曲面
  （头发不沿后脑走）。我们的 bind anchors + calmPose 本质就是
  「身体曲面约束」，服装层已实现。
- **表面 vs 骨骼**：它对 Breasts/Butt/Belly 用 volume bone 平移
  模拟晃动；我们是 22.7k 顶点表面 XPBD（厚度/柔软度分区、隆起、
  蠕变、绳索压痕），细粒度高一个量级。骨骼链方案的价值在**头发/
  裙摆/配饰**这类我们尚未覆盖的附属物，而非替代软组织。

## 对 silkcord 的具体落点（按优先级）

1. 若服装层扩展到裙摆/头发：Verlet 骨骼链 + 预设包 + Max Stretch，
   碰撞复用现有 BVH（补上他们缺的那块）。
2. 面板参数形态：预设 chip + Stiffness/Gravity/Air Drag/Blend
   四滑杆，可与现有 denier 预设并列。
3. 不采用：烘焙导出（与交互验证定位无关）；无碰撞的纯链模拟
   （与我们的碰撞核心冲突）。
