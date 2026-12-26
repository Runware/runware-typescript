import type { RunwareError } from './errors.js'
import type { SDKConfig, TaskPayload } from './types/sdk.js'
import type { TextStream, TextStreamChunk, TextStreamResult } from './types/stream.js'

import { createRunwareError, isRunwareError, parseApiError } from './errors.js'
import { markMayStillRun } from './transport/resend.js'
import { neverReachedServer, REFUSED_STATUSES } from './transport/rest.js'
import { userAgent } from './user-agent.js'

export type { TextStream, TextStreamChunk, TextStreamResult }

/**
 * Parse a single Server-Sent Events line into a `TextStreamChunk`.
 *
 * Returns:
 *   - a chunk when the line is a valid `data: {...}` JSON payload
 *   - `null` for comments, the `[DONE]` sentinel, or blank lines (caller skips)
 * Throws if the SSE payload contains an `error` / `errors` field — the caller
 * is responsible for propagating that as a `RunwareError` to the consumer.
 *
 * Exported for advanced consumers who implement custom SSE handling. Most
 * users iterate the streams returned by `client.stream()` directly and never
 * need to call this.
 */
export const parseSseLine = (line: string): TextStreamChunk | null => {
  const trimmed = line.trim()

  if (!trimmed || trimmed.startsWith(':')) { return null }
  if (!trimmed.startsWith('data:')) { return null }
  const payload = trimmed.slice(5).trim()

  if (payload === '[DONE]') { return null }

  // SSE payload has a polymorphic shape (success delta vs error).
  // Narrowed per-field below.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let json: any
  try {
    json = JSON.parse(payload)
  } catch {
    throw createRunwareError('parseError', `Failed to parse SSE data: ${payload.slice(0, 200)}`)
  }

  // Either field holds one error or a list of them, as in WebSocket frames
  const [failed] = [json.errors, json.error].flat().filter(Boolean)
  if (failed) {
    throw parseApiError([{ taskUUID: json.taskUUID, taskType: json.taskType, ...failed }])
  }

  return {
    text: json.delta?.text ?? undefined,
    reasoningContent: json.delta?.reasoningContent ?? undefined,
    finishReason: json.finishReason ?? null,
    usage: json.usage ?? undefined,
    cost: json.cost ?? undefined,
    listCost: json.listCost ?? undefined,
    resultIndex: json.resultIndex ?? undefined,
    taskUUID: json.taskUUID,
  }
}

// The errors that the `timeout` option aborts with. The caller's `signal` may
// carry an error of any code, a timeout of another request included.
const streamTimeouts = new WeakSet<object>()

export const createStreamTimeout = (timeout: number): RunwareError => {
  const error = createRunwareError('timeout', `Stream timed out after ${timeout}ms`)
  streamTimeouts.add(error)
  return error
}

const isDone = (line: string): boolean => /^data:\s*\[DONE\]$/.test(line.trim())

// False for a line that the connection cut in the middle.
const isWhole = (line: string): boolean => {
  try {
    return isDone(line) || Boolean(JSON.parse(line.trim().slice(5)))
  } catch {
    return false
  }
}

const createChunkIterator = (
  tasks: TaskPayload[],
  config: SDKConfig,
  signal?: AbortSignal,
): AsyncIterable<TextStreamChunk> => {
  const fetchImpl = config.dependencies?.fetch ?? globalThis.fetch
  if (!fetchImpl) {
    throw createRunwareError('noFetchImpl', 'fetch is required for SSE streaming')
  }

  const url = config.httpBaseUrl

  return {
    [Symbol.asyncIterator](): AsyncIterableIterator<TextStreamChunk> {
      let reader: ReadableStreamDefaultReader<Uint8Array> | null = null
      let decoder: TextDecoder | null = null
      let buffer = ''
      let done = false
      let sent = false
      let answered = false

      const controller = new AbortController()
      let abortListener: (() => void) | null = null

      const cleanupSignal = () => {
        if (signal && abortListener) {
          signal.removeEventListener('abort', abortListener)
          abortListener = null
        }
      }

      const stop = () => {
        done = true
        cleanupSignal()
        // Cancelling a body that has failed rejects with that failure again.
        reader?.cancel().catch(() => {})
      }

      // fetch and the body reader reject with the runtime's own errors.
      const fail = (error?: unknown): never => {
        stop()
        if (signal?.aborted) {
          if (!streamTimeouts.has(signal.reason)) {
            throw createRunwareError('aborted', 'Request aborted', { taskUUID: tasks[0]?.taskUUID })
          }
          const timeout = createRunwareError('timeout', signal.reason.message)
          throw sent ? markMayStillRun(timeout, tasks) : timeout
        }
        if (isRunwareError(error)) {
          throw sent && error.code === 'timeout' ? markMayStillRun(error, tasks) : error
        }
        if (!sent) { throw error }
        const { message, cause } = (error ?? {}) as Error
        const detail = (cause as Error | undefined)?.message ?? message
        const failure = createRunwareError('connectionFailed', `The connection to the API failed: ${detail}`)
        failure.cause = error
        throw !reader && neverReachedServer(error) ? failure : markMayStillRun(failure, tasks)
      }

      const init = async () => {
        if (signal) {
          if (signal.aborted) {
            fail()
          } else {
            abortListener = () => controller.abort()
            signal.addEventListener('abort', abortListener, { once: true })
          }
        }

        const body = JSON.stringify(tasks)
        config.log.send(body)
        sent = true
        const response = await fetchImpl(url, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${config.apiKey}`,
            'Content-Type': 'application/json',
            'User-Agent': userAgent(config.userAgentPrefix),
          },
          body,
          signal: controller.signal,
        })

        if (!response.ok) {
          // A refused task is not running, even if the body never arrives
          sent = response.status >= 500 && !REFUSED_STATUSES.has(response.status)
          let body: unknown
          try { body = await response.json() } catch { body = null }

          if (body) {
            throw parseApiError(body)
          }

          throw createRunwareError('httpError', `SSE request failed: ${response.status} ${response.statusText}`)
        }

        if (!response.body) {
          throw createRunwareError('streamUnsupported', 'Response body is not readable (streaming not supported)')
        }

        reader = response.body.getReader()
        decoder = new TextDecoder()
      }

      let initPromise: Promise<void> | null = null

      const iterator = {
        [Symbol.asyncIterator]() { return iterator },

        async next(): Promise<IteratorResult<TextStreamChunk>> {
          if (done) { return { done: true, value: undefined } }

          if (!initPromise) {
            initPromise = init().catch(fail)
          }
          await initPromise

          while (true) {
            const newlineIdx = buffer.indexOf('\n')
            if (newlineIdx !== -1) {
              const line = buffer.slice(0, newlineIdx)
              buffer = buffer.slice(newlineIdx + 1)

              try {
                const chunk = parseSseLine(line)
                if (chunk) {
                  if (chunk.finishReason) { answered = true }
                  return { done: false, value: chunk }
                }
                if (isDone(line)) {
                  stop()
                  return { done: true, value: undefined }
                }
                continue
              } catch (error) {
                return fail(error)
              }
            }

            if (!reader || !decoder) {
              done = true
              cleanupSignal()
              return { done: true, value: undefined }
            }

            let dropped: unknown
            const { done: streamDone, value } = await reader.read().catch((error: unknown) => {
              dropped = error
              return { done: true, value: undefined }
            })
            if (streamDone) {
              const last = buffer + decoder.decode()
              buffer = ''
              if (isWhole(last)) {
                // The last line came without a newline
                buffer = `${last}\n`
                continue
              }

              // Connection interrupted without [DONE] sentinel
              if (answered) {
                stop()
                return { done: true, value: undefined }
              }
              return fail(dropped ?? markMayStillRun(
                createRunwareError('connectionLost', 'The stream ended before the answer was complete'),
                tasks,
              ))
            }

            buffer += decoder.decode(value, { stream: true })
          }
        },

        async return(): Promise<IteratorResult<TextStreamChunk>> {
          stop()
          return { done: true, value: undefined }
        },
      }

      return iterator
    },
  }
}

export const createTextStream = (
  tasks: TaskPayload[],
  config: SDKConfig,
  signal?: AbortSignal,
  onStart?: () => Promise<void>,
): TextStream => {
  // Chunks are buffered and broadcast to all consumers
  const chunks: TextStreamChunk[] = []
  let streamDone = false
  let streamError: unknown = null
  let consumeStarted = false

  const waiters = new Set<() => void>()

  const notifyAll = () => {
    for (const resolve of waiters) { resolve() }
    waiters.clear()
  }

  const waitForChunk = async (): Promise<void> =>
    new Promise<void>((resolve) => { waiters.add(resolve) })

  const startConsuming = async () => {
    if (consumeStarted) { return }
    consumeStarted = true

    try {
      if (onStart) { await onStart() }
      for await (const chunk of createChunkIterator(tasks, config, signal)) {
        config.log.receive(JSON.stringify(chunk))
        chunks.push(chunk)
        notifyAll()
      }
    } catch (error) {
      streamError = error
    } finally {
      streamDone = true
      notifyAll()
    }
  }

  const createConsumer = <T>(
    extract: (chunk: TextStreamChunk) => T | undefined,
  ): AsyncIterable<T> => ({
      async *[Symbol.asyncIterator]() {
        startConsuming()
        let cursor = 0

        while (true) {
          while (cursor < chunks.length) {
            const chunk = chunks[cursor]
            cursor += 1
            if (!chunk) { continue }
            const value = extract(chunk)
            if (value !== undefined) { yield value }
          }

          if (streamDone) {
            if (streamError) { throw streamError }
            return
          }

          await waitForChunk()
        }
      },
    })

  let resultPromise: Promise<TextStreamResult> | null = null

  const getResult = async (): Promise<TextStreamResult> => {
    if (resultPromise) { return resultPromise }

    resultPromise = (async () => {
      startConsuming()
      while (!streamDone) { await waitForChunk() }
      if (streamError) { throw streamError }

      let text = ''
      let reasoningContent = ''
      let finishReason: string | null = null
      let usage: TextStreamChunk['usage'] | undefined
      let cost: number | undefined
      let listCost: number | undefined
      let taskUUID = ''

      for (const chunk of chunks) {
        if (chunk.text) { text += chunk.text }
        if (chunk.reasoningContent) { reasoningContent += chunk.reasoningContent }
        if (chunk.finishReason) { finishReason = chunk.finishReason }
        if (chunk.usage) { usage = chunk.usage }
        if (chunk.cost !== undefined) { cost = chunk.cost }
        if (chunk.listCost !== undefined) { listCost = chunk.listCost }
        if (chunk.taskUUID) { taskUUID = chunk.taskUUID }
      }

      return {
        text,
        reasoningContent: reasoningContent || undefined,
        finishReason,
        usage,
        cost,
        listCost,
        taskUUID,
      }
    })()

    return resultPromise
  }

  return {
    text: async () => (await getResult()).text,
    result: getResult,
    textStream: createConsumer((chunk) => chunk.text),
    reasoningStream: createConsumer((chunk) => chunk.reasoningContent),
  }
}
