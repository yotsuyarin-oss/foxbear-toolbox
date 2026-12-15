# 狐熊日记｜Chat Archive Reader

一个本地 ChatGPT conversations JSON 阅读器。

## 功能

- 可以一次打开多个 conversations JSON 分卷，不必先合并；
- 按 conversation ID 聚合，重复记录优先保留更新时间较新的版本；
- 按时间或标题浏览；
- 搜索所有聊天；
- 在当前对话内继续搜索并跳转匹配项；
- 切换多种阅读主题；
- 导出当前对话为 TXT。

## 隐私

聊天 JSON 由浏览器本地读取，不上传正文。

页面会从 jsDelivr 加载 marked 与 DOMPurify，用于 Markdown 渲染和 HTML 清理；这些库的加载与本地聊天文件解析是两件事。
