# dsh-plugin-ylh-mcp

优联荟 MCP 的 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 插件包。已在 **Harness 0.2.2-rc.5** 上验证可用，无需升级 Harness。

- 工具命名：`mcp__ylh__<工具名>`，例如 `mcp__ylh__get_my_profile`
- 连接方式：插件通过 stdio 启动 `mcp-remote` 桥接器，由桥接器连接 `https://ylh365.com/mcp`
- 授权：首次启动时由桥接器打开浏览器完成 OAuth（动态客户端注册 + S256 PKCE），授权凭据由 `mcp-remote` 保存在本机凭据目录
- 本包**不含**任何密钥、令牌、授权回调链接或自定义鉴权请求头

## 为什么这样设计

Harness 0.2.2 的 MCP 管理器没有 OAuth 流程，也没有 `mcp-account` 服务。本插件因此不把 `mcpAccounts` 声明为必需依赖（否则会一直 `pending`），而是把 OAuth 交给 `mcp-remote`：它作为本地 stdio 进程运行，完成浏览器授权后把优联荟工具桥接给 Harness。

## 前置条件

- DeepSeek Harness ≥ 0.2.1（实测 0.2.2-rc.5）
- profile 挂载 `mcp-manager`（Web / Desktop 默认已包含）
- 首次授权时需要本机浏览器可用

## 安装

先完全退出正在运行的 Harness 桌面端。

从 GitHub 源码安装：

```sh
dsh plugin --profile web add github:cy8786/dsh-plugin-ylh-mcp
```

本地目录安装（无需 GitHub，适合开发调试）：

```sh
dsh plugin --profile web add /绝对路径/dsh-plugin-ylh-mcp
```

> `mcp-remote` 是插件声明的普通依赖，由 `dsh plugin add` 随包安装，不需要额外 `npm install`。若本地策略要求批准构建脚本，按 `dsh` 提示把包名加入 profile 的 `pnpm-workspace.yaml` 的 `allowBuilds`。

## 启用与授权

1. 安装后重启 Harness。
2. 插件激活后会自动拉起桥接器，首次运行时浏览器会打开优联荟登录与授权页面。
3. 由你本人登录并点击「同意并连接」。授权完成后回到 Harness；桥接器会保存授权，后续启动不再重复登录。
4. 新开一个对话，让助手调用 `mcp__ylh__get_my_profile` 验证；只需回报会员昵称。

> 授权等待时间已放宽到 10 分钟。如果浏览器没有自动打开，请查看 Harness 的插件诊断输出，确认桥接器进程是否被系统拦截。

## 说明

- 修改服务器地址或 OAuth 配置会使已保存授权失效，需要重新授权。
- 授权失败或凭据过期时，重新加载插件或重启 Harness 会再次发起浏览器授权。
- 卸载：`dsh plugin --profile web remove dsh-plugin-ylh-mcp`，然后重启 Harness。

详见 [README.en.md](./README.en.md)。

## License

MIT
