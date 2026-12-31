# foxbear-toolbox｜Tool Shelf

这是一个以 **GitHub Pages + 单文件前端工具** 为主的小工具仓库。

仓库最初只放 ChatGPT JSON 合并器，后来逐渐长成了一个长期使用的 Tool Shelf，因此在 2026-12-15 正式更名为 `foxbear-toolbox`。各工具原有的顶层路径继续保留，避免不必要地破坏已经收藏的具体工具地址。

## 在线入口

**GitHub Pages：** https://yotsuyarin-oss.github.io/foxbear-toolbox/

根目录的 `index.html` 是当前工具总览。

## 档案与文本工具

| 工具 | 用途 |
|---|---|
| [ChatGPT JSON 合并器](./json-merger/) | 最轻量的 conversations 分卷合并器；按文件名排序后拼成完整数组 |
| [单个聊天对话保存器](./chat-export-single/) | 从 JSON 中勾选一段或多段对话，筛选发言人，导出 TXT、MD 或多文件 ZIP |\n| [Chat Archive Lab](./archive-lab/) | 更完整的聊天档案实验室：合并、去重、mapping 合并、搜索、健康检查和导出 |
| [DeepSeek 聊天档案阅读器](./deepseek-reader/) | 本地导入 DeepSeek 官方导出 ZIP / JSON，阅读、搜索、切换分支与导出单个聊天 |
| [狐熊日记](./diary/) | 直接读取一个或多个 ChatGPT conversations JSON，浏览、搜索并导出单个对话 |
| [Book Binder](./book-binder/) | 把 Markdown / TXT 分章文件装订成完整 Markdown 或独立 HTML |
| [Subtitle Workbench](./subtitle/) | SRT 字幕编辑、双轨对照、对齐、校对和导出 |
| [Subtitle Workbench Lite](./subtitle/lite.html) | 字幕工作台精简版 |
| [Version Compare](./version-compare/) | 长 Prompt、设定、Markdown 与其他文本的逐行版本比较 |

## 项目页面

| 项目 | 用途 |
|---|---|
| [여우 Coffee Shelf](./coffee/) | 从本地咖啡豆 JSON 读取豆单与冲煮配方 |
| [两个人长期住的房子](./home-design/) | 长期居住、动线、收纳、清洁、咖啡区和家具判断底稿 |

## 新年惊喜（非工具）

- [2027 新年礼物｜给여우](./new-year-2027/) — 2027-01-01 的多车厢互动新年礼物。可反复探索、玩小故事与小游戏，并在本地保存纪念图片；这里不剧透正文。
- 这是应여우要求放在公开 Tool Shelf 的一次例外，**不包含聊天数据、私人档案或迁移材料**。其余长期私人惊喜仍然归 `for-us` 保存。

## 兼容入口

`toolbox/` 是早期工具总览地址。为了不让旧收藏失效，目前保留；新的主入口以仓库根目录 `index.html` 为准。

## 隐私与运行方式

- 这些工具主要在浏览器本地读取和处理用户选择的文件。
- 不把聊天正文、字幕或本地文件主动上传到本仓库。
- 部分页面会从 CDN 加载前端库；例如“狐熊日记”使用 marked 与 DOMPurify 渲染 Markdown，但选中的聊天文件仍由浏览器本地解析。
- 使用重要数据前，仍建议保留原始文件；合并结果和导出结果应视为工作副本，抽查无误后再长期使用。

## 目录约定

- 一个稳定网页工具 = 一个顶层目录，尽量保持 URL 不变。
- 工具说明放在同目录 `README.md`。
- 实验性或仅供测试的页面不混入正式工具入口。
- 私人惊喜、故事和迁移档案原则上保存在私有仓库 `for-us`；2027 新年公开惊喜页是应本人要求单独添加的例外。


---

历史名称：formerly `chat-json-merger`。旧名只用于理解早期 commit / 链接，不再作为当前仓库名使用。
