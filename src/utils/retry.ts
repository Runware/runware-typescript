import type { RetryStrategy } from '../types/sdk.js'

type RetryOptions = {
  maxRetries: number
  retryDelay: number
  retryStrategy?: RetryStrategy | undefined
  minDelay?: number | undefined
  waitFor?: ((error: unknown) => number | undefined) | undefined
  shouldRetry?: ((error: unknown) => boolean) | undefined
  onRetry?: ((error: unknown, attempt: number, delayMs: number) => void) | undefined
  signal?: AbortSignal | undefined
}

export const calculateRetryDelay = (
  attempt: number,
  baseDelay: number,
  strategy: RetryStrategy,
): number => {
  let delay: number
  if (strategy === 'linear') {
    delay = baseDelay * (attempt + 1)
  } else {
    const fullDelay = baseDelay * Math.pow(2, attempt)
    const jitter = Math.random() * 0.3 * fullDelay
    delay = fullDelay + jitter
  }

  return Math.min(delay, 30000)
}

/** Seconds a `Retry-After` header asks for, written as seconds or as a date. */
export const parseRetryAfter = (value: string | null): number | undefined => {
  if (!value) { return undefined }
  const seconds = Number(value)
  if (Number.isFinite(seconds) && seconds >= 0) { return seconds }
  const at = Date.parse(value)
  if (Number.isNaN(at)) { return undefined }
  return Math.max(0, Math.ceil((at - Date.now()) / 1000))
}

const interruptibleSleep = async (ms: number, signal?: AbortSignal): Promise<void> =>
  new Promise((resolve) => {
    if (!signal) {
      setTimeout(resolve, ms)
      return
    }
    if (signal.aborted) {
      resolve()
      return
    }
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', onAbort)
      resolve()
    }, ms)
    const onAbort = () => {
      clearTimeout(timer)
      resolve()
    }
    signal.addEventListener('abort', onAbort, { once: true })
  })

export const withRetry = async <T>(fn: () => Promise<T>, options: RetryOptions): Promise<T> => {
  const {
    maxRetries,
    retryDelay,
    retryStrategy = 'exponential',
    minDelay = 0,
    waitFor,
    shouldRetry = () => false,
    onRetry,
    signal,
  } = options

  let lastError: unknown

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn()
    } catch (error: unknown) {
      lastError = error

      if (attempt === maxRetries || !shouldRetry(error)) {
        break
      }

      const backoff = waitFor?.(error) ?? calculateRetryDelay(attempt, retryDelay, retryStrategy)
      const delay = Math.max(backoff, minDelay)

      if (onRetry) {
        onRetry(error, attempt + 1, delay)
      }

      await interruptibleSleep(delay, signal)

      if (signal?.aborted) { break }
    }
  }

  throw lastError
}
