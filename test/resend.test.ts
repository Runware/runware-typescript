import { describe, it, expect } from 'bun:test'

import { canResend } from '../src/transport/resend'

// Task types whose handlers in the API refuse a repeated async taskUUID.
const DEDUPED = [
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
]

describe('canResend', () => {
  it.each(['getResponse',
    'getTaskDetails',
    'modelSearch',
    'accountManagement'])('sends the read %s again', (taskType) => {
    expect(canResend({ taskType, taskUUID: 't' })).toBe(true)
  })

  it.each(DEDUPED)('sends an async %s again, which the API dedupes', (taskType) => {
    expect(canResend({ taskType, taskUUID: 't', deliveryMethod: 'async' })).toBe(true)
  })

  it.each(['textInference', 'audioInference'])('does not send an async %s again, which the API runs twice', (taskType) => {
    expect(canResend({ taskType, taskUUID: 't', deliveryMethod: 'async' })).toBe(false)
  })

  it.each(DEDUPED)('does not send a sync %s again', (taskType) => {
    expect(canResend({ taskType, taskUUID: 't', deliveryMethod: 'sync' })).toBe(false)
    expect(canResend({ taskType, taskUUID: 't' })).toBe(false)
  })

  it.each(['imageUpload', 'mediaStorage', 'modelUpload'])('does not send %s again', (taskType) => {
    expect(canResend({ taskType, taskUUID: 't', deliveryMethod: 'async' })).toBe(false)
  })
})
