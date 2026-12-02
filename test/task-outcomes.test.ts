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
  advance,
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

type ScriptedSocket = {
  readyState: number
  onopen: ((event: unknown) => void) | null
  onclose: ((event: unknown) => void) | null
  onmessage: ((event: unknown) => void) | null
  onerror: ((event: unknown) => void) | null
  send: (data: string) => void
  close: () => void
}

// Answers authentication only after `authReplyAfter` ms, never when it is
// undefined. A closed socket stays CLOSING for `closingFor` ms and still
// delivers frames meanwhile, as the `ws` package does.
type Script = { authReplyAfter?: number, closingFor?: number }

const scriptedServer = ({ authReplyAfter, closingFor = 0 }: Script) => {
  const sockets: ScriptedSocket[] = []
  const WebSocket = function () {
    const socket: ScriptedSocket = {
      readyState: 0,
      onopen: null,
      onclose: null,
      onmessage: null,
      onerror: null,
      send: (data: string) => {
        const [task] = JSON.parse(data) as Array<{ taskType: string }>
        if (task?.taskType !== 'authentication' || authReplyAfter === undefined) { return }
        const reply = { data: [{ taskType: 'authentication', connectionSessionUUID: 's' }] }
        setTimeout(() => socket.onmessage?.({ data: JSON.stringify(reply) }), authReplyAfter)
      },
      close: () => {
        if (socket.readyState >= 2) { return }
        socket.readyState = 2
        setTimeout(() => {
          socket.readyState = 3
          socket.onclose?.({})
        }, closingFor)
      },
    }
    sockets.push(socket)
    setTimeout(() => {
      socket.readyState = 1
      socket.onopen?.({})
    }, 1)
    return socket
  }
  return { sockets, WebSocket: WebSocket as unknown as ReturnType<typeof createServer>['WebSocket'] }
}

const scriptedTransport = (script: Script = {}) => {
  const server = scriptedServer(script)
  const transport = createWebSocketTransport({
    ...transportConfig(createServer()),
    dependencies: { WebSocket: server.WebSocket },
  })
  return { server, transport }
}

describe('WebSocket authentication cut short', () => {
  afterEach(() => { jest.useRealTimers() })

  it('leaves no timer behind when disconnect() comes during authentication', async () => {
    const { server, transport } = scriptedTransport()
    jest.useFakeTimers()
    const connecting = transport.connect().catch((error: unknown) => error)
    await advance(10, 1)
    expect(server.sockets).toHaveLength(1)

    const disconnecting = transport.disconnect()
    await advance(10, 1)
    await disconnecting
    await connecting

    expect(jest.getTimerCount()).toBe(0)
  })

  it('leaves no timer behind when the socket closes during authentication', async () => {
    const { server, transport } = scriptedTransport()
    jest.useFakeTimers()
    const connecting = transport.connect().catch((error: unknown) => error)
    await advance(10, 1)

    server.sockets[0]!.close()
    await advance(10, 1)
    const error = await connecting as RunwareError

    expect(error.message).toContain('closed before authentication completed')
    expect(jest.getTimerCount()).toBe(0)
  })

  it('leaves no timer behind when disconnect() follows an error during authentication', async () => {
    const { server, transport } = scriptedTransport()
    jest.useFakeTimers()
    const connecting = transport.connect().catch((error: unknown) => error)
    await advance(3, 1)
    server.sockets[0]!.onerror?.({ message: 'reset' })
    await connecting

    const disconnecting = transport.disconnect()
    await advance(10, 1)
    await disconnecting

    expect(jest.getTimerCount()).toBe(0)
  })

  it('stays disconnected when the authentication reply lands after disconnect()', async () => {
    const { transport } = scriptedTransport({ authReplyAfter: 10, closingFor: 50 })
    jest.useFakeTimers()
    const connecting = transport.connect().then(() => 'connected', (error: RunwareError) => error.message)
    await advance(3, 1)

    const disconnecting = transport.disconnect()
    await advance(100, 1)
    await disconnecting

    expect(await connecting).toBe('Client disconnected')
    expect(transport.isConnected()).toBe(false)
    expect(jest.getTimerCount()).toBe(0)
  })
})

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

  it('keeps reconnecting on its own after a connect() during a reconnect backoff fails', async () => {
    const server = createServer()
    server.onTask((task, deliver) => { deliver(success(task.taskUUID)) })
    const transport = createWebSocketTransport({ ...transportConfig(server), retryDelay: 300 })
    await transport.connect()
    server.state.down = true
    server.drop()
    await waitFor(() => server.sockets.length === 2)
    const frames: WsResponse[] = []
    transport.subscribeToTask('held-3', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'getResponse', taskUUID: 'held-3' })

    const outcome = await transport.connect().then(() => 'connected', () => 'failed')
    server.state.down = false
    await waitFor(() => frames.length === 1, 3000)

    expect(outcome).toBe('failed')
    expect(frames[0]!.data?.[0]?.taskUUID).toBe('held-3')
    await transport.disconnect()
  })

  it('stops reconnecting when a connect() that took over a reconnect has its key rejected', async () => {
    const server = createServer()
    const transport = createWebSocketTransport({ ...transportConfig(server), retryDelay: 300 })
    await transport.connect()
    server.state.down = true
    server.drop()
    await waitFor(() => server.sockets.length === 2)
    const frames: WsResponse[] = []
    transport.subscribeToTask('held-4', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'getResponse', taskUUID: 'held-4' })
    server.state.down = false
    server.state.rejectKey = true

    const outcome = await transport.connect().then(() => 'connected', () => 'failed')
    await sleep(600)

    expect(outcome).toBe('failed')
    expect(server.sockets).toHaveLength(3)
    expect(frames).toEqual([{ error: [{ code: 'authFailed', message: 'Invalid API key', taskUUID: 'held-4' }] }])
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

  it('reports an acknowledged async task whose held poll met a rejected key as one that may be running', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      if (task.taskType === 'imageInference') { deliver(ack(task.taskUUID)) }
    })
    const client = await clientOn(server, { retryDelay: 5000 })

    const outcome = failureOf(client.run({ ...imageParams, taskUUID: 'acked-1' } as never))
    await waitFor(() => server.received.length === 1)
    server.state.down = true
    server.drop()
    await sleep(1300)
    server.state.down = false
    server.state.rejectKey = true
    await client.connect().catch(() => {})
    const error = await outcome

    expect(error.code).toBe('auth')
    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getResponse for acked-1')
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

describe('a REST poll that fails', () => {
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

describe('a sync task whose reply was lost', () => {
  afterEach(() => { jest.useRealTimers() })

  const row = (taskUUID: string) => ({
    taskType: 'imageInference', taskUUID, imageUUID: 'img-1', imageURL: 'https://im.runware.ai/x.jpg', cost: 0.001,
  })
  const details = (taskUUID: string, response: unknown) => json(200, {
    data: [{
      taskType: 'getTaskDetails', taskUUID, request: [], response, 
    }],
  })
  const notFound = (taskUUID: string) => json(400, {errors: [{ code: 'taskNotFound', message: 'No task found', taskUUID }]})
  const running = (taskUUID: string) => details(taskUUID, null)
  const finished = (taskUUID: string) => details(taskUUID, { data: [row(taskUUID)], errors: [] })
  const empty = (taskUUID: string) => details(taskUUID, { data: [] })

  type Answer = (taskUUID: string) => unknown

  // Drops the submission's reply, then answers each getTaskDetails in turn,
  // repeating the last answer.
  const replyLostThen = (answers: Answer[]) => {
    const calls: string[] = []
    const fetchImpl = async (_url: string, init: RequestInit) => {
      const task = taskOf(init)
      calls.push(task.taskType as string)
      if (task.taskType !== 'getTaskDetails') { throw resetError() }
      const read = calls.filter((call) => call === 'getTaskDetails').length
      return answers[Math.min(read, answers.length) - 1]!(task.taskUUID as string)
    }
    return { calls, fetchImpl }
  }

  const settle = async (outcome: Promise<unknown>, ms: number) => {
    let settled: unknown = 'pending'
    outcome.then((value) => { settled = value }, (error: unknown) => { settled = error })
    await advance(ms)
    return settled
  }

  it('reads back the result over REST once the task is recorded', async () => {
    const { calls, fetchImpl } = replyLostThen([notFound,
      running,
      empty,
      finished])
    const client = await restClient(fetchImpl)
    jest.useFakeTimers()

    const results = await settle(client.run({ ...imageParams, taskUUID: 'lost-1', deliveryMethod: 'sync' } as never), 9000)

    expect(results).toEqual([row('lost-1')])
    expect(calls.filter((call) => call === 'getTaskDetails')).toHaveLength(4)
    expect(calls.filter((call) => call === 'imageInference')).toHaveLength(1)
  })

  it('fails with the error the task itself recorded', async () => {
    // The recorded error may come without the taskUUID, which the SDK then fills in.
    const failed = (taskUUID: string) => details(taskUUID, { data: [], errors: [{ code: 'inferenceError', message: 'The model failed' }] })
    const { fetchImpl } = replyLostThen([failed])
    const client = await restClient(fetchImpl)
    jest.useFakeTimers()

    const error = await settle(client.run({ ...imageParams, taskUUID: 'lost-2', deliveryMethod: 'sync' } as never), 2000) as RunwareError

    expect(error.code).toBe('provider')
    expect(error.message).toBe('The model failed')
    expect(error.taskUUID).toBe('lost-2')
  })

  it('gives up with the original error when the task stays unknown for 30s', async () => {
    const { calls, fetchImpl } = replyLostThen([notFound])
    const client = await restClient(fetchImpl)
    jest.useFakeTimers()
    const outcome = client.run({ ...imageParams, taskUUID: 'lost-3', deliveryMethod: 'sync' } as never)

    expect(await settle(outcome, 25_000)).toBe('pending')
    const error = await settle(outcome, 6000) as RunwareError

    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getTaskDetails for lost-3')
    // Reads at 1s, 2.5s, 4.75s and on, slowing to one every 10s, until 30s have passed.
    expect(calls.filter((call) => call === 'getTaskDetails')).toHaveLength(7)
  })

  it('gives up with the original error at the deadline while the task still runs', async () => {
    const { fetchImpl } = replyLostThen([running])
    const client = await restClient(fetchImpl)
    jest.useFakeTimers()
    const outcome = client.run({ ...imageParams, taskUUID: 'lost-4', deliveryMethod: 'sync' } as never, { timeout: 60_000 })

    expect(await settle(outcome, 59_900)).toBe('pending')
    const error = await settle(outcome, 200) as RunwareError

    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getTaskDetails for lost-4')
  })

  it('gives up with the original error when the read fails for another reason', async () => {
    const rejected = () => json(401, { errors: [{ code: 'invalidApiKey', message: 'Invalid API key' }] })
    const { calls, fetchImpl } = replyLostThen([rejected])
    const client = await restClient(fetchImpl)
    jest.useFakeTimers()

    const error = await settle(client.run({ ...imageParams, taskUUID: 'lost-5', deliveryMethod: 'sync' } as never), 2000) as RunwareError

    expect(error.message).toContain('getTaskDetails for lost-5')
    expect(calls).toEqual(['imageInference', 'getTaskDetails'])
  })

  it('stops reading back when the call is aborted', async () => {
    const { fetchImpl } = replyLostThen([running])
    const client = await restClient(fetchImpl)
    const controller = new AbortController()
    jest.useFakeTimers()
    const outcome = client.run({ ...imageParams, taskUUID: 'lost-6', deliveryMethod: 'sync' } as never, { signal: controller.signal })
    await settle(outcome, 3000)

    controller.abort()
    const error = await settle(outcome, 100) as RunwareError

    expect(error.code).toBe('aborted')
  })

  it('gives up at the deadline when a read hangs, retries included', async () => {
    const reads: number[] = []
    const started = Date.now()
    const fetchImpl = async (_url: string, init: RequestInit) => {
      if (taskOf(init).taskType !== 'getTaskDetails') { throw resetError() }
      reads.push(Date.now() - started)
      return new Promise((_, reject) => {
        init.signal?.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })))
      })
    }
    const client = await restClient(fetchImpl, { maxRetries: 3 })
    jest.useFakeTimers()
    const params = { ...imageParams, taskUUID: 'lost-14', deliveryMethod: 'sync' }
    const outcome = client.run(params as never, { timeout: 2000 })

    expect(await settle(outcome, 1900)).toBe('pending')
    const error = await settle(outcome, 200) as RunwareError

    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getTaskDetails for lost-14')
    expect(reads.every((at) => at < 2000)).toBe(true)
  })

  it('stops when the call is aborted during a read', async () => {
    const fetchImpl = async (_url: string, init: RequestInit) => {
      if (taskOf(init).taskType !== 'getTaskDetails') { throw resetError() }
      return new Promise((_, reject) => {
        init.signal?.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })))
      })
    }
    const client = await restClient(fetchImpl)
    const controller = new AbortController()
    jest.useFakeTimers()
    const params = { ...imageParams, taskUUID: 'lost-11', deliveryMethod: 'sync' }
    const outcome = client.run(params as never, { signal: controller.signal })
    await settle(outcome, 1500)

    controller.abort()
    const error = await settle(outcome, 100) as RunwareError

    expect(error.code).toBe('aborted')
  })

  it('keeps an error the server answered over WebSocket as it is', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      if (task.taskType === 'getTaskDetails') {
        deliver({
          data: [{
            taskType: 'getTaskDetails', taskUUID: task.taskUUID, request: [], response: { data: [row(task.taskUUID)] }, 
          }], 
        })
        return
      }
      deliver({ errors: [{ code: 'invalidWidth', message: 'Invalid width', taskUUID: task.taskUUID }] })
    })
    const client = await createClient({ apiKey: 'test', dependencies: { WebSocket: server.WebSocket }, retryDelay: 10 })

    const params = { ...imageParams, taskUUID: 'lost-13', deliveryMethod: 'sync' }
    const error = await failureOf(client.run(params as never))

    expect(error.code).toBe('validation')
    expect(server.sentOn('getTaskDetails')).toEqual([])
    await client.disconnect()
  })

  it('calls onResult for a result read back over WebSocket', async () => {
    const server = createServer()
    server.onTask((task, deliver, socket) => {
      if (task.taskType === 'getTaskDetails') {
        deliver({
          data: [{
            taskType: 'getTaskDetails', taskUUID: task.taskUUID, request: [], response: success(task.taskUUID), 
          }], 
        })
        return
      }
      if (socket.id === 1) { server.drop() }
    })
    const client = await createClient({ apiKey: 'test', dependencies: { WebSocket: server.WebSocket }, retryDelay: 10 })
    const seen: unknown[] = []

    const params = { ...imageParams, taskUUID: 'lost-15', deliveryMethod: 'sync' }
    await client.run(params as never, { onResult: (item) => { seen.push(item) } })

    expect(seen).toHaveLength(1)
    await client.disconnect()
  })

  it('settles at once when disconnect() comes while it waits to read again', async () => {
    const server = createServer()
    server.onTask((task, deliver, socket) => {
      if (task.taskType === 'getTaskDetails') {
        deliver({
          data: [{
            taskType: 'getTaskDetails', taskUUID: task.taskUUID, request: [], response: null, 
          }], 
        })
        return
      }
      if (socket.id === 1) { server.drop() }
    })
    const client = await createClient({ apiKey: 'test', dependencies: { WebSocket: server.WebSocket }, retryDelay: 10 })
    const params = { ...imageParams, taskUUID: 'lost-16', deliveryMethod: 'sync' }
    const outcome = failureOf(client.run(params as never))
    await waitFor(() => server.sentOn('getTaskDetails').length === 1)
    await sleep(50)

    const disconnectedAt = Date.now()
    await client.disconnect()
    const error = await outcome

    expect(Date.now() - disconnectedAt).toBeLessThan(500)
    expect(error.message).toContain('getTaskDetails for lost-16')
    expect(server.sockets).toHaveLength(2)
  })

  it('stops over WebSocket when the call is aborted between reads', async () => {
    const server = createServer()
    server.onTask((task, deliver, socket) => {
      if (task.taskType === 'getTaskDetails') {
        deliver({
          data: [{
            taskType: 'getTaskDetails', taskUUID: task.taskUUID, request: [], response: { data: [row(task.taskUUID)] }, 
          }], 
        })
        return
      }
      if (socket.id === 1) { server.drop() }
    })
    const client = await createClient({ apiKey: 'test', dependencies: { WebSocket: server.WebSocket }, retryDelay: 10 })
    await client.connect()
    const controller = new AbortController()
    const params = { ...imageParams, taskUUID: 'lost-12', deliveryMethod: 'sync' }
    const outcome = failureOf(client.run(params as never, { signal: controller.signal }))
    await waitFor(() => server.sockets.length === 2 && client.isConnected())
    await sleep(50)

    controller.abort()
    const error = await outcome

    expect(error.code).toBe('aborted')
    expect(server.sentOn('getTaskDetails')).toEqual([])
    await client.disconnect()
  })

  it.each([
    ['a task with several results', { ...imageParams, numberResults: 2, deliveryMethod: 'sync' }], ['async text, which the server does not dedupe', { taskType: 'textInference', model: 'x:1@1', deliveryMethod: 'async' }],
  ])('leaves %s to the caller', async (_case, params) => {
    const { calls, fetchImpl } = replyLostThen([finished])
    const client = await restClient(fetchImpl)

    const error = await failureOf(client.run({ ...params, taskUUID: 'lost-7' } as never))

    expect(error.retryable).toBe(false)
    expect(calls.every((call) => call !== 'getTaskDetails')).toBe(true)
  })

  it('leaves a task type the server does not record to the caller', async () => {
    const { calls, fetchImpl } = replyLostThen([finished])
    const client = await restClient(fetchImpl)

    const error = await failureOf(client.imageUpload({ image: 'data:image/png;base64,AA==', taskUUID: 'lost-8' } as never))

    expect(error.retryable).toBe(false)
    expect(calls).toEqual(['imageUpload'])
  })

  it('does not read back a sync task that reached the timeout of the call', async () => {
    const calls: string[] = []
    const hang = async (_url: string, init: RequestInit) => {
      calls.push(taskOf(init).taskType as string)
      return new Promise((_, reject) => {
        init.signal?.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })))
      })
    }
    const client = await restClient(hang)
    jest.useFakeTimers()

    const error = await settle(client.run({ ...imageParams, taskUUID: 'lost-9', deliveryMethod: 'sync' } as never, { timeout: 500 }), 3000) as RunwareError

    expect(error.code).toBe('timeout')
    expect(calls).toEqual(['imageInference'])
  })

  it('reads back a sync task cut off by a dropped connection over the new socket', async () => {
    const server = createServer()
    server.onTask((task, deliver, socket) => {
      if (task.taskType === 'getTaskDetails') {
        deliver({
          data: [{
            taskType: 'getTaskDetails', taskUUID: task.taskUUID, request: [], response: { data: [row(task.taskUUID)] }, 
          }], 
        })
        return
      }
      if (socket.id === 1) { server.drop() }
    })
    const client = await createClient({ apiKey: 'test', dependencies: { WebSocket: server.WebSocket }, retryDelay: 10 })
    await client.connect()

    const results = await client.run({ ...imageParams, taskUUID: 'lost-10', deliveryMethod: 'sync' } as never)

    expect(results as unknown).toEqual([row('lost-10')])
    expect(server.sentOn('imageInference')).toEqual([1])
    expect(server.sentOn('getTaskDetails')).toEqual([2])
    await client.disconnect()
  })
})
