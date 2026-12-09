# Filament 原始快照（参考用）

原站：https://play.liyue.io/filament/ ，作者 @liyue_ai。2026-12-09 下载，
仅作 silkcord 衣服层开发的内部参考，不对外分发（仓库后续转 private）。

整站只有一个 HTML 文件，零外部资源：

| 文件 | 说明 |
|---|---|
| `index.html` | 原始单文件站点本体（1.63 MB，含全部内联脚本/样式/素材） |
| `script0.js` | 从 index.html 拆出的 Three.js r174（MIT） |
| `script1.js` | 拆出的前置脚本（共享噪声/覆盖率数据） |
| `script2.js` | 拆出的应用本体（556 KB，分析重点，见上级目录 ANALYSIS.md） |
| `script3.js` | 拆出的内嵌录音数据（base64） |
| `style0.css` | 拆出的全部样式 |

注：index.html 末尾还有一段 Cloudflare 注入的挑战脚本（非作者代码），
未单独拆出，仍保留在 index.html 内。
