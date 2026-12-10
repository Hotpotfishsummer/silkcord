# 星幕 · Starlight Stage — 调研分析

调研对象：https://starlight-stage-75a.pages.dev/（Cloudflare Pages 托管）
快照：`raw/`（2026-12-10 抓取，完整静态文件集 15 个文件 ~5.5MB，清单与抓取方法见 `raw/README.md`）
定位：与 Filament 同类的成人向衣物布料互动项目；本文只记录可核查的事实与明确标注的推断，供 silkcord 参阅。参考材料、非分发用途。

## 它是什么

一个「舞台」场景的衣物撕扯互动页（标题《星幕 · Starlight Stage》，`lang=zh-CN`）：

- 舞台布景纯 CSS/DOM（星空、光束、地板），3D 场景只有一个 `<canvas id="scene">`。
- 核心玩法（据页面内「玩法说明」对话框原文）：捏住丝袜/裙摆/内裤快速拖动可撕开，同一件多处撕满会整件滑落；「掀裙」保持裙摆掀起；撕开后有「按摩棒」模式，按住拖动积攒进度、满进度触发高潮反应与反应音效。
- 三个功能面板（DOM 由 JS 动态构建）：**材质**（当前面料如「墨黑 · 20 D」）、**人物与图片**（体型/肤色/背景图）、**AI 造型师**（LLM 生成裙子/丝袜造型）。
- 观察设置：缩放 1–8×、暂停微风、侧光检查、反应声音、触觉反馈、环境氛围音、沉浸模式；视角正面/侧面/背面预设 + 自由旋转缩放。
- 破损可撤销（Ctrl/⌘+Z）与一键复原（R）。

## 技术构成（事实，来自 bundle 字符串与 DOM）

- **Three.js**（WebGLRenderer / PerspectiveCamera / GLTFLoader 均在 bundle 内），Vite 打包，单 JS（792KB）+ 单 CSS（24.5KB），无 source map、无代码分割。
- **人物本体不在任何模型文件里**：全站只加载一个外部模型 `models/genitalia.glb`（单个静态网格 `genitalia_trim`，无骨骼/材质/内嵌贴图）。人物应为代码程序化构建（bundle 中有体型词「健美」「圆润」、肤色词「小麦」「奶白」等）——此点为推断。
- **嫁接贴图组**：`tex/graft_*_v6.jpg` 四张（albedo / normal / thickness / roughness）赋给上述 GLB；另有一组 `tex/gen_*.jpg`（albedo / normal / specular）由代码按名加载（`tex/${name}`）。
- **面料系统以 denier 为核心参数**：bundle 中可见 `denier*.0022`、`denier*.003`、`denier/120` 等公式片段，即 D 数直接驱动材质/物理量（与 silkcord `stockingFabric(denier)` 的单参数打包思路相同）。面料有颜色名（墨黑、奶白、墨绿、勃艮第、卡其、可可、咖啡等）与裙装变体（墨绿裙）。
- **撕扯系统**：bundle 中有 tear/rip/damage 相关状态与「撤销破口」栈；具体求解器不可考——bundle 内**没有** Verlet/XPBD/constraint 等字样（标识符已被压缩混淆），只能确定为自研实现，不能断言算法。
- **AI 造型师**：浏览器直连 LLM API，用户自备 key（面板有 endpoint/key/model 输入）。端点含 `api.deepseek.com/v1/chat/completions`、`api.openai.com/v1/chat/completions`、`openrouter.ai/api/v1/chat/completions`、Gemini `generativelanguage.googleapis.com/v1beta`（`:generateContent?key=`）；默认模型名见 `deepseek-chat`、`gpt-4o-mini`、`gemini-2.5-flash`、`google/gemini-2.5-flash`。面板有「AI 生成裙子 / AI 生成丝袜」按钮（`#aiGenSkirtBtn` / `#aiGenStockingBtn`），即 LLM 输出造型参数再由本地面料/几何系统落地——与 silkcord 无关但同为「参数化服装」路线。
- **音效**：`sfx/` 下实际只有 4 个文件（thrust-1/2 循环、insert-1、climax-1）；代码按进度切换（progress ≥ 60 用 thrust-2），另有 `insert`/`climax` 的 `-1/-2` 随机后缀引用但 `-2` 文件并不存在（详见 raw README 的 SPA 回退说明）。
- 页面有 GitHub 图标（`ico-github`，路径数据是 X 的 logo 路径，疑似图标误用），bundle 与 HTML 中未找到 github.com 链接。

## 与 silkcord 的关系（参阅价值）

1. **denier 单参数面料**：又一例「D 数 → 厚度/透明/物理量」的打包做法，可与 silkcord 现有 `stockingFabric` 的指数（0.55 次幂等）对照；对方公式为线性小系数（×0.0022 / ×0.003 / ÷120），量纲对应关系需读 bundle 上下文才能定，本次未深挖。
2. **撕扯玩法层**：silkcord 目前没有衣物撕裂；对方的「拖拽速度 → 撕裂进度 → 多处撕满整件滑落 + 撤销/复原」是完整的玩法状态机设计，可作交互参考（其物理实现不可考）。
3. **AI 生成服装参数**：LLM 只产参数、本地系统落地的分工，绕开了生成网格的质量问题；silkcord 若做「AI 绑法/造型」可借此分工。
4. **部署形态**：Cloudflare Pages + 相对路径资源（`./assets/…`），天然免去了 silkcord 在 GitHub Pages 上的 `/silkcord/` 路径改写问题。

## 未获取/未确认

- 源码仓库：站点与 bundle 中未发现仓库链接；无 source map，无法还原 TS 源码。
- 求解器细节、撕扯阈值、面料公式的完整上下文：需对 792KB 混淆 bundle 做定向反混淆阅读，本次未做。
- AI 造型师的提示词全文：应在 bundle 的字符串中，可按需再挖。
