import type { StreamOptions } from '../src/index'
import type { SDKConfig, TaskPayload } from '../src/types/sdk'

import {
  describe,
  it,
  expect,
  vi,
} from 'bun:test'

import { createClient, isRunwareError } from '../src/index'
import { createTextStream } from '../src/stream'
import { createLogger } from '../src/logger'

const baseConfig = (fetchImpl: unknown): SDKConfig => ({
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
  dependencies: { fetch: fetchImpl as typeof fetch },
})

const sseStream = (lines: string[]): ReadableStream<Uint8Array> => {
  const encoder = new TextEncoder()
  return new ReadableStream({
    start(controller) {
      for (const line of lines) {
        controller.enqueue(encoder.encode(line))
      }
      controller.close()
    },
  })
}

const mockFetch = (lines: string[]) => vi.fn().mockResolvedValue({
  ok: true,
  body: sseStream(lines),
})

const tasks: TaskPayload[] = [{
  taskType: 'textInference',
  taskUUID: 't1',
  model: 'minimax:m3@0',
  messages: [{ role: 'user', content: 'hi' }],
}]

describe('createTextStream', () => {
  it('textStream yields deltas in order', async () => {
    const fetch = mockFetch([
      'data: {"delta":{"text":"Hello"},"taskUUID":"t1"}\n',
      'data: {"delta":{"text":" world"},"taskUUID":"t1"}\n',
      'data: {"finishReason":"stop","taskUUID":"t1"}\n',
      'data: [DONE]\n',
    ])

    const stream = createTextStream(tasks, baseConfig(fetch))
    const received: string[] = []
    for await (const word of stream.textStream) {
      received.push(word)
    }

    expect(received).toEqual(['Hello', ' world'])
  })

  it('text() returns the full accumulated text', async () => {
    const fetch = mockFetch([
      'data: {"delta":{"text":"part1 "},"taskUUID":"t1"}\n',
      'data: {"delta":{"text":"part2"},"taskUUID":"t1"}\n',
      'data: {"finishReason":"stop","taskUUID":"t1"}\n',
      'data: [DONE]\n',
    ])

    const stream = createTextStream(tasks, baseConfig(fetch))
    expect(await stream.text()).toBe('part1 part2')
  })

  it('result() returns final metadata', async () => {
    const fetch = mockFetch([
      'data: {"delta":{"text":"x"},"taskUUID":"t1"}\n', 'data: {"finishReason":"stop","usage":{"promptTokens":3,"completionTokens":1,"totalTokens":4},"cost":0.001,"taskUUID":"t1"}\n', 'data: [DONE]\n',
    ])

    const stream = createTextStream(tasks, baseConfig(fetch))
    const result = await stream.result()

    expect(result.text).toBe('x')
    expect(result.finishReason).toBe('stop')
    expect(result.usage).toEqual({ promptTokens: 3, completionTokens: 1, totalTokens: 4 })
    expect(result.cost).toBe(0.001)
    expect(result.listCost).toBeUndefined()
    expect(result.taskUUID).toBe('t1')
  })

  it('result() returns the list cost of a discounted request', async () => {
    const fetch = mockFetch([
      'data: {"delta":{"text":"x"},"taskUUID":"t1"}\n', 'data: {"finishReason":"stop","cost":0.00075,"listCost":0.001,"taskUUID":"t1"}\n', 'data: [DONE]\n',
    ])

    const result = await createTextStream(tasks, baseConfig(fetch)).result()

    expect(result.cost).toBe(0.00075)
    expect(result.listCost).toBe(0.001)
  })

  it('reasoningStream yields reasoning deltas separately from text', async () => {
    const fetch = mockFetch([
      'data: {"delta":{"reasoningContent":"thinking..."},"taskUUID":"t1"}\n', 'data: {"delta":{"text":"answer"},"taskUUID":"t1"}\n', 'data: [DONE]\n',
    ])

    const stream = createTextStream(tasks, baseConfig(fetch))
    const reasoning: string[] = []
    const text: string[] = []

    const reasoningTask = (async () => {
      for await (const chunk of stream.reasoningStream) { reasoning.push(chunk) }
    })()
    const textTask = (async () => {
      for await (const chunk of stream.textStream) { text.push(chunk) }
    })()

    await Promise.all([reasoningTask, textTask])

    expect(reasoning).toEqual(['thinking...'])
    expect(text).toEqual(['answer'])
  })

  it('multiple consumers receive the same chunks (broadcasting)', async () => {
    const fetch = mockFetch([
      'data: {"delta":{"text":"a"},"taskUUID":"t1"}\n', 'data: {"delta":{"text":"b"},"taskUUID":"t1"}\n', 'data: [DONE]\n',
    ])

    const stream = createTextStream(tasks, baseConfig(fetch))

    const collected1: string[] = []
    const collected2: string[] = []

    const consume = async (target: string[]) => {
      for await (const word of stream.textStream) { target.push(word) }
    }

    await Promise.all([consume(collected1), consume(collected2)])

    expect(collected1).toEqual(['a', 'b'])
    expect(collected2).toEqual(['a', 'b'])
    expect(fetch).toHaveBeenCalledTimes(1) // single underlying request
  })

  it('onStart runs before fetch is called', async () => {
    const fetch = mockFetch(['data: [DONE]\n'])
    const order: string[] = []

    const stream = createTextStream(
      tasks,
      baseConfig((url: string, opts: RequestInit) => {
        order.push('fetch')
        return (fetch as any)(url, opts)
      }),
      undefined,
      async () => { order.push('onStart') },
    )

    await stream.result()

    expect(order).toEqual(['onStart', 'fetch'])
  })

  it('onStart error propagates and prevents fetch', async () => {
    const fetch = vi.fn()

    const stream = createTextStream(
      tasks,
      baseConfig(fetch),
      undefined,
      async () => { throw new Error('validation failed') },
    )

    await expect(stream.result()).rejects.toThrow('validation failed')
    expect(fetch).not.toHaveBeenCalled()
  })

  it('aborts mid-stream when signal fires', async () => {
    const controller = new AbortController()
    const fetch = vi.fn().mockImplementation(async (_url, opts: RequestInit) => Promise.resolve({
      ok: true,
      body: new ReadableStream({
        async pull(controllerInner) {
          // First chunk arrives, then we wait — caller will abort
          controllerInner.enqueue(new TextEncoder().encode('data: {"delta":{"text":"hi"},"taskUUID":"t1"}\n'))
          await new Promise<void>((resolve, reject) => {
            opts.signal?.addEventListener('abort', () => {
              const err = new Error('aborted')
              err.name = 'AbortError'
              reject(err)
            })
            // never resolve otherwise
          })
        },
      }),
    }))

    const stream = createTextStream(tasks, baseConfig(fetch), controller.signal)
    const received: string[] = []
    const iter = (async () => {
      for await (const word of stream.textStream) {
        received.push(word)
        controller.abort()
      }
    })()

    await expect(iter).rejects.toMatchObject({ code: 'aborted', taskUUID: 't1' })

    expect(received).toEqual(['hi'])
  })

  it('rejects when the stream ends before the answer is complete', async () => {
    const fetch = mockFetch(['data: {"delta":{"text":"The answer is"},"finishReason":null,"taskUUID":"t1"}\n', 'data: {"delta":{"te'])

    const stream = createTextStream(tasks, baseConfig(fetch))
    const received: string[] = []
    const iter = (async () => {
      for await (const word of stream.textStream) { received.push(word) }
    })()

    await expect(iter).rejects.toMatchObject({ code: 'connection', retryable: false, taskUUID: 't1' })
    expect(received).toEqual(['The answer is'])
    await expect(stream.result()).rejects.toThrow(/ended before the answer was complete/)
    await expect(stream.text()).rejects.toThrow(/ended before the answer was complete/)
  })

  it('reads a last line that has no newline', async () => {
    const fetch = mockFetch(['data: {"delta":{"text":"x"},"taskUUID":"t1"}\n', 'data: {"finishReason":"stop","usage":{"totalTokens":9},"cost":0.001,"taskUUID":"t1"}'])

    const result = await createTextStream(tasks, baseConfig(fetch)).result()

    expect(result).toMatchObject({ finishReason: 'stop', usage: { totalTokens: 9 }, cost: 0.001 })
  })

  it('returns a complete answer whose [DONE] was cut or has no space', async () => {
    const complete = mockFetch(['data: {"delta":{"text":"x"},"finishReason":"stop","taskUUID":"t1"}\n', 'data: [DO'])
    const compact = mockFetch(['data:{"delta":{"text":"x"},"taskUUID":"t1"}\n', 'data:[DONE]\n'])

    expect(await createTextStream(tasks, baseConfig(complete)).text()).toBe('x')
    expect(await createTextStream(tasks, baseConfig(compact)).text()).toBe('x')
  })

  // One delta and `rest` arrive, then reading the body fails with `failure`.
  const brokenFetch = (failure: unknown, rest = '') => vi.fn().mockResolvedValue({
    ok: true,
    body: new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode(`data: {"delta":{"text":"hi"},"taskUUID":"t1"}\n${rest}`))
      },
      pull(controller) { controller.error(failure) },
    }, { highWaterMark: 0 }),
  })

  const dropped = new TypeError('terminated', { cause: { code: 'ENETUNREACH' } })

  it('reports a dropped connection as a RunwareError', async () => {
    for (const failure of [dropped, undefined]) {
      const stream = createTextStream(tasks, baseConfig(brokenFetch(failure)))

      const error = await stream.result().catch((reason: unknown) => reason)
      expect(isRunwareError(error)).toBe(true)
      expect(error).toMatchObject({ code: 'connection', retryable: false, taskUUID: 't1' })
      expect((error as Error).message).toContain('getTaskDetails')
    }
  })

  it('returns a complete answer when the connection drops after it', async () => {
    const last = 'data: {"finishReason":"stop","taskUUID":"t1"}'
    for (const rest of [`${last}\n`, last, 'data: [DONE]']) {
      expect(await createTextStream(tasks, baseConfig(brokenFetch(dropped, rest))).text()).toBe('hi')
    }
  })

  it('does not call a timeout reported by the API retryable', async () => {
    const fetch = mockFetch(['data: {"errors":[{"code":"failedProviderTimeout","message":"Provider timed out"}]}\n'])

    const stream = createTextStream(tasks, baseConfig(fetch))

    await expect(stream.result()).rejects.toMatchObject({ code: 'timeout', retryable: false, taskUUID: 't1' })
  })

  it('keeps a request that never reached the API retryable', async () => {
    const fetch = vi.fn().mockImplementation(() => {
      throw new TypeError('fetch failed', { cause: { code: 'ECONNREFUSED' } })
    })

    const stream = createTextStream(tasks, baseConfig(fetch))

    await expect(stream.result()).rejects.toMatchObject({ code: 'connection', retryable: true })
  })

  // One delta arrives, then nothing until the request is aborted.
  const stalledFetch = () => vi.fn(async (_url: string, { signal }: RequestInit) => ({
    ok: true,
    body: new ReadableStream({
      start(controller) {
        controller.enqueue(new TextEncoder().encode('data: {"delta":{"text":"hi"},"taskUUID":"t1"}\n'))
        signal!.addEventListener('abort', () => { controller.error(signal!.reason) })
      },
    }),
  }))

  const startStream = async (fetch: unknown, options: StreamOptions) => {
    const client = await createClient({ apiKey: 'k', transport: 'rest', dependencies: { fetch: fetch as typeof globalThis.fetch } })
    return client.stream(tasks[0]!, options)
  }

  it('tells a timeout from a cancel', async () => {
    const slow = await startStream(stalledFetch(), { timeout: 20 })
    const timedOut = await slow.result().catch((error: unknown) => error)
    expect(timedOut).toMatchObject({ code: 'timeout', retryable: false, taskUUID: 't1' })

    const controller = new AbortController()
    const cancelled = await startStream(stalledFetch(), { signal: controller.signal })
    setTimeout(() => { controller.abort(timedOut) }, 5)
    await expect(cancelled.result()).rejects.toMatchObject({ code: 'aborted', taskUUID: 't1' })
  })

  it('keeps a refused request retryable when its body stalls', async () => {
    const refuse = (status: number) => async (_url: string, { signal }: RequestInit) => {
      const start = (body: ReadableStreamDefaultController) => {
        signal!.addEventListener('abort', () => { body.error(signal!.reason) })
      }
      return new Response(new ReadableStream({ start }), { status })
    }

    for (const [status, retryable] of [[429, true], [522, true], [500, false]] as const) {
      const refused = await startStream(refuse(status), { timeout: 20 })
      await expect(refused.result()).rejects.toMatchObject({ code: 'timeout', retryable })
    }
  })

  it('sends nothing after the timeout', async () => {
    const fetch = vi.fn().mockRejectedValue(new Error('sent'))
    const late = await startStream(fetch, { timeout: 1 })
    await new Promise((resolve) => { setTimeout(resolve, 20) })

    await expect(late.result()).rejects.toMatchObject({ code: 'timeout', retryable: true })
    expect(fetch).not.toHaveBeenCalled()
  })

  it('throws when fetch fails non-OK', async () => {
    const fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 401,
      statusText: 'Unauthorized',
      json: async () => null,
    })

    const stream = createTextStream(tasks, baseConfig(fetch))
    await expect(stream.result()).rejects.toThrow(/SSE request failed/)
  })

  it('removes the abort listener from the external signal on stream completion', async () => {
    // Track listeners with a fake signal whose addEventListener/removeEventListener we monitor
    const listeners = new Set<() => void>()
    const fakeSignal = {
      aborted: false,
      addEventListener: (type: string, listener: () => void) => {
        if (type === 'abort') { listeners.add(listener) }
      },
      removeEventListener: (type: string, listener: () => void) => {
        if (type === 'abort') { listeners.delete(listener) }
      },
    } as unknown as AbortSignal

    const fetch = mockFetch(['data: {"delta":{"text":"x"},"taskUUID":"t1"}\n', 'data: [DONE]\n'])
    const stream = createTextStream(tasks, baseConfig(fetch), fakeSignal)
    await stream.result()

    expect(listeners.size).toBe(0)
  })
})
