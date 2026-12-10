# tinyNeDO 参考分析

来源：https://github.com/wrong-nebula/tinyNeDO（Apache-2.0，2026-12-07
创建，查阅时 326 stars / 32 commits——非常新，宣称需打折看）。
2026-12-10 由 potfish 指定查阅。

## 它是什么

NeDO（Neural Deformable Optimizer）的微型变体：一个**学习型求解器**，
26.8 KB FP16 权重、3 层多重网格 V-cycle 神经网络，替代传统迭代
约束求解，100% GPU 运行（WebGPU / Vulkan / Metal / CUDA / Unity /
Godot / UE5 单源 shader）。覆盖布料（各向异性 Silk/Linen/Denim 编织
+ 风）、Neo-Hookean 四面体软体、Cosserat 弹性杆（头发）、ABD 刚体、
撕裂与弹塑性、VT+EE Planar-DAT 自接触、拖入 .glb/.obj 在 GPU 上
烘焙 64³ SDF 碰撞体。Three.js 有 drop-in 包（`tinynedo-three`，
零读回 GPU-to-GPU blit 进 TSL StorageBufferAttribute）。演示场景
0.6k–2.2k 顶点宣称 60 FPS。

## 与 silkcord 的关系：架构可借，求解器不可换

**不可换的原因（定位冲突）**：silkcord 是可行性验证工具，输出是
压力/张力/滑移等可测量量，XPBD 的 lambda 直接给出约束力。学习型
求解器是黑箱优化器，收敛残差代替精确约束，压力读数无物理来源——
换了它验证报告就失去依据。且其基准硬件是 T4 / M1 / RTX 4090 /
Intel Lunar Lake Xe2，演示帧率的测试机未注明；potfish 的 Intel
核显上表现未知。仓库仅 3 天大，权重泛化到「绳索勒紧软组织」这类
训练分布外场景的风险无法评估。

**可借鉴的架构与部件**：

1. **零读回（zero-readback）设计**：他们的刚体-变形体耦合与 Three.js
   集成全程 GPU 内完成，不把位置读回 CPU。这正是我们当前痛点的
   对照面——GPU 软组织异步读回 + BVH 节流重拟合导致移动时布料
   崩坏（2026-12-10 实测）。长期方向：布料/绳索接触若也上 GPU，
   或渲染直接消费 GPU buffer，可消除读回滞后这一整类问题；短期
   至少证明「读回滞后」是架构选择而非必然。
2. **GPU Mesh-to-SDF 烘焙**（`shaders/mesh_to_sdf.wgsl`，64³
   rgba16float，O(1) 三线性查询）：我们有未接入主线的
   `src/collision/bodySdf.ts`。若将来碰撞查询成为瓶颈（布料每顶点
   BVH 查询），SDF 纹理是现成的升级路径，且可在姿态变化时 GPU
   重烘焙。
3. **Planar-DAT 接触**（VT+EE 无锁自接触）：布料自碰撞/绳-绳碰撞
   是我们的已知缺口；他们的无锁平面 DAT 方案值得在做绳-绳碰撞
   时对照（注意其接触是为视觉无穿透设计，无摩擦力读数）。
4. **各向异性编织预设**（Silk/Linen/Denim + 风、刚度实时调）：
   与 denier 预设、Kinetiq 预设包同一产品模式，可作服装材质
   预设的命名与参数参照。
5. **Cosserat 杆 WGSL**（`rod_grad.wgsl`）：若绳索将来上 GPU，
   杆的梯度/约束在 WGSL 里的组织方式可参考（我们的绳是 CPU
   XPBD + bind anchors，语义不同，只借实现形态）。

## 结论

登记为**架构参照**，不引入依赖。若将来做 GPU 布料/绳索或 SDF
碰撞升级，先读其 `shaders/` 与 `engine.js` 的 pass 组织；求解器
本体与验证定位冲突，明确不采用。
