import type {
  SDKConfig, ResponseCallback, RunOptions, StreamOptions, SubmittedTask, TaskPayload,
} from './types/sdk.js'
import type { Transport, WebSocketTransport, WsResponse } from './types/transport.js'
import type {
  SchemaKey,
  SchemaMap,
  ModelAIR,
  RoutedMap,
  RoutedTaskType,
  UtilityMap,
  RunParams,
} from './types/task-map.js'
import type { ModelParamsMap } from './types/model-params.js'
import type { ModelResultMap } from './types/model-results.js'
import type { TextStream } from './types/stream.js'
import type { Registry } from './registry.js'

import {
  models,
  architectureTaskTypes,
  modalityTaskTypes,
  operationTaskTypes,
} from './types/task-map.js'
import { createTextStream } from './stream.js'
import { createRunwareError, isRunwareError, parseApiError } from './errors.js'
import { validateTasks } from './validate.js'
import {
  createConfig,
  createBrowserDependencies,
  createNodeDependencies,
  isNodeJS,
  type UserConfig,
} from './config.js'
import { createTransport } from './transport/index.js'
import {
  canRecover,
  canResend,
  isReplyLost,
  markMayStillRun,
  markReplyLost,
} from './transport/resend.js'
import { createRegistry } from './registry.js'
import { SCHEMAS_BASE_URL } from './constants.js'
import { createContentClient, type ContentClient } from './content.js'
import { generateUUID } from './utils/uuid.js'
import { createServerlessApi } from './serverless.js'

import type {
  GetTaskOptions,
  InvokeOptions,
  InvokeParams,
  ServerlessTask,
} from './types/serverless.js'

// A model with no params type of its own, such as a community fine-tune.
type OtherModel<M extends string> = M extends ModelAIR ? never : M

type TextModelAIR = {
  [M in ModelAIR]: ModelParamsMap[M] extends { taskType?: 'textInference' | undefined } ? M : never
}[ModelAIR]

// A curated AIR written as a literal gets its model's own params type. Any
// other model, or one held in a `string`, keeps the loose params it always had.
// `run` and `stream` infer M from a `{ model: M }` beside these: inferred
// through the conditional, M became `string` whenever the call had another
// mistake, and the call compiled.
type RunParamsFor<M extends string> = M extends ModelAIR ? ModelParamsMap[M] : RunParams

type RunResultFor<M extends string> = M extends ModelAIR
  ? ModelResultMap[M][]
  : Record<string, unknown>[]

type ResultFor<M extends string> = M extends ModelAIR ? ModelResultMap[M] : Record<string, unknown>

type StreamParamsFor<M extends string> = M extends ModelAIR
  ? M extends TextModelAIR ? ModelParamsMap[M] : never
  : Record<string, unknown>

export type RunwareClient = {
  connect: () => Promise<void>
  disconnect: () => Promise<void>
  isConnected: () => boolean

  /**
   * Run an inference task.
   *
   * With a curated model AIR — params checked against the model's schema,
   * result type inferred:
   *   client.run({ model: 'inworld:tts@2', ... })  → AudioInferenceResult[]
   *
   * With an architecture generic — typed params and results, for a
   * community fine-tune or to skip the curated model's own params type:
   *   client.run<'sdxl'>({ model: '...', positivePrompt: '...' })
   *
   * Any other model — loose params:
   *   client.run({ model: '...', positivePrompt: '...' })
   */
  run: {
    <T extends RoutedTaskType>(
      params: RoutedMap[T]['params'] & { taskType: T },
      options?: RunOptions,
    ): Promise<RoutedMap[T]['result'][]>

    // An explicit generic leaves M at `string`, so `run<'image'>` takes any
    // model. Without one, M is the model, and a curated AIR does not match.
    <S extends SchemaKey, M extends string = string>(
      params: SchemaMap[S]['params'] & { model: OtherModel<M> },
      options?: RunOptions,
    ): Promise<SchemaMap[S]['result'][]>

    // What the last signature gives a curated AIR. With four candidates, a call
    // that matches none gets only the last one's error, at the field it names,
    // where three would list every signature's error first.
    <M extends ModelAIR>(
      params: ModelParamsMap[M] & { model: M },
      options?: RunOptions,
    ): Promise<ModelResultMap[M][]>

    // Last, because `Parameters` and `ReturnType` read the last signature, and
    // with M at `string` it gives the loose types they always gave.
    <M extends string>(
      params: RunParamsFor<M> & { model: M },
      options?: RunOptions,
    ): Promise<RunResultFor<M>>
  }

  /**
   * Stream text inference token-by-token via SSE.
   *
   * Returns a TextStream with:
   *   - `.textStream` — AsyncIterable<string> for text deltas as they arrive
   *   - `.reasoningStream` — AsyncIterable<string> for reasoning deltas
   *   - `.text()` — Promise<string> for the full accumulated text
   *   - `.result()` — Promise<TextStreamResult> for final metadata
   *
   * Options:
   *   - `signal` — AbortSignal to cancel the stream.
   *
   * Usage:
   *   const stream = client.stream({ model: '...', messages: [...] })
   *   for await (const word of stream.textStream) { console.log(word) }
   */
  stream: <M extends string>(
    params: StreamParamsFor<M> & { model?: M | undefined },
    options?: StreamOptions,
  ) => Promise<TextStream>

  /**
   * Force a refresh of the model registry from the remote endpoint.
   * Useful when a day-zero model has been launched and you want it
   * available immediately without waiting for the next TTL cycle.
   */
  refreshRegistry: () => Promise<void>

  /**
   * Send an inference task and return once the API has accepted it, without
   * waiting for its results. Pass what it returns to `result()`. The task runs,
   * and is billed, whether or not anything waits for it.
   *
   *   const task = await client.submit({ model: '...', positivePrompt: '...' })
   *   const videos = await client.result(task)
   */
  submit: {
    <T extends RoutedTaskType>(
      params: RoutedMap[T]['params'] & { taskType: T },
      options?: RunOptions,
    ): Promise<SubmittedTask<RoutedMap[T]['result']>>

    <S extends SchemaKey, M extends string = string>(
      params: SchemaMap[S]['params'] & { model: OtherModel<M> },
      options?: RunOptions,
    ): Promise<SubmittedTask<SchemaMap[S]['result']>>

    // For the error a curated call gets, as in `run`.
    <M extends ModelAIR>(
      params: ModelParamsMap[M] & { model: M },
      options?: RunOptions,
    ): Promise<SubmittedTask<ModelResultMap[M]>>

    <M extends string>(
      params: RunParamsFor<M> & { model: M },
      options?: RunOptions,
    ): Promise<SubmittedTask<ResultFor<M>>>
  }

  /**
   * Wait for every result of a submitted task, as `run()` does. Takes what
   * `submit()` returned, or the taskUUID of a task submitted elsewhere. A
   * `signal` or `timeout` stops the wait, not the task, so a later call can
   * wait for it again.
   */
  result: <R = Record<string, unknown>>(
    task: SubmittedTask<R> | string,
    options?: RunOptions,
  ) => Promise<R[]>

  /**
   * Read the state of an async task once: one row per result, each with its
   * `status`. `result()` waits until they are all done.
   */
  getResponse: (
    params: UtilityMap['getResponse']['params'],
    options?: RunOptions,
  ) => Promise<UtilityMap['getResponse']['result'][]>

  /**
   * Retrieve the original request and response for a previously executed task.
   * Looks up archived task data by `taskUUID`.
   */
  getTaskDetails: (
    params: UtilityMap['getTaskDetails']['params'],
    options?: RunOptions,
  ) => Promise<UtilityMap['getTaskDetails']['result'][]>

  /**
   * Search for models.
   */
  modelSearch: (
    params: UtilityMap['modelSearch']['params'],
    options?: RunOptions,
  ) => Promise<UtilityMap['modelSearch']['result'][]>

  /**
   * Upload a model.
   */
  modelUpload: (
    params: UtilityMap['modelUpload']['params'],
    options?: RunOptions,
  ) => Promise<UtilityMap['modelUpload']['result'][]>

  /**
   * Upload an image.
   *
   * @deprecated Use `mediaStorage` instead, which handles any media type and supports deletion.
   */
  imageUpload: (
    params: UtilityMap['imageUpload']['params'],
    options?: RunOptions,
  ) => Promise<UtilityMap['imageUpload']['result'][]>

  /**
   * Store or delete media in your Runware account.
   */
  mediaStorage: (
    params: UtilityMap['mediaStorage']['params'],
    options?: RunOptions,
  ) => Promise<UtilityMap['mediaStorage']['result'][]>

  /**
   * Manage account settings.
   */
  accountManagement: (
    params: UtilityMap['accountManagement']['params'],
    options?: RunOptions,
  ) => Promise<UtilityMap['accountManagement']['result'][]>

  /**
   * Call an endpoint on one of your serverless apps and return the finished
   * task.
   *
   * ```ts
   * const task = await client.invoke({
   *   appId: 'my-app',
   *   endpointPath: 'generate',
   *   payload: { prompt: 'a cat' },
   * })
   * console.log(task.output)
   * ```
   *
   * `deliveryMethod` decides how the wait happens, not whether you get a
   * result: `async` (the default) takes an acknowledgement and polls, `sync`
   * holds one request open and is the fast path for work that finishes in
   * seconds. `wait: false` returns the accepted task instead, for a job you
   * mean to pick up later with `getTask`.
   *
   * Every invocation carries a task id, generated unless you pass one. Sending
   * the same id again returns the task it already names instead of starting a
   * second, so a call whose response was lost is safe to repeat.
   *
   * `environment` selects which copy of the app to call, falling back to
   * `config.serverlessEnvironment` and then to `production`. Waiting polls the
   * task in that same environment.
   *
   * Rejects with a `RunwareError` when the task fails to start. A task that
   * runs and fails comes back with `status: 'failed'` and its `error` set,
   * because that is an outcome rather than a broken call.
   */
  invoke: (
    params: InvokeParams,
    options?: InvokeOptions,
  ) => Promise<ServerlessTask>

  /**
   * Read one serverless task by id.
   *
   * `invoke` already waits for you, so reach for this when you want to poll
   * yourself: after `invoke` with `wait: false`, or from a different process
   * than the one that submitted the task.
   *
   * Pass the `environment` the task was invoked in. It falls back to
   * `config.serverlessEnvironment` and then to `production`.
   */
  getTask: (
    appId: string,
    taskId: string,
    options?: GetTaskOptions,
  ) => Promise<ServerlessTask>

  /**
   * Public read-only metadata about Runware's curated model catalog —
   * listings, single model details, examples, pricing, capabilities, creators.
   * Backed by the content service, separate from the inference API.
   */
  content: ContentClient
}

const normalizeTasks = (
  taskType: string,
  params: Record<string, unknown> | Record<string, unknown>[],
): TaskPayload[] => {
  const items = Array.isArray(params) ? params : [params]
  return items.map((item) => ({
    ...item,
    taskType,
    taskUUID: (item.taskUUID as string) ?? generateUUID(),
  }))
}

/**
 * Resolves the taskType for a given request.
 *
 * Priority:
 * 1. Explicit taskType in params (user override)
 * 2. Model AIR lookup via the registry (remote, falls back to bundled)
 * 3. Schema key lookup via the registry (remote, falls back to bundled)
 * 4. Throw — no silent default
 */
const resolveTaskType = async (
  schemaKey: SchemaKey | undefined,
  params: Record<string, unknown>,
  registry: Registry,
): Promise<string> => {
  if (typeof params.taskType === 'string' && params.taskType.length > 0) {
    return params.taskType
  }

  if (typeof params.model === 'string') {
    const resolved = await registry.getModelTaskType(params.model)
    if (resolved) { return resolved }
  }

  if (schemaKey) {
    const arch = await registry.getArchitectureTaskType(schemaKey)
    if (arch) { return arch }
    const modality = await registry.getModalityTaskType(schemaKey)
    if (modality) { return modality }
  }

  const model = (typeof params.model === 'string') ? params.model : 'undefined'
  throw createRunwareError(
    'unknownModel',
    `Unknown model '${model}'. `
    + 'Pass taskType in params (e.g., { taskType: \'imageInference\' }). '
    + 'The generic in .run<\'image\'>() provides TypeScript types but is erased at runtime. '
    + 'If this is a newly launched model, try client.refreshRegistry() to fetch the latest models.',
  )
}

/**
 * Legacy WebSocket sync path: server holds the connection and pushes the
 * response back on the same socket. Subject to the server's 120s limit.
 * Used when tasks are not flagged async (e.g. user-initiated `getResponse`).
 */
const executeWebSocketSync = async (
  tasks: TaskPayload[],
  transport: WebSocketTransport,
  config: SDKConfig,
  options?: RunOptions,
): Promise<unknown[]> => {
  const subscribed = subscriptions(transport)
  const signal = options?.signal
  const dispatcher = createItemDispatcher(config, options)
  const results: Record<string, unknown>[] = []

  const expectedPerTask = new Map<string, number>()
  const receivedPerTask = new Map<string, number>()
  for (const task of tasks) {
    expectedPerTask.set(task.taskUUID, Number(task.numberResults) || 1)
    receivedPerTask.set(task.taskUUID, 0)
  }

  return new Promise((resolve, reject) => {
    let settled = false
    const timeout = options?.timeout ?? config.timeout

    const cleanup = () => {
      if (settled) { return }
      settled = true
      clearTimeout(timer)
      if (signal) { signal.removeEventListener('abort', onAbort) }
      subscribed.removeAll()
    }

    const timer = setTimeout(() => {
      const neverSent = tasks.every((task) => transport.isHeld?.(task.taskUUID) === true)
      cleanup()
      if (neverSent) {
        reject(createRunwareError('timeout', `Task timed out after ${timeout}ms waiting for the connection, and was never sent`))
        return
      }
      const error = createRunwareError('timeout', `Task timed out after ${timeout}ms`)
      reject(tasks.every(canResend) ? error : markMayStillRun(error, tasks))
    }, timeout)

    const onAbort = () => {
      cleanup()
      reject(createRunwareError('aborted', 'Request aborted'))
    }
    if (signal) { signal.addEventListener('abort', onAbort, { once: true }) }

    const isComplete = (): boolean => {
      for (const [uuid, expected] of expectedPerTask) {
        if ((receivedPerTask.get(uuid) ?? 0) < expected) { return false }
      }
      return true
    }

    for (const task of tasks) {
      subscribed.add(task.taskUUID, (response) => {
        if (settled) { return }

        if (response.error) {
          cleanup()
          const parsed = parseApiError(response.error, {
            taskType: task.taskType,
            model: task.model as string | undefined,
          })
          const frames = Array.isArray(response.error) ? response.error : [response.error]
          // The transport lost the connection after sending this task.
          reject(frames.some((frame) => frame.code === 'connectionLost') ? markReplyLost(parsed) : parsed)
          return
        }

        if (response.data) {
          results.push(...response.data)
          receivedPerTask.set(
            task.taskUUID,
            (receivedPerTask.get(task.taskUUID) ?? 0) + response.data.length,
          )
          dispatcher.dispatch(response.data)
        }

        if (isComplete()) {
          cleanup()
          resolve(results)
        }
      })
    }

    transport.sendRequest(tasks).catch((error) => {
      cleanup()
      reject(error)
    })
  })
}

// Undoes only its own subscriptions, so another wait on the same task keeps its own.
const subscriptions = (transport: WebSocketTransport) => {
  const made: Array<[string, ResponseCallback<WsResponse>]> = []
  return {
    add: (taskUUID: string, callback: ResponseCallback<WsResponse>) => {
      made.push([taskUUID, callback])
      transport.subscribeToTask(taskUUID, callback)
    },
    removeAll: () => {
      for (const [taskUUID, callback] of made) { transport.unsubscribeFromTask(taskUUID, callback) }
    },
  }
}

// The row names its task's type, which a read by taskUUID alone does not know.
const rowError = (item: Record<string, unknown>, taskUUID: string): Record<string, unknown> => ({
  taskType: item.taskType,
  ...(item.error as Record<string, unknown> ?? {}),
  taskUUID,
})

// Settles when the signal aborts. Each phase of an async task races it.
type Abort = { promise: Promise<never>, remove: () => void }

const abortedBy = (signal: AbortSignal | undefined): Abort => {
  let remove = () => {}
  const promise = new Promise<never>((_, reject) => {
    if (!signal) { return }
    const onAbort = () => { reject(createRunwareError('aborted', 'Request aborted')) }
    if (signal.aborted) {
      onAbort()
      return
    }
    signal.addEventListener('abort', onAbort, { once: true })
    remove = () => { signal.removeEventListener('abort', onAbort) }
  })
  promise.catch(() => {})
  return { promise, remove }
}

// getResponse answers a taskUUID it has no record of with a row of its own
// type, processing, for as long as it is asked. A task it knows shows its own
// type within a second of its ACK, so one unknown for this long is not coming.
const UNKNOWN_TASK_MS = 30_000

const isRow = (row: unknown): row is Record<string, unknown> =>
  typeof row === 'object' && row !== null && !Array.isArray(row)

// A row this client cannot read is no proof that getResponse lacks the task.
const isNoRecord = (row: unknown): boolean => isRow(row) && row.taskType === 'getResponse'

const hasNoRecord = (rows: unknown[]): boolean => rows.length > 0 && rows.every(isNoRecord)

// The rows a task waits for: those that can still succeed, and those this
// client cannot read. Waiting for any other row would never end. A null row
// reads as an empty one.
const rowsToWaitFor = (rows: unknown[]): number => rows.filter((row) => (isRow(row)
  ? !isNoRecord(row) && (row.status === 'success' || row.status === 'processing')
  : row !== null)).length

// Times the replies with no record of a task, in a row. Only result() fails on
// them: run() saw the API take the task, and failing would leave it running and
// billed while the caller sends it again.
const unknownTaskClock = (failUnknown: boolean) => {
  const since = new Map<string, number>()
  return {
    // A poll that had to go out again got no answer the first time.
    restart: (taskUUID: string) => { since.delete(taskUUID) },
    check: (taskUUID: string, rows: unknown[]) => {
      if (!failUnknown) { return }
      if (!hasNoRecord(rows)) {
        since.delete(taskUUID)
        return
      }
      const first = since.get(taskUUID)
      if (first === undefined) {
        since.set(taskUUID, Date.now())
        return
      }
      if (Date.now() - first < UNKNOWN_TASK_MS) { return }
      throw createRunwareError(
        'taskNotFound',
        `getResponse has had no record of task ${taskUUID} for ${UNKNOWN_TASK_MS / 1000}s. Check the taskUUID.`,
      )
    },
  }
}

// A call sends one task, and its errors name it: an abort stops the wait, not
// the task, which result() can then wait for again.
const nameTask = (error: unknown, task: TaskPayload | undefined): void => {
  if (task && isRunwareError(error)) { error.taskUUID = task.taskUUID }
}

// Phase 1 of an async task: send it and wait for the ACK frame, or the
// validation error that comes instead.
const sendWebSocketAsync = async (
  tasks: TaskPayload[],
  transport: WebSocketTransport,
  config: SDKConfig,
  options?: RunOptions,
): Promise<void> => {
  const subscribed = subscriptions(transport)
  type AckResult = { ok: true } | { ok: false, errors: Record<string, unknown>[] }
  const ackResolvers = new Map<string, (result: AckResult) => void>()
  const ackTimers = new Map<string, ReturnType<typeof setTimeout>>()
  const aborted = abortedBy(options?.signal)

  for (const task of tasks) {
    subscribed.add(task.taskUUID, (response) => {
      // Server sends either `error` (singular) or `errors` (plural).
      // WsResponse only declares the singular form to avoid a wider union upstream.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const rawErrors = (response as any).errors ?? response.error
      const errors = rawErrors
        ? (Array.isArray(rawErrors) ? rawErrors : [rawErrors])
        : null
      const ackResolver = ackResolvers.get(task.taskUUID)
      if (!ackResolver) { return }
      ackResolvers.delete(task.taskUUID)
      ackResolver(errors ? { ok: false, errors } : { ok: true })
    })
  }

  try {
    // ACKs come back in milliseconds, so 30s of connected time without one
    // means the server lost the request. Time spent reconnecting does not
    // count: the transport sends the request again once the connection is back.
    const ACK_TIMEOUT_MS = 30_000
    const pollTimeout = options?.timeout ?? config.pollTimeout
    const submittedAt = Date.now()
    const ackPromises = tasks.map(async (task) => new Promise<AckResult>((resolve, reject) => {
      const armAckTimer = (delay: number) => {
        const timer = setTimeout(() => {
          ackTimers.delete(task.taskUUID)
          if (!ackResolvers.has(task.taskUUID)) { return }

          const connectedFor = transport.isConnected()
            ? Date.now() - (transport.getConnectedAt() ?? 0)
            : 0
          if (connectedFor < ACK_TIMEOUT_MS && Date.now() - submittedAt < pollTimeout) {
            armAckTimer(ACK_TIMEOUT_MS - connectedFor)
            return
          }

          ackResolvers.delete(task.taskUUID)
          if (transport.isHeld?.(task.taskUUID) === true) {
            reject(createRunwareError(
              'timeout',
              `Task ${task.taskUUID} timed out after ${Date.now() - submittedAt}ms waiting for the connection, and was never sent`,
            ))
            return
          }
          reject(markMayStillRun(createRunwareError(
            'timeout',
            `ACK not received for task ${task.taskUUID} after ${ACK_TIMEOUT_MS}ms`,
          ), [task]))
        }, delay)
        ackTimers.set(task.taskUUID, timer)
      }
      armAckTimer(ACK_TIMEOUT_MS)

      ackResolvers.set(task.taskUUID, (result) => {
        const timer = ackTimers.get(task.taskUUID)
        if (timer) {
          clearTimeout(timer)
          ackTimers.delete(task.taskUUID)
        }
        resolve(result)
      })
    }))
    await transport.sendRequest(tasks)
    const acks = await Promise.race([Promise.all(ackPromises), aborted.promise])

    for (let i = 0; i < tasks.length; i++) {
      const ack = acks[i]
      const task = tasks[i]
      if (!ack || !task) { continue } // unreachable: lengths match
      if (!ack.ok) {
        const parsed = parseApiError({ errors: ack.errors }, {
          taskType: task.taskType,
          model: task.model as string | undefined,
        })
        if (!parsed.taskUUID) { parsed.taskUUID = task.taskUUID }
        throw parsed
      }
    }
  } finally {
    aborted.remove()
    subscribed.removeAll()
    for (const timer of ackTimers.values()) { clearTimeout(timer) }
  }
}

// Phase 2 of an async task: poll getResponse until each task has all its results.
const pollWebSocketTasks = async (
  tasks: TaskPayload[],
  transport: WebSocketTransport,
  config: SDKConfig,
  options: RunOptions | undefined,
  failUnknown: boolean,
): Promise<unknown[]> => {
  const subscribed = subscriptions(transport)
  const signal = options?.signal
  const dispatcher = createItemDispatcher(config, options)
  const expectedPerTask = new Map<string, number>()
  const resultsPerTask = new Map<string, Record<string, unknown>[]>()
  const tasksByUUID = new Map<string, TaskPayload>()
  for (const task of tasks) {
    expectedPerTask.set(task.taskUUID, Number(task.numberResults) || 1)
    resultsPerTask.set(task.taskUUID, [])
    tasksByUUID.set(task.taskUUID, task)
  }

  type PollResult = { items: Record<string, unknown>[], errors: Record<string, unknown>[] }
  const pendingPolls = new Map<string, (result: PollResult) => void>()
  const aborted = abortedBy(signal)
  const clock = unknownTaskClock(failUnknown)
  const connections = () => transport.getConnections?.() ?? 0

  for (const task of tasks) {
    subscribed.add(task.taskUUID, (response) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const rawErrors = (response as any).errors ?? response.error
      const errors = rawErrors
        ? (Array.isArray(rawErrors) ? rawErrors : [rawErrors])
        : null
      // Any reply with a record of the task starts the count over, also one
      // that reaches no poll, such as the reply to another wait on the task.
      const rows = response.data ?? []
      if (rows.length > 0 && !hasNoRecord(rows)) { clock.restart(task.taskUUID) }
      const pollResolver = pendingPolls.get(task.taskUUID)
      if (!pollResolver) { return }
      pendingPolls.delete(task.taskUUID)
      pollResolver({ items: response.data ?? [], errors: errors ?? [] })
    })
  }

  try {
    const pollTimeout = options?.timeout ?? config.pollTimeout
    // Phase 2: poll getResponse until each task completes.
    // Cadence: first poll at 1000ms (no model finishes faster), second at
    // +500ms (likely done by then), then ×1.5 backoff capped at 10s.
    const startTime = Date.now()
    let delay = 1000
    let pollNumber = 0
    const pending = new Set(tasks.map((task) => task.taskUUID))
    const pollingTimedOut = () => markMayStillRun(createRunwareError(
      'timeout',
      `Polling timed out after ${pollTimeout}ms with ${pending.size} task(s) still processing`,
    ), tasks.filter((task) => pending.has(task.taskUUID)), 'getResponse')
    // A poll that failed says nothing about the task, which may be running.
    const pollFailed = (error: unknown) => (isRunwareError(error) && error.code !== 'aborted'
      ? markMayStillRun(error, tasks.filter((task) => pending.has(task.taskUUID)), 'getResponse')
      : error)

    config.log.request(`Polling ${pending.size} async task(s) over WebSocket`)

    while (pending.size > 0) {
      if (signal?.aborted) {
        throw createRunwareError('aborted', 'Request aborted during polling')
      }
      if (Date.now() - startTime >= pollTimeout) {
        throw pollingTimedOut()
      }

      await interruptibleSleep(Math.min(delay, pollTimeout - (Date.now() - startTime)), signal)

      if (signal?.aborted) {
        throw createRunwareError('aborted', 'Request aborted during polling')
      }
      if (Date.now() - startTime >= pollTimeout) {
        throw pollingTimedOut()
      }

      const uuids = Array.from(pending)
      // Per-poll budget = remaining pollTimeout, capped by config.timeout.
      // Bounds each inner getResponse round-trip so a single hung poll can't
      // block the whole batch past the overall pollTimeout.
      const elapsed = Date.now() - startTime
      const perPollTimeout = Math.max(
        1,
        Math.min(pollTimeout - elapsed, config.timeout),
      )
      const polled = await Promise.all(uuids.map(async (uuid) => {
        const promise = new Promise<PollResult>((resolve) => {
          pendingPolls.set(uuid, resolve)
        })
        await transport.sendRequest([{
          taskType: 'getResponse',
          taskUUID: uuid,
        }])
        // A poll goes out on this connection, or on the next one when the
        // transport holds it. Answered on any later one, it was sent again
        // after a drop, so it did not get through.
        const sentOn = connections() + (transport.isHeld?.(uuid) === true ? 1 : 0)
        let timerId: ReturnType<typeof setTimeout> | undefined
        try {
          const result = await Promise.race([
            promise,
            aborted.promise,
            new Promise<PollResult>((_, reject) => {
              timerId = setTimeout(
                () => reject(createRunwareError(
                  'timeout',
                  `getResponse poll for task ${uuid} timed out after ${perPollTimeout}ms`,
                )),
                perPollTimeout,
              )
            }),
          ])
          if (connections() !== sentOn) { clock.restart(uuid) }
          return { uuid, result }
        } finally {
          if (timerId) { clearTimeout(timerId) }
          pendingPolls.delete(uuid)
        }
      })).catch((error: unknown) => {
        if (isRunwareError(error) && error.code === 'timeout' && Date.now() - startTime >= pollTimeout) {
          throw pollingTimedOut()
        }
        throw pollFailed(error)
      })

      for (const { uuid, result } of polled) {
        // Fire callbacks BEFORE throwing — so users see partial outcomes
        // (e.g., 2 of 3 succeeded, 1 errored) via onResult even when we'll
        // reject the overall promise next.
        dispatcher.dispatch(result.items)

        // Two error shapes: a frame-level error (top-level) and per-result
        // errors carried as items with status='error' + embedded `error`.
        const itemErrors = result.items
          .filter((item) => item.status === 'error')
          .map((item) => rowError(item, uuid))
        const allErrors = [...result.errors, ...itemErrors]

        if (allErrors.length > 0) {
          const origTask = tasksByUUID.get(uuid)
          const parsed = parseApiError({ errors: allErrors }, {
            taskType: origTask?.taskType,
            model: origTask ? origTask.model as string | undefined : undefined,
          })
          if (!parsed.taskUUID) { parsed.taskUUID = uuid }
          // The poll lost its connection or its key, not the task, which was acknowledged.
          throw (parsed.code === 'connection' || parsed.code === 'auth') ? pollFailed(parsed) : parsed
        }

        const successItems = result.items.filter((item) => item.status === 'success')
        resultsPerTask.set(uuid, successItems)

        // getResponse lists a row per result from the start, so a task read
        // without its numberResults still waits for every one.
        const expected = Math.max(expectedPerTask.get(uuid) ?? 1, rowsToWaitFor(result.items))
        if (successItems.length >= expected) {
          pending.delete(uuid)
          continue
        }
        clock.check(uuid, result.items)
      }

      pollNumber += 1
      delay = pollNumber === 1 ? 500 : Math.min(delay * 1.5, 10000)
    }
  } finally {
    aborted.remove()
    subscribed.removeAll()
    pendingPolls.clear()
  }

  // Flatten in input task order
  const results: Record<string, unknown>[] = []
  for (const task of tasks) {
    results.push(...(resultsPerTask.get(task.taskUUID) ?? []))
  }
  return results
}

const executeWebSocketAsync = async (
  tasks: TaskPayload[],
  transport: WebSocketTransport,
  config: SDKConfig,
  options?: RunOptions,
): Promise<unknown[]> => {
  await sendWebSocketAsync(tasks, transport, config, options)
  return pollWebSocketTasks(tasks, transport, config, options, false)
}

const executeWebSocket = async (
  tasks: TaskPayload[],
  transport: WebSocketTransport,
  config: SDKConfig,
  options?: RunOptions,
): Promise<unknown[]> => {
  const isAsync = tasks.some((task) => task.deliveryMethod === 'async')
  return isAsync
    ? executeWebSocketAsync(tasks, transport, config, options)
    : executeWebSocketSync(tasks, transport, config, options)
}

// Accepts multiple polymorphic response shapes (raw array, `{ data: [...] }`,
// or error envelope). Narrowed by Array.isArray checks below.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toResultsArray = (response: any): Record<string, unknown>[] => {
  if (Array.isArray(response?.data)) { return response.data }
  if (Array.isArray(response)) { return response }
  return [response]
}

/**
 * Tracks per-item state across polling cycles to fire onResult/onProgress
 * exactly once per meaningful change. Items are keyed by (taskUUID, index)
 * because the server returns items in a stable order across polls — index 0
 * in poll 1 is the same item as index 0 in poll 2. If that guarantee ever
 * changes, this dedup breaks silently.
 */
const createItemDispatcher = (config: SDKConfig, options?: RunOptions) => {
  const seenCompleted = new Set<string>()
  const lastProgressByKey = new Map<string, number>()

  const keyFor = (item: Record<string, unknown>, index: number): string =>
    `${item.taskUUID}:${index}`

  // User callback throws shouldn't break our polling loop.
  type ItemCallback = (item: Record<string, unknown>) => void
  const safeCall = (cb: ItemCallback | undefined, item: Record<string, unknown>) => {
    if (!cb) { return }
    try { cb(item) } catch (error) { config.log.warn('User callback threw', error) }
  }

  const dispatch = (items: unknown[]): void => {
    if (!options?.onResult && !options?.onProgress) { return }
    items.forEach((item, idx) => {
      if (!isRow(item)) { return }
      const key = keyFor(item, idx)
      const status = item.status as string | undefined
      if (status === 'success' || status === 'error') {
        if (!seenCompleted.has(key)) {
          seenCompleted.add(key)
          safeCall(options?.onResult, item)
        }
        return
      }
      if (typeof item.progress === 'number') {
        if (lastProgressByKey.get(key) !== item.progress) {
          lastProgressByKey.set(key, item.progress)
          safeCall(options?.onProgress, item)
        }
      }
    })
  }

  return { dispatch }
}

// Sleep that wakes early on abort — returns even if aborted (caller should
// re-check signal.aborted afterwards).
const interruptibleSleep = async (ms: number, signal?: AbortSignal): Promise<void> =>
  new Promise((resolve) => {
    if (!signal) {
      setTimeout(resolve, ms)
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

// Phase 1 of an async task over REST: the POST answers with the ACK or the
// validation error.
const sendRestAsync = async (
  tasks: TaskPayload[],
  transport: Transport,
  options?: RunOptions,
): Promise<void> => {
  const requestOptions = { signal: options?.signal, timeout: options?.timeout }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response = await transport.sendRequest(tasks, requestOptions) as any
  if (Array.isArray(response?.errors) && response.errors.length > 0) {
    throw parseApiError({ errors: response.errors }, {
      taskType: tasks[0]?.taskType,
      model: tasks[0] ? tasks[0].model as string | undefined : undefined,
    })
  }
}

/**
 * REST execution: send the request, then poll getResponse for any task still processing.
 */
const executeRest = async (
  tasks: TaskPayload[],
  transport: Transport,
  config: SDKConfig,
  options?: RunOptions,
): Promise<unknown[]> => {
  const isAsync = tasks.some((task) => task.deliveryMethod === 'async')
  if (isAsync) {
    await sendRestAsync(tasks, transport, options)
    const resultsPerTask = await pollRestTasks(tasks, transport, config, options, false)
    return tasks.flatMap((task) => resultsPerTask.get(task.taskUUID) ?? [])
  }

  // REST transport returns Promise<unknown>. Its shape is narrowed by helpers below.
  const requestOptions = { signal: options?.signal, timeout: options?.timeout }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response = await transport.sendRequest(tasks, requestOptions) as any
  const items = toResultsArray(response)
  const handedOff = tasks.filter((task) => task.deliveryMethod === 'sync'
    && items.some((item) => item.taskUUID === task.taskUUID && item.status === 'processing'))
  if (handedOff.length === 0) { return items }

  config.log.request(`${handedOff.length} sync task(s) still processing after the server wait`)
  const polled = await pollRestTasks(handedOff, transport, config, options, false)
  return replaceHandedOffRows(items, polled)
}

const replaceHandedOffRows = (
  items: Record<string, unknown>[],
  polled: Map<string, Record<string, unknown>[]>,
): Record<string, unknown>[] => {
  const results: Record<string, unknown>[] = []
  const placed = new Set<string>()
  for (const item of items) {
    const taskUUID = item.taskUUID as string
    const polledItems = polled.get(taskUUID)
    if (!polledItems) {
      results.push(item)
      continue
    }
    if (placed.has(taskUUID)) { continue }
    placed.add(taskUUID)
    results.push(...polledItems)
  }
  return results
}

/**
 * Polls getResponse until every task has its results. One poll per unique
 * taskUUID per cycle — the server returns the full state (all N items for a
 * numberResults=N task) every time. A task is done when its successful rows
 * reach `task.numberResults` and the rows the poll lists that can still finish.
 * The ACK is no guide: it lists one placeholder per task regardless of
 * numberResults.
 */
const pollRestTasks = async (
  tasks: TaskPayload[],
  transport: Transport,
  config: SDKConfig,
  options: RunOptions | undefined,
  failUnknown: boolean,
): Promise<Map<string, Record<string, unknown>[]>> => {
  const signal = options?.signal
  const dispatcher = createItemDispatcher(config, options)
  const clock = unknownTaskClock(failUnknown)

  const expectedPerTask = new Map<string, number>()
  const resultsPerTask = new Map<string, Record<string, unknown>[]>()
  const restTasksByUUID = new Map<string, TaskPayload>()
  for (const task of tasks) {
    expectedPerTask.set(task.taskUUID, Number(task.numberResults) || 1)
    resultsPerTask.set(task.taskUUID, [])
    restTasksByUUID.set(task.taskUUID, task)
  }

  // Cadence: first poll at 1000ms (no model finishes faster), second at
  // +500ms (likely done by then), then ×1.5 backoff capped at 10s.
  const pollTimeout = options?.timeout ?? config.pollTimeout
  const startTime = Date.now()
  let delay = 1000
  let pollNumber = 0
  const pending = new Set(tasks.map((task) => task.taskUUID))
  const pollingTimedOut = () => markMayStillRun(createRunwareError(
    'timeout',
    `Polling timed out after ${pollTimeout}ms with ${pending.size} task(s) still processing`,
  ), tasks.filter((task) => pending.has(task.taskUUID)), 'getResponse')
  // A poll that failed says nothing about the task, which may be running.
  const pollFailed = (error: unknown) => (isRunwareError(error) && error.code !== 'aborted'
    ? markMayStillRun(error, tasks.filter((task) => pending.has(task.taskUUID)), 'getResponse')
    : error)

  config.log.request(`Polling ${pending.size} async task(s)`)

  while (pending.size > 0) {
    if (signal?.aborted) {
      throw createRunwareError('aborted', 'Request aborted during polling')
    }
    if (Date.now() - startTime >= pollTimeout) {
      throw pollingTimedOut()
    }

    await interruptibleSleep(Math.min(delay, pollTimeout - (Date.now() - startTime)), signal)

    if (signal?.aborted) {
      throw createRunwareError('aborted', 'Request aborted during polling')
    }
    if (Date.now() - startTime >= pollTimeout) {
      throw pollingTimedOut()
    }

    const uuids = Array.from(pending)
    // Per-poll budget = remaining pollTimeout, capped by config.timeout.
    // Without this, each inner POST could individually take config.timeout and
    // the batch would exceed the overall pollTimeout by an unbounded amount.
    const elapsed = Date.now() - startTime
    const perPollTimeout = Math.max(
      1,
      Math.min(pollTimeout - elapsed, config.timeout),
    )
    const polled = await Promise.all(uuids.map(async (taskUUID) => {
      const pollTasks = normalizeTasks('getResponse', { taskUUID })
      const pollOptions = {
        signal,
        timeout: perPollTimeout,
        onRetry: () => { clock.restart(taskUUID) },
      }
      const rawResponse = await transport.sendRequest(pollTasks, pollOptions)
      // REST poll response shape varies by terminal state.
      // Narrowed by toResultsArray and error checks downstream.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const pollResponse = rawResponse as any
      return { taskUUID, response: pollResponse }
    })).catch((error: unknown) => {
      if (isRunwareError(error) && error.code === 'timeout' && Date.now() - startTime >= pollTimeout) {
        throw pollingTimedOut()
      }
      throw pollFailed(error)
    })

    for (const { taskUUID, response: pollResponse } of polled) {
      const items: unknown[] = Array.isArray(pollResponse?.data)
        ? pollResponse.data : []
      const topLevelErrors: Record<string, unknown>[] = Array.isArray(pollResponse?.errors)
        ? pollResponse.errors : []
      const itemErrors = items
        .filter((item) => isRow(item) && item.status === 'error')
        .map((item) => rowError(item as Record<string, unknown>, taskUUID))
      const errors = [...topLevelErrors, ...itemErrors]

      // Fire callbacks BEFORE throwing — so users see partial outcomes
      // (e.g., 2 of 3 succeeded, 1 errored) via onResult even when we'll
      // reject the overall promise next.
      dispatcher.dispatch(items)

      // Fail fast on any error for this task. Server returns errors for failed
      // results alongside successful ones; one bad result fails the whole task.
      if (errors.length > 0) {
        const origTask = restTasksByUUID.get(taskUUID)
        const parsed = parseApiError({ errors }, {
          taskType: origTask?.taskType,
          model: origTask ? origTask.model as string | undefined : undefined,
        })
        if (!parsed.taskUUID) { parsed.taskUUID = taskUUID }
        throw parsed
      }

      const successItems = items.filter((item) => isRow(item) && item.status === 'success')
      resultsPerTask.set(taskUUID, successItems as Record<string, unknown>[])

      // getResponse lists a row per result from the start, so a task read
      // without its numberResults still waits for every one.
      const expected = Math.max(expectedPerTask.get(taskUUID) ?? 1, rowsToWaitFor(items))
      if (successItems.length >= expected) {
        pending.delete(taskUUID)
        continue
      }
      clock.check(taskUUID, items)
    }

    pollNumber += 1
    delay = pollNumber === 1 ? 500 : Math.min(delay * 1.5, 10000)
  }

  return resultsPerTask
}

// `getTaskDetails` answers `taskNotFound` until the task's first event reaches
// the store it reads, about 5s, since the server writes its events in
// 5s batches. Much longer than that, the task most likely never arrived.
const RECOVERY_NOT_FOUND_MS = 30_000

// Bounds a read, retries included, by the call's deadline.
const readTaskDetails = async (
  taskUUID: string,
  transport: Transport,
  config: SDKConfig,
  signal: AbortSignal | undefined,
  deadline: number,
): Promise<Record<string, unknown> | undefined> => {
  const tasks = normalizeTasks('getTaskDetails', { taskUUID })
  const controller = new AbortController()
  const stop = () => { controller.abort() }
  const timer = setTimeout(stop, deadline - Date.now())
  signal?.addEventListener('abort', stop, { once: true })
  const readOptions = { signal: controller.signal, timeout: deadline - Date.now() }
  try {
    if (transport.type === 'websocket') {
      const results = await executeWebSocketSync(tasks, transport, config, readOptions)
      return results[0] as Record<string, unknown> | undefined
    }
    // An answer with errors arrives as a 4xx, which the transport throws.
    return toResultsArray(await transport.sendRequest(tasks, readOptions))[0]
  } finally {
    clearTimeout(timer)
    signal?.removeEventListener('abort', stop)
  }
}

// Waits before the next read. Over WebSocket it also wakes when the transport
// fails the task's subscribers, as disconnect() does, so the call settles then
// instead of after the wait.
const waitBeforeRead = async (
  taskUUID: string,
  ms: number,
  transport: Transport,
  signal: AbortSignal | undefined,
): Promise<void> => {
  let wake = () => {}
  return new Promise<void>((resolve) => {
    const done = () => {
      clearTimeout(timer)
      signal?.removeEventListener('abort', done)
      resolve()
    }
    wake = done
    const timer = setTimeout(done, ms)
    signal?.addEventListener('abort', done, { once: true })
    if (transport.type === 'websocket') { transport.subscribeToTask(taskUUID, done) }
  }).finally(() => {
    if (transport.type === 'websocket') { transport.unsubscribeFromTask(taskUUID, wake) }
  })
}

/**
 * Reads the result of a sync task whose reply was lost with `getTaskDetails`,
 * until the call's deadline. It waits while the task is unknown for a short
 * while, or recorded with no response yet. Any other answer that is not the
 * task's outcome gives up with the original error, which says how to read it.
 */
const recoverSyncTask = async (
  task: TaskPayload,
  lost: unknown,
  transport: Transport,
  config: SDKConfig,
  options: RunOptions | undefined,
  deadline: number,
): Promise<unknown[]> => {
  const signal = options?.signal
  const notFoundUntil = Date.now() + RECOVERY_NOT_FOUND_MS
  const dispatcher = createItemDispatcher(config, options)
  const aborted = () => createRunwareError('aborted', 'Request aborted')
  config.log.request(`Reply to ${task.taskUUID} lost, reading its result with getTaskDetails`)

  let delay = 1000
  for (;;) {
    await waitBeforeRead(task.taskUUID, Math.min(delay, deadline - Date.now()), transport, signal)
    if (signal?.aborted) { throw aborted() }
    if (Date.now() >= deadline) { throw lost }
    delay = Math.min(delay * 1.5, 10_000)

    let details: Record<string, unknown> | undefined
    try {
      details = await readTaskDetails(task.taskUUID, transport, config, signal, deadline)
    } catch (error) {
      if (signal?.aborted) { throw aborted() }
      if (isRunwareError(error) && error.code === 'notFound' && Date.now() < notFoundUntil) { continue }
      throw lost
    }

    const response = details?.response as { data?: unknown, errors?: unknown } | null | undefined
    if (Array.isArray(response?.errors) && response.errors.length > 0) {
      const failure = parseApiError({ errors: response.errors }, {
        taskType: task.taskType,
        model: task.model as string | undefined,
      })
      failure.taskUUID ??= task.taskUUID
      throw failure
    }
    if (Array.isArray(response?.data) && response.data.length > 0) {
      dispatcher.dispatch(response.data as Record<string, unknown>[])
      return response.data
    }
  }
}

/**
 * Dispatch a task to the right transport. Shared prologue handles validation
 * and early-abort checks; transport-specific logic lives in executeWebSocket
 * / executeRest. A sync task whose reply was lost is read back with
 * `getTaskDetails` while the call has time left.
 */
const execute = async (
  taskType: string,
  params: Record<string, unknown>,
  transport: Transport,
  config: SDKConfig,
  options?: RunOptions,
): Promise<unknown[]> => {
  const tasks = normalizeTasks(taskType, params)

  if (options?.signal?.aborted) {
    throw createRunwareError('aborted', 'Request aborted before start')
  }

  if (options?.validate ?? config.validate) {
    await validateTasks(tasks, config)
  }

  const deadline = Date.now() + (options?.timeout ?? config.timeout)
  try {
    if (transport.type === 'websocket') {
      await transport.ensureConnected?.()
      return await executeWebSocket(tasks, transport, config, options)
    }
    return await executeRest(tasks, transport, config, options)
  } catch (error) {
    // run() sends one task, and no other call sends a type canRecover allows.
    const [task] = tasks
    nameTask(error, task)
    if (!task || !isReplyLost(error) || !canRecover(task)) { throw error }
    return recoverSyncTask(task, error, transport, config, options, deadline)
  }
}

/**
 * Create a Runware SDK client. Returns a ready-to-use `RunwareClient` with
 * `.run()`, `.stream()`, and utility methods like `.modelSearch()`.
 *
 * `apiKey` defaults to `RUNWARE_API_KEY` where the runtime has `process.env`
 * (Node, Bun, Deno with --allow-env). Elsewhere, such as Cloudflare Workers
 * or a browser, pass it. Everything else has sensible defaults:
 *   - `transport`: `'websocket'` (use `'rest'` for stateless serverless)
 *   - `timeout`/`pollTimeout`: 20 min (covers video, 3D, large upscale)
 *   - `retry`/`reconnect`: built-in with exponential backoff
 *
 * Over WebSocket, the first request connects. Call `.connect()` to connect
 * ahead of it, and `.disconnect()` to let the process exit. For REST both are
 * no-ops (each request is a standalone HTTP call).
 *
 * @example
 *   const client = await createClient()
 *   const images = await client.run({ model: 'runware:101@1', positivePrompt: 'a cat' })
 */
export const createClient = async (userConfig: UserConfig = {}): Promise<RunwareClient> => {
  const deps = isNodeJS()
    ? await createNodeDependencies()
    : createBrowserDependencies()

  const fullConfig = createConfig({
    ...userConfig,
    dependencies: { ...deps, ...userConfig.dependencies },
  })
  const transport = createTransport(fullConfig.transport, fullConfig)

  const registry = createRegistry({
    url: `${SCHEMAS_BASE_URL}/registry.json`,
    fetchImpl: fullConfig.dependencies?.fetch ?? globalThis.fetch,
    log: fullConfig.log,
    // Bundled fallback so the SDK works offline or when the registry is
    // unreachable. Processing types (caption-image, upscale-image, etc.) are
    // merged into the architecture fallback — they're keyed the same way
    // (schema-slug → taskType) and are looked up through the same code path.
    fallback: {
      models,
      architectureTaskTypes: { ...architectureTaskTypes, ...operationTaskTypes },
      modalityTaskTypes,
    },
  })

  const connect = async (): Promise<void> => {
    if (transport.type === 'websocket') {
      await transport.connect()
    }
  }

  const disconnect = async (): Promise<void> => {
    if (transport.type === 'websocket') {
      await transport.disconnect()
    }
  }

  const isConnected = (): boolean => {
    return (transport.type === 'websocket') ? transport.isConnected() : true
  }

  // If the user passed a curated-model slug (e.g. "flux-1-dev") instead of an
  // AIR (e.g. "runware:101@1"), swap it for the canonical AIR before sending —
  // the server only knows the AIR form. Non-curated models, fine-tune AIRs,
  // and unknown identifiers pass through unchanged.
  type ModelParams = Record<string, unknown>
  const normalizeModelParam = async (params: ModelParams): Promise<ModelParams> => {
    if (typeof params.model !== 'string') { return params }
    // Already AIR-shaped? Skip the registry lookup — the server expects AIR and
    // we have nothing to translate. This also keeps the fast path fast for the
    // 99% case where users pass AIRs directly.
    if (params.model.includes(':') && params.model.includes('@')) { return params }
    // Otherwise it might be a curated-model slug. Resolve to the canonical AIR.
    const air = await registry.resolveModelAir(params.model)
    if (!air || air === params.model) { return params }
    return { ...params, model: air }
  }

  const run = async (
    params: Record<string, unknown>,
    options?: RunOptions,
  ): Promise<unknown[]> => {
    const normalized = await normalizeModelParam(params)
    const taskType = await resolveTaskType(undefined, normalized, registry)
    return execute(taskType, { deliveryMethod: 'async', ...normalized }, transport, fullConfig, options)
  }

  const submit = async (
    params: Record<string, unknown>,
    options?: RunOptions,
  ): Promise<SubmittedTask> => {
    if (params.deliveryMethod !== undefined && params.deliveryMethod !== 'async') {
      throw createRunwareError(
        'unsupportedDeliveryMethod',
        'submit() sends an async task. Leave deliveryMethod unset, or use run() for sync delivery.',
      )
    }
    const normalized = await normalizeModelParam(params)
    const taskType = await resolveTaskType(undefined, normalized, registry)
    // One params object normalizes to one task.
    const task = normalizeTasks(taskType, { ...normalized, deliveryMethod: 'async' })[0] as TaskPayload
    const tasks = [task]
    if (options?.signal?.aborted) {
      throw createRunwareError('aborted', 'Request aborted before start')
    }
    if (options?.validate ?? fullConfig.validate) {
      await validateTasks(tasks, fullConfig)
    }
    try {
      if (transport.type === 'websocket') {
        await transport.ensureConnected?.()
        await sendWebSocketAsync(tasks, transport, fullConfig, options)
      } else {
        await sendRestAsync(tasks, transport, options)
      }
    } catch (error) {
      nameTask(error, task)
      throw error
    }
    const numberResults = Number(task.numberResults) || 1
    return { taskUUID: task.taskUUID, taskType: task.taskType, numberResults }
  }

  const result = async (
    task: SubmittedTask | string,
    options?: RunOptions,
  ): Promise<unknown[]> => {
    // A bare taskUUID has no taskType, and its errors link to the polling docs.
    const submitted = typeof task === 'string'
      ? { taskUUID: task, taskType: 'getResponse', numberResults: 1 }
      : task
    const tasks: TaskPayload[] = [{
      taskUUID: submitted.taskUUID,
      taskType: submitted.taskType,
      numberResults: submitted.numberResults,
    }]
    try {
      if (transport.type === 'websocket') {
        await transport.ensureConnected?.()
        return await pollWebSocketTasks(tasks, transport, fullConfig, options, true)
      }
      const resultsPerTask = await pollRestTasks(tasks, transport, fullConfig, options, true)
      return resultsPerTask.get(submitted.taskUUID) ?? []
    } catch (error) {
      nameTask(error, tasks[0])
      throw error
    }
  }

  const stream = async (
    params: Record<string, unknown>,
    options?: StreamOptions,
  ): Promise<TextStream> => {
    if (typeof params.numberResults === 'number' && params.numberResults > 1) {
      throw createRunwareError(
        'notImplemented',
        'stream() with numberResults > 1 is not supported yet (backend does not emit resultIndex on stream chunks).',
      )
    }
    const normalized = await normalizeModelParam(params)
    const taskType = await resolveTaskType(undefined, normalized, registry)
    const tasks = normalizeTasks(taskType, {
      ...normalized,
      deliveryMethod: 'stream',
    })

    const shouldValidate = options?.validate ?? fullConfig.validate
    const onStart = shouldValidate
      ? async () => validateTasks(tasks, fullConfig)
      : undefined

    // Optional per-call timeout fires via the same abort path as `signal`.
    // Combine the user's signal with a timeout-driven one so the consumer
    // sees a single abort source.
    const timeout = options?.timeout
    let signal = options?.signal
    if (timeout != null) {
      const controller = new AbortController()
      const timer = setTimeout(
        () => controller.abort(createRunwareError('timeout', `Stream timed out after ${timeout}ms`)),
        timeout,
      )
      if (signal) {
        if (signal.aborted) {
          clearTimeout(timer)
          controller.abort(signal.reason)
        } else {
          signal.addEventListener('abort', () => {
            clearTimeout(timer)
            controller.abort(signal!.reason)
          }, { once: true })
        }
      }
      signal = controller.signal
    }

    return createTextStream(tasks, fullConfig, signal, onStart)
  }

  const getResponse = async (
    params: Record<string, unknown>,
    options?: RunOptions,
  ) => execute('getResponse', params, transport, fullConfig, options)

  const getTaskDetails = async (
    params: Record<string, unknown>,
    options?: RunOptions,
  ) => execute('getTaskDetails', params, transport, fullConfig, options)

  const modelSearch = async (
    params: Record<string, unknown>,
    options?: RunOptions,
  ) => execute('modelSearch', params, transport, fullConfig, options)

  const modelUpload = async (
    params: Record<string, unknown>,
    options?: RunOptions,
  ) => execute('modelUpload', params, transport, fullConfig, options)

  const imageUpload = async (
    params: Record<string, unknown>,
    options?: RunOptions,
  ) => {
    return execute('imageUpload', params, transport, fullConfig, options)
  }

  const mediaStorage = async (
    params: Record<string, unknown>,
    options?: RunOptions,
  ) => {
    return execute('mediaStorage', params, transport, fullConfig, options)
  }

  const accountManagement = async (
    params: Record<string, unknown>,
    options?: RunOptions,
  ) => execute('accountManagement', params, transport, fullConfig, options)

  const refreshRegistry = async (): Promise<void> => registry.refresh()

  const content = createContentClient(fullConfig)
  const serverless = createServerlessApi(fullConfig)

  return {
    connect,
    disconnect,
    isConnected,
    refreshRegistry,
    run: run as RunwareClient['run'],
    submit: submit as RunwareClient['submit'],
    result: result as RunwareClient['result'],
    stream: stream as RunwareClient['stream'],
    getResponse: getResponse as RunwareClient['getResponse'],
    getTaskDetails: getTaskDetails as RunwareClient['getTaskDetails'],
    modelSearch: modelSearch as RunwareClient['modelSearch'],
    modelUpload: modelUpload as RunwareClient['modelUpload'],
    imageUpload: imageUpload as RunwareClient['imageUpload'],
    mediaStorage: mediaStorage as RunwareClient['mediaStorage'],
    accountManagement: accountManagement as RunwareClient['accountManagement'],
    invoke: serverless.invoke,
    getTask: serverless.getTask,
    content,
  }
}
