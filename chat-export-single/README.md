单个聊天对话保存器｜使用说明

1. 解压压缩包，双击 index.html，用浏览器打开。
2. 选择 ChatGPT 导出的 conversations.json；也可以选择此前合并器输出的 merged_conversations.json。
3. 在列表里按标题或对话 ID 搜索，点选要保存的那一段，先看右侧预览。
4. 选择 Markdown (.md) 或纯文本 (.txt)，点击“保存所选对话”。浏览器会把文件下载到你的本地下载目录。

页面是单个离线 HTML 文件。读取和转换在浏览器本地完成，无需上传聊天内容，也不需要安装软件。

有分支的对话以 JSON 里的 current_node 为准，沿当前路径导出；如果没有 current_node，则按时间列出全部可读节点。图片、音频、视频等非文本原文件并不保存在 conversations.json 内，输出中只会有占位说明。TXT 和 MD 都包含标题、可用日期及文本消息。

手机浏览器对本地 HTML 文件和下载操作的支持各不相同。如果 iPhone/iPad 无法从“文件”打开并保存，请改用电脑的 Chrome、Safari、Edge 或 Firefox。
