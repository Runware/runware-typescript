import type { RunwareError } from '../errors.js'
import type { TaskPayload } from '../types/sdk.js'

const READ_ONLY_TASK_TYPES = new Set([
  'getResponse',
  'getTaskDetails',
  'modelSearch',
  'accountManagement',
])

// Task types whose async submission the server refuses with `conflictTaskUUID`
// once it has the original. Its handlers for textInference and audioInference
// never check, and run a repeat again (measured on prod 2026-11-30).
const ASYNC_DEDUPED_TASK_TYPES = new Set([
  'imageInference',
  'videoInference',
  '3dInference',
  'caption',
  'upscale',
  'removeBackground',
  'imageMasking',
  'controlNetPreprocess',
  'promptEnhance',
  'vectorize',
  'tools',
  'training',
])

// A repeat that arrives within about 20ms of the original runs twice.
export const ASYNC_RESEND_MIN_AGE_MS = 1000

export const isDedupedAsyncSubmission = (task: TaskPayload): boolean =>
  task.deliveryMethod === 'async' && ASYNC_DEDUPED_TASK_TYPES.has(task.taskType)

/**
 * Whether a task that may have reached the server can be sent again without
 * running it twice: a read, or an async submission the server dedupes.
 * Anything else, sync inference and uploads included, would run and bill again.
 */
export const canResend = (task: TaskPayload): boolean =>
  READ_ONLY_TASK_TYPES.has(task.taskType) || isDedupedAsyncSubmission(task)

// Task types the server records for `getTaskDetails` (nexus
// `TaskEventLogger::isInferenceTask`). Any other type answers `taskNotFound`.
const DETAILS_TASK_TYPES = new Set([
  'imageInference',
  '3dInference',
  'imageCaption',
  'videoCaption',
  'caption',
  'audioTranscription',
  'promptEnhance',
  'imageUpscale',
  'upscale',
  'imageBackgroundRemoval',
  'removeBackground',
  'imageMasking',
  'photoMaker',
  'videoInference',
  'audioInference',
  'textInference',
  'vectorize',
  'training',
  'tools',
])

/**
 * Whether a sync task whose reply was lost can be read back with
 * `getTaskDetails`. It returns only one result of a task that has several
 * (measured 2026-12-02), so a task qualifies only with a single result.
 */
export const canRecover = (task: TaskPayload): boolean =>
  task.deliveryMethod !== 'async'
  && DETAILS_TASK_TYPES.has(task.taskType)
  && (Number(task.numberResults) || 1) === 1

const replyLost = new WeakSet<Error>()

/** Marks the error of a sync submission that may have reached the server and got no reply. */
export const markReplyLost = <E extends Error>(error: E): E => {
  replyLost.add(error)
  return error
}

export const isReplyLost = (error: unknown): boolean =>
  error instanceof Error && replyLost.has(error)

const resultReader = (tasks: TaskPayload[]): string => {
  const async = tasks.filter((task) => task.deliveryMethod === 'async').length
  if (async === tasks.length) { return 'getResponse' }
  return async === 0 ? 'getTaskDetails' : 'getResponse or getTaskDetails'
}

/**
 * Says where to read the result of tasks that may still be running. Sending
 * them again would run and bill them twice. `getTaskDetails` can take a few
 * seconds to show a finished sync task.
 */
const MAY_STILL_RUN = 'The task may still be running, so sending it again would run and bill it twice.'

export const mayStillRunNote = (tasks: TaskPayload[], reader = resultReader(tasks)): string => {
  const uuids = tasks.map((task) => task.taskUUID).join(', ')
  return `${MAY_STILL_RUN} Read its result with ${reader} for ${uuids}.`
}

export const markMayStillRun = (
  error: RunwareError,
  tasks: TaskPayload[],
  reader?: string,
): RunwareError => {
  error.retryable = false
  // A frame from the transport may carry the note already.
  if (!error.message.includes(MAY_STILL_RUN)) {
    error.message = `${error.message}. ${mayStillRunNote(tasks, reader)}`
  }
  const [task] = tasks
  if (tasks.length === 1 && task) {
    error.taskUUID = task.taskUUID
    error.taskType ??= task.taskType
  }
  return error
}
