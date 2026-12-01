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

import { createWebSocketTransport } from '../src/transport/websocket'

import {
  createServer,
  sleep,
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

type Outcome = { retryable: boolean, message: string, taskUUID?: string }

describe('WebSocket connection rules', () => {
  it('lets a third connect() join the second after connect(), disconnect() and connect()', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))

    const first = transport.connect().catch(() => {})
    void transport.disconnect()
    const second = transport.connect()
    await first
    await transport.connect()
    await second

    expect(server.sockets).toHaveLength(2)
    expect(transport.isConnected()).toBe(true)
    await transport.disconnect()
  })

  it('connect() opening when the reconnect backoff timer fires is not replaced', async () => {
    const server = createServer()
    const transport = createWebSocketTransport({ ...transportConfig(server), retryDelay: 100 })
    await transport.connect()
    server.state.down = true
    server.drop()
    await waitFor(() => server.sockets.length === 2)
    await sleep(20) // s2 failed, 100ms backoff armed
    server.state.down = false
    server.state.authDelay = 300
    const outcome = await transport.connect().then(() => 'connected', (error: Error) => error.message)
    expect(outcome).toBe('connected')
    await transport.disconnect()
  })

  it('an attempt connect() replaced leaves no backoff timer behind', async () => {
    const server = createServer()
    const transport = createWebSocketTransport({ ...transportConfig(server), retryDelay: 100 })
    await transport.connect()
    server.state.authDelay = 50
    server.drop()
    await waitFor(() => server.log.includes('s2:auth'))
    server.state.authDelay = 1
    await transport.connect() // replaces the reconnect's attempt, connects on s3
    await sleep(300)
    expect(server.sockets).toHaveLength(3)
    expect(transport.isConnected()).toBe(true)
    await transport.disconnect()
  })

  it('a connection made after disconnect() reconnects after a drop', async () => {
    const server = createServer()
    const transport = createWebSocketTransport(transportConfig(server))
    await transport.connect()
    await transport.disconnect()
    await transport.connect()
    server.drop()
    await waitFor(() => transport.isConnected() && server.sockets.length === 3, 2000)
    expect(server.sockets).toHaveLength(3)
    await transport.disconnect()
  })

  it('a WebSocket async task still processing at pollTimeout may still run', async () => {
    const { createClient } = await import('../src/index')
    const server = createServer()
    server.onTask((task, deliver) => {
      if (task.taskType === 'imageInference') {
        deliver({ data: [{ taskType: 'imageInference', taskUUID: task.taskUUID }] })
        return
      }
      deliver({ data: [{ taskType: 'getResponse', taskUUID: task.taskUUID, status: 'processing' }] })
    })
    const client = await createClient({ apiKey: 'k', dependencies: { WebSocket: server.WebSocket }, pollTimeout: 1200 })
    const error = await client.run({ taskType: 'imageInference', model: 'a:1@1', taskUUID: 'k18' } as never).catch((caught: unknown) => caught) as { retryable: boolean, message: string, taskUUID?: string }
    expect(error.retryable).toBe(false)
    expect(error.taskUUID).toBe('k18')
    expect(error.message).toContain('getResponse for k18')
    await client.disconnect()
  })

  it('a REST sync task handed off and still processing at pollTimeout names getResponse', async () => {
    const { createClient } = await import('../src/index')
    const fetchImpl = async (_url: string, init: RequestInit) => {
      const [task] = JSON.parse(String(init.body)) as Array<Record<string, unknown>>
      return {
        ok: true,
        status: 200,
        statusText: 'OK',
        json: async () => ({ data: [{ taskType: task!.taskType, taskUUID: task!.taskType === 'getResponse' ? 'k19' : task!.taskUUID, status: 'processing' }] }),
      }
    }
    const client = await createClient({
      apiKey: 'k', transport: 'rest', pollTimeout: 1200, dependencies: { fetch: fetchImpl as unknown as typeof fetch }, 
    })
    const error = await client.run({
      taskType: 'imageInference', model: 'a:1@1', taskUUID: 'k19', deliveryMethod: 'sync', 
    } as never).catch((caught: unknown) => caught) as Outcome
    expect(error.retryable).toBe(false)
    expect(error.taskUUID).toBe('k19')
    expect(error.message).toContain('getResponse for k19')
  })

  it('a rejected key whose close arrives a tick later opens no second socket', async () => {
    const server = createServer()
    const RealWebSocket = server.WebSocket as unknown as (...args: unknown[]) => Record<string, any>
    const Delayed = function (...args: unknown[]) {
      const socket = RealWebSocket(...args)
      const send = socket.send
      socket.send = (data: string) => {
        const [task] = JSON.parse(data)
        if (task.taskType !== 'authentication') { send(data); return }
        setTimeout(() => {
          socket.onmessage?.({ data: JSON.stringify({ errors: [{ code: 'invalidApiKey', message: 'Invalid API key', taskUUID: 'N/A' }] }) })
          setTimeout(() => { socket.readyState = 3; socket.onclose?.({}) }, 5)
        }, 1)
      }
      return socket
    }
    const transport = createWebSocketTransport({
      ...transportConfig(server),
      dependencies: { WebSocket: Delayed as never },
    })
    const error = await transport.connect().then(() => null, (reason: { code: string }) => reason)
    await sleep(300)
    expect(error?.code).toBe('auth')
    expect(server.sockets).toHaveLength(1)
    await transport.disconnect()
  })

  it('a reconnect that succeeded gives the next outage the full attempt budget', async () => {
    const server = createServer()
    const transport = createWebSocketTransport({
      ...transportConfig(server),
      maxReconnectAttempts: 2,
      retryDelay: 20,
    })
    await transport.connect()

    for (let outage = 0; outage < 2; outage++) {
      server.state.down = true
      server.drop()
      const before = server.sockets.length
      await waitFor(() => server.sockets.length === before + 1) // one reconnect attempt fails
      await sleep(5)
      server.state.down = false
      await waitFor(() => transport.isConnected(), 2000)
    }
    expect(transport.isConnected()).toBe(true)
    await transport.disconnect()
  })

  it('disconnect() during a reconnect backoff leaves no backoff timer', async () => {
    const BACKOFF = 777
    const pending = new Set<unknown>()
    const realSetTimeout = globalThis.setTimeout
    const realClearTimeout = globalThis.clearTimeout
    type Handler = (...args: unknown[]) => void
    globalThis.setTimeout = ((handler: Handler, delay?: number, ...args: unknown[]) => {
      let id: unknown
      const wrapped = (...inner: unknown[]) => { pending.delete(id); handler(...inner) }
      id = realSetTimeout(wrapped, delay, ...args)
      if (delay === BACKOFF) { pending.add(id) }
      return id
    }) as typeof setTimeout
    globalThis.clearTimeout = ((id: unknown) => {
      pending.delete(id)
      realClearTimeout(id as never)
    }) as typeof clearTimeout
    try {
      const server = createServer()
      const config = { ...transportConfig(server), retryDelay: BACKOFF }
      const transport = createWebSocketTransport(config)
      await transport.connect()
      server.state.down = true
      server.drop()
      await waitFor(() => pending.size === 1)
      await transport.disconnect()
      expect(pending.size).toBe(0)
    } finally {
      globalThis.setTimeout = realSetTimeout
      globalThis.clearTimeout = realClearTimeout
    }
  })

  it('connect() after a rejected key reports a later network failure as a connection error', async () => {
    const server = createServer()
    server.state.rejectKey = true
    const transport = createWebSocketTransport(transportConfig(server))
    const first = await transport.connect().then(() => null, (reason: { code: string }) => reason)
    expect(first?.code).toBe('auth')

    server.state.rejectKey = false
    server.state.authDelay = 200
    type Reason = { code: string, message: string }
    const second = transport.connect().then(() => null, (reason: Reason) => reason)
    await waitFor(() => server.log.includes('s2:auth'))
    server.drop() // the connection closes before authentication completes
    const error = await second
    expect(error?.code).toBe('connection')
    await transport.disconnect()
  })
})
