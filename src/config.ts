import type { SDKConfig, RuntimeDependencies } from './types/sdk.js'
import type { WebSocketConstructor } from './types/transport.js'

import { createLogger } from './logger.js'
import { createRunwareError } from './errors.js'

export const DEFAULT_CONFIG: Partial<SDKConfig> = {
  transport: 'websocket',
  wsBaseUrl: 'wss://ws-api.runware.ai/v1',
  httpBaseUrl: 'https://api.runware.ai/v1',
  serverlessBaseUrl: 'https://api.serverless.runware.ai',
  timeout: 1_200_000,
  pollTimeout: 1_200_000,
  authTimeout: 15000,
  maxRetries: 3,
  retryDelay: 1000,
  retryStrategy: 'exponential',
  maxReconnectAttempts: Infinity,
  debug: false,
}

// Edge runtimes and browsers have no `process`, and Deno without --allow-env
// throws on reading it, so those ask for the key instead.
const apiKeyFromEnv = (): string | undefined => {
  try {
    return process.env.RUNWARE_API_KEY
  } catch {
    return undefined
  }
}

export type UserConfig = Omit<Partial<SDKConfig>, 'apiKey'> & { apiKey?: string | undefined }

export const createConfig = (config: UserConfig): SDKConfig => {
  const apiKey = config.apiKey || apiKeyFromEnv()
  if (!apiKey) {
    throw createRunwareError(
      'missingApiKey',
      'API key is required. Pass `apiKey`, or set RUNWARE_API_KEY where the runtime has `process.env`.',
    )
  }

  const merged = { ...DEFAULT_CONFIG, ...config, apiKey } as SDKConfig
  merged.log = createLogger(merged.debug ?? false, merged.logSink)
  return merged
}

export const createBrowserDependencies = (): RuntimeDependencies => ({
  WebSocket: globalThis.WebSocket as unknown as WebSocketConstructor,
  fetch: globalThis.fetch,
})

export const createNodeDependencies = async (): Promise<RuntimeDependencies> => {
  const nodeDeps: RuntimeDependencies = { fetch: globalThis.fetch }

  // Prefer the `ws` package on Node: it lets us set a `User-Agent` header on
  // the WebSocket handshake (per-connection client identification). Node's
  // native global WebSocket follows the WHATWG `(url, protocols)` constructor
  // and silently drops handshake headers, so fall back to it only when `ws`
  // isn't installed. If neither is available, leave WebSocket undefined —
  // REST-only users don't need it, and the WS transport throws
  // `noWebSocketImpl` itself at connect time when it actually matters.
  try {
    const wsModule = await import('ws')
    nodeDeps.WebSocket = wsModule.default as unknown as WebSocketConstructor
  } catch {
    if (globalThis.WebSocket) {
      nodeDeps.WebSocket = globalThis.WebSocket as unknown as WebSocketConstructor
    }
  }

  return nodeDeps
}

export const isNodeJS = (): boolean => (
  typeof process !== 'undefined'
  && typeof process.versions?.node === 'string'
  // Bundlers and CDN loaders (esm.sh, webpack, vite) shim `process` in the
  // browser, where the `ws` package can't run. A window with a document is
  // a real browser regardless of shims, so never take the Node path there.
  && !(typeof window !== 'undefined' && typeof window.document !== 'undefined')
)
