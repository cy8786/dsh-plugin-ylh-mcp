# dsh-plugin-ylh-mcp

优联荟 MCP 的 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 插件包。安装后，Harness 会连接 `https://ylh365.com/mcp`，把优联荟的工具注册到模型；首次使用在插件页点击「连接优联荟」，由你在浏览器中完成登录与授权。

- 工具命名：`mcp__ylh__<工具名>`，例如 `mcp__ylh__get_my_profile`
- 传输：Streamable HTTP
- 授权：浏览器 OAuth（动态客户端注册，凭据由 DSH 的凭据提供方保存在本机）
- 本包**不含**任何密钥、令牌、授权回调链接或自定义鉴权请求头

## 前置条件

- 已安装 DeepSeek Harness 的 `dsh` 命令，并确认 `dsh --version`
- 使用的 profile 已挂载 `mcp-manager` 与 `mcp-account`（Web / Desktop 默认组合已包含）

## 安装

从 GitHub 源码安装（推荐，先完全退出正在运行的 Harness 桌面端）：

```sh
dsh plugin --profile web add github:cy8786/dsh-plugin-ylh-mcp
```

固定到某个提交以避免后续推送悄悄变更代码：

```sh
dsh plugin --profile web add github:cy8786/dsh-plugin-ylh-mcp#<commit-sha>
```

本地目录安装（用于开发调试）：

```sh
git clone https://github.com/cy8786/dsh-plugin-ylh-mcp.git dsh-plugin-ylh-mcp
dsh plugin --profile web add ./dsh-plugin-ylh-mcp
```

> 本包是纯 JavaScript（无 TypeScript、无构建产物），GitHub 源码安装不依赖 `prepare` 构建脚本，因此通常无需配置 `allowBuilds`。若本机策略要求，按 `dsh` 报错提示把包名加入 profile 的 `pnpm-workspace.yaml` 的 `allowBuilds` 即可。

## 启用与授权

1. 安装后重启 Harness：`dsh web`（或重启桌面端）。
2. 确认配置层已加载：`dsh --profile web --dump-config`，应看到 `# == dsh-plugin-ylh-mcp` 一层。
3. 打开插件页，找到「优联荟」账号区块，点击「连接优联荟」。
4. 在浏览器中登录优联荟并点击「同意并连接」。此步骤必须由你本人确认完成。
5. 新开一个对话，让助手调用 `mcp__ylh__get_my_profile` 验证；只需回报会员昵称。

## 说明

- 修改 URL、OAuth 客户端或授权范围会使已保存授权失效（`binding`），需要重新连接。
- 授权失败、缺少权限或令牌被拒绝时，账号区块会给出对应的「重新连接」入口。
- 卸载：`dsh plugin --profile web remove dsh-plugin-ylh-mcp`，然后重启 Harness。

详见 [README.en.md](./README.en.md)。

## License

MIT
