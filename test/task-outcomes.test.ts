import type { RunwareError } from '../src/errors'
import type { WsResponse } from '../src/types/transport'

import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
  setDefaultTimeout,
  spyOn,
} from 'bun:test'

import { createClient } from '../src/index'
import { createWebSocketTransport } from '../src/transport/websocket'

import {
  createServer,
  imageParams,
  sleep,
  success,
  transportConfig,
  waitFor,
} from './ws-server'

beforeEach(() => {
  spyOn(Math, 'random').mockReturnValue(0)
})

afterEach(() => {
  jest.restoreAllMocks()
})

setDefaultTimeout(20_000)

const within = async <T>(promise: Promise<T>, ms: number): Promise<T | 'still pending'> =>
  Promise.race([promise, sleep(ms).then(() => 'still pending' as const)])

const failureOf = async (running: Promise<unknown>): Promise<RunwareError> => {
  return running.then(() => { throw new Error('expected a failure') }, (caught: unknown) => caught as RunwareError)
}

const ack = (taskUUID: string) => ({ data: [{ taskType: 'imageInference', taskUUID }] })

describe('WebSocket connection lifecycle', () => {
  it('keeps a socket that connect() opened while a reconnect waited out its backoff', async () => {
    const server = createServer()
    const transport = createWebSocketTransport({ ...transportConfig(server), retryDelay: 300 })
    await transport.connect()
    server.state.down = true
    server.drop()
    await waitFor(() => server.sockets.length === 2)
    await sleep(20)
    server.state.down = false

    await transport.connect()
    const frames: WsResponse[] = []
    transport.subscribeToTask('sync-1', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'imageInference', taskUUID: 'sync-1' })
    await sleep(600)

    expect(server.sockets).toHaveLength(3)
    expect(frames).toEqual([])
    await transport.disconnect()
  })

  it('connects again right after a disconnect() that is not awaited', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    void transport.disconnect()
    const outcome = await within(transport.connect().then(() => 'connected'), 3000)

    expect(outcome).toBe('connected')
    await transport.disconnect()
  })

  it('runs right after a disconnect() that is not awaited', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      deliver(task.taskType === 'imageInference' ? ack(task.taskUUID) : success(task.taskUUID))
    })
    const client = await createClient({
      apiKey: 'test', dependencies: { WebSocket: server.WebSocket }, retryDelay: 10, timeout: 3000,
    })
    await client.connect()

    void client.disconnect()
    const first = await within(client.run(imageParams as never).then(() => 'ok'), 4000)
    const second = await within(client.run(imageParams as never).then(() => 'ok'), 4000)

    expect([first, second]).toEqual(['ok', 'ok'])
    await client.disconnect()
  })

  it('connects when connect(), disconnect() and connect() run in the same tick', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))

    const first = transport.connect().catch((error: unknown) => error)
    void transport.disconnect()
    const second = await within(transport.connect().then(() => 'connected'), 3000)
    await first

    expect(second).toBe('connected')
    expect(transport.isConnected()).toBe(true)
    await transport.disconnect()
  })

  it('still reconnects on its own after a disconnect() during a reconnect backoff', async () => {
    const server = createServer()
    server.onTask((task, deliver) => { deliver(success(task.taskUUID)) })
    const client = await createClient({
      apiKey: 'test', dependencies: { WebSocket: server.WebSocket }, retryDelay: 200, timeout: 2000,
    })
    await client.connect()
    server.state.down = true
    server.drop()
    await waitFor(() => server.sockets.length === 2)
    await sleep(20)
    await client.disconnect()
    server.state.down = false

    await client.getResponse({ taskUUID: 'a' } as never)
    server.drop()
    await waitFor(() => client.isConnected() && server.sockets.length === 4)

    await client.getResponse({ taskUUID: 'b' } as never)
    await client.disconnect()
  })
})

describe('a task cut off by the connection', () => {
  type Server = ReturnType<typeof createServer>

  const clientOn = async (server: Server, extra: Record<string, unknown> = {}) => {
    const client = await createClient({
      apiKey: 'test', dependencies: { WebSocket: server.WebSocket }, retryDelay: 10, ...extra,
    })
    await client.connect()
    return client
  }

  it('reports a sync task in flight at disconnect() as one that may be running', async () => {
    const server = createServer()
    const client = await clientOn(server)

    const outcome = failureOf(client.run({ ...imageParams, taskUUID: 'sync-1', deliveryMethod: 'sync' } as never))
    await waitFor(() => server.received.length === 1)
    await client.disconnect()
    const error = await outcome

    expect(error.retryable).toBe(false)
    expect(error.taskUUID).toBe('sync-1')
    expect(error.message).toContain('getTaskDetails for sync-1')
  })

  it('reports an acknowledged async task at disconnect() as one that may be running', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      if (task.taskType === 'imageInference') { deliver(ack(task.taskUUID)) }
    })
    const client = await clientOn(server)

    const outcome = failureOf(client.run({ ...imageParams, taskUUID: 'async-1' } as never))
    await waitFor(() => server.sentOn('getResponse').length === 1)
    await client.disconnect()
    const error = await outcome

    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getResponse for async-1')
    expect(error.message.split('may still be running')).toHaveLength(2)
  })

  it('reports an acknowledged async task whose poll was held during an outage at disconnect()', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      if (task.taskType === 'imageInference') { deliver(ack(task.taskUUID)) }
    })
    const client = await clientOn(server)

    const outcome = failureOf(client.run({ ...imageParams, taskUUID: 'async-held' } as never))
    await waitFor(() => server.sentOn('imageInference').length === 1)
    server.state.down = true
    server.drop()
    await sleep(1600)
    await client.disconnect()
    const error = await outcome

    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getResponse for async-held')
  })

  it('keeps a failure the task itself reported while polling as it is', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      deliver(task.taskType === 'imageInference'
        ? ack(task.taskUUID)
        : { errors: [{ code: 'providerBadGateway', message: 'bad gateway', taskUUID: task.taskUUID }] })
    })
    const client = await clientOn(server)

    const error = await failureOf(client.run({ ...imageParams, taskUUID: 'async-failed' } as never))

    expect(error.message).toBe('bad gateway')
    expect(error.retryable).toBe(true)
    await client.disconnect()
  })

  it('reports an async task between polls at disconnect() as one that may be running', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      deliver(task.taskType === 'imageInference'
        ? ack(task.taskUUID)
        : { data: [{ taskType: 'getResponse', taskUUID: task.taskUUID, status: 'processing' }] })
    })
    const client = await clientOn(server)

    const outcome = failureOf(client.run({ ...imageParams, taskUUID: 'async-2' } as never))
    await waitFor(() => server.sentOn('getResponse').length === 1)
    await sleep(50)
    await client.disconnect()
    const error = await outcome

    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getResponse for async-2')
  })

  it('reports a sent sync task as one that may be running when reconnecting gives up', async () => {
    const server = createServer()
    const client = await clientOn(server, { maxReconnectAttempts: 2 })

    const outcome = failureOf(client.run({ ...imageParams, taskUUID: 'sync-2', deliveryMethod: 'sync' } as never))
    await waitFor(() => server.received.length === 1)
    server.state.down = true
    server.drop()
    const error = await outcome

    expect(error.code).toBe('connection')
    expect(error.retryable).toBe(false)
    expect(error.taskUUID).toBe('sync-2')
    expect(error.message).toContain('Permanently disconnected after 2 reconnection attempts')
    server.state.down = false
    await client.disconnect()
  })

  it('reports an async task between polls as one that may be running when reconnecting gives up', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      deliver(task.taskType === 'imageInference'
        ? ack(task.taskUUID)
        : { data: [{ taskType: 'getResponse', taskUUID: task.taskUUID, status: 'processing' }] })
    })
    const client = await clientOn(server, { maxReconnectAttempts: 2 })

    const outcome = failureOf(client.run({ ...imageParams, taskUUID: 'ws-async-2' } as never))
    await waitFor(() => server.sentOn('getResponse').length === 1)
    server.state.down = true
    server.drop()
    const error = await outcome

    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getResponse for ws-async-2')
    server.state.down = false
    await client.disconnect()
  })

  it('reports a WebSocket poll that outlived config.timeout as one whose task may be running', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      if (task.taskType === 'imageInference') { deliver(ack(task.taskUUID)) }
    })
    const client = await clientOn(server, { timeout: 300, pollTimeout: 60_000 })

    const error = await failureOf(client.run({ ...imageParams, taskUUID: 'ws-async-1' } as never))

    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getResponse for ws-async-1')
    await client.disconnect()
  })
})

describe('a REST poll that fails', () => {
  const json = (status: number, body: unknown) => ({
    ok: status < 400, status, statusText: String(status), json: async () => body,
  })

  const resetError = () => new TypeError('fetch failed', {cause: Object.assign(new Error('socket hang up'), { code: 'ECONNRESET' })})

  const restClient = async (
    fetchImpl: (url: string, init: RequestInit) => Promise<unknown>,
    extra: Record<string, unknown> = {},
  ) => createClient({
    apiKey: 'k',
    transport: 'rest',
    maxRetries: 1,
    retryDelay: 1,
    dependencies: { fetch: fetchImpl as unknown as typeof fetch },
    ...extra,
  })

  const taskOf = (init: RequestInit) => {
    return (JSON.parse(String(init.body)) as Record<string, unknown>[])[0]!
  }

  type Reply = (taskUUID: string) => unknown

  const pollsFailWith = (failure: () => Promise<unknown>, submitted: Reply) => {
    return async (_url: string, init: RequestInit) => {
      const task = taskOf(init)
      if (task.taskType === 'getResponse') { return failure() }
      return json(200, submitted(task.taskUUID as string))
    }
  }

  it.each([
    ['a network error', async () => { throw resetError() }], ['a 503 with no body', async () => json(503, null)], ['a 503 with an error', async () => json(503, { errors: [{ code: 'serviceUnavailable', message: 'unavailable' }] })],
  ])('reports %s as a failure whose task may be running', async (_case, failure) => {
    const client = await restClient(pollsFailWith(failure, ack))

    const error = await failureOf(client.run({ ...imageParams, taskUUID: 'rest-async' } as never))

    expect(error.retryable).toBe(false)
    expect(error.taskUUID).toBe('rest-async')
    expect(error.message).toContain('getResponse for rest-async')
  })

  it('reports a sync task handed off to polling the same way', async () => {
    const processing = (taskUUID: string) => ({ data: [{ taskType: 'imageInference', taskUUID, status: 'processing' }] })
    const client = await restClient(pollsFailWith(async () => { throw resetError() }, processing))

    const error = await failureOf(client.run({ ...imageParams, taskUUID: 'rest-sync', deliveryMethod: 'sync' } as never))

    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getResponse for rest-sync')
  })

  it('reports a poll that outlived config.timeout the same way', async () => {
    const hang = async (_url: string, init: RequestInit) => {
      const task = taskOf(init)
      if (task.taskType !== 'getResponse') { return json(200, ack(task.taskUUID as string)) }
      return new Promise((_, reject) => {
        init.signal?.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })))
      })
    }
    const client = await restClient(hang, { timeout: 200, pollTimeout: 60_000, maxRetries: 0 })

    const error = await failureOf(client.run({ ...imageParams, taskUUID: 'rest-slow' } as never))

    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getResponse for rest-slow')
  })

  it('reports a sync task whose reply is not JSON as one that may have run', async () => {
    const client = await restClient(async () => ({
      ok: true,
      status: 200,
      statusText: 'OK',
      json: async () => { throw new SyntaxError('Unexpected end of JSON input') },
    }))

    const error = await failureOf(client.run({ ...imageParams, taskUUID: 'sync-parse', deliveryMethod: 'sync' } as never))

    expect(error.retryable).toBe(false)
    expect(error.taskUUID).toBe('sync-parse')
  })
})
