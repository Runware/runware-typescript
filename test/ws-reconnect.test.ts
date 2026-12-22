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
import { parseApiError, type RunwareError } from '../src/errors'
import { createWebSocketTransport } from '../src/transport/websocket'

import {
  type Deliver,
  type Frame,
  sleep,
  waitFor,
  advance,
  createServer,
  transportConfig,
  conflict,
  successItem,
  success,
  imageParams,
} from './ws-server'

beforeEach(() => {
  spyOn(Math, 'random').mockReturnValue(0)
})

setDefaultTimeout(20_000)

afterEach(() => {
  jest.restoreAllMocks()
  jest.useRealTimers()
})

describe('WebSocket late errors', () => {
  const start = async () => {
    const server = createServer()
    const dependencies = { WebSocket: server.WebSocket }
    const client = await createClient({ apiKey: 'test-key', dependencies })
    await client.connect()
    let deliver: Deliver = () => {}
    server.onTask((_task, send) => { deliver = send })
    type Options = { signal?: AbortSignal, timeout?: number }
    const run = async (taskUUID: string, options?: Options) => client
      .run({ ...imageParams, taskUUID, deliveryMethod: 'sync' }, options)
      .then((items: unknown) => items, (error: unknown) => (error as RunwareError).code)
    return {
      server, client, run, deliver: (frame: Frame) => { deliver(frame) },
    }
  }
  const late = { errors: [{ code: 'invalidParams', message: 'Late error', taskUUID: 'gone' }] }

  it('a canceled run does not fail another one', async () => {
    const {
      server, client, run, deliver,
    } = await start()
    const controller = new AbortController()
    const canceled = run('gone', { signal: controller.signal })
    const other = run('other')
    await waitFor(() => server.received.length === 2)

    controller.abort()
    expect(await canceled).toBe('aborted')
    deliver(late)
    deliver(success('other'))

    expect(await other).toEqual([successItem('other')])
    await client.disconnect()
  })

  it('a run that timed out does not fail another one', async () => {
    const {
      server, client, run, deliver,
    } = await start()
    const expired = run('gone', { timeout: 20 })
    const other = run('other')
    await waitFor(() => server.received.length === 2)

    expect(await expired).toBe('timeout')
    deliver(late)
    deliver(success('other'))

    expect(await other).toEqual([successItem('other')])
    await client.disconnect()
  })
})

describe('WebSocket reconnect', () => {
  it('holds a request sent while reconnecting and sends it after authentication', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    server.state.authDelay = 20
    server.drop()
    await sleep(0)
    expect(transport.isConnected()).toBe(false)

    await transport.sendRequest({ taskType: 'getResponse', taskUUID: 'task-1' })

    await waitFor(() => server.received.length === 1)
    expect(server.received[0]!.socket).toBe(2)
    expect(server.log.filter((entry) => entry.startsWith('s2'))).toEqual([
      's2:auth', 's2:auth-ok', 's2:getResponse',
    ])
    await transport.disconnect()
  })

  it('sends an unanswered getResponse again after a reconnect', async () => {
    const server = createServer()
    server.onTask((task, deliver, socket) => {
      if (socket.id === 1) { return }
      deliver({ data: [{ taskUUID: task.taskUUID, taskType: 'getResponse', status: 'processing' }] })
    })
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    const frames: WsResponse[] = []
    transport.subscribeToTask('task-1', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'getResponse', taskUUID: 'task-1' })
    server.drop()

    await waitFor(() => frames.length === 1)
    expect(server.sentOn('getResponse')).toEqual([1, 2])
    expect(frames[0]!.data?.[0]?.status).toBe('processing')
    await transport.disconnect()
  })

  it('treats conflictTaskUUID on a resent async submission as its ACK', async () => {
    const server = createServer()
    server.onTask((task, deliver, socket) => {
      if (socket.id === 1) { return }
      deliver(conflict(task.taskUUID))
    })
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    const frames: WsResponse[] = []
    transport.subscribeToTask('task-1', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'imageInference', taskUUID: 'task-1', deliveryMethod: 'async' })
    server.drop()

    await waitFor(() => frames.length === 1)
    expect(server.sentOn('imageInference')).toEqual([1, 2])
    expect(frames[0]).toEqual({ data: [{ taskType: 'imageInference', taskUUID: 'task-1' }] })
    await transport.disconnect()
  })

  it('keeps conflictTaskUUID as an error for a resent read', async () => {
    const server = createServer()
    server.onTask((task, deliver, socket) => {
      if (socket.id === 1) { return }
      deliver(conflict(task.taskUUID))
    })
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    const frames: WsResponse[] = []
    transport.subscribeToTask('task-1', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'getResponse', taskUUID: 'task-1' })
    server.drop()

    await waitFor(() => frames.length === 1)
    expect(server.sentOn('getResponse')).toEqual([1, 2])
    expect(frames[0]?.error).toBeDefined()
    await transport.disconnect()
  })

  it('fails an async text task that may have run instead of sending it twice', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    const frames: WsResponse[] = []
    transport.subscribeToTask('task-1', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'textInference', taskUUID: 'task-1', deliveryMethod: 'async' })
    server.drop()

    await waitFor(() => frames.length === 1)
    await sleep(1100)
    expect(server.sentOn('textInference')).toEqual([1])
    const error = parseApiError(frames[0]!.error)
    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getResponse for task-1')
    await transport.disconnect()
  })

  it('waits a second after the original before resending an async submission', async () => {
    const server = createServer()
    server.onTask((task, deliver, socket) => {
      if (socket.id === 1) { return }
      deliver(conflict(task.taskUUID))
    })
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    const frames: WsResponse[] = []
    transport.subscribeToTask('task-1', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'imageInference', taskUUID: 'task-1', deliveryMethod: 'async' })
    server.drop()

    await waitFor(() => transport.isConnected())
    expect(server.sentOn('imageInference')).toEqual([1])

    await waitFor(() => frames.length === 1)
    const [original, resend] = server.received
    expect(resend!.at - original!.at).toBeGreaterThanOrEqual(1000)
    expect(frames[0]).toEqual({ data: [{ taskType: 'imageInference', taskUUID: 'task-1' }] })
    await transport.disconnect()
  })

  it('keeps conflictTaskUUID as an error when the request was sent only once', async () => {
    const server = createServer()
    server.onTask((task, deliver) => { deliver(conflict(task.taskUUID)) })
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    const frames: WsResponse[] = []
    transport.subscribeToTask('task-1', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'imageInference', taskUUID: 'task-1', deliveryMethod: 'async' })

    await waitFor(() => frames.length === 1)
    expect(parseApiError(frames[0]!.error).code).toBe('validation')
    await transport.disconnect()
  })

  it('fails a sync request that may have run instead of sending it twice', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    const frames: WsResponse[] = []
    transport.subscribeToTask('task-1', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'imageInference', taskUUID: 'task-1' })
    server.drop()

    await waitFor(() => frames.length === 1)
    await sleep(20)
    expect(server.sentOn('imageInference')).toEqual([1])
    const error = parseApiError(frames[0]!.error)
    expect(error.code).toBe('connection')
    expect(error.retryable).toBe(false)
    expect(error.taskUUID).toBe('task-1')
    expect(error.message).toContain('may still be running')
    expect(error.message).toContain('getTaskDetails for task-1')
    await transport.disconnect()
  })

  it('sends a sync request held during the reconnect exactly once', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    server.drop()
    await sleep(0)
    await transport.sendRequest({ taskType: 'imageInference', taskUUID: 'task-1' })

    await waitFor(() => server.received.length === 1)
    await sleep(20)
    expect(server.sentOn('imageInference')).toEqual([2])
    await transport.disconnect()
  })

  it('still throws when no reconnect is coming', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))

    await expect(transport.sendRequest({ taskType: 'getResponse', taskUUID: 'task-1' }))
      .rejects.toThrow('Not connected to WebSocket server')

    await transport.connect()
    await transport.disconnect()
    await expect(transport.sendRequest({ taskType: 'getResponse', taskUUID: 'task-1' }))
      .rejects.toThrow('Not connected to WebSocket server')
  })

  it('releases held requests when the client disconnects during an outage', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    server.state.down = true
    server.drop()
    await sleep(0)

    const frames: WsResponse[] = []
    transport.subscribeToTask('task-1', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'getResponse', taskUUID: 'task-1' })
    await sleep(50)

    await transport.disconnect()
    expect(frames).toHaveLength(1)
    expect(parseApiError(frames[0]!.error).message).toBe('Client disconnected')
    await expect(transport.sendRequest({ taskType: 'getResponse', taskUUID: 'task-2' }))
      .rejects.toThrow('Not connected to WebSocket server')
  })

  it('reports a rejected API key as an auth error and does not reconnect', async () => {
    const server = createServer()
    server.state.rejectKey = true
    const transport = createWebSocketTransport(transportConfig(server))

    const error = await transport.connect()
      .then(() => null, (reason: unknown) => reason as RunwareError)
    await sleep(300)

    expect(error?.code).toBe('auth')
    expect(error?.message).toBe('Invalid API key')
    expect(server.sockets).toHaveLength(1)
    await transport.disconnect()
  })

  it('stops reconnecting when the server rejects the API key on a reconnect', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()

    const frames: WsResponse[] = []
    transport.subscribeToTask('task-1', (frame) => { frames.push(frame) })
    await transport.sendRequest({ taskType: 'getResponse', taskUUID: 'task-1' })
    server.state.rejectKey = true
    server.drop()

    await waitFor(() => frames.length === 1)
    await sleep(300)
    expect(server.sockets).toHaveLength(2)
    expect(parseApiError(frames[0]!.error).code).toBe('auth')
    expect(transport.isConnected()).toBe(false)
    await expect(transport.sendRequest({ taskType: 'getResponse', taskUUID: 'task-2' }))
      .rejects.toThrow('Not connected to WebSocket server')
    await transport.disconnect()
  })

  it('reconnects once after a silent connection instead of every 30 seconds', async () => {
    jest.useFakeTimers()
    const server = createServer()
    server.state.silentSocket = 1
    const transport = createWebSocketTransport(transportConfig(server))

    const connecting = transport.connect()
    await advance(10, 1)
    await connecting

    await advance(300_000)
    expect(server.sockets).toHaveLength(2)
    expect(transport.isConnected()).toBe(true)

    jest.useRealTimers()
    await transport.disconnect()
  })
})

describe('run() over a dropping connection', () => {
  it('completes when the connection drops before the ACK', async () => {
    const server = createServer()
    server.onTask((task, deliver, socket) => {
      if (task.taskType === 'imageInference' && socket.id === 1) {
        server.drop()
        return
      }
      deliver(task.taskType === 'imageInference' ? conflict(task.taskUUID) : success(task.taskUUID))
    })
    const client = await createClient({
      apiKey: 'test',
      dependencies: { WebSocket: server.WebSocket },
      retryDelay: 10,
      timeout: 3000,
    })
    await client.connect()

    const results = await client.run(imageParams as never)
    expect((results[0] as Record<string, unknown>).imageURL).toBe('https://example.com/img.jpg')
    expect(server.sentOn('imageInference')).toEqual([1, 2])
    await client.disconnect()
  })

  it('completes when the connection is down while a poll is due', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      if (task.taskType === 'imageInference') {
        deliver({ data: [{ taskType: 'imageInference', taskUUID: task.taskUUID }] })
        server.state.down = true
        server.drop()
        setTimeout(() => { server.state.down = false }, 1200)
        return
      }
      deliver(success(task.taskUUID))
    })
    const client = await createClient({
      apiKey: 'test',
      dependencies: { WebSocket: server.WebSocket },
      retryDelay: 10,
      timeout: 5000,
    })
    await client.connect()

    const results = await client.run(imageParams as never)
    expect((results[0] as Record<string, unknown>).imageURL).toBe('https://example.com/img.jpg')
    expect(server.sentOn('getResponse').every((socket) => socket > 1)).toBe(true)
    await client.disconnect()
  })

  it('settles every request that was in flight when the connection dropped', async () => {
    const server = createServer()
    const expected = new Map<string, number>()
    let submissions = 0
    server.onTask((task, deliver, socket) => {
      if (task.taskType === 'imageInference' && task.deliveryMethod === 'async') {
        if (socket.id > 1) {
          deliver(conflict(task.taskUUID))
          return
        }
        expected.set(task.taskUUID, Number(task.numberResults) || 1)
        submissions += 1
        if (submissions === 3) {
          server.drop()
          return
        }
        deliver({ data: [{ taskType: 'imageInference', taskUUID: task.taskUUID }] })
        return
      }
      if (socket.id === 1) { return }
      if (task.taskType === 'getTaskDetails') {
        deliver({
          data: [{
            taskType: 'getTaskDetails', taskUUID: task.taskUUID, request: [], response: success(task.taskUUID), 
          }], 
        })
        return
      }
      if (task.taskType === 'modelSearch') {
        const result = {
          taskType: 'modelSearch',
          taskUUID: task.taskUUID,
          results: [],
          totalResults: 0,
        }
        deliver({ data: [result] })
        return
      }
      const count = expected.get(task.taskUUID) ?? 1
      const items = Array.from({ length: count }, (_, index) => successItem(task.taskUUID, `${task.taskUUID}-${index}`))
      deliver({ data: items })
    })
    const client = await createClient({
      apiKey: 'test',
      dependencies: { WebSocket: server.WebSocket },
      retryDelay: 10,
      timeout: 10_000,
    })
    await client.connect()

    type Outcome = { ok: true, value: unknown[] } | { ok: false, error: { code: string } }
    const settle = async (promise: Promise<unknown>): Promise<Outcome> => promise.then(
      (value) => ({ ok: true, value: value as unknown[] }),
      (error: unknown) => ({ ok: false, error: error as { code: string } }),
    )
    const sync = settle(client.run({ ...imageParams, deliveryMethod: 'sync' } as never))
    const search = settle(client.modelSearch({ search: 'flux' } as never))
    const single = settle(client.run(imageParams as never))
    const double = settle(client.run({ ...imageParams, numberResults: 2 } as never))
    await waitFor(() => server.received.length === 4)
    const last = settle(client.run(imageParams as never))

    const syncOutcome = await sync
    const searchOutcome = await search
    const singleOutcome = await single
    const doubleOutcome = await double
    const lastOutcome = await last
    expect(singleOutcome.ok && singleOutcome.value).toHaveLength(1)
    expect(doubleOutcome.ok && doubleOutcome.value).toHaveLength(2)
    expect(lastOutcome.ok && lastOutcome.value).toHaveLength(1)
    expect(searchOutcome.ok).toBe(true)
    // The sync task is read back, never sent again.
    expect(syncOutcome.ok && syncOutcome.value).toHaveLength(1)
    expect(server.sentOn('getTaskDetails')).toEqual([2])
    expect(server.sentOn('modelSearch')).toEqual([1, 2])
    const syncSends = server.received.filter((entry) => (
      entry.task.taskType === 'imageInference' && entry.task.deliveryMethod === 'sync'
    ))
    expect(syncSends.map((entry) => entry.socket)).toEqual([1])
    await client.disconnect()
  })

  it('rejects as soon as it is aborted while waiting for the ACK', async () => {
    const server = createServer()
    const client = await createClient({
      apiKey: 'test',
      dependencies: { WebSocket: server.WebSocket },
    })
    await client.connect()

    const controller = new AbortController()
    const started = Date.now()
    const outcome = client.run(imageParams as never, { signal: controller.signal })
      .then(() => null, (error: unknown) => error as RunwareError)
    await waitFor(() => server.received.length === 1)
    controller.abort()

    const error = await outcome
    expect(error?.code).toBe('aborted')
    expect(Date.now() - started).toBeLessThan(1000)
    await client.disconnect()
  })

  it('rejects as soon as it is aborted while a poll reply is pending', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      if (task.taskType === 'imageInference') {
        deliver({ data: [{ taskType: 'imageInference', taskUUID: task.taskUUID }] })
      }
    })
    const client = await createClient({
      apiKey: 'test',
      dependencies: { WebSocket: server.WebSocket },
    })
    await client.connect()

    const controller = new AbortController()
    const outcome = client.run(imageParams as never, { signal: controller.signal })
      .then(() => null, (error: unknown) => error as RunwareError)
    await waitFor(() => server.sentOn('getResponse').length === 1)
    const abortedAt = Date.now()
    controller.abort()

    const error = await outcome
    expect(error?.code).toBe('aborted')
    expect(Date.now() - abortedAt).toBeLessThan(200)
    await client.disconnect()
  })

  it('keeps waiting for the ACK while an outage outlasts the ACK window', async () => {
    const server = createServer()
    server.onTask((task, deliver, socket) => {
      if (task.taskType === 'imageInference' && socket.id === 1) {
        server.state.down = true
        server.drop()
        setTimeout(() => { server.state.down = false }, 45_000)
        return
      }
      deliver(task.taskType === 'imageInference' ? conflict(task.taskUUID) : success(task.taskUUID))
    })
    const client = await createClient({
      apiKey: 'test',
      dependencies: { WebSocket: server.WebSocket },
      retryDelay: 10,
    })
    jest.useFakeTimers()
    const connecting = client.connect()
    await advance(10, 1)
    await connecting

    let outcome: unknown
    client.run(imageParams as never).then(
      (results) => { outcome = results },
      (error: Error) => { outcome = error },
    )
    await advance(80_000)

    expect(outcome).toBeArray()
    expect(server.sentOn('imageInference')).toEqual([1, server.sockets.length])

    jest.useRealTimers()
    await client.disconnect()
  })
})

describe('connecting on the first request', () => {
  const answerEverything = (server: ReturnType<typeof createServer>) => {
    server.onTask((task, deliver) => {
      deliver(task.taskType === 'imageInference'
        ? { data: [{ taskType: 'imageInference', taskUUID: task.taskUUID }] }
        : success(task.taskUUID))
    })
  }

  const clientOn = async (server: ReturnType<typeof createServer>) => createClient({
    apiKey: 'test',
    dependencies: { WebSocket: server.WebSocket },
    retryDelay: 10,
    timeout: 3000,
  })

  it('connects when run() is called before connect()', async () => {
    const server = createServer()
    answerEverything(server)
    const client = await clientOn(server)

    const results = await client.run(imageParams as never)

    expect((results[0] as Record<string, unknown>).imageURL).toBe('https://example.com/img.jpg')
    expect(server.sockets).toHaveLength(1)
    await client.disconnect()
  })

  it('opens one socket for requests made at the same time', async () => {
    const server = createServer()
    answerEverything(server)
    const client = await clientOn(server)

    const first = client.run(imageParams as never)
    const second = client.run(imageParams as never)
    const read = client.getResponse({ taskUUID: 'task-1' } as never)
    await Promise.all([first, second, read])

    expect(server.sockets).toHaveLength(1)
    expect(server.log.filter((entry) => entry.endsWith(':auth'))).toEqual(['s1:auth'])
    await client.disconnect()
  })

  it('connects again for a request after disconnect()', async () => {
    const server = createServer()
    answerEverything(server)
    const client = await clientOn(server)
    await client.connect()
    await client.disconnect()

    await client.run(imageParams as never)

    expect(server.sockets).toHaveLength(2)
    await client.disconnect()
  })

  it('keeps the open socket when connect() is called again', async () => {
    const server = createServer()
    const client = await clientOn(server)

    await client.connect()
    await client.connect()

    expect(server.sockets).toHaveLength(1)
    await client.disconnect()
  })

  it('still reconnects after connect() replaced a reconnect that was opening', async () => {
    const server = createServer()
    answerEverything(server)
    const client = await clientOn(server)
    await client.connect()
    server.state.authDelay = 50
    server.drop()
    await waitFor(() => server.log.includes('s2:auth'))

    await client.connect()
    server.state.authDelay = 1
    await waitFor(() => server.log.includes('s3:auth-ok'))
    server.drop()

    await waitFor(() => server.log.includes('s4:auth-ok'))
    await client.run(imageParams as never)
    expect(server.sentOn('imageInference')).toEqual([4])
    await client.disconnect()
  })

  it('shares the attempt with connect() called at the same time', async () => {
    const server = createServer()
    answerEverything(server)
    const client = await clientOn(server)

    await Promise.all([client.connect(), client.run(imageParams as never)])

    expect(server.sockets).toHaveLength(1)
    await client.disconnect()
  })

  it('completes when connect() is called while its first connection opens', async () => {
    const server = createServer()
    answerEverything(server)
    const client = await clientOn(server)

    server.state.authDelay = 50
    const running = client.run(imageParams as never)
    await waitFor(() => server.log.includes('s1:auth'))
    await client.connect()
    await running

    expect(server.sockets).toHaveLength(1)
    expect(server.sentOn('imageInference')).toEqual([1])
    await client.disconnect()
  })

  it('rejects instead of hanging when disconnect() is called while its first connection opens', async () => {
    const server = createServer()
    answerEverything(server)
    const client = await clientOn(server)

    server.state.authDelay = 50
    const running = client.run(imageParams as never).catch((caught: unknown) => caught)
    await waitFor(() => server.log.includes('s1:auth'))
    await client.disconnect()
    const error = await running as RunwareError

    expect(error.code).toBe('connection')
    expect(error.message).toBe('Client disconnected')
  })

  it('waits for a reconnect under way instead of opening another socket', async () => {
    const server = createServer()
    answerEverything(server)
    const client = await clientOn(server)
    await client.connect()
    server.state.authDelay = 20
    server.drop()
    await sleep(0)

    await client.run(imageParams as never)

    expect(server.sockets).toHaveLength(2)
    expect(server.sentOn('imageInference')).toEqual([2])
    await client.disconnect()
  })
})

describe('timeouts over WebSocket', () => {
  const silentClient = async () => {
    const server = createServer()
    const client = await createClient({
      apiKey: 'test',
      dependencies: { WebSocket: server.WebSocket },
      retryDelay: 10,
      timeout: 3000,
    })
    return client
  }

  it('reports a sync task that timed out as one that may still be running', async () => {
    const client = await silentClient()

    const error = await client.run({ ...imageParams, taskUUID: 'task-1', deliveryMethod: 'sync' } as never, { timeout: 50 })
      .catch((caught: unknown) => caught) as RunwareError

    expect(error.code).toBe('timeout')
    expect(error.retryable).toBe(false)
    expect(error.taskUUID).toBe('task-1')
    expect(error.message).toContain('getTaskDetails for task-1')
    await client.disconnect()
  })

  it('reports an async task with no ACK as one that may still be running', async () => {
    const server = createServer()
    const client = await createClient({
      apiKey: 'test',
      dependencies: { WebSocket: server.WebSocket },
      retryDelay: 10,
    })
    jest.useFakeTimers()
    const connecting = client.connect()
    await advance(10, 1)
    await connecting

    let outcome: unknown
    client.run({ ...imageParams, taskUUID: 'task-1' } as never).then(
      (results) => { outcome = results },
      (error: Error) => { outcome = error },
    )
    await advance(31_000)

    const error = outcome as RunwareError
    expect(error.message).toContain('ACK not received for task task-1')
    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getResponse for task-1')

    jest.useRealTimers()
    await client.disconnect()
  })

  it('reports a sync request held through an outage as one that never ran', async () => {
    const server = createServer()
    const { WebSocket } = server
    const client = await createClient({ apiKey: 'test', dependencies: { WebSocket }, retryDelay: 200 })
    await client.connect()
    server.state.down = true
    server.drop()
    await waitFor(() => server.sockets.length === 2)

    try {
      const error = await client.run({ ...imageParams, taskUUID: 'held-1', deliveryMethod: 'sync' } as never, { timeout: 100 })
        .catch((caught: unknown) => caught) as RunwareError

      expect(server.received).toEqual([])
      expect(error.code).toBe('timeout')
      expect(error.retryable).toBe(true)
      expect(error.message).toContain('was never sent')
      expect(error.message).not.toContain('may still be running')
    } finally {
      server.state.down = false
      await client.disconnect()
    }
  })

  it('reports a sync task that timed out after part of its results as one that may still be running', async () => {
    const server = createServer()
    server.onTask((task, deliver) => { deliver(success(task.taskUUID)) })
    const { WebSocket } = server
    const client = await createClient({ apiKey: 'test', dependencies: { WebSocket }, retryDelay: 10 })

    const error = await client.run({
      ...imageParams, taskUUID: 'partial-1', deliveryMethod: 'sync', numberResults: 2,
    } as never, { timeout: 100 }).catch((caught: unknown) => caught) as RunwareError

    expect(error.code).toBe('timeout')
    expect(error.retryable).toBe(false)
    expect(error.message).toContain('getTaskDetails for partial-1')
    await client.disconnect()
  })

  it('reports an async request held through an outage as one that never ran', async () => {
    const server = createServer()
    const client = await createClient({
      apiKey: 'test', dependencies: { WebSocket: server.WebSocket }, retryDelay: 10, pollTimeout: 1000,
    })
    jest.useFakeTimers()
    const connecting = client.connect()
    await advance(10, 1)
    await connecting
    server.state.down = true
    server.drop()
    await advance(10, 1)

    try {
      let outcome: unknown
      client.run({ ...imageParams, taskUUID: 'held-2' } as never).then(
        (results) => { outcome = results },
        (error: Error) => { outcome = error },
      )
      await advance(31_000)

      const error = outcome as RunwareError
      expect(server.received).toEqual([])
      expect(error.code).toBe('timeout')
      expect(error.retryable).toBe(true)
      expect(error.message).toMatch(/after 30\d{3}ms waiting for the connection, and was never sent/)
      expect(error.message).not.toContain('may still be running')
    } finally {
      jest.useRealTimers()
      server.state.down = false
      await client.disconnect()
    }
  })

  it('keeps a read that timed out as retryable', async () => {
    const client = await silentClient()

    const error = await client.modelSearch({ search: 'x' } as never, { timeout: 50 })
      .catch((caught: unknown) => caught) as RunwareError

    expect(error.code).toBe('timeout')
    expect(error.retryable).toBe(true)
    await client.disconnect()
  })
})
