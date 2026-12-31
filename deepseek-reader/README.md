# DeepSeek 聊天档案阅读器

[在线打开阅读器](https://yotsuyarin-oss.github.io/foxbear-toolbox/deepseek-reader/) · [返回 Tool Shelf](../)

适用于 DeepSeek 官方导出的聊天 ZIP、旧版 `conversations.json`，以及新版分散在 `chat_sessions/` 的会话 JSON。支持按对话阅读、搜索标题与消息、切换重新生成分支、显示/隐藏思考记录、导出单个聊天为 Markdown 或 TXT；若 ZIP 内含附件图像，可尝试显示。

## 使用

1. 在浏览器打开在线阅读器。
2. 选择“打开 ZIP / JSON”，上传自己下载的 DeepSeek 数据包；也可选解压后的 JSON 文件或整个会话文件夹。
3. 选择左侧对话阅读；手机版使用“对话列表”返回目录。

## 隐私与限制

- 聊天数据只通过浏览器本地 File API 读取、解析、搜索和导出；本项目不接收或存储聊天文件，也没有后台上传接口。
- 在线版加载 JSZip 3.10.1 的 CDN 脚本，因此初次使用需要联网，且 CDN 可能接收到常规资源请求信息；**不会将聊天文件传给 CDN**。
- 此版本以在线打开为优先；此前聊天附件中的独立 HTML 版内嵌 JSZip，可作为离线备份。
- 未导入真实个人聊天包进行全格式验收；DeepSeek 将来变更字段时可能需要适配。附件若没有实际包含在导出 ZIP 内，无法复原。
- 公开的是阅读器代码，**没有上传任何用户的 DeepSeek 导出数据、聊天正文或私有档案**。

## 文件

- [index.html](./index.html) — 浏览器阅读器。
