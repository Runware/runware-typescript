import { describe, it, expect } from 'bun:test'

import {
  RunwareError, deriveCode, isRetryable, parseApiError, 
} from '../src/errors'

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

describe('parseApiError', () => {
  it('keeps the code of the stable catalog and the rule beside it', () => {
    const error = parseApiError({
      errors: [{
        code: 'invalidValue',
        message: 'Parameter \'duration\' must be an integer from 2 to 45, or \'auto\'.',
        parameter: 'duration',
        expectedType: ['integer'],
        min: 2,
        max: 45,
        allowedValues: ['auto'],
        taskUUID: 'aa40d8e8-f38a-4578-aaf2-abf978315fe2',
        taskType: 'videoInference',
      }],
    })

    expect(error.code).toBe('validation')
    expect(error.apiCode).toBe('invalidValue')
    expect(error.parameter).toBe('duration')
    expect(error.details).toEqual({
      expectedType: ['integer'], min: 2, max: 45, allowedValues: ['auto'], 
    })
  })

  it('keeps a condition that several values hold together', () => {
    const error = parseApiError({
      errors: [{
        code: 'conflictParameters',
        message: 'Parameter \'inputs.maskImage\' cannot be used when \'width\' is 2048 and \'height\' is 8192.',
        parameter: 'inputs.maskImage',
        parameters: ['inputs.maskImage', 'width', 'height'],
        condition: {
          parameter: 'width', value: 2048, parameters: ['width', 'height'], values: [2048, 8192],
        },
        taskUUID: 'b2f1c3d4-5e6f-4a7b-8c9d-0e1f2a3b4c5d',
        taskType: 'imageInference',
      }],
    })

    expect(error.apiCode).toBe('conflictParameters')
    expect(error.details?.condition?.values).toEqual([2048, 8192])
    expect(error.details?.condition?.parameters).toEqual(['width', 'height'])
  })

  it('keeps a condition that holds because a parameter was left out', () => {
    const error = parseApiError({
      errors: [{
        code: 'missingParameter',
        message: 'Parameter \'positivePrompt\' is required when \'settings.task\' is not provided.',
        parameter: 'positivePrompt',
        condition: { parameter: 'settings.task', provided: false },
        taskUUID: 'c3d4e5f6-7a8b-4c9d-8e0f-1a2b3c4d5e6f',
        taskType: 'imageInference',
      }],
    })

    expect(error.details?.condition).toEqual({ parameter: 'settings.task', provided: false })
  })

  it('keeps a condition on the number of items sent', () => {
    const error = parseApiError({
      errors: [{
        code: 'invalidValue',
        message: 'Parameter \'inputs.referenceImages\' must contain exactly 1 item when \'inputs.images\' has 1 item.',
        parameter: 'inputs.referenceImages',
        maxItems: 1,
        condition: { parameter: 'inputs.images', count: 1 },
        taskUUID: 'd4e5f6a7-8b9c-4d0e-9f1a-2b3c4d5e6f7a',
        taskType: '3dInference',
      }],
    })

    expect(error.details?.condition?.count).toBe(1)
  })

  it('leaves apiCode and details out for a code outside the catalog', () => {
    const error = parseApiError({
      errors: [{
        code: 'invalidWidth',
        message: 'Invalid value for \'width\' parameter.',
        parameter: 'width',
        type: 'integer',
        min: 128,
        max: 2048,
        multiplier: 64,
        documentation: 'https://runware.ai/docs/image-inference/api-reference#request-width',
        taskUUID: 'edeab3f7-c803-4904-934f-de76d1558b33',
      }],
    })

    expect(error.code).toBe('validation')
    expect(error.apiCode).toBeUndefined()
    expect(error.details).toBeUndefined()
  })

  it.each([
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
  ])('keeps %s, a catalog code, in apiCode', (code) => {
    const error = parseApiError({ errors: [{ code, message: 'Failed.', taskUUID: 't1' }] })

    expect(error.apiCode).toBe(code)
  })

  it('leaves details out when the API sent nothing beside the code', () => {
    const error = parseApiError({
      errors: [{
        code: 'rejectedContent', message: 'Refused.', retryable: false, taskUUID: 't1', 
      }],
    })

    expect(error.apiCode).toBe('rejectedContent')
    expect(error.retryable).toBe(false)
    expect(error.details).toBeUndefined()
  })

  it('takes the wait from the error', () => {
    const error = parseApiError({
      errors: [{
        code: 'serviceOverloaded', message: 'Busy.', retryAfter: 5, taskUUID: 't1', 
      }],
    })

    expect(error.retryAfter).toBe(5)
    expect(error.apiCode).toBeUndefined()
    expect(error.details).toBeUndefined()
  })

  it.each(['connectionLost',
    'authFailed',
    'disconnected',
    'reconnectionFailed'])(
    'gives no apiCode to the %s frame the SDK writes itself',
    (code) => {
      const error = parseApiError({
        errors: [{
          code, message: 'Lost.', taskUUID: 't1', retryable: false, 
        }], 
      })

      expect(error.apiCode).toBeUndefined()
    },
  )
})
