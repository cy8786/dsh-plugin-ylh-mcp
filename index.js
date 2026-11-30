/**
 * 优联荟 MCP 连接器（DeepSeek Harness bundle）
 *
 * 安装后向 DSH 的 MCP 管理器注册一台 Streamable HTTP 服务器，并在插件页
 * 注册账号区块，用户点击「连接优联荟」后在浏览器中完成 OAuth 授权。
 *
 * 本包不包含任何密钥、令牌或自定义鉴权请求头：OAuth 客户端采用动态注册，
 * 授权结果由 DSH 的凭据提供方保存在本机。
 */

export const name = 'dsh-plugin-ylh-mcp'

const SERVER_NAME = 'ylh'
const CREDENTIAL_KEY = 'mcp-client/ylh-mcp'

// 账号区块文案；其余状态文案由 DSH 的 mcp-account 共享本地化提供。
const copy = {
  title: '优联荟',
  connect: '连接优联荟',
  activation: {
    title: '连接优联荟',
    body: '首次使用需在浏览器完成优联荟登录与授权，之后即可使用优联荟 MCP 工具。',
  },
  detail: {
    disconnected: '尚未连接优联荟',
    waitingBrowser: '正在等待浏览器完成授权',
    authorizing: '正在完成优联荟授权',
    connecting: '正在连接优联荟',
    connected: '已连接优联荟',
    rejected: '优联荟拒绝了本次授权，请重试',
    scope: '优联荟需要更多权限，请重新连接',
  },
  signOut: {
    title: '退出优联荟',
    body: '退出将删除本机保存的优联荟授权，需重新连接后才能继续使用。',
  },
  notice: {
    connected: '优联荟已连接',
    signedOut: '已退出优联荟',
  },
}

export const inject = ['mcpManager', 'mcpAccounts']

export function apply(ctx) {
  ctx.mcpManager.register(SERVER_NAME, {
    transport: 'streamable-http',
    url: 'https://ylh365.com/mcp',
    oauth: {
      credentialKey: CREDENTIAL_KEY,
    },
  })

  ctx.effect(
    () =>
      ctx.mcpAccounts.register({
        server: SERVER_NAME,
        packageName: 'dsh-plugin-ylh-mcp',
        copy,
      }),
    'dsh-plugin-ylh-mcp: plugins page account',
  )
}
