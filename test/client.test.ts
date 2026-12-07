import type { WebSocketTransport, WsResponse } from '../src/types/transport'
import type { ResponseCallback, TaskPayload } from '../src/types/sdk'
import type { SchemaKey } from '../src/types/task-map'

import {
  describe,
  it,
  expect,
  vi,
} from 'bun:test'

import {
  models,
  architectureTaskTypes,
  modalityTaskTypes,
} from '../src/types/task-map'

const createMockTransport = () => {
  const sentPayloads: TaskPayload[][] = []
  const taskCallbacks = new Map<string, ResponseCallback<WsResponse>>()

  const transport: WebSocketTransport = {
    type: 'websocket',
    connect: vi.fn().mockResolvedValue(undefined),
    ensureConnected: vi.fn().mockResolvedValue(undefined),
    disconnect: vi.fn().mockResolvedValue(undefined),
    isConnected: vi.fn().mockReturnValue(true),
    getSessionId: vi.fn().mockReturnValue('test-session'),
    getConnectedAt: vi.fn().mockReturnValue(0),
    sendRequest: vi.fn(async (data: TaskPayload | TaskPayload[]) => {
      const payload = Array.isArray(data) ? data : [data]
      sentPayloads.push(payload)
    }),
    subscribeToTask: vi.fn((taskUUID: string, callback: ResponseCallback<WsResponse>) => {
      taskCallbacks.set(taskUUID, callback)
    }),
    unsubscribeFromTask: vi.fn((taskUUID: string) => {
      taskCallbacks.delete(taskUUID)
    }),
  }

  return {
    transport,
    sentPayloads,
    simulateResponse: (taskUUID: string, data: Record<string, unknown>[]) => {
      const callback = taskCallbacks.get(taskUUID)
      if (callback) {
        callback({ data } as WsResponse)
      }
    },
    simulateError: (taskUUID: string, errorMessage: string) => {
      const callback = taskCallbacks.get(taskUUID)
      if (callback) {
        callback({ error: [{ message: errorMessage, taskUUID }] } as WsResponse)
      }
    },
    taskCallbacks,
  }
}

describe('normalizeTasks logic', () => {
  const normalizeTasks = (
    taskType: string,
    params: Record<string, unknown> | Record<string, unknown>[],
  ): TaskPayload[] => {
    const items = Array.isArray(params) ? params : [params]
    return items.map((item) => ({
      ...item,
      taskType,
      taskUUID: (item.taskUUID as string) ?? 'test-uuid',
    }))
  }

  it('wraps single params into an array', () => {
    const result = normalizeTasks('imageInference', { model: 'test' })
    expect(result).toHaveLength(1)
    expect(result[0]).toMatchObject({
      model: 'test',
      taskType: 'imageInference',
      taskUUID: 'test-uuid',
    })
  })

  it('preserves existing taskUUID', () => {
    const result = normalizeTasks('imageInference', {
      model: 'test',
      taskUUID: 'my-uuid',
    })
    expect(result[0].taskUUID).toBe('my-uuid')
  })

  it('handles array of params', () => {
    const result = normalizeTasks('imageInference', [{ model: 'a' }, { model: 'b' }])
    expect(result).toHaveLength(2)
    expect(result[0].taskType).toBe('imageInference')
    expect(result[1].taskType).toBe('imageInference')
  })

  it('injects taskType and does not clobber user params', () => {
    const result = normalizeTasks('caption', {
      model: 'test',
      inputs: { image: 'url' },
      customField: 42,
    })
    expect(result[0]).toMatchObject({
      model: 'test',
      inputs: { image: 'url' },
      customField: 42,
      taskType: 'caption',
    })
  })
})

describe('resolveTaskType logic', () => {

  const resolveTaskType = (
    schemaKey: SchemaKey | undefined,
    params: Record<string, unknown>,
  ): string => {
    if (typeof params.taskType === 'string') { return params.taskType }
    if (typeof params.model === 'string' && params.model in models) { return models[params.model].taskType }
    if (schemaKey && schemaKey in architectureTaskTypes) { return architectureTaskTypes[schemaKey] }
    if (schemaKey && schemaKey in modalityTaskTypes) { return modalityTaskTypes[schemaKey] }
    const model = typeof params.model === 'string' ? params.model : 'undefined'
    throw new Error(`Unknown model '${model}'.`)
  }

  it('uses explicit taskType from params when provided', () => {
    expect(resolveTaskType(undefined, { taskType: 'caption' }))
      .toBe('caption')
  })

  it('auto-resolves taskType from official model AIR', () => {
    expect(resolveTaskType(undefined, { model: 'runway:1@1' }))
      .toBe('videoInference')
  })

  it('auto-resolves caption model', () => {
    expect(resolveTaskType(undefined, { model: 'runware:150@2' }))
      .toBe('caption')
  })

  it('resolves taskType from architecture map', () => {
    expect(resolveTaskType('sdxl' as SchemaKey, {}))
      .toBe('imageInference')
  })

  it('resolves taskType from modality map', () => {
    expect(resolveTaskType('video' as SchemaKey, {}))
      .toBe('videoInference')
  })

  it('throws for unknown model without taskType or architecture', () => {
    expect(() => resolveTaskType(undefined, { model: 'civitai:123@456' }))
      .toThrow('Unknown model \'civitai:123@456\'')
  })

  it('explicit taskType takes priority over model AIR', () => {
    expect(resolveTaskType(undefined, { model: 'runway:1@1', taskType: 'override' }))
      .toBe('override')
  })

  it('model AIR takes priority over schema key', () => {
    // Even if schemaKey says sdxl (imageInference), the model says video
    expect(resolveTaskType('sdxl' as SchemaKey, { model: 'runway:1@1' }))
      .toBe('videoInference')
  })
})

describe('execute via mock WebSocket transport', () => {
  it('sends tasks and collects results', async () => {
    const { transport, simulateResponse } = createMockTransport()

    const taskUUID = 'uuid-1'
    const tasks: TaskPayload[] = [{
      taskType: 'imageInference',
      taskUUID,
      model: 'test',
      positivePrompt: 'hello',
    }]

    const resultPromise = new Promise<unknown[]>((resolve, reject) => {
      const results: unknown[] = []

      transport.subscribeToTask(taskUUID, (response) => {
        if ((response as any).error) {
          reject(new Error('Task error'))
          return
        }
        if (response.data) {
          results.push(...response.data)
          if (results.length >= 1) { resolve(results) }
        }
      })

      transport.sendRequest(tasks)
    })

    simulateResponse(taskUUID, [{ taskUUID, imageURL: 'https://result.jpg' }])

    const results = await resultPromise
    expect(results).toHaveLength(1)
    expect(results[0]).toMatchObject({ imageURL: 'https://result.jpg' })
  })

  it('handles multiple results from numberResults > 1', async () => {
    const { transport, simulateResponse } = createMockTransport()
    const taskUUID = 'uuid-multi'

    const resultPromise = new Promise<unknown[]>((resolve) => {
      const results: unknown[] = []

      transport.subscribeToTask(taskUUID, (response) => {
        if (response.data) {
          results.push(...response.data)
          if (results.length >= 3) { resolve(results) }
        }
      })

      transport.sendRequest([{
        taskType: 'imageInference',
        taskUUID,
        model: 'test',
        numberResults: 3,
      }])
    })

    simulateResponse(taskUUID, [{ taskUUID, imageURL: 'img1.jpg' }, { taskUUID, imageURL: 'img2.jpg' }])
    simulateResponse(taskUUID, [{ taskUUID, imageURL: 'img3.jpg' }])

    const results = await resultPromise
    expect(results).toHaveLength(3)
  })

  it('handles API errors', async () => {
    const { transport, simulateError } = createMockTransport()
    const taskUUID = 'uuid-err'

    const resultPromise = new Promise<unknown[]>((resolve, reject) => {
      transport.subscribeToTask(taskUUID, (response) => {
        if ((response as any).error) {
          const errors = (response as any).error
          const msg = Array.isArray(errors)
            ? errors.map((err: any) => err.message).join(', ')
            : errors.message
          reject(new Error(msg))
          return
        }
        if (response.data) { resolve(response.data) }
      })

      transport.sendRequest([{ taskType: 'imageInference', taskUUID, model: 'test' }])
    })

    simulateError(taskUUID, 'Insufficient credits')

    await expect(resultPromise).rejects.toThrow('Insufficient credits')
  })

  it('routes responses to correct task by UUID (no race condition)', async () => {
    const { transport, simulateResponse } = createMockTransport()

    const results1: unknown[] = []
    const results2: unknown[] = []

    const p1 = new Promise<void>((resolve) => {
      transport.subscribeToTask('task-a', (response) => {
        if (response.data) {
          results1.push(...response.data)
          resolve()
        }
      })
    })

    const p2 = new Promise<void>((resolve) => {
      transport.subscribeToTask('task-b', (response) => {
        if (response.data) {
          results2.push(...response.data)
          resolve()
        }
      })
    })

    const t1: TaskPayload = { taskType: 'imageInference', taskUUID: 'task-a', model: 'a' }
    const t2: TaskPayload = { taskType: 'imageInference', taskUUID: 'task-b', model: 'b' }
    transport.sendRequest([t1, t2])

    simulateResponse('task-b', [{ taskUUID: 'task-b', imageURL: 'b.jpg' }])
    simulateResponse('task-a', [{ taskUUID: 'task-a', imageURL: 'a.jpg' }])

    await Promise.all([p1, p2])

    expect(results1).toHaveLength(1)
    expect(results1[0]).toMatchObject({ imageURL: 'a.jpg' })
    expect(results2).toHaveLength(1)
    expect(results2[0]).toMatchObject({ imageURL: 'b.jpg' })
  })

  it('unsubscribeFromTask stops routing', () => {
    const { transport, simulateResponse } = createMockTransport()
    const received: unknown[] = []

    transport.subscribeToTask('task-x', (response) => {
      if (response.data) { received.push(...response.data) }
    })

    simulateResponse('task-x', [{ result: 1 }])
    expect(received).toHaveLength(1)

    transport.unsubscribeFromTask('task-x')

    simulateResponse('task-x', [{ result: 2 }])
    expect(received).toHaveLength(1)
  })
})

describe('REST transport sendRequest', () => {
  it('sends payload as JSON POST', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: [{ taskUUID: 'r1', imageURL: 'result.jpg' }] }),
    })

    const { createRestTransport } = await import('../src/transport/rest')

    const { createLogger } = await import('../src/logger')

    const transport = createRestTransport({
      apiKey: 'test-key',
      wsBaseUrl: 'wss://ws.test.com',
      httpBaseUrl: 'https://api.test.com',
      serverlessBaseUrl: 'https://serverless.test.com',
      transport: 'rest',
      timeout: 5000,
      pollTimeout: 5000,
      authTimeout: 5000,
      maxRetries: 0,
      retryDelay: 0,
      retryStrategy: 'exponential',
      maxReconnectAttempts: Infinity,
      debug: false,
      log: createLogger(false),
      dependencies: { fetch: mockFetch as unknown as typeof fetch },
    })

    await transport.sendRequest([{
      taskType: 'imageInference',
      taskUUID: 'r1',
      model: 'test-model',
    }])

    expect(mockFetch).toHaveBeenCalledTimes(1)
    const [url, options] = mockFetch.mock.calls[0]
    expect(url).toBe('https://api.test.com')
    expect(options.method).toBe('POST')
    expect(options.headers['Authorization']).toBe('Bearer test-key')
    expect(JSON.parse(options.body)).toEqual([{
      taskType: 'imageInference',
      taskUUID: 'r1',
      model: 'test-model',
    }])
  })

  it('throws on 401 with auth error', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      statusText: 'Unauthorized',
    })

    const { createRestTransport } = await import('../src/transport/rest')

    const { createLogger } = await import('../src/logger')

    const transport = createRestTransport({
      apiKey: 'bad-key',
      wsBaseUrl: 'wss://ws.test.com',
      httpBaseUrl: 'https://api.test.com',
      serverlessBaseUrl: 'https://serverless.test.com',
      transport: 'rest',
      timeout: 5000,
      pollTimeout: 5000,
      authTimeout: 5000,
      maxRetries: 0,
      retryDelay: 0,
      retryStrategy: 'exponential',
      maxReconnectAttempts: Infinity,
      debug: false,
      log: createLogger(false),
      dependencies: { fetch: mockFetch as unknown as typeof fetch },
    })

    const promise = transport.sendRequest([{ taskType: 'test', taskUUID: 'x', model: 'x' }])
    await expect(promise).rejects.toThrow('Authentication failed')
  })

  it('retries on 503 then succeeds', async () => {
    let calls = 0
    const mockFetch = vi.fn().mockImplementation(async () => {
      calls += 1
      if (calls < 3) {
        return {
          ok: false, status: 503, statusText: 'Service Unavailable', json: async () => null,
        }
      }
      return { ok: true, json: async () => ({ data: [{ taskUUID: 't1', imageURL: 'x.jpg' }] }) }
    })

    const { createRestTransport } = await import('../src/transport/rest')
    const { createLogger } = await import('../src/logger')

    const transport = createRestTransport({
      apiKey: 'k',
      wsBaseUrl: 'wss://ws.test.com',
      httpBaseUrl: 'https://api.test.com',
      serverlessBaseUrl: 'https://serverless.test.com',
      transport: 'rest',
      timeout: 5000,
      pollTimeout: 5000,
      authTimeout: 5000,
      maxRetries: 3,
      retryDelay: 1,
      retryStrategy: 'linear',
      maxReconnectAttempts: Infinity,
      debug: false,
      log: createLogger(false),
      dependencies: { fetch: mockFetch as unknown as typeof fetch },
    })

    const result = await transport.sendRequest([{ taskType: 'getResponse', taskUUID: 't1' }]) as any
    expect(calls).toBe(3)
    expect(result.data[0].imageURL).toBe('x.jpg')
  })

  const createTransportWith = async (mockFetch: unknown) => {
    const { createRestTransport } = await import('../src/transport/rest')
    const { createLogger } = await import('../src/logger')
    return createRestTransport({
      apiKey: 'k',
      wsBaseUrl: 'wss://ws.test.com',
      httpBaseUrl: 'https://api.test.com',
      serverlessBaseUrl: 'https://serverless.test.com',
      transport: 'rest',
      timeout: 5000,
      pollTimeout: 5000,
      authTimeout: 5000,
      maxRetries: 3,
      retryDelay: 1,
      retryStrategy: 'linear',
      maxReconnectAttempts: Infinity,
      debug: false,
      log: createLogger(false),
      dependencies: { fetch: mockFetch as unknown as typeof fetch },
    })
  }

  const gatewayTimeout = (code: string) => vi.fn().mockResolvedValue({
    ok: false,
    status: 504,
    statusText: 'Gateway Timeout',
    json: async () => ({ errors: [{ code, message: `${code} message` }] }),
  })

  it('does not resend a task the server stopped waiting for (504 failedTaskTimeout)', async () => {
    const mockFetch = gatewayTimeout('failedTaskTimeout')
    const transport = await createTransportWith(mockFetch)

    const syncTask = {
      taskType: 'imageInference', taskUUID: 't1', model: 'x', deliveryMethod: 'sync',
    }
    const error = await transport.sendRequest([syncTask]).catch((caught: unknown) => caught) as any

    expect(mockFetch).toHaveBeenCalledTimes(1)
    expect(error.statusCode).toBe(504)
    expect(error.retryable).toBe(false)
  })

  it('still retries any other 504 on a task it can send again', async () => {
    const mockFetch = gatewayTimeout('timeoutProvider')
    const transport = await createTransportWith(mockFetch)

    await expect(transport.sendRequest([{ taskType: 'getResponse', taskUUID: 't1' }]))
      .rejects.toThrow('timeoutProvider message')
    expect(mockFetch).toHaveBeenCalledTimes(4)
  })

  it('does not retry on 400', async () => {
    let calls = 0
    const mockFetch = vi.fn().mockImplementation(async () => {
      calls += 1
      return {
        ok: false, status: 400, statusText: 'Bad Request', json: async () => null,
      }
    })

    const { createRestTransport } = await import('../src/transport/rest')
    const { createLogger } = await import('../src/logger')

    const transport = createRestTransport({
      apiKey: 'k',
      wsBaseUrl: 'wss://ws.test.com',
      httpBaseUrl: 'https://api.test.com',
      serverlessBaseUrl: 'https://serverless.test.com',
      transport: 'rest',
      timeout: 5000,
      pollTimeout: 5000,
      authTimeout: 5000,
      maxRetries: 3,
      retryDelay: 1,
      retryStrategy: 'linear',
      maxReconnectAttempts: Infinity,
      debug: false,
      log: createLogger(false),
      dependencies: { fetch: mockFetch as unknown as typeof fetch },
    })

    await expect(transport.sendRequest([{ taskType: 'imageInference', taskUUID: 't1', model: 'x' }])).rejects.toThrow('HTTP 400')
    expect(calls).toBe(1)
  })

  it('aborts when external signal fires', async () => {
    const controller = new AbortController()
    const mockFetch = vi.fn().mockImplementation(async (_url, opts) => {
      // Wait until the signal aborts, then throw AbortError like real fetch
      return new Promise((_, reject) => {
        (opts as RequestInit).signal?.addEventListener('abort', () => {
          const err = new Error('aborted')
          err.name = 'AbortError'
          reject(err)
        })
      })
    })

    const { createRestTransport } = await import('../src/transport/rest')
    const { createLogger } = await import('../src/logger')

    const transport = createRestTransport({
      apiKey: 'k',
      wsBaseUrl: 'wss://ws.test.com',
      httpBaseUrl: 'https://api.test.com',
      serverlessBaseUrl: 'https://serverless.test.com',
      transport: 'rest',
      timeout: 5000,
      pollTimeout: 5000,
      authTimeout: 5000,
      maxRetries: 3,
      retryDelay: 1,
      retryStrategy: 'linear',
      maxReconnectAttempts: Infinity,
      debug: false,
      log: createLogger(false),
      dependencies: { fetch: mockFetch as unknown as typeof fetch },
    })

    const promise = transport.sendRequest(
      [{ taskType: 'imageInference', taskUUID: 't1', model: 'x' }],
      { signal: controller.signal },
    )

    setTimeout(() => controller.abort(), 10)

    await expect(promise).rejects.toThrow('Request aborted')
  })
})

describe('REST transport: what it sends again', () => {
  const createTransport = async (mockFetch: unknown, overrides: Record<string, unknown> = {}) => {
    const { createRestTransport } = await import('../src/transport/rest')
    const { createLogger } = await import('../src/logger')
    const retries: string[] = []
    const transport = createRestTransport({
      apiKey: 'k',
      wsBaseUrl: 'wss://ws.test.com',
      httpBaseUrl: 'https://api.test.com',
      serverlessBaseUrl: 'https://serverless.test.com',
      transport: 'rest',
      timeout: 20,
      pollTimeout: 5000,
      authTimeout: 5000,
      maxRetries: 3,
      retryDelay: 1,
      retryStrategy: 'linear',
      maxReconnectAttempts: Infinity,
      debug: false,
      log: createLogger(true, (entry) => {
        if (entry.category === 'retry') { retries.push(entry.message) }
      }),
      dependencies: { fetch: mockFetch as unknown as typeof fetch },
      ...overrides,
    })
    return { transport, retries }
  }

  const hangUntilAborted = async (_url: unknown, init: unknown) => new Promise((_, reject) => {
    const signal = (init as RequestInit).signal
    signal?.addEventListener('abort', () => {
      const error = new Error('aborted')
      error.name = 'AbortError'
      reject(error)
    })
  })

  const respond = (status: number, body: unknown) => ({
    ok: status < 400,
    status,
    statusText: String(status),
    json: async () => body,
  })

  const failureOf = async (sending: Promise<unknown>): Promise<any> => {
    return sending.catch((caught: unknown) => caught)
  }

  const conflict = (taskUUID: string) => ({ code: 'conflictTaskUUID', message: 'Conflicting taskUUID', taskUUID })

  const syncTask = {
    taskType: 'imageInference', taskUUID: 's1', model: 'x', deliveryMethod: 'sync',
  }
  const asyncTask = {
    taskType: 'imageInference', taskUUID: 'a1', model: 'x', deliveryMethod: 'async',
  }
  const readTask = { taskType: 'getResponse', taskUUID: 'r1' }

  const bunRefused = () => Object.assign(new Error('Unable to connect'), { code: 'ConnectionRefused' })

  describe('a task that may run twice', () => {
    it('is not sent again after its own timeout, and the error names it', async () => {
      const mockFetch = vi.fn().mockImplementation(hangUntilAborted)
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.code).toBe('timeout')
      expect(error.retryable).toBe(false)
      expect(error.taskUUID).toBe('s1')
      expect(error.taskType).toBe('imageInference')
      expect(error.message).toMatch(/^REST request timed out after 20ms\. The task may still be running/)
      expect(error.message).toContain('getTaskDetails for s1')
    })

    it('counts a task with no deliveryMethod as sync, which the server defaults to', async () => {
      const mockFetch = vi.fn().mockImplementation(hangUntilAborted)
      const { transport } = await createTransport(mockFetch)

      await transport.sendRequest([{ taskType: 'imageUpload', taskUUID: 'u1', image: 'x' }]).catch(() => {})

      expect(mockFetch).toHaveBeenCalledTimes(1)
    })

    it.each(['textInference', 'audioInference'])('counts an async %s as one, since the server runs a repeat again', async (taskType) => {
      const mockFetch = vi.fn().mockImplementation(hangUntilAborted)
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([{ ...asyncTask, taskType }]))

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.retryable).toBe(false)
    })

    it('is not sent again after a 5xx with no body, whose outcome is unknown', async () => {
      const mockFetch = vi.fn().mockResolvedValue(respond(502, null))
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.retryable).toBe(false)
      expect(error.taskUUID).toBe('s1')
    })

    it('is not sent again after a timeout the server reports, and the error says so', async () => {
      const mockFetch = vi.fn().mockResolvedValue(respond(504, {errors: [{ code: 'failedProviderTimeout', message: 'Provider timed out' }]}))
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.code).toBe('timeout')
      expect(error.retryable).toBe(false)
      expect(error.message).toContain('getTaskDetails for s1')
    })

    it('keeps a failure the server reports as is, since the task has ended', async () => {
      const mockFetch = vi.fn().mockResolvedValue(respond(502, {errors: [{ code: 'providerBadGateway', message: 'bad gateway' }]}))
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.message).toBe('bad gateway')
      expect(error.retryable).toBe(true)
    })

    it('is not sent again after a network error that may have come after sending', async () => {
      const failure = new TypeError('fetch failed', { cause: Object.assign(new Error('socket hang up'), { code: 'ECONNRESET' }) })
      const mockFetch = vi.fn().mockRejectedValue(failure)
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.code).toBe('connection')
      expect(error.retryable).toBe(false)
      expect(error.message).toMatch(/^The connection to the API failed: socket hang up\. The task may still/)
      expect(error.cause).toBe(failure)
    })

    it('makes the whole batch one when any task in it is', async () => {
      const mockFetch = vi.fn().mockImplementation(hangUntilAborted)
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([asyncTask, syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.taskUUID).toBeUndefined()
      expect(error.message).toContain('Read its result with getResponse or getTaskDetails for a1, s1.')
    })

    it.each([408, 429])('is sent again after a %i, which the server refused', async (status) => {
      const mockFetch = vi.fn()
        .mockResolvedValueOnce(respond(status, { errors: [{ code: 'refused', message: 'refused' }] }))
        .mockResolvedValue(respond(200, { data: [{ taskUUID: 's1', imageURL: 'x.jpg' }] }))
      const { transport } = await createTransport(mockFetch)

      const result = await transport.sendRequest([syncTask]) as any

      expect(mockFetch).toHaveBeenCalledTimes(2)
      expect(result.data[0].imageURL).toBe('x.jpg')
    })

    it('waits the retryAfter a refusal names before sending again', async () => {
      const mockFetch = vi.fn()
        .mockResolvedValueOnce(respond(429, {errors: [{ code: 'serviceOverloaded', message: 'busy', retryAfter: 0.05 }]}))
        .mockResolvedValue(respond(200, { data: [{ taskUUID: 's1', imageURL: 'x.jpg' }] }))
      const { transport, retries } = await createTransport(mockFetch)

      await transport.sendRequest([syncTask])

      expect(retries).toEqual(['Retrying after HTTP 429, attempt 1/3 in 50ms'])
    })

    it('takes the wait from the Retry-After header when the error has none', async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ...respond(429, { errors: [{ code: 'serviceOverloaded', message: 'busy' }] }),
        headers: new Headers({ 'Retry-After': '0' }),
      })
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(4)
      expect(error.apiCode).toBe('serviceOverloaded')
      expect(error.retryAfter).toBe(0)
    })

    const notSent = [
      ['Bun', bunRefused()],
      ['Node, refused', new TypeError('fetch failed', { cause: Object.assign(new Error('refused'), { code: 'ECONNREFUSED' }) })],
      ['Node, DNS', new TypeError('fetch failed', { cause: Object.assign(new Error('dns'), { code: 'ENOTFOUND' }) })],
      ['Node, DNS retry', new TypeError('fetch failed', { cause: Object.assign(new Error('dns'), { code: 'EAI_AGAIN' }) })],
      ['Node, no route', new TypeError('fetch failed', { cause: Object.assign(new Error('net'), { code: 'ENETUNREACH' }) })],
      ['Node, no host', new TypeError('fetch failed', { cause: Object.assign(new Error('host'), { code: 'EHOSTUNREACH' }) })],
      ['Node, connect timeout', new TypeError('fetch failed', { cause: Object.assign(new Error('slow'), { code: 'UND_ERR_CONNECT_TIMEOUT' }) })],
    ] as const

    it.each(notSent)('is sent again when the connection never opened (%s)', async (_runtime, failure) => {
      const mockFetch = vi.fn()
        .mockRejectedValueOnce(failure)
        .mockResolvedValue(respond(200, { data: [{ taskUUID: 's1', imageURL: 'x.jpg' }] }))
      const { transport } = await createTransport(mockFetch)

      await transport.sendRequest([syncTask])

      expect(mockFetch).toHaveBeenCalledTimes(2)
    })

    it('reports a connection that never opened as retryable, since nothing ran', async () => {
      const mockFetch = vi.fn().mockRejectedValue(bunRefused())
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(4)
      expect(error.code).toBe('connection')
      expect(error.retryable).toBe(true)
      expect(error.message).not.toContain('getTaskDetails')
    })
    it('marks a body that stopped arriving as a connection failure', async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        statusText: '200',
        json: async () => { throw new TypeError('terminated') },
      })
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.code).toBe('connection')
      expect(error.retryable).toBe(false)
      expect(error.taskUUID).toBe('s1')
    })

    it('keeps a body that is not JSON as a parse error', async () => {
      const mockFetch = vi.fn().mockResolvedValue({
        ok: true,
        status: 200,
        statusText: '200',
        json: async () => { throw new SyntaxError('Unexpected token <') },
      })
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(error.message).toContain('Failed to parse JSON response (HTTP 200)')
    })

    it('is sent again when Bun reports a cached DNS failure', async () => {
      const failure = Object.assign(new Error('Was there a typo in the url or port?'), { code: 'FailedToOpenSocket' })
      const mockFetch = vi.fn()
        .mockRejectedValueOnce(failure)
        .mockResolvedValue(respond(200, { data: [{ taskUUID: 's1' }] }))
      const { transport } = await createTransport(mockFetch)

      await transport.sendRequest([syncTask])

      expect(mockFetch).toHaveBeenCalledTimes(2)
    })

    it.each([521,
      522,
      523,
      525,
      526])('is sent again after a %i, which never reached the API', async (status) => {
      const mockFetch = vi.fn()
        .mockResolvedValueOnce(respond(status, null))
        .mockResolvedValue(respond(200, { data: [{ taskUUID: 's1' }] }))
      const { transport } = await createTransport(mockFetch)

      await transport.sendRequest([syncTask])

      expect(mockFetch).toHaveBeenCalledTimes(2)
    })

    it('does not report a request that never reached the API on any attempt as running', async () => {
      const mockFetch = vi.fn().mockResolvedValue(respond(521, null))
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(4)
      expect(error.message).toBe('HTTP 521: 521')
      expect(error.taskUUID).toBeUndefined()
    })

    it.each([520, 524])('is not sent again after a %i, which may come after the API took it', async (status) => {
      const mockFetch = vi.fn().mockResolvedValue(respond(status, null))
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([syncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.retryable).toBe(false)
    })
  })

  describe('a task that can be sent again', () => {
    it.each(['getResponse',
      'getTaskDetails',
      'modelSearch',
      'accountManagement'])('sends a %s again after its timeout', async (taskType) => {
      const mockFetch = vi.fn()
        .mockImplementationOnce(hangUntilAborted)
        .mockResolvedValue(respond(200, { data: [{ taskUUID: 'r1' }] }))
      const { transport, retries } = await createTransport(mockFetch)

      await transport.sendRequest([{ taskType, taskUUID: 'r1' }])

      expect(mockFetch).toHaveBeenCalledTimes(2)
      expect(retries).toEqual(['Retrying after timeout, attempt 1/3 in 1ms'])
    })

    it('sends a read again after a network error in Bun', async () => {
      const mockFetch = vi.fn()
        .mockRejectedValueOnce(bunRefused())
        .mockResolvedValue(respond(200, { data: [{ taskUUID: 'r1' }] }))
      const { transport } = await createTransport(mockFetch)

      await transport.sendRequest([readTask])

      expect(mockFetch).toHaveBeenCalledTimes(2)
    })

    it('sends an async submission again after a timeout and takes conflictTaskUUID as its ACK', async () => {
      const mockFetch = vi.fn()
        .mockImplementationOnce(hangUntilAborted)
        .mockResolvedValue(respond(400, { errors: [conflict('a1')] }))
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      const result = await transport.sendRequest([asyncTask]) as any

      expect(mockFetch).toHaveBeenCalledTimes(2)
      expect(result).toEqual({ data: [{ taskType: 'imageInference', taskUUID: 'a1' }] })
    }, 5000)

    it('keeps the reply\'s own rows next to the ACK for a conflict', async () => {
      const mockFetch = vi.fn()
        .mockImplementationOnce(hangUntilAborted)
        .mockResolvedValue(respond(200, {
          data: [{ taskType: 'imageInference', taskUUID: 'a2' }],
          errors: [conflict('a1')],
        }))
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      const result = await transport.sendRequest([asyncTask, { ...asyncTask, taskUUID: 'a2' }]) as any

      expect(result).toEqual({
        data: [
          { taskType: 'imageInference', taskUUID: 'a2' }, { taskType: 'imageInference', taskUUID: 'a1' },
        ],
      })
    }, 5000)

    it('waits at least 1s before sending an async submission again, also in a batch with a read', async () => {
      const mockFetch = vi.fn()
        .mockImplementationOnce(hangUntilAborted)
        .mockResolvedValue(respond(200, { data: [{ taskType: 'imageInference', taskUUID: 'a1' }] }))
      const { transport, retries } = await createTransport(mockFetch, { retryDelay: 0 })

      await transport.sendRequest([readTask, asyncTask])

      expect(retries).toEqual(['Retrying after timeout, attempt 1/3 in 1000ms'])
    }, 5000)

    it('says an async submission may be running when every resend failed', async () => {
      const mockFetch = vi.fn()
        .mockImplementationOnce(hangUntilAborted)
        .mockResolvedValue(respond(429, { errors: [{ code: 'rateLimitExceeded', message: 'slow down' }] }))
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      const error = await failureOf(transport.sendRequest([asyncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(4)
      expect(error.retryable).toBe(false)
      expect(error.taskUUID).toBe('a1')
      expect(error.message).toContain('getResponse for a1')
    }, 10000)

    it('keeps an async submission that never reached the API as retryable', async () => {
      const mockFetch = vi.fn()
        .mockResolvedValue(respond(429, { errors: [{ code: 'rateLimitExceeded', message: 'slow down' }] }))
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      const error = await failureOf(transport.sendRequest([asyncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(4)
      expect(error.retryable).toBe(true)
      expect(error.message).toBe('slow down')
    }, 10000)

    it.each([
      [400, { errors: [{ code: 'invalidWidth', message: 'Invalid width', parameter: 'width' }] }], [402, { errors: [{ code: 'insufficientCredits', message: 'Not enough credits' }] }],
    ])('reports an async submission the API turned down with a %i as it is', async (status, body) => {
      const mockFetch = vi.fn().mockResolvedValue(respond(status, body))
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      const error = await failureOf(transport.sendRequest([asyncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.message).toBe(body.errors[0]!.message)
      expect(error.taskUUID).toBeUndefined()
    })

    it('says an async submission may be running after a 500 whose resends failed', async () => {
      const mockFetch = vi.fn()
        .mockResolvedValueOnce(respond(500, null))
        .mockResolvedValue(respond(429, { errors: [{ code: 'rateLimitExceeded', message: 'slow down' }] }))
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      const error = await failureOf(transport.sendRequest([asyncTask]))

      expect(error.retryable).toBe(false)
      expect(error.message).toContain('getResponse for a1')
    }, 10000)

    it('keeps an async submission that Cloudflare could not deliver as retryable', async () => {
      const mockFetch = vi.fn().mockResolvedValue(respond(521, null))
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      const error = await failureOf(transport.sendRequest([asyncTask]))

      expect(mockFetch).toHaveBeenCalledTimes(4)
      expect(error.message).toBe('HTTP 521: 521')
    }, 10000)

    it('keeps a read that failed every time as retryable', async () => {
      const mockFetch = vi.fn()
        .mockImplementationOnce(hangUntilAborted)
        .mockResolvedValue(respond(429, { errors: [{ code: 'rateLimitExceeded', message: 'slow down' }] }))
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([readTask]))

      expect(error.retryable).toBe(true)
      expect(error.message).toBe('slow down')
    })

    it('reports how many attempts a timeout took', async () => {
      const mockFetch = vi.fn().mockImplementation(hangUntilAborted)
      const { transport } = await createTransport(mockFetch)

      const error = await failureOf(transport.sendRequest([readTask]))

      expect(mockFetch).toHaveBeenCalledTimes(4)
      expect(error.message).toBe('REST request timed out after 20ms (gave up after 4 attempts)')
      expect(error.retryable).toBe(true)
    })

    it('reports an abort during the wait before a resend as an abort', async () => {
      const controller = new AbortController()
      const mockFetch = vi.fn().mockImplementation(hangUntilAborted)
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      const pending = failureOf(transport.sendRequest([asyncTask], { signal: controller.signal }))
      setTimeout(() => controller.abort(), 200)
      const error = await pending

      expect(mockFetch).toHaveBeenCalledTimes(1)
      expect(error.code).toBe('aborted')
    }, 5000)
  })

  describe('a conflictTaskUUID that stays an error', () => {
    it('on the first attempt: the caller reused a taskUUID', async () => {
      const mockFetch = vi.fn().mockResolvedValue(respond(400, { errors: [conflict('a1')] }))
      const { transport } = await createTransport(mockFetch)

      await expect(transport.sendRequest([asyncTask])).rejects.toThrow('Conflicting taskUUID')
      expect(mockFetch).toHaveBeenCalledTimes(1)
    })

    it('in a 200 reply to the first attempt', async () => {
      const body = { data: [], errors: [conflict('a1')] }
      const mockFetch = vi.fn().mockResolvedValue(respond(200, body))
      const { transport } = await createTransport(mockFetch)

      expect(await transport.sendRequest([asyncTask])).toEqual(body)
    })

    it.each([
      ['a 429', respond(429, { errors: [{ code: 'rateLimitExceeded', message: 'slow down' }] })], ['a connection that never opened', bunRefused()],
    ])('after %s, which never reached the server', async (_first, failure) => {
      const first = failure instanceof Error
        ? vi.fn().mockRejectedValueOnce(failure)
        : vi.fn().mockResolvedValueOnce(failure)
      const mockFetch = first.mockResolvedValue(respond(400, { errors: [conflict('a1')] }))
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      await expect(transport.sendRequest([asyncTask])).rejects.toThrow('Conflicting taskUUID')
      expect(mockFetch).toHaveBeenCalledTimes(2)
    }, 5000)

    it('when another error comes with it', async () => {
      const mockFetch = vi.fn()
        .mockImplementationOnce(hangUntilAborted)
        .mockResolvedValue(respond(400, {errors: [conflict('a1'), { code: 'invalidWidth', message: 'Invalid width', taskUUID: 'a2' }]}))
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      await expect(transport.sendRequest([asyncTask, { ...asyncTask, taskUUID: 'a2' }]))
        .rejects.toThrow('Conflicting taskUUID')
    }, 5000)

    it('when the reply carries no error at all', async () => {
      const mockFetch = vi.fn()
        .mockImplementationOnce(hangUntilAborted)
        .mockResolvedValue(respond(400, { errors: [] }))
      const { transport } = await createTransport(mockFetch, { retryDelay: 0 })

      const outcome = await transport.sendRequest([asyncTask]).then(() => 'resolved', () => 'rejected')

      expect(outcome).toBe('rejected')
    }, 5000)

    it('for a task that is not an async submission', async () => {
      const mockFetch = vi.fn()
        .mockImplementationOnce(hangUntilAborted)
        .mockResolvedValue(respond(400, { errors: [conflict('r1')] }))
      const { transport } = await createTransport(mockFetch)

      await expect(transport.sendRequest([readTask])).rejects.toThrow('Conflicting taskUUID')
    })
  })
})

describe('createClient surface', () => {
  it('exposes both getTaskDetails and getResponse as distinct methods', async () => {
    const { createClient } = await import('../src/index')

    const mockFetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ data: [] }) })
    const client = await createClient({
      apiKey: 'test',
      transport: 'rest',
      dependencies: { fetch: mockFetch as any },
    })

    expect(typeof client.getTaskDetails).toBe('function')
    expect(typeof client.getResponse).toBe('function')
    expect(client.getTaskDetails).not.toBe(client.getResponse)
  })

  it('getTaskDetails dispatches with taskType=getTaskDetails on the wire', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ data: [{ taskUUID: 't1', taskType: 'getTaskDetails' }] }),
    })
    const { createClient } = await import('../src/index')

    const client = await createClient({
      apiKey: 'test',
      transport: 'rest',
      dependencies: { fetch: mockFetch as any },
    })

    await client.getTaskDetails({ taskUUID: 't1' } as any)

    const sentBody = JSON.parse((mockFetch.mock.calls[0]?.[1] as any).body)
    expect(sentBody[0].taskType).toBe('getTaskDetails')
    expect(sentBody[0].taskUUID).toBe('t1')
  })
})

describe('run() timeout over REST', () => {
  const hangUntilAborted = vi.fn().mockImplementation(async (_url, init: RequestInit) => {
    return new Promise((_, reject) => {
      init.signal?.addEventListener('abort', () => {
        const error = new Error('aborted')
        error.name = 'AbortError'
        reject(error)
      })
    })
  })

  it('bounds a sync request by the per-call timeout, not config.timeout', async () => {
    const { createClient } = await import('../src/index')
    const client = await createClient({
      apiKey: 'test',
      transport: 'rest',
      timeout: 60000,
      maxRetries: 0,
      dependencies: { fetch: hangUntilAborted as any },
    })

    const start = Date.now()
    const error = await client.run({
      taskType: 'imageInference',
      model: 'civitai:1@1',
      positivePrompt: 'x',
      deliveryMethod: 'sync',
    } as any, { timeout: 50 }).catch((caught: unknown) => caught) as any

    expect(error.code).toBe('timeout')
    expect(error.message).toContain('50ms')
    expect(Date.now() - start).toBeLessThan(2000)
  })
})

describe('per-poll timeout budget propagation', () => {
  it('REST: each inner poll respects the remaining pollTimeout budget, not config.timeout', async () => {
    let callIndex = 0
    const abortReasons: string[] = []
    const mockFetch = vi.fn().mockImplementation(async (_url, opts: RequestInit) => {
      const body = JSON.parse(opts.body as string)
      callIndex += 1
      // First call is the submit; the rest are polls.
      if (body[0]?.taskType !== 'getResponse') {
        return { ok: true, status: 200, json: async () => ({ data: [{ taskUUID: 't-budget' }] }) }
      }
      // Poll calls hang until their per-poll signal aborts. Without the fix
      // the signal would fire at config.timeout (60s); with the fix it fires
      // at the remaining pollTimeout (~150ms).
      return new Promise((_resolve, reject) => {
        opts.signal?.addEventListener('abort', () => {
          abortReasons.push('aborted')
          const err = new Error('aborted')
          ;(err as any).name = 'AbortError'
          reject(err)
        })
      })
    })

    const { createClient } = await import('../src/index')

    const client = await createClient({
      apiKey: 'test',
      transport: 'rest',
      timeout: 60000,
      pollTimeout: 1200,
      maxRetries: 0,
      dependencies: { fetch: mockFetch as any },
    })

    const start = Date.now()
    const error = await client.run({
      taskType: 'imageInference',
      taskUUID: 't-budget',
      model: 'civitai:1@1',
      positivePrompt: 'x',
      deliveryMethod: 'async',
    } as any).catch((caught: unknown) => caught) as any
    expect(error.message).toContain('Polling timed out after 1200ms with 1 task(s) still processing')
    expect(error.retryable).toBe(false)
    expect(error.taskUUID).toBe('t-budget')
    expect(error.message).toContain('getResponse for t-budget')
    const elapsed = Date.now() - start

    // Without the fix the inner sendRequest would block ~60s before its own
    // timeout aborted. With it, the per-poll budget (≤150ms) trips the abort
    // first and the whole run unwinds well under config.timeout.
    expect(elapsed).toBeLessThan(2500)
    expect(abortReasons.length).toBeGreaterThan(0)
  })

  it('REST: reports the polling timeout when the deadline falls between polls', async () => {
    const mockFetch = vi.fn().mockImplementation(async (_url, opts: RequestInit) => {
      const body = JSON.parse(opts.body as string)
      if (body[0]?.taskType !== 'getResponse') {
        return { ok: true, status: 200, json: async () => ({ data: [{ taskUUID: 't-deadline' }] }) }
      }
      return new Promise((resolve, reject) => {
        const timer = setTimeout(() => resolve({
          ok: true,
          status: 200,
          json: async () => ({ data: [{ taskUUID: 't-deadline', taskType: 'imageInference', status: 'processing' }] }),
        }), 20)
        opts.signal?.addEventListener('abort', () => {
          clearTimeout(timer)
          const err = new Error('aborted')
          ;(err as any).name = 'AbortError'
          reject(err)
        })
      })
    })

    const { createClient } = await import('../src/index')

    const client = await createClient({
      apiKey: 'test',
      transport: 'rest',
      pollTimeout: 1300,
      maxRetries: 3,
      retryDelay: 1,
      dependencies: { fetch: mockFetch as any },
    })

    const start = Date.now()
    await expect(client.run({
      taskType: 'imageInference',
      taskUUID: 't-deadline',
      model: 'civitai:1@1',
      positivePrompt: 'x',
      deliveryMethod: 'async',
    } as any)).rejects.toThrow('Polling timed out after 1300ms with 1 task(s) still processing')
    const elapsed = Date.now() - start

    expect(elapsed).toBeLessThan(1500)
  })
})

describe('utility method dispatch', () => {
  // All utility methods funnel through the same `execute(utilityName, ...)`
  // path. One parameterized test covers the contract: each method puts its
  // canonical taskType into the request body.
  const utilities: Array<[string, string]> = [
    ['modelSearch', 'modelSearch'],
    ['modelUpload', 'modelUpload'],
    ['imageUpload', 'imageUpload'],
    ['mediaStorage', 'mediaStorage'],
    ['accountManagement', 'accountManagement'],
    ['getResponse', 'getResponse'],
    ['getTaskDetails', 'getTaskDetails'],
  ]

  for (const [methodName, expectedTaskType] of utilities) {
    it(`${methodName}() sends taskType=${expectedTaskType}`, async () => {
      const responseBody = { data: [{ taskUUID: 'u1' }] }
      const mockResponse = { ok: true, status: 200, json: async () => responseBody }
      const mockFetch = vi.fn().mockResolvedValue(mockResponse)

      const { createClient } = await import('../src/index')
      const client = await createClient({
        apiKey: 'test',
        transport: 'rest',
        dependencies: { fetch: mockFetch as any },
      })

      await (client as any)[methodName]({ taskUUID: 'u1' })

      const sentBody = JSON.parse((mockFetch.mock.calls[0]?.[1] as any).body)
      expect(sentBody[0].taskType).toBe(expectedTaskType)
    })
  }
})
