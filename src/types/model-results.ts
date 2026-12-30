/**
 * AUTO-GENERATED from schema-map@20261230160324 — do not edit manually.
 * Run: bun run scripts/generate-types.ts
 */
import type { ModelAIR } from './task-map.js'

/**
 * Result of `alibaba:happyhorse@1.0`.
 */
export type AlibabaHappyhorse10Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:happyhorse@1.1`.
 */
export type AlibabaHappyhorse11Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:happyoyster@1.5-adventure`.
 */
export type AlibabaHappyoyster15AdventureResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'worldInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the session recording. */
  videoUUID?: string
  /** URL of the session recording. Returned once the session ends. */
  videoURL?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** Access data for the live session. The client passes it to the `@happy-oyster/js-sdk` package, which plays the video and sends the controls. Read it with `getResponse` while the task is processing, since the webhook only brings the final result. */
  session?: {
  /** Host that the client connects to. */
  APIHost: string
  /** Date and time by which the client must open the session. */
  expiresAt: string
  /** Single-use pass that opens the session. */
  ticket: string
  /** Temporary credential for the client. */
  token: string
}
  /** ID of the generated world. Provide it as `inputs.worldId` to open a session in it. */
  worldId?: string
}
}

/**
 * Result of `alibaba:happywan@0`.
 */
export type AlibabaHappywanResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:happywan@prime`.
 */
export type AlibabaHappywanPrimeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen-audio@3.1-asr-flash-filetrans`.
 */
export type AlibabaQwenAudio31AsrFlashFiletransResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Text generated from the input. */
  text: string
  /** Transcript in segments. Present when `settings.timestamps` is `segment` or `word`, or when `settings.diarization` is on. */
  structuredData?: {
  /** Sentences of the transcript in the order they are spoken. */
  segments: {
  /** End of the segment, in seconds from the beginning of the audio. */
  end: number
  /** Speaker of the segment, numbered from 0. Present when `settings.diarization` is on. */
  speaker?: number
  /** Start of the segment, in seconds from the beginning of the audio. */
  start: number
  /** Transcript of the segment. */
  text: string
  /** Words of the segment, each with the punctuation that follows it. In Chinese, Japanese and Thai, an entry can be part of a word or more than one. Present when `settings.timestamps` is `word`. */
  words?: {
  /** End of the word, in seconds from the beginning of the audio. */
  end: number
  /** Start of the word, in seconds from the beginning of the audio. */
  start: number
  /** Word as transcribed. */
  text: string
}[]
}[]
}
}

/**
 * Result of `alibaba:qwen-audio@3.1-tts-flash`.
 */
export type AlibabaQwenAudio31TtsFlashResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `alibaba:qwen-audio@3.1-tts-next`.
 */
export type AlibabaQwenAudio31TtsNextResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** Generated output artifacts. */
  outputs?: {
  /** Generated output files. A request with a video returns it with the new audio. */
  files?: {
  /** What the file holds. */
  role: 'video'
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `alibaba:qwen-audio@3.1-tts-plus`.
 */
export type AlibabaQwenAudio31TtsPlusResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `alibaba:qwen-image-edit@2511`.
 */
export type AlibabaQwenImageEdit2511Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen-image@2.0`.
 */
export type AlibabaQwenImage20Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen-image@2.0-pro`.
 */
export type AlibabaQwenImage20ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen-image@2.1-pro`.
 */
export type AlibabaQwenImage21ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen-image@2.1-turbo`.
 */
export type AlibabaQwenImage21TurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen-image@2512`.
 */
export type AlibabaQwenImage2512Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen-image@3.0`.
 */
export type AlibabaQwenImage30Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen-image@3.0-pro`.
 */
export type AlibabaQwenImage30ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen-image@3.5`.
 */
export type AlibabaQwenImage35Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen-image@layered`.
 */
export type AlibabaQwenImageLayeredResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:qwen@3-tts-1.7b-base`.
 */
export type AlibabaQwen3Tts17bBaseResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `alibaba:qwen@3-tts-1.7b-customvoice`.
 */
export type AlibabaQwen3Tts17bCustomvoiceResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `alibaba:qwen@3-tts-1.7b-voicedesign`.
 */
export type AlibabaQwen3Tts17bVoicedesignResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `alibaba:wan@2.6`.
 */
export type AlibabaWan26Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:wan@2.6-flash`.
 */
export type AlibabaWan26FlashResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:wan@2.6-image`.
 */
export type AlibabaWan26ImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:wan@2.7`.
 */
export type AlibabaWan27Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:wan@2.7-image`.
 */
export type AlibabaWan27ImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:wan@2.7-image-pro`.
 */
export type AlibabaWan27ImageProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:wan@3.0`.
 */
export type AlibabaWan30Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `alibaba:wan@3.0-prime`.
 */
export type AlibabaWan30PrimeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `anthropic:claude@fable-5`.
 */
export type AnthropicClaudeFable5Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
  /** The model's internal reasoning content, separated from the main response. Only present when `settings.splitThinking` is enabled. */
  reasoningContent?: string
}

/**
 * Result of `anthropic:claude@haiku-4.5`.
 */
export type AnthropicClaudeHaiku45Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `anthropic:claude@opus-4.7`.
 */
export type AnthropicClaudeOpus47Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `anthropic:claude@opus-4.8`.
 */
export type AnthropicClaudeOpus48Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `anthropic:claude@sonnet-4.6`.
 */
export type AnthropicClaudeSonnet46Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `baidu:ernie-image@0`.
 */
export type BaiduErnieImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `baidu:ernie-image@turbo`.
 */
export type BaiduErnieImageTurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:1@2`.
 */
export type BflFlux1FillProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:1@3`.
 */
export type BflFlux1ExpandProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:2@1`.
 */
export type BflFlux11ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:2@2`.
 */
export type BflFlux11ProUltraResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:3@1`.
 */
export type BflFlux1KontextProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:4@1`.
 */
export type BflFlux1KontextMaxResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:5@1`.
 */
export type BflFlux2ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:6@1`.
 */
export type BflFlux2FlexResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:7@1`.
 */
export type BflFlux2MaxResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:flux@3-image`.
 */
export type BflFlux3ImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:flux@3-image-klein`.
 */
export type BflFlux3ImageKleinResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:flux@3-image-klein-base`.
 */
export type BflFlux3ImageKleinBaseResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:flux@3-video`.
 */
export type BflFlux3VideoResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** Download URL for the draft cache bundle, returned when draft mode is enabled. Provide it as `inputs.draftCache` to render the approved preview at full quality. */
  draftCache?: string
}
}

/**
 * Result of `bfl:flux@3.1-image`.
 */
export type BflFlux31ImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:flux@3.1-video`.
 */
export type BflFlux31VideoResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:flux@erase`.
 */
export type BflFluxEraseResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:flux@outpainting`.
 */
export type BflFluxOutpaintingResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:flux@video-edit-fast`.
 */
export type BflFluxVideoEditFastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bfl:flux@video-upscale`.
 */
export type BflFlux3UpscalerResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Result of `bfl:flux@vto`.
 */
export type BflFluxVirtualTryOnResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `boogu:image@0.1-edit`.
 */
export type BooguImage01EditResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `boogu:image@0.1-edit-turbo`.
 */
export type BooguImage01EditTurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bria:10@1`.
 */
export type Bria32Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bria:11@1`.
 */
export type BriaImageReplaceBackgroundResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bria:2@1`.
 */
export type BriaRmbgV20Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `bria:20@1`.
 */
export type BriaFibo20Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bria:20@3`.
 */
export type BriaFiboLiteResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bria:21@1`.
 */
export type BriaFibo20EditResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bria:21@2`.
 */
export type BriaFiboEditToolsResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bria:50@1`.
 */
export type BriaVideoIncreaseResolutionResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Result of `bria:51@1`.
 */
export type BriaVideoBackgroundRemovalResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Result of `bria:52@1`.
 */
export type BriaImageIncreaseResolutionResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
}

/**
 * Result of `bria:60@1`.
 */
export type BriaVideoEraserResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bria:rmbg@3.0`.
 */
export type BriaRmbg30Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `bytedance:2@1`.
 */
export type BytedanceSeedance10ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:2@2`.
 */
export type BytedanceSeedance10ProFastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:5@0`.
 */
export type BytedanceSeedream40Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:5@1`.
 */
export type BytedanceOmnihuman1Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:5@2`.
 */
export type BytedanceOmnihuman15Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:50@1`.
 */
export type BytedanceVideoUpscalerResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Result of `bytedance:seed-audio@1.0`.
 */
export type BytedanceSeedAudio10Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `bytedance:seed-audio@1.5`.
 */
export type BytedanceSeedAudio15Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** Generated output artifacts. */
  outputs?: {
  /** Generated output files. A request with a video returns it with the new audio, and `settings.subtitles` adds the subtitle files. */
  files?: ({
  /** What the file holds. */
  role: 'video' | 'subtitles' | 'timestamps' | 'sourceSubtitles' | 'sourceTimestamps'
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
})[]
  /** Tracks separated from `inputs.audio`. The first one is also the main output. */
  tracks?: ({
  /** Sound the track holds. */
  type: 'speaker' | 'sfx' | 'bgm' | 'composite'
  /** URL of the output audio. */
  url: string
  /** UUID of the output audio. */
  uuid: string
})[]
}
}

/**
 * Result of `bytedance:seed3d@3.0`.
 */
export type BytedanceSeed3d30Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `bytedance:seedance@2.0`.
 */
export type BytedanceSeedance20Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:seedance@2.0-fast`.
 */
export type BytedanceSeedance20FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:seedance@2.0-mini`.
 */
export type BytedanceSeedance20MiniResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:seedance@2.5`.
 */
export type BytedanceSeedance25Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** Identifier for the generated draft, returned when draft mode is enabled. Provide it as `inputs.draftId` to render the approved preview at full quality. */
  draftId?: string
}
}

/**
 * Result of `bytedance:seedance@2.5-flash`.
 */
export type BytedanceSeedance25FlashResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:seedance@2.6`.
 */
export type BytedanceSeedance26Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:seedance@2.6-flash`.
 */
export type BytedanceSeedance26FlashResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:seedream@4.5`.
 */
export type BytedanceSeedream45Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:seedream@5.0-flash`.
 */
export type BytedanceSeedream50FlashResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** Layers decomposed from the reference image, returned when `settings.layerDecomposition` is enabled. Each layer is a PNG with transparency. */
  layers?: {
  /** Description of the layer content. */
  description?: string
  /** Position of the layer on the base image, as [left, top, right, bottom]. */
  boundingBox?: {
  /** Coordinates in pixels of the base image. */
  absolute?: number[]
  /** Coordinates on a 0 to 1000 scale. */
  normalized?: number[]
}
  /** Short name of the layer. */
  name?: string
  /** URL of the output image. */
  url: string
  /** UUID of the output image. */
  uuid: string
  /** Stacking order of the layer. */
  zIndex: number
}[]
}
}

/**
 * Result of `bytedance:seedream@5.0-lite`.
 */
export type BytedanceSeedream50LiteResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `bytedance:seedream@5.0-pro`.
 */
export type BytedanceSeedream50ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** Layers decomposed from the reference image, returned when `settings.layerDecomposition` is enabled. Each layer is a PNG with transparency. */
  layers?: {
  /** Description of the layer content. */
  description?: string
  /** Position of the layer on the base image, as [left, top, right, bottom]. */
  boundingBox?: {
  /** Coordinates in pixels of the base image. */
  absolute?: number[]
  /** Coordinates on a 0 to 1000 scale. */
  normalized?: number[]
}
  /** Short name of the layer. */
  name?: string
  /** URL of the output image. */
  url: string
  /** UUID of the output image. */
  uuid: string
  /** Stacking order of the layer. */
  zIndex: number
}[]
}
}

/**
 * Result of `bytedance:seedream@5.5`.
 */
export type BytedanceSeedream55Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** Layers decomposed from the reference image, returned when `settings.layerDecomposition` is enabled. Each layer is a PNG with transparency. */
  layers?: {
  /** Description of the layer content. */
  description?: string
  /** Position of the layer on the base image, as [left, top, right, bottom]. */
  boundingBox?: {
  /** Coordinates in pixels of the base image. */
  absolute?: number[]
  /** Coordinates on a 0 to 1000 scale. */
  normalized?: number[]
}
  /** Short name of the layer. */
  name?: string
  /** URL of the output image. */
  url: string
  /** UUID of the output image. */
  uuid: string
  /** Stacking order of the layer. */
  zIndex: number
  /** Rich-text OCR of the layer, returned when `settings.layerDecompositionTextRecognition` is enabled and the model recognizes the layer as text. */
  textRecognition?: {
  /** Text lines of the layer, in reading order. */
  lines?: {
  /** Position of the line on the base image, as [left, top, right, bottom]. */
  boundingBox?: {
  /** Coordinates in pixels of the base image. */
  absolute?: number[]
  /** Coordinates on a 0 to 1000 scale. */
  normalized?: number[]
}
  /** Fragments of the line that share one style. */
  runs?: {
  /** Visual style of the fragment, as estimated by the model. */
  style?: {
  /** Whether the text is bold. */
  bold?: boolean
  /** Text color. */
  foregroundColor?: string
  /** Whether the text is italic. */
  italic?: boolean
  /** Whether the text has a drop shadow or glow. */
  shadow?: boolean
  /** Closest matching font, or `unknown` when the model cannot tell. */
  similarFontFamily?: string
  /** Whether the text is struck through. */
  strikethrough?: boolean
  /** Whether the text lets the background show through. */
  translucent?: boolean
  /** Whether the text is underlined. */
  underline?: boolean
}
  /** Text of the fragment, without line breaks. */
  text?: string
}[]
}[]
  /** Full plain text of the layer, read top to bottom and left to right, with `\n` between lines. */
  text?: string
}
}[]
}
}

/**
 * Result of `bytedance:video-enhancement@pro`.
 */
export type BytedanceVideoEnhancementProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Result of `bytedance:video-enhancement@standard`.
 */
export type BytedanceVideoEnhancementStandardResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Result of `civitai:101055@128078`.
 */
export type StabilityaiStableDiffusionXlV10VaeFixResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `creatify:aurora@0`.
 */
export type CreatifyAuroraV1Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `creatify:aurora@fast`.
 */
export type CreatifyAuroraV1FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `exactly:illustrative@training`.
 */
export type ExactlyIllustrativeTrainingResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'training'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** AIR of the trained model produced by this run. Use it to run inference with the trained model. */
  air: string
  /** The trained model produced by the training run. */
  outputs: {
  /** The file or files that make up the trained model. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `exactly:photo@bright-pulse`.
 */
export type ExactlyPhotoBrightPulseResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `exactly:photo@distant-reality`.
 */
export type ExactlyPhotoDistantRealityResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `exactly:photo@extreme-contrast`.
 */
export type ExactlyPhotoExtremeContrastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `exactly:photo@grain-film-look`.
 */
export type ExactlyPhotoGrainFilmLookResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `exactly:photo@journey`.
 */
export type ExactlyPhotoJourneyResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `exactly:photo@warm-light`.
 */
export type ExactlyPhotoWarmLightResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `fishaudio:drama@3`.
 */
export type FishAudioDrama3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `fishaudio:s2.1@pro`.
 */
export type FishAudioS21ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `fishaudio:s3@pro`.
 */
export type FishAudioS3ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `google:3@2`.
 */
export type GoogleVeo31Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `google:3@3`.
 */
export type GoogleVeo31FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `google:4@1`.
 */
export type GoogleNanoBananaResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `google:4@2`.
 */
export type GoogleNanoBananaProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `google:4@3`.
 */
export type GoogleNanoBanana2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `google:gemini-nano-banana@3`.
 */
export type GoogleGeminiNanoBanana3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
  /** Generated output artifacts. */
  outputs?: {
  /** When your prompt asks for a layer decomposition, the image is the first one the model returns, either the full scene or its background plate, and each other one comes here, back to front. Layers come in `outputFormat`, so use PNG or WEBP to keep their transparency. */
  layers?: {
  /** Flag indicating if NSFW content was detected. */
  nsfwContent?: boolean
  /** URL of the output image. */
  url: string
  /** UUID of the output image. */
  uuid: string
  /** Stacking order of the layer, from 1 for the layer right above the image. */
  zIndex: number
}[]
}
}

/**
 * Result of `google:gemini-transcribe@1`.
 */
export type GoogleGeminiTranscribe1Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Text generated from the input. */
  text: string
  /** Transcript in segments. Present when `settings.timestamps` is `segment` or `word`, or when `settings.diarization` is on. */
  structuredData?: {
  /** Parts of the transcript in the order they are spoken. With `settings.diarization` on, a new one starts when the speaker changes. */
  segments: {
  /** End of the segment, in seconds from the beginning of the audio. */
  end: number
  /** Language detected in the segment. Absent when `settings.language` is set. */
  language?: string
  /** Speaker of the segment, numbered from 0. Present when `settings.diarization` is on. */
  speaker?: number
  /** Start of the segment, in seconds from the beginning of the audio. */
  start: number
  /** Transcript of the segment. */
  text: string
  /** Words of the segment, each with the punctuation that follows it. In Chinese and Japanese, most entries are a single character. Present when `settings.timestamps` is `word`. */
  words?: {
  /** End of the word, in seconds from the beginning of the audio. */
  end: number
  /** Start of the word, in seconds from the beginning of the audio. */
  start: number
  /** Word as transcribed. */
  text: string
}[]
}[]
}
}

/**
 * Result of `google:gemini@3-flash`.
 */
export type GoogleGemini3FlashResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `google:gemini@3.1-flash-lite`.
 */
export type GoogleGemini31FlashLiteResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `google:gemini@3.1-pro`.
 */
export type GoogleGemini31ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `google:gemini@3.5-flash`.
 */
export type GoogleGemini35FlashResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
  /** Opaque token representing the model's thinking context. Return in the next request to continue the reasoning chain. */
  thoughtSignature?: string
}

/**
 * Result of `google:gemini@3.8-flash-lite-tts`.
 */
export type GoogleGemini38FlashLiteTtsResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `google:gemini@3.8-flash-tts`.
 */
export type GoogleGemini38FlashTtsResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `google:gemini@omni-flash-1.2`.
 */
export type GoogleGeminiOmniFlash12Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
  /** Generated output artifacts. */
  outputs?: {
  /** ID of the generated video. Provide it as `inputs.videoId` to edit the video in a follow-up request. */
  videoId?: string
}
}

/**
 * Result of `google:lyria@3-clip`.
 */
export type GoogleLyria3ClipResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** Generated output artifacts. */
  outputs?: {
  /** Lyrics of the generated track. */
  lyrics?: string
}
}

/**
 * Result of `google:lyria@3-pro`.
 */
export type GoogleLyria3ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** Generated output artifacts. */
  outputs?: {
  /** Lyrics of the generated track. */
  lyrics?: string
}
}

/**
 * Result of `google:lyria@4`.
 */
export type GoogleLyria4Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Generated output artifacts. */
  outputs?: {
  /** ID of the generated audio. Provide it as `inputs.audioId` within 55 days, from the same organization, to edit the audio in a follow-up request. */
  audioId?: string
  /** Lyrics of the generated track. A tag such as `[Verse]` precedes each section. Not returned for an instrumental track. An edit returns only the sections whose words it changed, and no `lyrics` when it keeps them all. */
  lyrics?: string
}
}

/**
 * Result of `google:nano-banana@2-lite`.
 */
export type GoogleNanoBanana2LiteResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `google:nano-banana@2.1`.
 */
export type GoogleNanoBanana21Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `google:veo@3.1-lite`.
 */
export type GoogleVeo31LiteResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `heygen:avatar@4`.
 */
export type HeygenAvatarIvResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `heygen:avatar@5`.
 */
export type HeygenAvatarVResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `heygen:avatar@6`.
 */
export type HeygenAvatar6Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `heygen:avatar@6-turbo`.
 */
export type HeygenAvatar6TurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `heygen:video-agent@0`.
 */
export type HeygenVideoAgentResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `heygen:video-translate@1.0`.
 */
export type HeygenVideoTranslate10Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `heygen:video@1.0`.
 */
export type HeygenVideo10Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `heygen:voice@1.0`.
 */
export type HeygenVoice10Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** Generated output artifacts. */
  outputs?: {
  /** ID of the voice cloned from `inputs.audio`, returned only when `inputs.audio` is sent. Pass it as `speech.voice` in later requests from the same organization. */
  voiceId?: string
}
}

/**
 * Result of `heygen:voice@1.0-turbo`.
 */
export type HeygenVoice10TurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** Generated output artifacts. */
  outputs?: {
  /** ID of the voice cloned from `inputs.audio`, returned only when `inputs.audio` is sent. Pass it as `speech.voice` in later requests from the same organization. */
  voiceId?: string
}
}

/**
 * Result of `heygen:voice@1.0-turbo-free`.
 */
export type HeygenVoice10TurboFreeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** Generated output artifacts. */
  outputs?: {
  /** ID of the voice cloned from `inputs.audio`, returned only when `inputs.audio` is sent. Pass it as `speech.voice` in later requests from the same organization. */
  voiceId?: string
}
}

/**
 * Result of `hyper3d:rodin@gen-2`.
 */
export type Hyper3dRodinGen2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `hyper3d:rodin@gen-2.5`.
 */
export type Hyper3dRodinGen25Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `hyper3d:smart-low-poly@0`.
 */
export type Hyper3dSmartLowPolyResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `ideogram:2@1`.
 */
export type Ideogram2aResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:2@2`.
 */
export type Ideogram2aRemixResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:3@1`.
 */
export type Ideogram20Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:3@2`.
 */
export type Ideogram20RemixResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4.5@0`.
 */
export type Ideogram45Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4.5@precise-edit`.
 */
export type Ideogram45PreciseEditResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4.6@0`.
 */
export type Ideogram46Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4.6@layerize`.
 */
export type Ideogram46LayerizeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** Objects separated from the input image, back to front. The image is the background without them. Empty when there is nothing to separate. Each layer is a PNG with transparency, or an SVG when it has `text`. */
  layers?: {
  /** Position of the layer on the background, as [left, top, right, bottom] in pixels. The layer file has exactly this size. A layer with `text` has a margin around the letters, so it can extend past the background. */
  boundingBox: number[]
  /** Flag indicating if NSFW content was detected. Not returned for a layer with `text`. */
  nsfwContent?: boolean
  /** Editable text of the layer. Present when `settings.editableText` is enabled and the model rebuilds the layer as text. Any other lettering stays in a PNG layer. */
  text?: {
  /** Text color in hexadecimal format. Missing when the text has no single color, such as a gradient. */
  color?: string
  /** Words of the layer, as read from the input image. */
  content: string
  /** Font family matched to the lettering of the input image. The layer file embeds the characters it uses. */
  fontFamily: string
  /** Font size in pixels. */
  fontSize: number
  /** Clockwise angle of the text in degrees. The layer file is already turned, and `boundingBox` contains the turned text. */
  rotation: number
}
  /** URL of the output image. */
  url: string
  /** UUID of the output image. */
  uuid: string
  /** Stacking order of the layer, from 1 for the layer right above the background. */
  zIndex: number
}[]
}
}

/**
 * Result of `ideogram:4.6@precise-edit`.
 */
export type Ideogram46PreciseEditResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4@0`.
 */
export type Ideogram40Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Structured prompt the model used for the generation. A natural-language `positivePrompt` is expanded into this form, which can be sent back as `settings.structuredPrompt` to iterate. */
  structuredPrompt?: Record<string, unknown>
}

/**
 * Result of `ideogram:4@1`.
 */
export type Ideogram30Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4@2`.
 */
export type Ideogram30RemixResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4@3`.
 */
export type Ideogram30EditResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4@4`.
 */
export type Ideogram30ReframeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4@5`.
 */
export type Ideogram30ReplaceBackgroundResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4@q`.
 */
export type Ideogram40qResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:4@remix`.
 */
export type Ideogram40RemixResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Structured prompt the model used for the generation. A natural-language `positivePrompt` is expanded into this form, which can be sent back as `settings.structuredPrompt` to iterate. */
  structuredPrompt?: Record<string, unknown>
}

/**
 * Result of `ideogram:layerize-text@0`.
 */
export type IdeogramLayerizeTextResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** Detected text regions with position, content, styling, and font metadata. */
  textBlocks?: {
  /** Width of the text block bounding box, in pixels. */
  width?: number
  /** Height of the text block bounding box, in pixels. */
  height?: number
  /** Text alignment within the block. */
  alignment?: string
  /** Rotation angle of the text block in degrees. */
  angle?: number
  /** Text color as a hex value. */
  color?: string
  /** Alternative font names that visually match the detected text style. */
  fontAlternatives?: string[]
  /** Primary font file name detected for the text block. */
  fontName?: string
  /** Font size in pixels. */
  fontSize?: number
  /** Text formatting styles applied to the block. */
  formatting?: string[]
  /** Line height as a multiplier of the font size. */
  lineHeight?: number
  /** Semantic role assigned to the text block, such as heading or body. */
  role?: string
  /** Detected text content, including line breaks. */
  text?: string
  /** Horizontal offset of the text block from the left edge, in pixels. */
  x?: number
  /** Vertical offset of the text block from the top edge, in pixels. */
  y?: number
}[]
}
}

/**
 * Result of `ideogram:object-remover@0`.
 */
export type IdeogramObjectRemoverResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `ideogram:remove-background@0`.
 */
export type IdeogramRemoveBackgroundResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `ideogram:vector@1.0`.
 */
export type IdeogramVector10Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'vectorize'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
}

/**
 * Result of `inworld:tts@2`.
 */
export type InworldTts2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `klingai:6@0`.
 */
export type Klingai25TurboStandardResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:6@1`.
 */
export type Klingai25TurboProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:7@1`.
 */
export type KlingaiLipSyncResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:avatar@2.0-pro`.
 */
export type KlingaiAvatar20ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:avatar@2.0-standard`.
 */
export type KlingaiAvatar20StandardResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-image@3`.
 */
export type KlingaiImage30Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-image@4.0`.
 */
export type KlingaiImage40Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-image@o1`.
 */
export type KlingaiImageO1Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-image@o3`.
 */
export type KlingaiImageO3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@2.6-pro`.
 */
export type KlingaiVideo26ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@2.6-standard`.
 */
export type KlingaiVideo26StandardResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@3-4k`.
 */
export type KlingaiVideo304kResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@3-pro`.
 */
export type KlingaiVideo30ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@3-standard`.
 */
export type KlingaiVideo30StandardResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@3.0-turbo`.
 */
export type KlingaiVideo30TurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@4.0`.
 */
export type KlingaiVideo40Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@4.0-flash`.
 */
export type KlingaiVideo40FlashResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@4.5-preview`.
 */
export type KlingaiVideo45PreviewResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** Identifier of the draft, returned for every 480p generation. Provide it as `inputs.draftId` within 14 days to render the draft at 1080p. */
  draftId?: string
}
}

/**
 * Result of `klingai:kling-video@o3-4k`.
 */
export type KlingaiVideo30Omni4kResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@o3-pro`.
 */
export type KlingaiVideo30OmniProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling-video@o3-standard`.
 */
export type KlingaiVideo30OmniStandardResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling@o1`.
 */
export type KlingaiVideoO1ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `klingai:kling@o1-standard`.
 */
export type KlingaiVideoO1StandardResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `krea:krea@2-large`.
 */
export type Krea2LargeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `krea:krea@2-medium`.
 */
export type Krea2MediumResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `krea:krea@2-medium-turbo`.
 */
export type Krea2MediumTurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `krea:krea@2-raw`.
 */
export type Krea2RawResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `krea:krea@2-turbo`.
 */
export type Krea2TurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `krea:krea@3`.
 */
export type Krea3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `lightricks:ltx@2`.
 */
export type LightricksLtx2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `lightricks:ltx@2.3`.
 */
export type LightricksLtx23Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `lightricks:ltx@2.3-fast`.
 */
export type LightricksLtx23FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `lightricks:ltx@2.3-pro`.
 */
export type LightricksLtx23ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `lightricks:ltx@2.5-fast`.
 */
export type LightricksLtx25FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `lightricks:ltx@2.5-pro`.
 */
export type LightricksLtx25ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `lightricks:ltx@compositing`.
 */
export type LightricksLtxCompositingResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `lightricks:ltx@reframe`.
 */
export type LightricksLtxReframeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `lightricks:ltx@shot-edit`.
 */
export type LightricksLtxShotEditResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `luma:ray@3.2`.
 */
export type LumaRay32Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `luma:uni@1`.
 */
export type LumaUni1Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `luma:uni@1-max`.
 */
export type LumaUni1MaxResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `meshy:meshy@6`.
 */
export type Meshy6Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `meshy:meshy@7.5`.
 */
export type Meshy75Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `meta:muse@image`.
 */
export type MetaMuseImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `meta:muse@image-2`.
 */
export type MetaMuseImage2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `meta:muse@video-2`.
 */
export type MetaMuseVideo2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `meta:sam@3d`.
 */
export type MetaSam3dObjectsResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `microsoft:mai-transcribe@2.5`.
 */
export type MicrosoftMaiTranscribe25Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Text generated from the input. */
  text: string
  /** Transcript in segments. Present when `settings.timestamps` is `segment` or `word`, or when `settings.diarization` is on. */
  structuredData?: {
  /** Parts of the transcript in the order they are spoken. A new one starts when the language changes and, with `settings.diarization` on, when the speaker does. */
  segments: {
  /** End of the segment, in seconds from the beginning of the audio. */
  end: number
  /** Language detected in the segment. */
  language?: string
  /** Speaker of the segment, numbered from 0. Present when `settings.diarization` is on. */
  speaker?: number
  /** Start of the segment, in seconds from the beginning of the audio. */
  start: number
  /** Transcript of the segment. */
  text: string
  /** Words of the segment, each with the punctuation that follows it. In Chinese and Japanese, most entries are a single character and punctuation has its own. Present when `settings.timestamps` is `word`. */
  words?: {
  /** End of the word, in seconds from the beginning of the audio. */
  end: number
  /** Start of the word, in seconds from the beginning of the audio. */
  start: number
  /** Word as transcribed. */
  text: string
}[]
}[]
}
}

/**
 * Result of `microsoft:mai-voice@2.1`.
 */
export type MicrosoftMaiVoice21Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `microsoft:mai-voice@2.1-flash`.
 */
export type MicrosoftMaiVoice21FlashResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `microsoft:trellis-2@4b`.
 */
export type MicrosoftTrellis2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `minimax:1@1`.
 */
export type Minimax01Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:2@1`.
 */
export type Minimax01DirectorResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:2@3`.
 */
export type Minimax01LiveResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:3@1`.
 */
export type MinimaxHailuo02Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:4@1`.
 */
export type MinimaxHailuo23Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:4@2`.
 */
export type MinimaxHailuo23FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:h3@0`.
 */
export type MinimaxH3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:h3@fast`.
 */
export type MinimaxH3FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:h3@highspeed`.
 */
export type MinimaxH3HighspeedResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:h3@image`.
 */
export type MinimaxH3ImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `minimax:h3@image-highspeed`.
 */
export type MinimaxH3ImageHighspeedResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `minimax:h3@lite`.
 */
export type MinimaxH3LiteResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:h3@max`.
 */
export type MinimaxH3MaxResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:h3@max-turbo`.
 */
export type MinimaxH3MaxTurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `minimax:m3@0`.
 */
export type MinimaxM3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
  /** The model's internal reasoning content, separated from the main response. Only present when `settings.splitThinking` is enabled. */
  reasoningContent?: string
}

/**
 * Result of `minimax:music@2.6`.
 */
export type MinimaxMusic26Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `minimax:music@cover`.
 */
export type MinimaxMusicCoverResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `minimax:speech@02`.
 */
export type MinimaxSpeech02Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `minimax:speech@2.8`.
 */
export type MinimaxSpeech28Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `mirelo:1@1`.
 */
export type MireloSfx15Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `openai:gpt-image@2`.
 */
export type OpenaiGptImage2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `openai:gpt-image@2.5-flare`.
 */
export type OpenaiGptImage25FlareResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `openai:gpt-image@2.5-sunburst`.
 */
export type OpenaiGptImage25SunburstResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `openai:gpt-image@2.6-flare`.
 */
export type OpenaiGptImage26FlareResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `openai:gpt-image@2.6-sunburst`.
 */
export type OpenaiGptImage26SunburstResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `openai:gpt@5.4`.
 */
export type OpenaiGpt54Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `openai:gpt@5.4-mini`.
 */
export type OpenaiGpt54MiniResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `openai:gpt@5.4-nano`.
 */
export type OpenaiGpt54NanoResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `openai:gpt@5.4-pro`.
 */
export type OpenaiGpt54ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `openai:gpt@5.5`.
 */
export type OpenaiGpt55Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `picsart:1@1`.
 */
export type PicsartImageVectorizerResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'vectorize'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
}

/**
 * Result of `pixverse:1@1`.
 */
export type PixverseV35Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:1@2`.
 */
export type PixverseV4Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:1@3`.
 */
export type PixverseV45Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:1@5`.
 */
export type PixverseV5Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:1@5-fast`.
 */
export type PixverseV5FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:1@6`.
 */
export type PixverseV55Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:1@7`.
 */
export type PixverseV56Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:1@8`.
 */
export type PixverseV6Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:lipsync@1`.
 */
export type PixverseLipsyncResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:modify@0`.
 */
export type PixverseModifyResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:pixverse@6-max`.
 */
export type PixverseV6MaxResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `pixverse:pixverse@7`.
 */
export type PixverseV7Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:1@1`.
 */
export type PrunaaiPImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:2@1`.
 */
export type PrunaaiPImageEditResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-image@2`.
 */
export type PrunaaiPImage2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-image@ideogram`.
 */
export type PrunaaiPImageIdeogramResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-image@try-on`.
 */
export type PrunaaiPImageTryOnResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-image@upscale`.
 */
export type PrunaaiPImageUpscaleResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
}

/**
 * Result of `prunaai:p-video@0`.
 */
export type PrunaaiPVideoResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-video@2`.
 */
export type PrunaaiPVideo2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-video@2-pro`.
 */
export type PrunaaiPVideo2ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-video@2-pro-avatar`.
 */
export type PrunaaiPVideo2ProAvatarResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-video@2-pro-lipsync`.
 */
export type PrunaaiPVideo2ProLipsyncResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-video@2-pro-replace`.
 */
export type PrunaaiPVideo2ProReplaceResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-video@animate`.
 */
export type PrunaaiPVideoAnimateResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-video@avatar`.
 */
export type PrunaaiPVideoAvatarResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-video@edit`.
 */
export type PrunaaiPVideoEditResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-video@replace`.
 */
export type PrunaaiPVideoReplaceResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `prunaai:p-video@upscale`.
 */
export type PrunaaiPVideoUpscaleResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Result of `recraft:1@1`.
 */
export type RecraftVectorizeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'vectorize'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
}

/**
 * Result of `recraft:remove-background@0`.
 */
export type RecraftRemoveBackgroundResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `recraft:v4-pro@0`.
 */
export type RecraftV4ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `recraft:v4-pro@vector`.
 */
export type RecraftV4ProVectorResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'vectorize'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
}

/**
 * Result of `recraft:v4.1-pro@0`.
 */
export type RecraftV41ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `recraft:v4.1-utility-pro@0`.
 */
export type RecraftV41UtilityProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `recraft:v4.1-utility@0`.
 */
export type RecraftV41UtilityResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `recraft:v4.1@0`.
 */
export type RecraftV41Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `recraft:v4.1@flash`.
 */
export type RecraftV41FlashResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `recraft:v4@0`.
 */
export type RecraftV4Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `recraft:v4@styles`.
 */
export type RecraftV4StylesResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** The ID of the style applied to the generation. Can be used to reuse the style in later requests. */
  styleId?: string
}
}

/**
 * Result of `recraft:v4@styles-pro`.
 */
export type RecraftV4StylesProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
  /** Generated output artifacts. */
  outputs?: {
  /** The ID of the style applied to the generation. Can be used to reuse the style in later requests. */
  styleId?: string
}
}

/**
 * Result of `recraft:v4@styles-pro-vector`.
 */
export type RecraftV4StylesProVectorResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'vectorize'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Generated output artifacts. */
  outputs?: {
  /** The ID of the style applied to the generation. Can be used to reuse the style in later requests. */
  styleId?: string
}
}

/**
 * Result of `recraft:v4@styles-vector`.
 */
export type RecraftV4StylesVectorResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'vectorize'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Generated output artifacts. */
  outputs?: {
  /** The ID of the style applied to the generation. Can be used to reuse the style in later requests. */
  styleId?: string
}
}

/**
 * Result of `recraft:v4@vector`.
 */
export type RecraftV4VectorResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'vectorize'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
}

/**
 * Result of `rundiffusion:110@101`.
 */
export type RundiffusionJuggernautLightningFluxResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `rundiffusion:120@100`.
 */
export type RundiffusionJuggernautBaseFluxResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `rundiffusion:130@100`.
 */
export type RundiffusionJuggernautProFluxResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `rundiffusion:200@100`.
 */
export type RundiffusionJuggernautZResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `rundiffusion:300@100`.
 */
export type RundiffusionJuggernautZFastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:100@1`.
 */
export type BflFlux1SchnellResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:101@1`.
 */
export type BflFlux1DevResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:102@1`.
 */
export type BflFlux1FillDevResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:106@1`.
 */
export type BflFlux1KontextDevResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:107@1`.
 */
export type KreaFlux1KreaDevResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:108@1`.
 */
export type AlibabaQwenImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:108@20`.
 */
export type AlibabaQwenImageEditResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:108@22`.
 */
export type AlibabaQwenImageEditPlusResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:109@1`.
 */
export type RembgV14Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `runware:111@1`.
 */
export type Flux1DevSrpoResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:112@1`.
 */
export type BirefnetV1BaseResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `runware:112@10`.
 */
export type BirefnetPortraitResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `runware:112@2`.
 */
export type BirefnetV1BaseCodResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `runware:112@3`.
 */
export type BirefnetDisResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `runware:112@5`.
 */
export type BirefnetGeneralResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `runware:112@6`.
 */
export type BirefnetGeneralResolution512x512Fp16Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `runware:112@7`.
 */
export type BirefnetHrsodDhuResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `runware:112@8`.
 */
export type BirefnetMassiveTrDis5kTrTesResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `runware:112@9`.
 */
export type BirefnetMattingResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
}

/**
 * Result of `runware:150@2`.
 */
export type MetaLlava16Mistral7bResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Text generated from the input. */
  text: string
}

/**
 * Result of `runware:151@1`.
 */
export type OpenaiClipVitL14Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Text generated from the input. */
  text: string
}

/**
 * Result of `runware:152@1`.
 */
export type AlibabaQwen25Vl3bInstructResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Text generated from the input. */
  text: string
}

/**
 * Result of `runware:152@2`.
 */
export type AlibabaQwen25Vl7bInstructResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Text generated from the input. */
  text: string
}

/**
 * Result of `runware:152@50`.
 */
export type Qwen25Vl7bAgeDetectorResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Machine-readable age classification data. */
  structuredData: {
  /** Predicted age range of the subject (e.g. `13-20`). */
  ageGroup: string
  /** Confidence score as a percentage. */
  confidence: number
}
}

/**
 * Result of `runware:153@1`.
 */
export type VitAgeClassifierResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Machine-readable age classification data. */
  structuredData: {
  /** Predicted age range of the subject (e.g. `13-20`). */
  ageGroup: string
  /** Confidence score as a percentage. */
  confidence: number
}
}

/**
 * Result of `runware:154@1`.
 */
export type OpenAgeDetectionResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Machine-readable age classification data. */
  structuredData: {
  /** Predicted age range of the subject (e.g. `13-20`). */
  ageGroup: string
  /** Confidence score as a percentage. */
  confidence: number
}
}

/**
 * Result of `runware:201@1`.
 */
export type AlibabaWan25PreviewResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:201@10`.
 */
export type AlibabaWan25PreviewImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:300@1`.
 */
export type ObjectEraserResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:35@1`.
 */
export type Yolov8nFaceResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@10`.
 */
export type MediapipeEyesLipsMeshResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@11`.
 */
export type MediapipeNoseEyesMeshResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@12`.
 */
export type MediapipeNoseLipsMeshResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@13`.
 */
export type MediapipeNoseMeshResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@14`.
 */
export type MediapipeLipsMeshResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@15`.
 */
export type MediapipeEyesMeshResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@2`.
 */
export type Yolov8sFaceResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@3`.
 */
export type Yolov8nHandResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@4`.
 */
export type Yolov8nPersonSegResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@5`.
 */
export type Yolov8sPersonSegResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@6`.
 */
export type MediapipeFaceFullResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@7`.
 */
export type MediapipeFaceShortResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@8`.
 */
export type MediapipeFaceMeshResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:35@9`.
 */
export type MediapipeFaceMeshEyesOnlyResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageMasking'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output mask image. */
  maskImageUUID: string
  /** URL of the output mask image. */
  maskImageURL?: string
  /** Base64-encoded mask image data. */
  maskImageBase64Data?: string
  /** Data URI of the output mask image. */
  maskImageDataURI?: string
  /** An array of objects containing the coordinates of each detected element in the image. Each object provides the bounding box coordinates of a detected face, hand, or person (depending on the model used). */
  detections: {
  /** Leftmost coordinate of the detected area. */
  x_min: number
  /** Topmost coordinate of the detected area. */
  y_min: number
  /** Rightmost coordinate of the detected area. */
  x_max: number
  /** Bottommost coordinate of the detected area. */
  y_max: number
}[]
  /** UUID of the input image used for masking. */
  inputImageUUID: string
}

/**
 * Result of `runware:400@1`.
 */
export type BflFlux2DevResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:400@2`.
 */
export type BflFlux2Klein9bResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:400@3`.
 */
export type BflFlux2Klein9bBaseResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:400@4`.
 */
export type BflFlux2Klein4bResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:400@5`.
 */
export type BflFlux2Klein4bBaseResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:400@6`.
 */
export type BflFlux2Klein9bKvResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:5@1`.
 */
export type StabilityaiStableDiffusion3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:500@1`.
 */
export type ClarityResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
}

/**
 * Result of `runware:501@1`.
 */
export type CcsrResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
}

/**
 * Result of `runware:502@1`.
 */
export type StableDiffusionLatentUpscalerResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
}

/**
 * Result of `runware:503@1`.
 */
export type SwinirResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
}

/**
 * Result of `runware:504@1`.
 */
export type RealEsrganResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
}

/**
 * Result of `runware:97@1`.
 */
export type HidreamI1FullResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:97@2`.
 */
export type HidreamI1DevResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:97@3`.
 */
export type HidreamI1FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:ace-step@v1.5-base`.
 */
export type AceStepV15BaseResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `runware:ace-step@v1.5-turbo`.
 */
export type AceStepV15TurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `runware:ace-step@v1.5-xl-base`.
 */
export type AceStepV15XlBaseResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `runware:ace-step@v1.5-xl-sft`.
 */
export type AceStepV15XlSftResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `runware:ace-step@v1.5-xl-turbo`.
 */
export type AceStepV15XlTurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `runware:controlnet-preprocess@canny`.
 */
export type ControlnetPreprocessCannyResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@depth`.
 */
export type ControlnetPreprocessDepthResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@lineart`.
 */
export type ControlnetPreprocessLineartResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@lineart-anime`.
 */
export type ControlnetPreprocessLineartAnimeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@mlsd`.
 */
export type ControlnetPreprocessMlsdResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@normalbae`.
 */
export type ControlnetPreprocessNormalbaeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@openpose`.
 */
export type ControlnetPreprocessOpenposeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@scribble`.
 */
export type ControlnetPreprocessScribbleResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@seg`.
 */
export type ControlnetPreprocessSegResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@shuffle`.
 */
export type ControlnetPreprocessShuffleResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@softedge`.
 */
export type ControlnetPreprocessSoftedgeResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:controlnet-preprocess@tile`.
 */
export type ControlnetPreprocessTileResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'controlNetPreprocess'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output guide image. */
  guideImageUUID: string
  /** URL of the output guide image. */
  guideImageURL?: string
  /** Base64-encoded guide image data. */
  guideImageBase64Data?: string
  /** Data URI of the output guide image. */
  guideImageDataURI?: string
  /** UUID of the input image used for preprocessing. */
  inputImageUUID: string
}

/**
 * Result of `runware:ffmpeg@0`.
 */
export type FfmpegResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'tools'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `runware:flux-1-dev@style-lora-training`.
 */
export type RunwareFlux1DevStyleLoraTrainingResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'training'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** AIR of the trained model produced by this run. Use it to run inference with the trained model. */
  air: string
  /** The trained model produced by the training run. */
  outputs: {
  /** The file or files that make up the trained model. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `runware:flux-2-klein-4b@style-lora-training`.
 */
export type RunwareFlux2Klein4bStyleLoraTrainingResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'training'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** AIR of the trained model produced by this run. Use it to run inference with the trained model. */
  air: string
  /** The trained model produced by the training run. */
  outputs: {
  /** The file or files that make up the trained model. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `runware:flux-2-klein-9b@style-lora-training`.
 */
export type RunwareFlux2Klein9bStyleLoraTrainingResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'training'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** AIR of the trained model produced by this run. Use it to run inference with the trained model. */
  air: string
  /** The trained model produced by the training run. */
  outputs: {
  /** The file or files that make up the trained model. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `runware:kandinsky-5.0-image-lite@1`.
 */
export type Kandinsky50ImageLiteResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:llama-3.1-8b@prompt-enhancer`.
 */
export type Llama318bPromptEnhancerResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'promptEnhance'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Enhanced prompt text. */
  text: string
}

/**
 * Result of `runware:qwen-image@style-lora-training`.
 */
export type RunwareQwenImageStyleLoraTrainingResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'training'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** AIR of the trained model produced by this run. Use it to run inference with the trained model. */
  air: string
  /** The trained model produced by the training run. */
  outputs: {
  /** The file or files that make up the trained model. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `runware:twinflow-z-image-turbo@0`.
 */
export type TwinflowZImageTurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:z-image@0`.
 */
export type AlibabaZImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runware:z-image@style-lora-training`.
 */
export type RunwareZImageStyleLoraTrainingResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'training'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** AIR of the trained model produced by this run. Use it to run inference with the trained model. */
  air: string
  /** The trained model produced by the training run. */
  outputs: {
  /** The file or files that make up the trained model. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `runware:z-image@turbo`.
 */
export type AlibabaZImageTurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runway:1@1`.
 */
export type RunwayGen4TurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runway:1@2`.
 */
export type RunwayGen45Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runway:4@1`.
 */
export type RunwayGen4ImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runway:4@2`.
 */
export type RunwayGen4ImageTurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `runway:aleph@2.0`.
 */
export type RunwayAleph20Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `skywork:skyreels@v4`.
 */
export type SkyworkSkyreelsV4Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `sourceful:riverflow-2.0@fast`.
 */
export type SourcefulRiverflow20FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `sourceful:riverflow-2.0@pro`.
 */
export type SourcefulRiverflow20ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `sourceful:riverflow-2.5@fast`.
 */
export type SourcefulRiverflow25FastResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `sourceful:riverflow-2.5@pro`.
 */
export type SourcefulRiverflow25ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `sync:3@0`.
 */
export type Sync3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `sync:lipsync-2-pro@1`.
 */
export type SyncLipsync2ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `sync:lipsync-2@1`.
 */
export type SyncLipsync2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `sync:react-1@1`.
 */
export type SyncReact1Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `tencent:hunyuan-3d@3.1-pro`.
 */
export type TencentHunyuan3d31ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `tencent:hunyuan-3d@3.1-rapid`.
 */
export type TencentHunyuan3d31RapidResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `tencent:hunyuan-3d@3.6`.
 */
export type TencentHunyuan3d36Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
}

/**
 * Result of `tencent:hy-image@3.5`.
 */
export type TencentHyImage35Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `topazlabs:aion@1`.
 */
export type TopazlabsAion1Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `topazlabs:apollo-fast@2`.
 */
export type TopazlabsApolloFast2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `topazlabs:apollo@8`.
 */
export type TopazlabsApollo8Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `topazlabs:chronos-fast@3`.
 */
export type TopazlabsChronosFast3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `topazlabs:chronos@2`.
 */
export type TopazlabsChronos2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `topazlabs:face-recovery@3`.
 */
export type TopazlabsFaceRecovery3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
}

/**
 * Result of `topazlabs:hyperion-bit-depth@3`.
 */
export type TopazlabsHyperionBitDepth3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `topazlabs:hyperion-hdr@3`.
 */
export type TopazlabsHyperionHdr3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `topazlabs:proteus@4`.
 */
export type TopazlabsProteus4Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Result of `topazlabs:starlight-precise@2.5`.
 */
export type TopazlabsStarlightPrecise25Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Result of `topazlabs:starlight@2.7`.
 */
export type TopazlabsStarlight27Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Result of `topazlabs:wonder@3.5`.
 */
export type TopazlabsWonder35Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
}

/**
 * Result of `topazlabs:wonder@4`.
 */
export type TopazlabsWonder4Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
}

/**
 * Result of `tripo:p2@0`.
 */
export type TripoP2Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `tripo:v3.1@0`.
 */
export type TripoV31Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `tripo:v3.5@0`.
 */
export type TripoV35Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: '3dInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated output artifacts. */
  outputs: {
  /** Generated output files. */
  files: {
  /** What an extra output file is, such as `lowPoly` for the low-poly version of a 3D model. The main output file carries no role. */
  role?: string
  /** UUID of the output file. */
  uuid: string
  /** URL of the output file. */
  url: string
}[]
}
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
}

/**
 * Result of `veed:fabric@1.0-hosted`.
 */
export type VeedFabric10HostedResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `vidu:1@0`.
 */
export type ViduQ1ClassicResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `vidu:1@1`.
 */
export type ViduQ1Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `vidu:2@0`.
 */
export type Vidu20Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `vidu:3@1`.
 */
export type ViduQ2ProResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `vidu:3@2`.
 */
export type ViduQ2TurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `vidu:4@1`.
 */
export type ViduQ3Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `vidu:4@2`.
 */
export type ViduQ3TurboResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `vidu:q1@image`.
 */
export type ViduQ1ImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `vidu:q4@preview`.
 */
export type ViduQ4PreviewResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** The seed used for generation. If none was provided, shows the randomly generated seed. */
  seed?: number
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `xai:grok-imagine@image`.
 */
export type XaiGrokImagineImageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `xai:grok-imagine@image-2.0`.
 */
export type XaiGrokImagineImage20Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `xai:grok-imagine@video`.
 */
export type XaiGrokImagineVideoResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `xai:grok-imagine@video-1.5`.
 */
export type XaiGrokImagineVideo15Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `xai:grok-imagine@video-1.5-lite`.
 */
export type XaiGrokImagineVideo15LiteResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'videoInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output video. */
  videoUUID: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
  /** Flag indicating if NSFW content was detected. */
  NSFWContent?: boolean
}

/**
 * Result of `xai:grok@4.3`.
 */
export type XaiGrok43Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Result of `xai:tts@0`.
 */
export type XaiTtsResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'audioInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output audio. */
  audioUUID: string
  /** URL of the output audio. */
  audioURL?: string
  /** Base64-encoded audio data. */
  audioBase64Data?: string
  /** Data URI of the output audio. */
  audioDataURI?: string
}

/**
 * Result of `zai:glm@5.1`.
 */
export type ZaiGlm51Result = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'textInference'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Generated text content. */
  text: string
  /** The reason why the model stopped generating tokens. */
  finishReason: 'stop' | 'length' | 'content_filter' | 'unknown'
  /** Token usage statistics for the request. */
  usage?: {
  /** Every input token, cached ones included. */
  promptTokens: number
  /** Every output token, reasoning included. */
  completionTokens: number
  /** The sum of promptTokens and completionTokens. */
  totalTokens: number
  /** Deprecated in favor of completionTokensDetails.reasoningTokens. Output tokens spent reasoning, sent by some text models only. */
  thinkingTokens?: number
  /** Input tokens by kind. Only the kinds the model reports are present. */
  promptTokensDetails?: {
  /** Input tokens from text. */
  textTokens?: number
  /** Input tokens from images. */
  imageTokens?: number
  /** Input tokens from video. */
  videoTokens?: number
  /** Input tokens from audio. */
  audioTokens?: number
  /** Input tokens read from the provider's cache. They are part of promptTokens. */
  cachedTokens?: number
  /** Input tokens written into the provider's cache. They are part of promptTokens. */
  cacheCreationTokens?: number
}
  /** Output tokens by kind. Only the kinds the model reports are present. */
  completionTokensDetails?: {
  /** Output tokens of text. */
  textTokens?: number
  /** Output tokens of images. */
  imageTokens?: number
  /** Output tokens of video. */
  videoTokens?: number
  /** Output tokens of audio. */
  audioTokens?: number
  /** Output tokens the model spent reasoning before it answered. They are part of completionTokens. */
  reasoningTokens?: number
}
}
}

/**
 * Curated model AIRs → result type, the fields that model returns:
 * `client.run({ model: 'inworld:tts@2', ... })` returns `InworldTts2Result[]`.
 */
export type ModelResultMap = {
  'alibaba:happyhorse@1.0': AlibabaHappyhorse10Result
  'alibaba:happyhorse@1.1': AlibabaHappyhorse11Result
  'alibaba:happyoyster@1.5-adventure': AlibabaHappyoyster15AdventureResult
  'alibaba:happywan@0': AlibabaHappywanResult
  'alibaba:happywan@prime': AlibabaHappywanPrimeResult
  'alibaba:qwen-audio@3.1-asr-flash-filetrans': AlibabaQwenAudio31AsrFlashFiletransResult
  'alibaba:qwen-audio@3.1-tts-flash': AlibabaQwenAudio31TtsFlashResult
  'alibaba:qwen-audio@3.1-tts-next': AlibabaQwenAudio31TtsNextResult
  'alibaba:qwen-audio@3.1-tts-plus': AlibabaQwenAudio31TtsPlusResult
  'alibaba:qwen-image-edit@2511': AlibabaQwenImageEdit2511Result
  'alibaba:qwen-image@2.0': AlibabaQwenImage20Result
  'alibaba:qwen-image@2.0-pro': AlibabaQwenImage20ProResult
  'alibaba:qwen-image@2.1-pro': AlibabaQwenImage21ProResult
  'alibaba:qwen-image@2.1-turbo': AlibabaQwenImage21TurboResult
  'alibaba:qwen-image@2512': AlibabaQwenImage2512Result
  'alibaba:qwen-image@3.0': AlibabaQwenImage30Result
  'alibaba:qwen-image@3.0-pro': AlibabaQwenImage30ProResult
  'alibaba:qwen-image@3.5': AlibabaQwenImage35Result
  'alibaba:qwen-image@layered': AlibabaQwenImageLayeredResult
  'alibaba:qwen@3-tts-1.7b-base': AlibabaQwen3Tts17bBaseResult
  'alibaba:qwen@3-tts-1.7b-customvoice': AlibabaQwen3Tts17bCustomvoiceResult
  'alibaba:qwen@3-tts-1.7b-voicedesign': AlibabaQwen3Tts17bVoicedesignResult
  'alibaba:wan@2.6': AlibabaWan26Result
  'alibaba:wan@2.6-flash': AlibabaWan26FlashResult
  'alibaba:wan@2.6-image': AlibabaWan26ImageResult
  'alibaba:wan@2.7': AlibabaWan27Result
  'alibaba:wan@2.7-image': AlibabaWan27ImageResult
  'alibaba:wan@2.7-image-pro': AlibabaWan27ImageProResult
  'alibaba:wan@3.0': AlibabaWan30Result
  'alibaba:wan@3.0-prime': AlibabaWan30PrimeResult
  'anthropic:claude@fable-5': AnthropicClaudeFable5Result
  'anthropic:claude@haiku-4.5': AnthropicClaudeHaiku45Result
  'anthropic:claude@opus-4.7': AnthropicClaudeOpus47Result
  'anthropic:claude@opus-4.8': AnthropicClaudeOpus48Result
  'anthropic:claude@sonnet-4.6': AnthropicClaudeSonnet46Result
  'baidu:ernie-image@0': BaiduErnieImageResult
  'baidu:ernie-image@turbo': BaiduErnieImageTurboResult
  'bfl:1@2': BflFlux1FillProResult
  'bfl:1@3': BflFlux1ExpandProResult
  'bfl:2@1': BflFlux11ProResult
  'bfl:2@2': BflFlux11ProUltraResult
  'bfl:3@1': BflFlux1KontextProResult
  'bfl:4@1': BflFlux1KontextMaxResult
  'bfl:5@1': BflFlux2ProResult
  'bfl:6@1': BflFlux2FlexResult
  'bfl:7@1': BflFlux2MaxResult
  'bfl:flux@3-image': BflFlux3ImageResult
  'bfl:flux@3-image-klein': BflFlux3ImageKleinResult
  'bfl:flux@3-image-klein-base': BflFlux3ImageKleinBaseResult
  'bfl:flux@3-video': BflFlux3VideoResult
  'bfl:flux@3.1-image': BflFlux31ImageResult
  'bfl:flux@3.1-video': BflFlux31VideoResult
  'bfl:flux@erase': BflFluxEraseResult
  'bfl:flux@outpainting': BflFluxOutpaintingResult
  'bfl:flux@video-edit-fast': BflFluxVideoEditFastResult
  'bfl:flux@video-upscale': BflFlux3UpscalerResult
  'bfl:flux@vto': BflFluxVirtualTryOnResult
  'boogu:image@0.1-edit': BooguImage01EditResult
  'boogu:image@0.1-edit-turbo': BooguImage01EditTurboResult
  'bria:10@1': Bria32Result
  'bria:11@1': BriaImageReplaceBackgroundResult
  'bria:2@1': BriaRmbgV20Result
  'bria:20@1': BriaFibo20Result
  'bria:20@3': BriaFiboLiteResult
  'bria:21@1': BriaFibo20EditResult
  'bria:21@2': BriaFiboEditToolsResult
  'bria:50@1': BriaVideoIncreaseResolutionResult
  'bria:51@1': BriaVideoBackgroundRemovalResult
  'bria:52@1': BriaImageIncreaseResolutionResult
  'bria:60@1': BriaVideoEraserResult
  'bria:rmbg@3.0': BriaRmbg30Result
  'bytedance:2@1': BytedanceSeedance10ProResult
  'bytedance:2@2': BytedanceSeedance10ProFastResult
  'bytedance:5@0': BytedanceSeedream40Result
  'bytedance:5@1': BytedanceOmnihuman1Result
  'bytedance:5@2': BytedanceOmnihuman15Result
  'bytedance:50@1': BytedanceVideoUpscalerResult
  'bytedance:seed-audio@1.0': BytedanceSeedAudio10Result
  'bytedance:seed-audio@1.5': BytedanceSeedAudio15Result
  'bytedance:seed3d@3.0': BytedanceSeed3d30Result
  'bytedance:seedance@2.0': BytedanceSeedance20Result
  'bytedance:seedance@2.0-fast': BytedanceSeedance20FastResult
  'bytedance:seedance@2.0-mini': BytedanceSeedance20MiniResult
  'bytedance:seedance@2.5': BytedanceSeedance25Result
  'bytedance:seedance@2.5-flash': BytedanceSeedance25FlashResult
  'bytedance:seedance@2.6': BytedanceSeedance26Result
  'bytedance:seedance@2.6-flash': BytedanceSeedance26FlashResult
  'bytedance:seedream@4.5': BytedanceSeedream45Result
  'bytedance:seedream@5.0-flash': BytedanceSeedream50FlashResult
  'bytedance:seedream@5.0-lite': BytedanceSeedream50LiteResult
  'bytedance:seedream@5.0-pro': BytedanceSeedream50ProResult
  'bytedance:seedream@5.5': BytedanceSeedream55Result
  'bytedance:video-enhancement@pro': BytedanceVideoEnhancementProResult
  'bytedance:video-enhancement@standard': BytedanceVideoEnhancementStandardResult
  'civitai:101055@128078': StabilityaiStableDiffusionXlV10VaeFixResult
  'creatify:aurora@0': CreatifyAuroraV1Result
  'creatify:aurora@fast': CreatifyAuroraV1FastResult
  'exactly:illustrative@training': ExactlyIllustrativeTrainingResult
  'exactly:photo@bright-pulse': ExactlyPhotoBrightPulseResult
  'exactly:photo@distant-reality': ExactlyPhotoDistantRealityResult
  'exactly:photo@extreme-contrast': ExactlyPhotoExtremeContrastResult
  'exactly:photo@grain-film-look': ExactlyPhotoGrainFilmLookResult
  'exactly:photo@journey': ExactlyPhotoJourneyResult
  'exactly:photo@warm-light': ExactlyPhotoWarmLightResult
  'fishaudio:drama@3': FishAudioDrama3Result
  'fishaudio:s2.1@pro': FishAudioS21ProResult
  'fishaudio:s3@pro': FishAudioS3ProResult
  'google:3@2': GoogleVeo31Result
  'google:3@3': GoogleVeo31FastResult
  'google:4@1': GoogleNanoBananaResult
  'google:4@2': GoogleNanoBananaProResult
  'google:4@3': GoogleNanoBanana2Result
  'google:gemini-nano-banana@3': GoogleGeminiNanoBanana3Result
  'google:gemini-transcribe@1': GoogleGeminiTranscribe1Result
  'google:gemini@3-flash': GoogleGemini3FlashResult
  'google:gemini@3.1-flash-lite': GoogleGemini31FlashLiteResult
  'google:gemini@3.1-pro': GoogleGemini31ProResult
  'google:gemini@3.5-flash': GoogleGemini35FlashResult
  'google:gemini@3.8-flash-lite-tts': GoogleGemini38FlashLiteTtsResult
  'google:gemini@3.8-flash-tts': GoogleGemini38FlashTtsResult
  'google:gemini@omni-flash-1.2': GoogleGeminiOmniFlash12Result
  'google:lyria@3-clip': GoogleLyria3ClipResult
  'google:lyria@3-pro': GoogleLyria3ProResult
  'google:lyria@4': GoogleLyria4Result
  'google:nano-banana@2-lite': GoogleNanoBanana2LiteResult
  'google:nano-banana@2.1': GoogleNanoBanana21Result
  'google:veo@3.1-lite': GoogleVeo31LiteResult
  'heygen:avatar@4': HeygenAvatarIvResult
  'heygen:avatar@5': HeygenAvatarVResult
  'heygen:avatar@6': HeygenAvatar6Result
  'heygen:avatar@6-turbo': HeygenAvatar6TurboResult
  'heygen:video-agent@0': HeygenVideoAgentResult
  'heygen:video-translate@1.0': HeygenVideoTranslate10Result
  'heygen:video@1.0': HeygenVideo10Result
  'heygen:voice@1.0': HeygenVoice10Result
  'heygen:voice@1.0-turbo': HeygenVoice10TurboResult
  'heygen:voice@1.0-turbo-free': HeygenVoice10TurboFreeResult
  'hyper3d:rodin@gen-2': Hyper3dRodinGen2Result
  'hyper3d:rodin@gen-2.5': Hyper3dRodinGen25Result
  'hyper3d:smart-low-poly@0': Hyper3dSmartLowPolyResult
  'ideogram:2@1': Ideogram2aResult
  'ideogram:2@2': Ideogram2aRemixResult
  'ideogram:3@1': Ideogram20Result
  'ideogram:3@2': Ideogram20RemixResult
  'ideogram:4.5@0': Ideogram45Result
  'ideogram:4.5@precise-edit': Ideogram45PreciseEditResult
  'ideogram:4.6@0': Ideogram46Result
  'ideogram:4.6@layerize': Ideogram46LayerizeResult
  'ideogram:4.6@precise-edit': Ideogram46PreciseEditResult
  'ideogram:4@0': Ideogram40Result
  'ideogram:4@1': Ideogram30Result
  'ideogram:4@2': Ideogram30RemixResult
  'ideogram:4@3': Ideogram30EditResult
  'ideogram:4@4': Ideogram30ReframeResult
  'ideogram:4@5': Ideogram30ReplaceBackgroundResult
  'ideogram:4@q': Ideogram40qResult
  'ideogram:4@remix': Ideogram40RemixResult
  'ideogram:layerize-text@0': IdeogramLayerizeTextResult
  'ideogram:object-remover@0': IdeogramObjectRemoverResult
  'ideogram:remove-background@0': IdeogramRemoveBackgroundResult
  'ideogram:vector@1.0': IdeogramVector10Result
  'inworld:tts@2': InworldTts2Result
  'klingai:6@0': Klingai25TurboStandardResult
  'klingai:6@1': Klingai25TurboProResult
  'klingai:7@1': KlingaiLipSyncResult
  'klingai:avatar@2.0-pro': KlingaiAvatar20ProResult
  'klingai:avatar@2.0-standard': KlingaiAvatar20StandardResult
  'klingai:kling-image@3': KlingaiImage30Result
  'klingai:kling-image@4.0': KlingaiImage40Result
  'klingai:kling-image@o1': KlingaiImageO1Result
  'klingai:kling-image@o3': KlingaiImageO3Result
  'klingai:kling-video@2.6-pro': KlingaiVideo26ProResult
  'klingai:kling-video@2.6-standard': KlingaiVideo26StandardResult
  'klingai:kling-video@3-4k': KlingaiVideo304kResult
  'klingai:kling-video@3-pro': KlingaiVideo30ProResult
  'klingai:kling-video@3-standard': KlingaiVideo30StandardResult
  'klingai:kling-video@3.0-turbo': KlingaiVideo30TurboResult
  'klingai:kling-video@4.0': KlingaiVideo40Result
  'klingai:kling-video@4.0-flash': KlingaiVideo40FlashResult
  'klingai:kling-video@4.5-preview': KlingaiVideo45PreviewResult
  'klingai:kling-video@o3-4k': KlingaiVideo30Omni4kResult
  'klingai:kling-video@o3-pro': KlingaiVideo30OmniProResult
  'klingai:kling-video@o3-standard': KlingaiVideo30OmniStandardResult
  'klingai:kling@o1': KlingaiVideoO1ProResult
  'klingai:kling@o1-standard': KlingaiVideoO1StandardResult
  'krea:krea@2-large': Krea2LargeResult
  'krea:krea@2-medium': Krea2MediumResult
  'krea:krea@2-medium-turbo': Krea2MediumTurboResult
  'krea:krea@2-raw': Krea2RawResult
  'krea:krea@2-turbo': Krea2TurboResult
  'krea:krea@3': Krea3Result
  'lightricks:ltx@2': LightricksLtx2Result
  'lightricks:ltx@2.3': LightricksLtx23Result
  'lightricks:ltx@2.3-fast': LightricksLtx23FastResult
  'lightricks:ltx@2.3-pro': LightricksLtx23ProResult
  'lightricks:ltx@2.5-fast': LightricksLtx25FastResult
  'lightricks:ltx@2.5-pro': LightricksLtx25ProResult
  'lightricks:ltx@compositing': LightricksLtxCompositingResult
  'lightricks:ltx@reframe': LightricksLtxReframeResult
  'lightricks:ltx@shot-edit': LightricksLtxShotEditResult
  'luma:ray@3.2': LumaRay32Result
  'luma:uni@1': LumaUni1Result
  'luma:uni@1-max': LumaUni1MaxResult
  'meshy:meshy@6': Meshy6Result
  'meshy:meshy@7.5': Meshy75Result
  'meta:muse@image': MetaMuseImageResult
  'meta:muse@image-2': MetaMuseImage2Result
  'meta:muse@video-2': MetaMuseVideo2Result
  'meta:sam@3d': MetaSam3dObjectsResult
  'microsoft:mai-transcribe@2.5': MicrosoftMaiTranscribe25Result
  'microsoft:mai-voice@2.1': MicrosoftMaiVoice21Result
  'microsoft:mai-voice@2.1-flash': MicrosoftMaiVoice21FlashResult
  'microsoft:trellis-2@4b': MicrosoftTrellis2Result
  'minimax:1@1': Minimax01Result
  'minimax:2@1': Minimax01DirectorResult
  'minimax:2@3': Minimax01LiveResult
  'minimax:3@1': MinimaxHailuo02Result
  'minimax:4@1': MinimaxHailuo23Result
  'minimax:4@2': MinimaxHailuo23FastResult
  'minimax:h3@0': MinimaxH3Result
  'minimax:h3@fast': MinimaxH3FastResult
  'minimax:h3@highspeed': MinimaxH3HighspeedResult
  'minimax:h3@image': MinimaxH3ImageResult
  'minimax:h3@image-highspeed': MinimaxH3ImageHighspeedResult
  'minimax:h3@lite': MinimaxH3LiteResult
  'minimax:h3@max': MinimaxH3MaxResult
  'minimax:h3@max-turbo': MinimaxH3MaxTurboResult
  'minimax:m3@0': MinimaxM3Result
  'minimax:music@2.6': MinimaxMusic26Result
  'minimax:music@cover': MinimaxMusicCoverResult
  'minimax:speech@02': MinimaxSpeech02Result
  'minimax:speech@2.8': MinimaxSpeech28Result
  'mirelo:1@1': MireloSfx15Result
  'openai:gpt-image@2': OpenaiGptImage2Result
  'openai:gpt-image@2.5-flare': OpenaiGptImage25FlareResult
  'openai:gpt-image@2.5-sunburst': OpenaiGptImage25SunburstResult
  'openai:gpt-image@2.6-flare': OpenaiGptImage26FlareResult
  'openai:gpt-image@2.6-sunburst': OpenaiGptImage26SunburstResult
  'openai:gpt@5.4': OpenaiGpt54Result
  'openai:gpt@5.4-mini': OpenaiGpt54MiniResult
  'openai:gpt@5.4-nano': OpenaiGpt54NanoResult
  'openai:gpt@5.4-pro': OpenaiGpt54ProResult
  'openai:gpt@5.5': OpenaiGpt55Result
  'picsart:1@1': PicsartImageVectorizerResult
  'pixverse:1@1': PixverseV35Result
  'pixverse:1@2': PixverseV4Result
  'pixverse:1@3': PixverseV45Result
  'pixverse:1@5': PixverseV5Result
  'pixverse:1@5-fast': PixverseV5FastResult
  'pixverse:1@6': PixverseV55Result
  'pixverse:1@7': PixverseV56Result
  'pixverse:1@8': PixverseV6Result
  'pixverse:lipsync@1': PixverseLipsyncResult
  'pixverse:modify@0': PixverseModifyResult
  'pixverse:pixverse@6-max': PixverseV6MaxResult
  'pixverse:pixverse@7': PixverseV7Result
  'prunaai:1@1': PrunaaiPImageResult
  'prunaai:2@1': PrunaaiPImageEditResult
  'prunaai:p-image@2': PrunaaiPImage2Result
  'prunaai:p-image@ideogram': PrunaaiPImageIdeogramResult
  'prunaai:p-image@try-on': PrunaaiPImageTryOnResult
  'prunaai:p-image@upscale': PrunaaiPImageUpscaleResult
  'prunaai:p-video@0': PrunaaiPVideoResult
  'prunaai:p-video@2': PrunaaiPVideo2Result
  'prunaai:p-video@2-pro': PrunaaiPVideo2ProResult
  'prunaai:p-video@2-pro-avatar': PrunaaiPVideo2ProAvatarResult
  'prunaai:p-video@2-pro-lipsync': PrunaaiPVideo2ProLipsyncResult
  'prunaai:p-video@2-pro-replace': PrunaaiPVideo2ProReplaceResult
  'prunaai:p-video@animate': PrunaaiPVideoAnimateResult
  'prunaai:p-video@avatar': PrunaaiPVideoAvatarResult
  'prunaai:p-video@edit': PrunaaiPVideoEditResult
  'prunaai:p-video@replace': PrunaaiPVideoReplaceResult
  'prunaai:p-video@upscale': PrunaaiPVideoUpscaleResult
  'recraft:1@1': RecraftVectorizeResult
  'recraft:remove-background@0': RecraftRemoveBackgroundResult
  'recraft:v4-pro@0': RecraftV4ProResult
  'recraft:v4-pro@vector': RecraftV4ProVectorResult
  'recraft:v4.1-pro@0': RecraftV41ProResult
  'recraft:v4.1-utility-pro@0': RecraftV41UtilityProResult
  'recraft:v4.1-utility@0': RecraftV41UtilityResult
  'recraft:v4.1@0': RecraftV41Result
  'recraft:v4.1@flash': RecraftV41FlashResult
  'recraft:v4@0': RecraftV4Result
  'recraft:v4@styles': RecraftV4StylesResult
  'recraft:v4@styles-pro': RecraftV4StylesProResult
  'recraft:v4@styles-pro-vector': RecraftV4StylesProVectorResult
  'recraft:v4@styles-vector': RecraftV4StylesVectorResult
  'recraft:v4@vector': RecraftV4VectorResult
  'rundiffusion:110@101': RundiffusionJuggernautLightningFluxResult
  'rundiffusion:120@100': RundiffusionJuggernautBaseFluxResult
  'rundiffusion:130@100': RundiffusionJuggernautProFluxResult
  'rundiffusion:200@100': RundiffusionJuggernautZResult
  'rundiffusion:300@100': RundiffusionJuggernautZFastResult
  'runware:100@1': BflFlux1SchnellResult
  'runware:101@1': BflFlux1DevResult
  'runware:102@1': BflFlux1FillDevResult
  'runware:106@1': BflFlux1KontextDevResult
  'runware:107@1': KreaFlux1KreaDevResult
  'runware:108@1': AlibabaQwenImageResult
  'runware:108@20': AlibabaQwenImageEditResult
  'runware:108@22': AlibabaQwenImageEditPlusResult
  'runware:109@1': RembgV14Result
  'runware:111@1': Flux1DevSrpoResult
  'runware:112@1': BirefnetV1BaseResult
  'runware:112@10': BirefnetPortraitResult
  'runware:112@2': BirefnetV1BaseCodResult
  'runware:112@3': BirefnetDisResult
  'runware:112@5': BirefnetGeneralResult
  'runware:112@6': BirefnetGeneralResolution512x512Fp16Result
  'runware:112@7': BirefnetHrsodDhuResult
  'runware:112@8': BirefnetMassiveTrDis5kTrTesResult
  'runware:112@9': BirefnetMattingResult
  'runware:150@2': MetaLlava16Mistral7bResult
  'runware:151@1': OpenaiClipVitL14Result
  'runware:152@1': AlibabaQwen25Vl3bInstructResult
  'runware:152@2': AlibabaQwen25Vl7bInstructResult
  'runware:152@50': Qwen25Vl7bAgeDetectorResult
  'runware:153@1': VitAgeClassifierResult
  'runware:154@1': OpenAgeDetectionResult
  'runware:201@1': AlibabaWan25PreviewResult
  'runware:201@10': AlibabaWan25PreviewImageResult
  'runware:300@1': ObjectEraserResult
  'runware:35@1': Yolov8nFaceResult
  'runware:35@10': MediapipeEyesLipsMeshResult
  'runware:35@11': MediapipeNoseEyesMeshResult
  'runware:35@12': MediapipeNoseLipsMeshResult
  'runware:35@13': MediapipeNoseMeshResult
  'runware:35@14': MediapipeLipsMeshResult
  'runware:35@15': MediapipeEyesMeshResult
  'runware:35@2': Yolov8sFaceResult
  'runware:35@3': Yolov8nHandResult
  'runware:35@4': Yolov8nPersonSegResult
  'runware:35@5': Yolov8sPersonSegResult
  'runware:35@6': MediapipeFaceFullResult
  'runware:35@7': MediapipeFaceShortResult
  'runware:35@8': MediapipeFaceMeshResult
  'runware:35@9': MediapipeFaceMeshEyesOnlyResult
  'runware:400@1': BflFlux2DevResult
  'runware:400@2': BflFlux2Klein9bResult
  'runware:400@3': BflFlux2Klein9bBaseResult
  'runware:400@4': BflFlux2Klein4bResult
  'runware:400@5': BflFlux2Klein4bBaseResult
  'runware:400@6': BflFlux2Klein9bKvResult
  'runware:5@1': StabilityaiStableDiffusion3Result
  'runware:500@1': ClarityResult
  'runware:501@1': CcsrResult
  'runware:502@1': StableDiffusionLatentUpscalerResult
  'runware:503@1': SwinirResult
  'runware:504@1': RealEsrganResult
  'runware:97@1': HidreamI1FullResult
  'runware:97@2': HidreamI1DevResult
  'runware:97@3': HidreamI1FastResult
  'runware:ace-step@v1.5-base': AceStepV15BaseResult
  'runware:ace-step@v1.5-turbo': AceStepV15TurboResult
  'runware:ace-step@v1.5-xl-base': AceStepV15XlBaseResult
  'runware:ace-step@v1.5-xl-sft': AceStepV15XlSftResult
  'runware:ace-step@v1.5-xl-turbo': AceStepV15XlTurboResult
  'runware:controlnet-preprocess@canny': ControlnetPreprocessCannyResult
  'runware:controlnet-preprocess@depth': ControlnetPreprocessDepthResult
  'runware:controlnet-preprocess@lineart': ControlnetPreprocessLineartResult
  'runware:controlnet-preprocess@lineart-anime': ControlnetPreprocessLineartAnimeResult
  'runware:controlnet-preprocess@mlsd': ControlnetPreprocessMlsdResult
  'runware:controlnet-preprocess@normalbae': ControlnetPreprocessNormalbaeResult
  'runware:controlnet-preprocess@openpose': ControlnetPreprocessOpenposeResult
  'runware:controlnet-preprocess@scribble': ControlnetPreprocessScribbleResult
  'runware:controlnet-preprocess@seg': ControlnetPreprocessSegResult
  'runware:controlnet-preprocess@shuffle': ControlnetPreprocessShuffleResult
  'runware:controlnet-preprocess@softedge': ControlnetPreprocessSoftedgeResult
  'runware:controlnet-preprocess@tile': ControlnetPreprocessTileResult
  'runware:ffmpeg@0': FfmpegResult
  'runware:flux-1-dev@style-lora-training': RunwareFlux1DevStyleLoraTrainingResult
  'runware:flux-2-klein-4b@style-lora-training': RunwareFlux2Klein4bStyleLoraTrainingResult
  'runware:flux-2-klein-9b@style-lora-training': RunwareFlux2Klein9bStyleLoraTrainingResult
  'runware:kandinsky-5.0-image-lite@1': Kandinsky50ImageLiteResult
  'runware:llama-3.1-8b@prompt-enhancer': Llama318bPromptEnhancerResult
  'runware:qwen-image@style-lora-training': RunwareQwenImageStyleLoraTrainingResult
  'runware:twinflow-z-image-turbo@0': TwinflowZImageTurboResult
  'runware:z-image@0': AlibabaZImageResult
  'runware:z-image@style-lora-training': RunwareZImageStyleLoraTrainingResult
  'runware:z-image@turbo': AlibabaZImageTurboResult
  'runway:1@1': RunwayGen4TurboResult
  'runway:1@2': RunwayGen45Result
  'runway:4@1': RunwayGen4ImageResult
  'runway:4@2': RunwayGen4ImageTurboResult
  'runway:aleph@2.0': RunwayAleph20Result
  'skywork:skyreels@v4': SkyworkSkyreelsV4Result
  'sourceful:riverflow-2.0@fast': SourcefulRiverflow20FastResult
  'sourceful:riverflow-2.0@pro': SourcefulRiverflow20ProResult
  'sourceful:riverflow-2.5@fast': SourcefulRiverflow25FastResult
  'sourceful:riverflow-2.5@pro': SourcefulRiverflow25ProResult
  'sync:3@0': Sync3Result
  'sync:lipsync-2-pro@1': SyncLipsync2ProResult
  'sync:lipsync-2@1': SyncLipsync2Result
  'sync:react-1@1': SyncReact1Result
  'tencent:hunyuan-3d@3.1-pro': TencentHunyuan3d31ProResult
  'tencent:hunyuan-3d@3.1-rapid': TencentHunyuan3d31RapidResult
  'tencent:hunyuan-3d@3.6': TencentHunyuan3d36Result
  'tencent:hy-image@3.5': TencentHyImage35Result
  'topazlabs:aion@1': TopazlabsAion1Result
  'topazlabs:apollo-fast@2': TopazlabsApolloFast2Result
  'topazlabs:apollo@8': TopazlabsApollo8Result
  'topazlabs:chronos-fast@3': TopazlabsChronosFast3Result
  'topazlabs:chronos@2': TopazlabsChronos2Result
  'topazlabs:face-recovery@3': TopazlabsFaceRecovery3Result
  'topazlabs:hyperion-bit-depth@3': TopazlabsHyperionBitDepth3Result
  'topazlabs:hyperion-hdr@3': TopazlabsHyperionHdr3Result
  'topazlabs:proteus@4': TopazlabsProteus4Result
  'topazlabs:starlight-precise@2.5': TopazlabsStarlightPrecise25Result
  'topazlabs:starlight@2.7': TopazlabsStarlight27Result
  'topazlabs:wonder@3.5': TopazlabsWonder35Result
  'topazlabs:wonder@4': TopazlabsWonder4Result
  'tripo:p2@0': TripoP2Result
  'tripo:v3.1@0': TripoV31Result
  'tripo:v3.5@0': TripoV35Result
  'veed:fabric@1.0-hosted': VeedFabric10HostedResult
  'vidu:1@0': ViduQ1ClassicResult
  'vidu:1@1': ViduQ1Result
  'vidu:2@0': Vidu20Result
  'vidu:3@1': ViduQ2ProResult
  'vidu:3@2': ViduQ2TurboResult
  'vidu:4@1': ViduQ3Result
  'vidu:4@2': ViduQ3TurboResult
  'vidu:q1@image': ViduQ1ImageResult
  'vidu:q4@preview': ViduQ4PreviewResult
  'xai:grok-imagine@image': XaiGrokImagineImageResult
  'xai:grok-imagine@image-2.0': XaiGrokImagineImage20Result
  'xai:grok-imagine@video': XaiGrokImagineVideoResult
  'xai:grok-imagine@video-1.5': XaiGrokImagineVideo15Result
  'xai:grok-imagine@video-1.5-lite': XaiGrokImagineVideo15LiteResult
  'xai:grok@4.3': XaiGrok43Result
  'xai:tts@0': XaiTtsResult
  'zai:glm@5.1': ZaiGlm51Result
}

/** Result of one curated model: `ModelResult<'inworld:tts@2'>`. */
export type ModelResult<M extends ModelAIR> = ModelResultMap[M]
