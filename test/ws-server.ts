import type { SDKConfig, TaskPayload } from '../src/types/sdk'

import { jest } from 'bun:test'

import { createLogger } from '../src/logger'

// A mock WebSocket server for the transport tests: drops, outages, silent
// sockets, slow or rejected authentication.

export const sleep = async (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const waitFor = async (condition: () => boolean, timeout = 10_000) => {
  const start = Date.now()
  while (!condition()) {
    if (Date.now() - start > timeout) { throw new Error('waitFor timed out') }
    await sleep(2)
  }
}

export const advance = async (ms: number, step = 100) => {
  for (let elapsed = 0; elapsed < ms; elapsed += step) {
    jest.advanceTimersByTime(step)
    for (let flush = 0; flush < 20; flush++) { await Promise.resolve() }
  }
}

export type Frame = Record<string, unknown>
export type Deliver = (frame: Frame) => void
export type MockSocket = {
  id: number
  readyState: number
  dead: boolean
  onopen: ((event: unknown) => void) | null
  onclose: ((event: unknown) => void) | null
  onmessage: ((event: { data: string }) => void) | null
  onerror: ((event: unknown) => void) | null
  send: (data: string) => void
  close: () => void
}
export type TaskHandler = (task: TaskPayload, deliver: Deliver, socket: MockSocket) => void

export const createServer = () => {
  const sockets: MockSocket[] = []
  const log: string[] = []
  const received: Array<{ socket: number, task: TaskPayload, at: number }> = []
  const state = {
    down: false,
    silentSocket: 0,
    authDelay: 1,
    rejectKey: false,
  }
  let handleTask: TaskHandler = () => {}

  const WebSocket = function () {
    const id = sockets.length + 1
    const socket: MockSocket = {
      id,
      readyState: 0,
      dead: false,
      onopen: null,
      onclose: null,
      onmessage: null,
      onerror: null,
      close: () => {
        if (socket.readyState === 3) { return }
        socket.readyState = 3
        setTimeout(() => socket.onclose?.({}), 0)
      },
      send: (data: string) => {
        if (socket.dead) { return }
        for (const task of JSON.parse(data) as TaskPayload[]) {
          if (task.taskType === 'authentication') {
            log.push(`s${id}:auth`)
            setTimeout(() => {
              if (state.rejectKey) {
                log.push(`s${id}:auth-rejected`)
                deliver({ errors: [{ code: 'invalidApiKey', message: 'Invalid API key', taskUUID: 'N/A' }] })
                socket.readyState = 3
                socket.onclose?.({})
                return
              }
              log.push(`s${id}:auth-ok`)
              deliver({ data: [{ taskType: 'authentication', connectionSessionUUID: 'session-1' }] })
            }, state.authDelay)
            continue
          }
          if (task.taskType === 'ping') {
            if (state.silentSocket !== id) {
              setTimeout(() => deliver({ data: [{ taskType: 'ping', pong: true }] }), 1)
            }
            continue
          }
          log.push(`s${id}:${task.taskType}`)
          received.push({ socket: id, task, at: Date.now() })
          handleTask(task, deliver, socket)
        }
      },
    }
    const deliver: Deliver = (frame) => {
      if (socket.dead || socket.readyState !== 1) { return }
      socket.onmessage?.({ data: JSON.stringify(frame) })
    }
    sockets.push(socket)
    setTimeout(() => {
      if (state.down) {
        socket.readyState = 3
        socket.onerror?.({ message: 'network down' })
        socket.onclose?.({})
        return
      }
      socket.readyState = 1
      socket.onopen?.({})
    }, 1)
    return socket
  }

  const drop = () => {
    const socket = sockets[sockets.length - 1]!
    socket.dead = true
    socket.readyState = 3
    setTimeout(() => socket.onclose?.({}), 0)
  }

  return {
    WebSocket: WebSocket as unknown as NonNullable<SDKConfig['dependencies']>['WebSocket'],
    sockets,
    log,
    received,
    state,
    drop,
    onTask: (handler: TaskHandler) => { handleTask = handler },
    sentOn: (taskType: string) => received
      .filter((entry) => entry.task.taskType === taskType)
      .map((entry) => entry.socket),
  }
}

export const transportConfig = (server: ReturnType<typeof createServer>): SDKConfig => ({
  apiKey: 'test-key',
  wsBaseUrl: 'wss://ws-api.runware.ai',
  httpBaseUrl: 'https://api.runware.ai',
  serverlessBaseUrl: 'https://serverless.test.com',
  transport: 'websocket',
  timeout: 5000,
  pollTimeout: 5000,
  authTimeout: 5000,
  maxRetries: 3,
  retryDelay: 10,
  retryStrategy: 'exponential',
  maxReconnectAttempts: Infinity,
  debug: false,
  log: createLogger(false),
  dependencies: { WebSocket: server.WebSocket },
})

export const conflict = (taskUUID: string): Frame => ({ errors: [{ code: 'conflictTaskUUID', message: 'Conflicting taskUUID', taskUUID }] })

export const successItem = (taskUUID: string, imageUUID = 'i1'): Frame => ({
  taskUUID,
  taskType: 'imageInference',
  status: 'success',
  imageUUID,
  imageURL: 'https://example.com/img.jpg',
})

export const success = (taskUUID: string): Frame => ({ data: [successItem(taskUUID)] })

export const imageParams = {
  taskType: 'imageInference',
  model: 'civitai:1@1',
  positivePrompt: 'x',
  width: 512,
  height: 512,
}
