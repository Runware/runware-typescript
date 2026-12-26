import type { SDKConfig, TaskPayload } from '../types/sdk.js'
import type { RestTransport, RequestOptions } from '../types/transport.js'

import { createRunwareError, isRunwareError, parseApiError } from '../errors.js'
import { userAgent } from '../user-agent.js'
import { parseRetryAfter, withRetry } from '../utils/retry.js'
import {
  ASYNC_RESEND_MIN_AGE_MS,
  canResend,
  isDedupedAsyncSubmission,
  markMayStillRun,
  markReplyLost,
} from './resend.js'

type TimeoutError = Error & { isTimeoutError: true }

const createTimeoutError = (message: string): TimeoutError => {
  const error = new Error(message) as TimeoutError
  error.name = 'TimeoutError'
  error.isTimeoutError = true
  return error
}

const isTimeoutError = (error: unknown): error is TimeoutError =>
  error instanceof Error && (error as Partial<TimeoutError>).isTimeoutError === true

const isAbortError = (error: unknown) => (error instanceof Error && error.name === 'AbortError')

// The request never reached the API: it answered 408 or 429 without taking
// it, or Cloudflare in front of it could not reach it (521, 522, 523, 525,
// 526). A 520 or 524 may come after the API took the request.
export const REFUSED_STATUSES = new Set([
  408,
  429,
  521,
  522,
  523,
  525,
  526,
])

const isRetryableStatus = (status: number) =>
  REFUSED_STATUSES.has(status) || (status >= 500 && status < 600)

const wasRefused = (error: unknown): boolean =>
  isRunwareError(error) && error.statusCode !== undefined && REFUSED_STATUSES.has(error.statusCode)

// The API answered with a 4xx, so the task did not run: a refused or invalid
// request, missing credits or flagged content.
const wasTurnedDown = (error: unknown): boolean => isRunwareError(error)
  && error.statusCode !== undefined && error.statusCode >= 400 && error.statusCode < 500

// Connection failures before the request was sent: Bun's `ConnectionRefused`
// and `FailedToOpenSocket` (a DNS failure, the first time and then while it
// is cached), and the causes of Node's `fetch failed`, whose own connect
// timeout (`UND_ERR_CONNECT_TIMEOUT`) fires after 10s.
const NOT_SENT_CODES = new Set([
  'ConnectionRefused',
  'FailedToOpenSocket',
  'ECONNREFUSED',
  'ENOTFOUND',
  'EAI_AGAIN',
  'ENETUNREACH',
  'EHOSTUNREACH',
  'UND_ERR_CONNECT_TIMEOUT',
])

export const neverReachedServer = (error: unknown): boolean => {
  const code = (error as { code?: unknown } | null)?.code
  const causeCode = (error as { cause?: { code?: unknown } } | null)?.cause?.code
  return NOT_SENT_CODES.has(code as string) || NOT_SENT_CODES.has(causeCode as string)
}

// A rejection from fetch itself: a TypeError in Node and browsers, an Error
// with a `code` in Bun.
const isNetworkError = (error: unknown): error is Error =>
  error instanceof Error && !isRunwareError(error) && !isTimeoutError(error) && !isAbortError(error)

/**
 * A resent async submission that the server answers with `conflictTaskUUID`
 * reached it before, so the conflict is its ACK. Only when every error is
 * such a conflict, since anything else is a real failure.
 */
const conflictsAsAck = (body: unknown, payload: TaskPayload[]): { data: unknown[] } | null => {
  const errors = (body as { errors?: unknown } | null)?.errors
  if (!Array.isArray(errors) || errors.length === 0) { return null }

  const asyncTasks = new Map(payload
    .filter(isDedupedAsyncSubmission)
    .map((task) => [task.taskUUID, task]))
  const conflicted = new Set<string>()
  for (const error of errors as { code?: unknown, taskUUID?: unknown }[]) {
    if (error?.code !== 'conflictTaskUUID' || !asyncTasks.has(error.taskUUID as string)) { return null }
    conflicted.add(error.taskUUID as string)
  }

  const data = (body as { data?: unknown }).data
  const acks = [...conflicted].map((taskUUID) => ({
    taskType: asyncTasks.get(taskUUID)?.taskType,
    taskUUID,
  }))
  return { data: [...(Array.isArray(data) ? data : []), ...acks] }
}

type Attempts = {
  count: number
  // Whether a failed attempt may have reached the server.
  mayHaveArrived: boolean
}

export const createRestTransport = (config: SDKConfig): RestTransport => {
  // Replies that leave the task's outcome unknown: a 5xx with no body, or a
  // timeout the server reports.
  const outcomeUnknown = new WeakSet<Error>()

  const customFetch = async (url: string, options: RequestInit): Promise<Response> => {
    const fetchImpl = config.dependencies?.fetch ?? globalThis.fetch
    if (!fetchImpl) {
      throw createRunwareError('noFetchImpl', 'Fetch implementation is required for REST transport')
    }

    return fetchImpl(url, options)
  }

  const toRunwareError = (error: unknown, requestTimeout: number, attempts: Attempts): unknown => {
    if (isTimeoutError(error)) {
      const retried = attempts.count > 1 ? ` (gave up after ${attempts.count} attempts)` : ''
      return createRunwareError('timeout', `REST request timed out after ${requestTimeout}ms${retried}`)
    }
    if (isNetworkError(error)) {
      const detail = (error.cause as Error | undefined)?.message ?? error.message
      const failure = createRunwareError('connectionFailed', `The connection to the API failed: ${detail}`)
      failure.cause = error
      return failure
    }
    return error
  }

  const mayHaveRun = (error: unknown): boolean => isTimeoutError(error)
    || (isNetworkError(error) && !neverReachedServer(error))
    || (error instanceof Error && outcomeUnknown.has(error))

  const sendRequest = async (data: TaskPayload | TaskPayload[], options?: RequestOptions) => {
    const payload = (Array.isArray(data)) ? data : [data]
    const requestTimeout = options?.timeout ?? config.timeout
    const resendable = payload.every(canResend)
    const attempts: Attempts = { count: 0, mayHaveArrived: false }

    try {
      return await fetchWithRetry(payload, resendable, attempts, requestTimeout, options?.signal)
    } catch (error: unknown) {
      if (options?.signal?.aborted) {
        throw createRunwareError('aborted', 'Request aborted')
      }

      const failure = toRunwareError(error, requestTimeout, attempts)
      // A resent async submission whose first attempt may have arrived can be
      // running even when every resend failed.
      const unknownOutcome = resendable
        ? attempts.mayHaveArrived && payload.some(isDedupedAsyncSubmission)
        : mayHaveRun(error)
      if (unknownOutcome && isRunwareError(failure)) {
        markReplyLost(markMayStillRun(failure, payload))
      }
      throw failure
    }
  }

  const fetchWithRetry = async <T>(
    payload: TaskPayload[],
    resendable: boolean,
    attempts: Attempts,
    requestTimeout: number,
    externalSignal: AbortSignal | undefined,
  ): Promise<T> => {
    const hasAsyncSubmission = payload.some(isDedupedAsyncSubmission)
    const [firstTask] = payload
    const context = firstTask
      ? { taskType: firstTask.taskType, model: firstTask.model as string | undefined }
      : undefined

    const attempt = async (): Promise<T> => {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), requestTimeout)

      const onExternalAbort = () => controller.abort()
      if (externalSignal) {
        if (externalSignal.aborted) { controller.abort() }
        else { externalSignal.addEventListener('abort', onExternalAbort, { once: true }) }
      }

      try {
        const response = await customFetch(config.httpBaseUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.apiKey}`,
            'User-Agent': userAgent(config.userAgentPrefix),
          },
          body: JSON.stringify(payload),
          signal: controller.signal,
        })

        if (!response.ok) {
          let body: unknown
          try { body = await response.json() } catch { body = null }

          const ack = attempts.mayHaveArrived ? conflictsAsAck(body, payload) : null
          if (ack) { return ack as T }

          if (body) {
            const parsed = parseApiError(body, context)
            parsed.statusCode = response.status
            // A `fetch` passed in `dependencies` may answer without headers.
            const retryAfter = parseRetryAfter(response.headers?.get('Retry-After') ?? null)
            if (parsed.retryAfter === undefined && retryAfter !== undefined) {
              parsed.retryAfter = retryAfter
            }
            if (parsed.code === 'timeout') { outcomeUnknown.add(parsed) }
            throw parsed
          }

          if (response.status === 401) {
            throw createRunwareError(
              'invalidApiKey',
              `Authentication failed: invalid API key (HTTP 401 ${response.statusText})`,
              { statusCode: 401 },
            )
          }

          const failure = createRunwareError(
            'httpError',
            `HTTP ${response.status}: ${response.statusText}`,
            { statusCode: response.status },
          )
          if (response.status >= 500 && !REFUSED_STATUSES.has(response.status)) {
            outcomeUnknown.add(failure)
          }
          throw failure
        }

        let body: unknown
        try {
          body = await response.json()
        } catch (parseError) {
          // The body stopped arriving: a timeout or a dropped connection.
          if (!(parseError instanceof SyntaxError)) { throw parseError }
          const failure = createRunwareError(
            'parseError',
            `Failed to parse JSON response (HTTP ${response.status}): ${parseError.message}`,
            { statusCode: response.status },
          )
          // The API took the request, so the task may have run.
          outcomeUnknown.add(failure)
          throw failure
        }
        const ack = attempts.mayHaveArrived ? conflictsAsAck(body, payload) : null
        return (ack ?? body) as T
      } catch (error) {
        if (isAbortError(error)) {
          if (externalSignal?.aborted) {
            throw createRunwareError('aborted', 'Request aborted')
          }
          throw createTimeoutError(`Request timed out after ${requestTimeout}ms`)
        }
        throw error
      } finally {
        clearTimeout(timeoutId)
        if (externalSignal) {
          externalSignal.removeEventListener('abort', onExternalAbort)
        }
      }
    }

    return withRetry(
      async () => {
        attempts.count += 1
        try {
          return await attempt()
        } catch (error) {
          if (!wasRefused(error) && !wasTurnedDown(error) && !neverReachedServer(error)) {
            attempts.mayHaveArrived = true
          }
          throw error
        }
      },
      {
        maxRetries: config.maxRetries,
        retryDelay: config.retryDelay,
        retryStrategy: config.retryStrategy,
        minDelay: hasAsyncSubmission ? ASYNC_RESEND_MIN_AGE_MS : 0,
        // A refusal that names a wait gets it, since an earlier attempt is refused again.
        waitFor: (error) => ((isRunwareError(error) && error.retryAfter !== undefined)
          ? error.retryAfter * 1000
          : undefined),
        signal: externalSignal,
        shouldRetry: (error: unknown): boolean => {
          if (isRunwareError(error) && error.code === 'aborted') { return false }
          if (!resendable) { return wasRefused(error) || neverReachedServer(error) }
          if (isTimeoutError(error) || isNetworkError(error)) { return true }
          const status = isRunwareError(error) ? error.statusCode : undefined
          return status !== undefined && isRetryableStatus(status)
        },
        onRetry: (error: unknown, attempt: number, delayMs: number) => {
          const reason = (() => {
            if (isTimeoutError(error)) { return 'timeout' }
            if (isRunwareError(error) && error.statusCode) {
              return `HTTP ${error.statusCode}`
            }
            if (isNetworkError(error)) { return 'network error' }
            return 'unknown'
          })()
          config.log.retry(`Retrying after ${reason}, attempt ${attempt}/${config.maxRetries} in ${Math.round(delayMs)}ms`)
        },
      },
    )
  }

  return { type: 'rest', sendRequest }
}
