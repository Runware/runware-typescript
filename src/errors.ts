/* eslint-disable no-restricted-syntax --
 * Public-API exception: RunwareError is a class so users can use the JS-idiomatic
 * `err instanceof RunwareError` for narrowing.
 */
import { models } from './types/task-map.js'
import { getDocsUrlForModel } from './validate.js'

export type ErrorCode =
  | 'validation'
  | 'auth'
  | 'quota'
  | 'rateLimit'
  | 'safety'
  | 'provider'
  | 'timeout'
  | 'notFound'
  | 'serverError'
  | 'connection'
  | 'aborted'
  | 'unknown'

const DOCS_BASE = 'https://runware.ai/docs'

const UTILITY_DOC_PATHS: Record<string, string> = {
  modelSearch: 'platform/model-search',
  modelUpload: 'platform/model-upload',
  imageUpload: 'platform/media-storage',
  mediaStorage: 'platform/media-storage',
  getResponse: 'platform/task-polling',
  accountManagement: 'platform/account-management',
}

const SDK_ERROR_DOC_PATH = 'platform/errors'

const SDK_ONLY_RAW_CODES = new Set([
  'aborted',
  'unknownModel',
  'noFetchImpl',
  'noWebSocketImpl',
  'streamUnsupported',
  'notConnected',
  'notOpen',
  'reconnectionFailed',
  'connectionLost',
  'sendFailed',
  'connectionFailed',
  'missingApiKey',
  'parseError',
])

const SAFETY_CODES = new Set([
  'contentPolicyViolation',
  'providerContentPolicyViolation',
  'sensitiveContentDetected',
  'unsafeContentDetected',
  'nsfwContentDetected',
  'promptBlocked',
  'imageBlocked',
  'moderationFailed',
  'invalidProviderContent',
  'rejectedContent',
])

const AUTH_CODES = new Set([
  'unauthorized',
  'forbidden',
  'permissionDenied',
  'insufficientPermissions',
  'authenticationFailed',
  'authFailed',
  'authTimeout',
  'invalidAuthentication',
  'invalidCredentials',
  'missingAuthentication',
  'tokenExpired',
  'tokenInvalid',
  'tokenMissing',
  'tokenRevoked',
  'accountSuspended',
  'accountDisabled',
  'organizationSuspended',
  'organizationDisabled',
  'workspaceSuspended',
  'workspaceDisabled',
  'modelUploadNotEnabled',
])

const RATE_LIMIT_CODES = new Set([
  'rateLimitExceeded',
  'rateLimited',
  'concurrentRequestLimitExceeded',
  'throttleForAccountsWithoutPaymentMethod',
  'throttleForAccountsWithLowCreditBalance',
])

const SERVER_ERROR_CODES = new Set([
  'internalServerError',
  'internalError',
  'serverError',
  'serviceUnavailable',
  'serverUnavailable',
  'modelRouterUnavailable',
  'standardError',
  'unknownError',
  'undefinedError',
  'defaultError',
  'unrecognizedResponse',
  'unknownErrorWhileReadingResults',
  'errorRetrievingAccountManagement',
  'errorRetrievingUsage',
  'serviceOverloaded',
  'temporarilyUnavailable',
  'failedToCreateWatermarkFromText',
  'modelDeletionFailed',
  'modelProcessingError',
  'trainingQueueFailed',
  'trainingResultUnavailable',
])

const NOT_FOUND_CODES = new Set([
  'taskCancelled', 'taskFailedOrNotFound', 'unknownModel',
])

const PROVIDER_CODES = new Set([
  'inferenceError',
  'invalidProviderResponse',
  'processingFailed',
  'taskFailed',
  'downloadFailed',
  'uploadFailed',
  'noAvailableServer',
  'modelUnavailable',
  'modelDisabled',
  'modelNotReady',
  'loraModelNotReady',
  'hiresFixModelUnavailable',
  'serviceBFLUnavailable',
  'failedCheckpointDownload',
  'promptEnhanceFailed',
  'datasetLoadFailed',
  'trainingFailed',
  'upstreamAuth',
  'mediaStorageFileCouldNotBeMoved',
  'unavailableProvider',
  'failedGeneration',
])

const VALIDATION_CODES = new Set([
  'unknownParameter',
  'incompatibleParameters',
  'mismatchProviderSettingsProvider',
  'unknownProviderSettingsProvider',
  'transparentModelMismatch',
  'modelOwnershipValidationError',
  'modelAlreadyExists',
  'validationFailed',
  'unreachableMedia',
  'rejectedRequest',
  'failedToTransferImage',
  'fetchFailed',
  'modelDownloadError',
  'modelBadRequest',
  'providerBadRequest',
  'providerUnprocessableEntity',
  'providerRequiredParameter',
  'providerUnsupportedParameter',
  'tooManyApiKeys',
  'invalidApiKeys',
  'byokModelNotSupportedForProvider',
  'failedLoraLoad',
  'incompatibleFrameImageAspectRatio',
  'kontextMissingDimensionsOrReferenceImage',
  'thirdPartyMissingSeedImage',
  'maskDimensionMismatch',
  'maskOutsideEditRegion',
  'mixedDeliveryMethods',
  'streamingNotSupported',
  'safetyModeRequiresCheckContent',
  'wanAnimatePositivePromptRequiresLora',
  'voiceLocaleNotSupported',
  'exceededMediaSizeLimit',
  'oversizedInlineInput',
  'datasetContentsTooLarge',
  'dateRangeTooLarge',
  'toolNameTooLong',
  'toolSchemaPropertiesEmpty',
  'tokenLimitExceeded',
])

const RETRYABLE_CODES: ReadonlySet<ErrorCode> = new Set([
  'provider',
  'timeout',
  'connection',
  'rateLimit',
  'serverError',
])

export const isRetryable = (code: ErrorCode): boolean => RETRYABLE_CODES.has(code)

/**
 * Maps the raw server-side or SDK-internal identifier into a small, stable
 * enum users can switch on. A code from the API's error catalog also stays in
 * `apiCode`.
 */
export const deriveCode = (raw: string): ErrorCode => {
  if (raw === 'aborted') { return 'aborted' }
  if (raw === 'connectionFailed' || raw === 'notConnected' || raw === 'notOpen' || raw === 'reconnectionFailed' || raw === 'connectionLost' || raw === 'disconnected') { return 'connection' }

  // Named codes come before the substring rules, which would read `providerBadRequest`
  // as a provider failure, `tooManyApiKeys` as auth and
  // `throttleForAccountsWithLowCreditBalance` as quota.
  if (VALIDATION_CODES.has(raw)) { return 'validation' }
  if (raw.includes('RateLimit') || RATE_LIMIT_CODES.has(raw)) { return 'rateLimit' }
  if (raw.includes('Credits') || raw.includes('Quota') || raw.includes('Balance') || raw === 'quotaExceeded' || raw === 'paymentRequired' || raw === 'environmentPaused') { return 'quota' }

  if (SAFETY_CODES.has(raw)) { return 'safety' }

  if (AUTH_CODES.has(raw) || raw.includes('ApiKey')) { return 'auth' }

  if (raw.includes('Timeout') || raw.endsWith('TimedOut') || raw === 'timeout' || raw === 'timedOutTask') { return 'timeout' }

  if (NOT_FOUND_CODES.has(raw) || raw.endsWith('NotFound') || raw.endsWith('Expired')) { return 'notFound' }

  if (SERVER_ERROR_CODES.has(raw)) { return 'serverError' }

  // Provider auth = upstream auth (Runware's keys, not user's). Transient,
  // treat as provider rather than user-facing auth failure.
  if (PROVIDER_CODES.has(raw) || raw.startsWith('provider')) { return 'provider' }

  // Validation catch-all for request-shape problems
  if (
    raw.startsWith('invalid')
    || raw.startsWith('missing')
    || raw.startsWith('required')
    || raw.startsWith('conflict')
    || raw.includes('Conflict')
    || raw.startsWith('duplicate')
    || raw.startsWith('unsupported')
    || raw.startsWith('value')
    || raw.startsWith('array')
    || raw.startsWith('max')
    || raw.startsWith('tooMany')
    // Every router rejection but `modelRouterUnavailable`, caught above as a server error,
    // names something about the request only the caller can change.
    || raw.startsWith('modelRouter')
    || raw === 'noEligibleModel'
  ) { return 'validation' }

  return 'unknown'
}

/** The rule a request broke, as the API sends it beside a code from its error catalog. */
export type ErrorDetails = {
  expectedType?: string[]
  min?: number
  max?: number
  exclusiveMin?: number
  multipleOf?: number
  minLength?: number
  maxLength?: number
  maxLengthNonAscii?: number
  pattern?: string
  minItems?: number
  maxItems?: number
  allowedValues?: unknown[]
  parameters?: string[]
  groups?: string[][]
  /**
   * What in the request the rule depends on, never the rule's limit: a `parameter` with the
   * `value` sent, the `count` of items sent, or `provided: false` when it was left out, and for a
   * rule on several parameters their `values` in the order of `parameters`. The API sends no
   * other keys.
   */
  condition?: {
    parameter: string
    value?: unknown
    parameters?: string[]
    values?: unknown[]
    count?: number
    provided?: false
  }
  position?: string
  property?: string
  actual?: number
  fps?: number
  [field: string]: unknown
}

export class RunwareError extends Error {
  /** Stable category for this error. Use this for switch/if statements. */
  code: ErrorCode
  /** True if retrying the same request might succeed. */
  retryable: boolean
  /** The code from the API's error catalog, such as `invalidValue`. Absent for any other code. */
  declare apiCode?: string
  /** The rule fields sent beside a catalog code, such as the limit the request broke. */
  declare details?: ErrorDetails
  /** The request parameter related to the error, if applicable. */
  declare parameter?: string
  /** The task type of the request that failed. */
  declare taskType?: string
  /** The unique identifier of the failed request. */
  declare taskUUID?: string
  /** Link to relevant documentation, derived from taskType/model/parameter. */
  declare documentation?: string
  /** HTTP status code, when the error originated from an HTTP response. */
  declare statusCode?: number
  /**
   * RFC 9457 problem type URI, when the error came from an API that returns
   * `application/problem+json`. This is the stable identifier for the problem
   * class: switch on it rather than on `statusCode` or the message.
   */
  declare problemType?: string
  /** Correlation id for the failed request, echoed in `X-Request-Id`. */
  declare requestId?: string
  /** Seconds to wait before retrying, from the error or a `Retry-After` header. */
  declare retryAfter?: number
  /**
   * Structured AJV errors describing each field that failed.
   * Only present when `code === 'validation'` and the failure was raised by the
   * opt-in client-side validator (`validate: true`). Server-side validation
   * errors carry `apiCode` and `details` instead.
   */
  declare validationErrors?: unknown[]

  constructor(rawCode: string, message: string) {
    super(message)
    this.name = 'RunwareError'
    this.code = deriveCode(rawCode)
    this.retryable = isRetryable(this.code)
  }
}

const paramAnchor = (parameter: string): string =>
  '#request-' + parameter.replace(/\./g, '-').toLowerCase()

// Cross-field constraint violations (e.g. product of width and height out of
// range) surface with `parameter` as an array of the fields involved. Take the
// first entry so downstream consumers still see a plain string.
const normalizeParameter = (value: unknown): string | undefined => {
  if (typeof value === 'string') {
    return value
  }

  if (Array.isArray(value) && typeof value[0] === 'string') {
    return value[0]
  }

  return undefined
}

export const buildDocumentationUrl = (
  taskType: string | undefined,
  model: string | undefined,
  parameter: string | undefined,
  rawCode: string,
): string | undefined => {
  // Curated model: build URL from the bundled slug.
  if (model) {
    const entry = models[model]
    if (entry) {
      const base = `${DOCS_BASE}/models/${entry.id}`
      return parameter ? `${base}${paramAnchor(parameter)}` : base
    }
  }

  // Non-curated model (fine-tune, etc.): check whether `/resolve` has been
  // called for this model (validate: true path) and cached the canonical
  // docs base URL. If so, append the parameter anchor.
  if (model) {
    const cachedBase = getDocsUrlForModel(model)
    if (cachedBase) {
      return parameter ? `${cachedBase}${paramAnchor(parameter)}` : cachedBase
    }
  }

  if (taskType && UTILITY_DOC_PATHS[taskType]) {
    const base = `${DOCS_BASE}/${UTILITY_DOC_PATHS[taskType]}`
    return parameter ? `${base}${paramAnchor(parameter)}` : base
  }

  if (SDK_ONLY_RAW_CODES.has(rawCode)) {
    return `${DOCS_BASE}/${SDK_ERROR_DOC_PATH}`
  }

  // Model was specified but we don't know its specific docs page
  // (fine-tune without `validate: true`, unknown AIR, etc.). Point to the
  // models index — better than nothing, no per-parameter anchor since the
  // index doesn't expose them.
  if (model) {
    return `${DOCS_BASE}/models`
  }

  return undefined
}

type ErrorOrigin = {
  parameter?: string | undefined
  taskType?: string | undefined
  taskUUID?: string | undefined
  statusCode?: number | undefined
  validationErrors?: unknown[] | undefined
  model?: string | undefined
}

export const createRunwareError = (
  rawCode: string,
  message: string,
  details?: ErrorOrigin,
): RunwareError => {
  const error = new RunwareError(rawCode, message)
  if (details?.parameter) { error.parameter = details.parameter }
  if (details?.taskType) { error.taskType = details.taskType }
  if (details?.taskUUID) { error.taskUUID = details.taskUUID }
  if (details?.statusCode !== undefined) { error.statusCode = details.statusCode }
  if (details?.validationErrors !== undefined && error.code === 'validation') {
    error.validationErrors = details.validationErrors
  }

  const url = buildDocumentationUrl(error.taskType, details?.model, error.parameter, rawCode)
  if (url) { error.documentation = url }

  return error
}

/**
 * Optional request context. Server error responses often omit `taskType` and
 * `model` (they only echo back what the user sent in the error item itself).
 * The SDK knows them from the original request — pass them through so the
 * resulting error has a populated `taskType` and a derivable `documentation`.
 */
export type ErrorContext = {
  taskType?: string | undefined
  model?: string | undefined
}

// The API's error catalog. Models outside it answer with codes of their own,
// which are being retired, so `apiCode` and `details` never carry them.
const CATALOG_CODES = new Set([
  'missingParameter',
  'unsupportedParameter',
  'invalidType',
  'invalidValue',
  'conflictParameters',
  'unreachableMedia',
  'invalidMedia',
  'rejectedContent',
  'rejectedRequest',
  'unavailableProvider',
  'failedGeneration',
  'timedOutTask',
])

// The fields of an API error that `RunwareError` carries under its own names.
const ITEM_FIELDS = new Set([
  'code',
  'message',
  'parameter',
  'taskType',
  'taskUUID',
  'model',
  'documentation',
  'retryable',
  'retryAfter',
])

export const parseApiError = (raw: unknown, context?: ErrorContext): RunwareError => {
  if (typeof raw !== 'object' || raw === null) {
    return createRunwareError('unknown', String(raw))
  }

  const first: Record<string, unknown> = Array.isArray(raw)
    ? (raw[0] ?? {})
    : (() => {
      const obj = raw as Record<string, unknown>
      if (Array.isArray(obj.errors)) {
        return (obj.errors[0] ?? {}) as Record<string, unknown>
      }
      // Pre-stream HTTP errors come as { error: {code, message}, taskUUID }
      if (obj.error && typeof obj.error === 'object' && !Array.isArray(obj.error)) {
        return {
          ...(obj.error as Record<string, unknown>),
          taskUUID: (obj.error as Record<string, unknown>).taskUUID ?? obj.taskUUID,
          taskType: (obj.error as Record<string, unknown>).taskType ?? obj.taskType,
        }
      }
      return obj
    })()

  const error = createRunwareError(
    (first.code as string) ?? 'unknown',
    (first.message as string) ?? 'An unknown API error occurred',
    {
      parameter: normalizeParameter(first.parameter),
      taskType: (first.taskType as string | undefined) ?? context?.taskType,
      taskUUID: first.taskUUID as string | undefined,
      model: (first.model as string | undefined) ?? context?.model,
    },
  )
  // Set by the SDK's own frames for a task that may have run, and by the API beside a stable
  // code that cannot be retried.
  if (first.retryable === false) { error.retryable = false }
  if (typeof first.code === 'string' && CATALOG_CODES.has(first.code)) {
    error.apiCode = first.code
    const fields = Object.entries(first).filter(([field]) => !ITEM_FIELDS.has(field))
    if (fields.length > 0) { error.details = Object.fromEntries(fields) }
  }
  if (typeof first.retryAfter === 'number' && Number.isFinite(first.retryAfter) && first.retryAfter >= 0) {
    error.retryAfter = first.retryAfter
  }
  return error
}

export const isRunwareError = (error: unknown): error is RunwareError =>
  error instanceof RunwareError
