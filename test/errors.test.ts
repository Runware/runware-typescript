import { describe, it, expect } from 'bun:test'

import { RunwareError, deriveCode, isRetryable } from '../src/errors'

describe('deriveCode', () => {
  // One representative per category — regression catches bucket drift.
  const samples: Array<[string, ReturnType<typeof deriveCode>]> = [
    // validation
    ['invalidPositivePrompt', 'validation'],
    ['invalidPositivePromptLength', 'validation'],
    ['missingPositivePrompt', 'validation'],
    ['missingApiKey', 'auth'], // ApiKey wins over missing*
    ['conflictTaskUUID', 'validation'],
    ['parameterConflict', 'validation'],
    ['parameterConflictNegative', 'validation'],
    ['duplicatePreloadModelAIR', 'validation'],
    ['unsupportedParameter', 'validation'],
    ['unsupportedTaskType', 'validation'],
    ['valueTooLarge', 'validation'],
    ['arrayTooSmall', 'validation'],
    ['unknownParameter', 'validation'],
    ['incompatibleParameters', 'validation'],
    ['mismatchProviderSettingsProvider', 'validation'],
    ['modelOwnershipValidationError', 'validation'],
    ['modelAlreadyExists', 'validation'],
    ['modelRouterUnknownModel', 'validation'],
    ['modelRouterInvalidModelList', 'validation'],
    ['modelRouterTooFewAllowedModels', 'validation'],
    ['modelRouterConflictingModelLists', 'validation'],
    ['modelRouterNeedsDescription', 'validation'],
    ['modelRouterUnsupportedTaskType', 'validation'],
    ['noEligibleModel', 'validation'],
    ['modelRouterUnavailable', 'serverError'], // retryable, unlike the rest of the router's
    ['maxLycorisModelsExceeded', 'validation'],
    ['validationFailed', 'validation'],

    // auth
    ['invalidApiKey', 'auth'],
    ['missingApiKey', 'auth'],
    ['authenticationFailed', 'auth'],
    ['authFailed', 'auth'],
    ['authTimeout', 'auth'],
    ['unauthorized', 'auth'],
    ['forbidden', 'auth'],
    ['permissionDenied', 'auth'],
    ['insufficientPermissions', 'auth'],
    ['tokenExpired', 'auth'],
    ['accountSuspended', 'auth'],
    ['organizationDisabled', 'auth'],
    ['workspaceSuspended', 'auth'],

    // quota
    ['insufficientCredits', 'quota'],
    ['providerInsufficientCredits', 'quota'],
    ['thirdPartyInsufficientCredits', 'quota'],
    ['quotaExceeded', 'quota'],
    ['paymentRequired', 'quota'],
    ['textInferenceVideoInputInsufficientCredits', 'quota'],

    // rateLimit
    ['rateLimitExceeded', 'rateLimit'],
    ['inferenceRateLimitExceeded', 'rateLimit'],
    ['providerRateLimitExceeded', 'rateLimit'],
    ['inferenceRateLimitRequestTooLarge', 'rateLimit'],

    // safety
    ['contentPolicyViolation', 'safety'],
    ['providerContentPolicyViolation', 'safety'],
    ['sensitiveContentDetected', 'safety'],
    ['nsfwContentDetected', 'safety'],
    ['unsafeContentDetected', 'safety'],
    ['promptBlocked', 'safety'],
    ['imageBlocked', 'safety'],
    ['moderationFailed', 'safety'],
    ['invalidProviderContent', 'safety'], // provider moderation, not a bad request

    // provider
    ['providerError', 'provider'],
    ['providerUnavailable', 'provider'],
    ['providerBadGateway', 'provider'],
    ['providerInternalError', 'provider'],
    ['providerUnknownError', 'provider'],
    ['providerAuthenticationFailed', 'provider'], // upstream auth, not user
    ['inferenceError', 'provider'],
    ['invalidProviderResponse', 'provider'], // the provider failed, not the request
    ['processingFailed', 'provider'],
    ['taskFailed', 'provider'],
    ['downloadFailed', 'provider'],
    ['uploadFailed', 'provider'],
    ['noAvailableServer', 'provider'],
    ['modelUnavailable', 'provider'],
    ['modelDisabled', 'provider'],
    ['modelNotReady', 'provider'],

    // timeout
    ['timeout', 'timeout'],
    ['providerTimeout', 'timeout'],
    ['providerGatewayTimeout', 'timeout'],
    ['authTimeout', 'auth'], // auth wins over Timeout (specific check)
    ['webhookTimeout', 'timeout'],

    // notFound
    ['modelNotFound', 'notFound'],
    ['taskNotFound', 'notFound'],
    ['mediaNotFound', 'notFound'],
    ['providerNotFound', 'notFound'],
    ['taskExpired', 'notFound'],
    ['mediaExpired', 'notFound'],
    ['taskCancelled', 'notFound'],
    ['taskFailedOrNotFound', 'notFound'],
    ['unknownModel', 'notFound'],

    // serverError
    ['internalServerError', 'serverError'],
    ['serviceUnavailable', 'serverError'],
    ['serverUnavailable', 'serverError'],
    ['standardError', 'serverError'],
    ['unknownError', 'serverError'],
    ['undefinedError', 'serverError'],
    ['defaultError', 'serverError'],
    ['unrecognizedResponse', 'serverError'],
    ['errorRetrievingAccountManagement', 'serverError'],
    ['serviceOverloaded', 'serverError'],
    ['temporarilyUnavailable', 'serverError'],

    // connection (SDK-only)
    ['connectionFailed', 'connection'],
    ['notConnected', 'connection'],
    ['notOpen', 'connection'],
    ['reconnectionFailed', 'connection'],
    ['disconnected', 'connection'],

    // aborted (SDK-only)
    ['aborted', 'aborted'],

    // unknown fallback
    ['somethingWeird', 'unknown'],
    ['x', 'unknown'],
  ]

  for (const [raw, expected] of samples) {
    it(`maps "${raw}" → ${expected}`, () => {
      expect(deriveCode(raw)).toBe(expected)
    })
  }
})

describe('RunwareError on backend codes', () => {
  const cases: Array<[string, ReturnType<typeof deriveCode>, boolean]> = [
    ['unreachableMedia', 'validation', false],
    ['rejectedContent', 'safety', false],
    ['rejectedRequest', 'validation', false],
    ['unavailableProvider', 'provider', true],
    ['timedOutTask', 'timeout', true],
    ['failedGeneration', 'provider', true],
    ['failedToTransferImage', 'validation', false],
    ['fetchFailed', 'validation', false],
    ['modelDownloadError', 'validation', false],
    ['modelBadRequest', 'validation', false],
    ['byokModelNotSupportedForProvider', 'validation', false],
    ['failedLoraLoad', 'validation', false],
    ['incompatibleFrameImageAspectRatio', 'validation', false],
    ['kontextMissingDimensionsOrReferenceImage', 'validation', false],
    ['thirdPartyMissingSeedImage', 'validation', false],
    ['maskDimensionMismatch', 'validation', false],
    ['maskOutsideEditRegion', 'validation', false],
    ['mixedDeliveryMethods', 'validation', false],
    ['streamingNotSupported', 'validation', false],
    ['safetyModeRequiresCheckContent', 'validation', false],
    ['wanAnimatePositivePromptRequiresLora', 'validation', false],
    ['voiceLocaleNotSupported', 'validation', false],
    ['exceededMediaSizeLimit', 'validation', false],
    ['oversizedInlineInput', 'validation', false],
    ['datasetContentsTooLarge', 'validation', false],
    ['dateRangeTooLarge', 'validation', false],
    ['toolNameTooLong', 'validation', false],
    ['toolSchemaPropertiesEmpty', 'validation', false],
    ['tokenLimitExceeded', 'validation', false],
    ['requiredWidthAndHeight', 'validation', false],
    ['requiredFirstFrameForFLF2V', 'validation', false],
    ['requiredOneOfParameters', 'validation', false],
    ['requiredPrompt', 'validation', false],
    ['requiredFrameImages', 'validation', false],
    ['requiredReferenceImages', 'validation', false],
    ['requiredSeedImage', 'validation', false],
    ['tooManyFrames', 'validation', false],
    ['tooManyInputAudioFiles', 'validation', false],
    ['tooManyModels', 'validation', false],
    ['tooManyTools', 'validation', false],
    ['tooManyApiKeys', 'validation', false], // a usage report parameter, not the caller's key
    ['invalidApiKeys', 'validation', false],
    ['providerBadRequest', 'validation', false], // the provider turned the request down
    ['providerUnprocessableEntity', 'validation', false],
    ['providerRequiredParameter', 'validation', false],
    ['providerUnsupportedParameter', 'validation', false],
    ['modelUploadNotEnabled', 'auth', false],
    ['rateLimited', 'rateLimit', true],
    ['concurrentRequestLimitExceeded', 'rateLimit', true],
    ['throttleForAccountsWithoutPaymentMethod', 'rateLimit', true],
    ['throttleForAccountsWithLowCreditBalance', 'rateLimit', true], // a per-second throttle, not out of credits
    ['trainingTimedOut', 'timeout', true],
    ['internalError', 'serverError', true],
    ['serverError', 'serverError', true],
    ['unknownErrorWhileReadingResults', 'serverError', true],
    ['errorRetrievingUsage', 'serverError', true],
    ['failedToCreateWatermarkFromText', 'serverError', true],
    ['modelDeletionFailed', 'serverError', true],
    ['modelProcessingError', 'serverError', true],
    ['trainingQueueFailed', 'serverError', true],
    ['trainingResultUnavailable', 'serverError', true],
    ['loraModelNotReady', 'provider', true],
    ['hiresFixModelUnavailable', 'provider', true],
    ['serviceBFLUnavailable', 'provider', true],
    ['failedCheckpointDownload', 'provider', true],
    ['promptEnhanceFailed', 'provider', true],
    ['datasetLoadFailed', 'provider', true],
    ['trainingFailed', 'provider', true],
    ['upstreamAuth', 'provider', true], // the provider rejected Runware's credentials, not the caller's
  ]

  for (const [raw, expected, retryable] of cases) {
    it(`maps "${raw}" → ${expected}, retryable ${retryable}`, () => {
      const error = new RunwareError(raw, 'x')
      expect(error.code).toBe(expected)
      expect(error.retryable).toBe(retryable)
    })
  }
})

describe('isRetryable', () => {
  it('is true for the documented retryable categories', () => {
    expect(isRetryable('provider')).toBe(true)
    expect(isRetryable('timeout')).toBe(true)
    expect(isRetryable('connection')).toBe(true)
    expect(isRetryable('rateLimit')).toBe(true)
    expect(isRetryable('serverError')).toBe(true)
  })

  it('is false for non-retryable categories', () => {
    expect(isRetryable('validation')).toBe(false)
    expect(isRetryable('auth')).toBe(false)
    expect(isRetryable('quota')).toBe(false)
    expect(isRetryable('safety')).toBe(false)
    expect(isRetryable('notFound')).toBe(false)
    expect(isRetryable('aborted')).toBe(false)
    expect(isRetryable('unknown')).toBe(false)
  })
})
