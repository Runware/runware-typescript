import type { ResponseCallback, TaskPayload } from './sdk.js'

export type BaseTransport = {
  type: 'websocket' | 'rest'
}

// Matches both browser WebSocket and ws package. Event shapes differ per
// platform (MessageEvent vs ws's own events), so handlers receive `any` and
// narrow internally where they care about specific fields.
/* eslint-disable @typescript-eslint/no-explicit-any */
export type WebSocketLike = {
  close(): void
  send(data: string | ArrayBufferLike | Blob | ArrayBufferView): void
  onopen: ((this: WebSocketLike, event: any) => void) | null
  onclose: ((this: WebSocketLike, event: any) => void) | null
  onmessage: ((this: WebSocketLike, event: any) => void) | null
  onerror: ((this: WebSocketLike, event: any) => void) | null
  readyState: number
}
/* eslint-enable @typescript-eslint/no-explicit-any */

export type WebSocketConstructor = {
  // The third `options` arg carries handshake headers (e.g. User-Agent). The
  // `ws` package honours it; native WebSocket (browser / Node global) follows
  // the WHATWG `(url, protocols)` signature and silently ignores it.
  new(
    url: string,
    protocols?: string | string[],
    options?: { headers?: Record<string, string> },
  ): WebSocketLike
  readonly CONNECTING: number
  readonly OPEN: number
  readonly CLOSING: number
  readonly CLOSED: number
}

export type ConnectionState = {
  connected: boolean
  connectionSessionUUID?: string
  connectedAt?: number
  lastActivity: number
}

export type RequestOptions = {
  timeout?: number | undefined
  signal?: AbortSignal | undefined
  // Called when an attempt failed and the request is about to go out again.
  onRetry?: (() => void) | undefined
  [key: string]: unknown
}

export type WsResponse = {
  data?: Array<Record<string, unknown>>
  error?: Record<string, unknown> | Record<string, unknown>[]
}

export type WebSocketTransport = BaseTransport & {
  type: 'websocket'
  connect: () => Promise<void>
  /**
   * Connect unless connected, or unless a reconnect is under way. Optional so
   * that a transport written before it, such as a test double, still fits.
   */
  ensureConnected?: () => Promise<void>
  /** Whether a request is still held for the connection to come back, so it never left. */
  isHeld?: (taskUUID: string) => boolean
  disconnect: () => Promise<void>
  isConnected: () => boolean
  getSessionId: () => string | undefined
  getConnectedAt: () => number | undefined
  /** How many connections have authenticated so far. */
  getConnections?: () => number
  sendRequest: (data: TaskPayload | TaskPayload[], options?: RequestOptions) => Promise<void>
  subscribeToTask: (taskUUID: string, callback: ResponseCallback<WsResponse>) => void
  /** Without a callback, every subscriber of the task goes. */
  unsubscribeFromTask: (taskUUID: string, callback?: ResponseCallback<WsResponse>) => void
}

export type RestTransport = BaseTransport & {
  type: 'rest'
  sendRequest: (
    data: TaskPayload | TaskPayload[],
    options?: RequestOptions,
  ) => Promise<unknown>
}

export type Transport = WebSocketTransport | RestTransport
