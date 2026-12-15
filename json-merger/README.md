# ChatGPT JSON 合并器

这是仓库里最早、也最轻量的 conversations JSON 分卷合并器。

## 适合什么时候用

当 ChatGPT 官方导出的 conversations 被拆成多个最外层为数组的 JSON 文件时，可以一次选择多个分卷：

- 按文件名自然排序；
- 去掉各分卷最外层的数组括号；
- 按顺序重新拼成一个完整数组；
- 导出 `conversations_merged.json`。

它**不会**重写单条 conversation 的内部字段，也不负责复杂去重或 mapping 节点合并。

如果需要更完整的检查、去重、搜索与合并报告，请使用 [Chat Archive Lab](../archive-lab/)。

## 隐私

文件在当前浏览器中读取与合并，不会因为使用这个页面而上传聊天正文。
