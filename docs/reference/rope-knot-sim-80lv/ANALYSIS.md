# 绳结模拟（80 Level 报道）参考分析

来源：https://80.lv/articles/exploring-rope-physics-knot-tying-simulation-in-3d
（2026-12-09，报道软件工程师 J 用 UE5 + Blender 做绳结模拟的四周
进展；其目标明确是 Shibari sim，细节在原 Reddit 帖。）
2026-12-11 由 potfish 指定查阅。

## 报道要点

- 游戏引擎的常规绳索只是弹性点链：会拉伸、会自穿透，**不可能
  保持绳结**；结理论论文很多，但没有开源可用的实现。
- 他的解法：把链做成**刚性、实心、粗的杆段**串联，才能算出
  推挤（pushback）与摩擦。
- 关键句：「新颖之处在用摩擦形成结本身，但让摩擦在后续结中
  持续维持极其复杂，所以用**隐藏约束锁住**、阻止滑移。」
- 对照 Naughty Dog GDC 2021 绳索技术（Uncharted 4 / TLOU2）：
  解决绷紧绳绕碰撞体的问题，但弹性点链无自摩擦、成不了结，
  需要外部几何。
- 提及 ZOZO's Contact Solver：开源 Blender 物理引擎，布/软体/
  杆/刚体/沙的无穿透接触模拟。

## 与 silkcord 的对照（独立收敛）

这是目前公开可见的、与我们目标最接近的同类项目（Shibari sim +
真绳结），且其架构与我们独立收敛到同一形态：

| 他的做法 | silkcord 对应 |
|---|---|
| 粗实心杆段链（有厚度才有推挤/摩擦） | XPBD 粒子链 + 绳半径接触（pair 约束两边 AT 2R） |
| 摩擦形成结 | 结芯 pair 约束 + Coulomb 摩擦（knotFriction） |
| 隐藏约束锁住防滑 | stick latch（按 μ·Σφ 锁定角定价的闩锁预算） |
| 四周仍 janky | 我们的 hitch2 已有量化验收（2.5N 拉拔松动 0.4mm） |

差异：他在 UE5/Blender 里做通用系结过程；我们是浏览器内模板结
拼接 + 载荷验证（压力/滑移/锁定状态报告），且有身体/服装三体
耦合。他的「维持摩擦极复杂」正是我们闩锁定价要解决的问题，
侧面印证模板+闩锁路线而非纯摩擦涌现。

## 待跟进

- 代码仓库：2026-12-11 查无公开仓库。公开材料只有 Reddit 帖
  （r/unrealengine5 / r/blender / r/shibari 同题帖「The insanity
  of trying to teach a computer to tie rope」）、YouTube 视频
  （D0k6evTvJDg）与 80 Level 报道；GitHub 上搜 shibari sim
  无其项目（搜到的是我们自己的 knots.ts 与 behnamazimi/knots）。
  若后续公开代码值得再看。
- 同期新项目指针：Knot Jam（Rust/WASM + WebGPU 浏览器绳结
  物理，2026-12-06，refetch.io 有构建记录）——与我们的路线
  更接近（浏览器实时），值得单独研究。
- ZOZO's Contact Solver：无穿透接触是其主打；我们的接触是
  投影式（允许瞬时穿透再修正），若将来做绳-绳碰撞（tangle
  空间哈希方案）时可对照其接触模型。
- Naughty Dog GDC 2021：绷紧绳绕碰撞体的处理，对我们的
  绑锚/绕体绳段有参照价值（已知 RESOURCES 未收，补记于此）。
