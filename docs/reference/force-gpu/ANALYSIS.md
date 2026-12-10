# FORCE (force-gpu) 参考分析

来源：https://github.com/rock-biter/force（MIT，v0.2.1，2026-11
创建，早期开发、API 明示会变）。2026-12-10 由 potfish 指定查阅。

## 它是什么

WebGPU-first 的浏览器物理引擎（TypeScript，npm 包 `force-gpu`）：
刚体（盒/球/胶囊）、粒子、绳索、布料、自定义软体（粒子+弹簧）、
运动学「手」拖布料过障碍堆。统一粒子系统，全部在 GPU 上求解。

## 对 silkcord 有用的架构点

- **与渲染器共享同一 GPU device**：文档明确警告——两个 device
  之间 buffer 不能共享，每帧位置就得经 CPU 中转；渲染直接读
  `world.particles.buffer` 零拷贝。这与 tinyNeDO 的零读回是同一
  结论，且是今晚我们 GPU 组织读回滞后（移动时布料崩坏）的直接
  对照：我们的组织在 WebGPU、渲染在 WebGL2、布料/绳索在 CPU，
  三处状态靠读回同步，滞后由此而生。长期若迁移，渲染与模拟
  必须同 device（WebGPU 渲染）才有零拷贝。
- **粒子按空间位置排序存储**，registerBuffer 给出逻辑粒子到
  存储行的映射——空间哈希排序即碰撞加速结构，与 tangle 的
  空间哈希自碰撞同族。
- **prepare/add/remove 槽位复用**：动态增删刚体不重分配 buffer，
  提前 `prepare` 预留容量。我们的绳索增删走 CPU 对象重建；
  GPU 化后需要同样的容量管理。
- **tie() 跨体弹簧**：绳端系到布角是一等 API。对应我们的
  ties/connector 语义（单边最大距离带），可对照其约束实现。
- **胶囊刚体**：与我们的身体部位胶囊同形，但他们是动力学刚体，
  我们是运动学部位 + 表面软组织，语义不同。

## 不采用 / 差距

- 无蒙皮网格碰撞（只有解析形状 + 粒子），我们的 BVH 网格碰撞
  是其没有的；无压力/张力测量输出，与验证定位不合；v0.2.1
  API 不稳定。结论：**架构参照**（同 device 零拷贝、粒子排序、
  槽位复用），不引入依赖。与 tinyNeDO 条目互为印证：GPU 物理
  的正确形态是模拟与渲染同 device、全程不读回。
