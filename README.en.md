# dsh-plugin-ylh-mcp

A [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin bundle for the Youlianhui (优联荟) MCP server. Once installed, Harness connects to `https://ylh365.com/mcp` and registers the server's tools with the model. On first use, click "Connect Youlianhui" on the Plugins page and complete login/authorization in your browser.

- Tool naming: `mcp__ylh__<tool>`, e.g. `mcp__ylh__get_my_profile`
- Transport: Streamable HTTP
- Authorization: browser OAuth (dynamic client registration; grants stored locally by DSH's credential provider)
- This package contains **no** secrets, tokens, authorization callback URLs or custom auth headers.

## Requirements

- `dsh` CLI installed; check with `dsh --version`
- The profile mounts `mcp-manager` and `mcp-account` (included by default in the Web/Desktop composition)

## Install

From GitHub source (quit the running Harness desktop app first):

```sh
dsh plugin --profile web add github:cy8786/dsh-plugin-ylh-mcp
```

Pin to a commit for reproducible installs:

```sh
dsh plugin --profile web add github:cy8786/dsh-plugin-ylh-mcp#<commit-sha>
```

From a local checkout (development):

```sh
git clone https://github.com/cy8786/dsh-plugin-ylh-mcp.git dsh-plugin-ylh-mcp
dsh plugin --profile web add ./dsh-plugin-ylh-mcp
```

> This bundle is plain JavaScript with no build step, so a GitHub source install does not need a `prepare` script and normally needs no `allowBuilds` entry. If your local policy requires it, add the package name under `allowBuilds` in the profile's `pnpm-workspace.yaml` as prompted by `dsh`.

## Enable and authorize

1. Restart Harness: `dsh web` (or relaunch the desktop app).
2. Verify the layer: `dsh --profile web --dump-config` should show a `# == dsh-plugin-ylh-mcp` layer.
3. On the Plugins page, find the Youlianhui account section and click "Connect Youlianhui".
4. Sign in and click "Agree and connect" in the browser. This step must be confirmed by you.
5. Start a new conversation and call `mcp__ylh__get_my_profile` to verify; only the member nickname needs to be reported.

## Notes

- Changing the URL, OAuth client, or scope invalidates the stored grant (`binding`) and requires reconnecting.
- Failures, missing scopes or rejected tokens surface a "reconnect" entry on the account section.
- Uninstall: `dsh plugin --profile web remove dsh-plugin-ylh-mcp`, then restart Harness.

## License

MIT
