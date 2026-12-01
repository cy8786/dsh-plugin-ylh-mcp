# dsh-plugin-ylh-mcp

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin bundle for the Youlianhui (优联荟) MCP server. Verified on **Harness 0.2.2-rc.5**; no Harness upgrade is required.

- Tool naming: `mcp__ylh__<tool>`, e.g. `mcp__ylh__get_my_profile`
- Connection: the plugin starts `mcp-remote` as a local stdio bridge to `https://ylh365.com/mcp`
- Authorization: on first launch the bridge opens a browser for OAuth (dynamic client registration + S256 PKCE); grants are stored locally by `mcp-remote`
- This package contains **no** secrets, tokens, authorization callback URLs or custom auth headers.

## Why this design

Harness 0.2.2 has no OAuth flow and no `mcp-account` service. Declaring `mcpAccounts` as a required dependency would leave the plugin row permanently `pending`. Instead, OAuth is handled by `mcp-remote`, which runs as a local stdio process and bridges the server's tools into Harness after browser authorization.

## Requirements

- DeepSeek Harness ≥ 0.2.1 (tested on 0.2.2-rc.5)
- The profile mounts `mcp-manager` (included by default in Web/Desktop)
- A local browser is available for the first authorization

## Install

Quit the running Harness desktop app first.

From GitHub source:

```sh
dsh plugin --profile web add github:cy8786/dsh-plugin-ylh-mcp
```

From a local checkout (no GitHub needed):

```sh
dsh plugin --profile web add /absolute/path/to/dsh-plugin-ylh-mcp
```

> `mcp-remote` is a normal dependency declared by this plugin and is installed by `dsh plugin add`; no separate `npm install` is needed. If local policy requires approving build scripts, add the package name under `allowBuilds` in the profile's `pnpm-workspace.yaml` as prompted by `dsh`.

## Enable and authorize

1. Restart Harness.
2. The plugin starts the bridge; on first use a browser opens the Youlianhui login and consent page.
3. Sign in and click "Agree and connect" yourself. The bridge stores the grant, so later launches do not require signing in again.
4. Start a new conversation and call `mcp__ylh__get_my_profile` to verify; only the member nickname needs to be reported.

> The authorization wait is relaxed to 10 minutes. If the browser does not open automatically, check the plugin diagnostics in Harness to confirm the bridge process was not blocked.

## Notes

- Changing the server URL or OAuth configuration invalidates the stored grant and requires re-authorization.
- Failed or expired credentials trigger a new browser authorization on plugin reload or Harness restart.
- Uninstall: `dsh plugin --profile web remove dsh-plugin-ylh-mcp`, then restart Harness.

## License

MIT
