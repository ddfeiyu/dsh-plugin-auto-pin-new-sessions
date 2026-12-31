# 新对话自动置顶

[English](https://github.com/ddfeiyu/dsh-plugin-auto-pin-new-sessions/blob/main/README.md) | 中文

自动把每个新开始的对话置顶到其所属工作区的置顶会话最前面（平铺视图则排在置顶列表最前）。

## 使用

- **按包名安装：** 打开 **插件 → 添加插件**，输入 `dsh-plugin-auto-pin-new-sessions`。
- **通过插件索引安装（支持模糊搜索）：** 打开 **插件**，启用实验性插件 **自定义插件索引 / Custom plugin indexes**，进入 **发现 → 添加索引源**，填入 `https://fastly.jsdelivr.net/npm/dsh-plugin-auto-pin-new-sessions/site/index.json`。然后搜索 **新对话自动置顶** 或 **auto pin** 并安装。
- **从 Git 或本地安装：** 打开 **插件 → 添加插件**，输入 `https://github.com/ddfeiyu/dsh-plugin-auto-pin-new-sessions`，或选择本插件包目录作为本地插件路径。
- **兼容性：** DeepSeek Harness Web `^0.4.0-rc.2`。
- 在插件页启用 **新对话自动置顶** 后立即生效。
- 新对话发送第一条消息后会自动置顶，并排在所属工作区分组的置顶会话最前面（平铺视图则排在置顶列表最前）。如果该分组处于折叠状态或不是第一个分组，请先展开或找到对应分组；DSH 在工作区分组内置顶，而不是跨分组全局置顶。
- 手动取消置顶会被尊重，该会话不会被再次自动置顶。
- 关闭插件后停止自动置顶；已经置顶的会话会保持置顶，可手动取消。

## 说明

- 插件运行在 Web 客户端，使用 DSH 现有的置顶能力；置顶状态由 Host 保存，与手动置顶相同。
- 不会追溯置顶已有会话；只有在插件启用期间新开始的会话才会被自动置顶。
