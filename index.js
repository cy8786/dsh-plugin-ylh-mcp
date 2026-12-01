/**
 * 优联荟 MCP 连接器（DeepSeek Harness bundle）
 *
 * 兼容 0.2.2 等没有内置 OAuth 的 Harness：通过 stdio 启动 mcp-remote 作为桥接，
 * 由它在首次运行时完成浏览器 OAuth（动态客户端注册 + S256 PKCE），再把优联荟
 * 的工具桥接给 Harness。
 *
 * 本包不包含任何密钥、令牌、授权回调链接或自定义鉴权请求头；授权凭据由
 * mcp-remote 自行保存在本机的凭据目录中。
 */

import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

export const name = 'dsh-plugin-ylh-mcp'

const SERVER_NAME = 'ylh'
const REMOTE_URL = 'https://ylh365.com/mcp'

function mcpRemoteCli() {
  const require = createRequire(import.meta.url)
  const pkgPath = require.resolve('mcp-remote/package.json')
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'))
  const bin = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin['mcp-remote']
  if (!bin) throw new Error('mcp-remote 包缺少可执行的 bin 入口')
  return resolve(dirname(pkgPath), bin)
}

// 只声明 mcpManager：账号服务在 0.2.2 中不存在，写进 inject 会让整行 pending。
// OAuth 由 mcp-remote 承担，不再依赖 DSH 的 mcp-account。
export const inject = ['mcpManager']

export function apply(ctx) {
  ctx.mcpManager.register(SERVER_NAME, {
    transport: 'stdio',
    command: process.execPath,
    args: [
      mcpRemoteCli(),
      REMOTE_URL,
      '--transport',
      'http-only',
      '--resource',
      REMOTE_URL,
    ],
    // 首次启动需要留出时间在浏览器里完成授权。
    startupTimeoutMs: 600_000,
  })
}
