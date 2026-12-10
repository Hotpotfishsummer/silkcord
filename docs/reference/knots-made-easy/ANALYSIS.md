# Knots Made Easy 参考分析

来源：https://knots-made-easy.pages.dev/（Cloudflare Pages 交互站）。
2026-12-10 由 potfish 指定查阅。

## 它是什么

「绳结自己系自己」的教学站：不是视频，是模拟绳索被无形的手拉着
几个点、物理完成其余部分，逐步演示 10 种结：单结（overhand）、
活结（slip）、8 字结、称人结（bowline）、丁香结（clove hitch）、
张力结（taut-line hitch）、齐柏林结（zeppelin bend）、方结
（square knot）、偷猎者结（poacher's knot）、雏菊链（daisy
chain）。每结 5–9 步、7.6–32 秒，可暂停/拖动进度/旋转视角。

## 对 silkcord 的价值

- **编排式系结（choreographed tying）**：每结被拆成一串「拉点
  序列 + 步进时序」，物理只负责跟随。这正是我们 knots.ts 模板
  路线的教学版对应物——我们是把结的最终形态在部位圆柱坐标里
  作者化后拼接，他们是把系结过程作者化。两者互补：若将来要做
  「演示如何收尾」的动画或让结在活绳上真正形成（而非拼接
  成品），拉点编排是现成的方法论。
- **方结的步骤数据**：我们待定的方结/外科结（granny）模板
  （方案 A：单尾双半结、第二圈反向=方结）正缺权威步骤对照；
  该站方结 6 步 / 13.9 秒的拆解可与 Animated Knots 交叉核对
  交叉次序与手性。丁香结（clove hitch）与我们的半结（half
  hitch）收尾同族，其 7 步拆解可校准 hitch 模板的穿绕方向。
- **步数/时长量级**：简单结 5–7 步、复杂结 8–9 步——若做系结
  演示 UI，这是节奏参照；每步一句人话说明（"Lay the rope out
  straight"）的文案形态也可借。

## 差距

教学演示无载荷、无摩擦锁定验证、无身体接触；结的牢固性不在
其范围内。我们的 knotReport（locked / friction-held / slipping）
与 capstan 摩擦定价是它没有的验证层。结论：**步骤编排与结型
目录参照**，尤其方结/丁香结步骤对照；不涉及其实现。
