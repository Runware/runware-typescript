/**
 * AUTO-GENERATED from schema-map@20261230160324 — do not edit manually.
 * Run: bun run scripts/generate-types.ts
 */

/**
 * exactly-illustrative architecture params.
 */
export type ExactlyIllustrativeParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Reference images for guiding generation. Each entry specifies an image, its purpose, and optional strength. */
  referenceImages?: ({
  /** Purpose of the reference image. */
  type: 'sketch' | 'reference'
  /** Influence strength of the reference image. Only available when type is `sketch`. */
  strength?: number
  /** Image input (UUID, URL, Data URI, or Base64). */
  image: string
})[]
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Global inference settings. */
  settings?: {
  /** Generation quality level. */
  quality?: 'low' | 'high'
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * flux-1-dev architecture params.
 */
export type Flux1DevParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Syntax used for prompt weighting. */
  promptWeighting?: 'sdEmbeds'
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DB Cache (CacheDiT) acceleration. Caches and reuses intermediate transformer block outputs to skip redundant computations. */
  dbCache?: boolean
  /** Controls the sensitivity threshold for DB Cache. Lower values reuse cached blocks more aggressively, higher values prioritize quality. */
  dbCacheThreshold?: number
  /** Controls how many steps to skip between cache refreshes. Higher values skip more steps for faster generation at the cost of quality. */
  dbCacheSkipInterval?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Configuration for identifying and applying ControlNet models. */
  controlNet?: ({
  /** ControlNet model identifier. */
  model: 'runware:25@1' | 'runware:26@1' | 'runware:27@1' | 'runware:28@1' | 'runware:29@1' | 'runware:30@1' | 'runware:31@1' | 'runware:98@1'
  /** Strength of the ControlNet influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the guide image. */
  weight?: number
  /** Reference image for ControlNet guidance (UUID, URL, Data URI, or Base64). */
  guideImage: string
  /** ControlNet guidance mode. */
  controlMode?: 'balanced' | 'controlnet' | 'prompt'
  /** Absolute step number to end ControlNet influence. Must be greater than `startStep` and less than or equal to `steps`. */
  endStep?: number
  /** Percentage of steps to end ControlNet influence. Must be greater than `startStepPercentage`. */
  endStepPercentage?: number
  /** Absolute step number to start ControlNet influence. Must be less than `endStep`. */
  startStep?: number
  /** Percentage of steps to start ControlNet influence. Must be less than `endStepPercentage`. */
  startStepPercentage?: number
})[]
  /** Configuration for IP-Adapter image-prompted generation. */
  ipAdapters?: ({
  /** IP-Adapter model identifier. */
  model: 'runware:56@1' | 'runware:56@2' | 'runware:56@3' | 'runware:56@4'
  /** Strength of the IP-Adapter influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the reference. */
  weight?: number
  /** Images to guide the IP-Adapter (UUID, URL, Data URI, or Base64). */
  guideImages: string[]
})[]
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** LayerDiffuse for transparent image generation. */
  layerDiffuse?: boolean
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  /** Two-stage generation for improved resolution. Can be enabled with `true` for default settings, or configured as an object for fine-grained control. */
  hiresFix?: true | {
  /** Upscaling model for hires fix. */
  model: 'runware:realesrgan@anime-6b' | 'runware:esrgan@animesharp' | 'runware:esrgan@ultrasharp' | 'runware:504@1'
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Factor by which to upscale the generated image. A value of 2 doubles width and height. */
  upscaleFactor?: 4
}
  /** Identity customization for character consistency. */
  pulid?: {
  /** Absolute step number to start identity influence. Must be less than `steps`. */
  CFGstartStep?: number
  /** Percentage of steps to start identity influence. */
  CFGstartStepPercentage?: number
  /** Identity preservation strength. Higher values create closer resemblance to the reference face. */
  idWeight?: number
  /** Reference images for identity customization (UUID, URL, Data URI, or Base64). */
  images: string[]
  /** Guidance scale for identity embedding. */
  trueCFGScale?: number
}
  /** True Classifier-Free Guidance scale. Higher values increase prompt adherence at the cost of quality. */
  trueCFGScale?: number
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  [key: string]: unknown
}

/**
 * flux-1-kontext-dev architecture params.
 */
export type Flux1KontextDevParams = {
  /** Input assets for the task. */
  inputs?: {
  /** List of reference images (UUID, URL, Data URI, or Base64). */
  referenceImages?: string[]
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width?: number
  /** Height of the generated media in pixels. */
  height?: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** First Block Cache (FBCache) acceleration. Reuses feature block computations across steps. */
  fbCache?: boolean
  /** Controls the sensitivity threshold for determining when to reuse cached computations. Lower values reuse more aggressively. */
  fbCacheThreshold?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DB Cache (CacheDiT) acceleration. Caches and reuses intermediate transformer block outputs to skip redundant computations. */
  dbCache?: boolean
  /** Controls the sensitivity threshold for DB Cache. Lower values reuse cached blocks more aggressively, higher values prioritize quality. */
  dbCacheThreshold?: number
  /** Controls how many steps to skip between cache refreshes. Higher values skip more steps for faster generation at the cost of quality. */
  dbCacheSkipInterval?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** True Classifier-Free Guidance scale. Higher values increase prompt adherence at the cost of quality. */
  trueCFGScale?: number
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * flux-1-schnell architecture params.
 */
export type Flux1SchnellParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Syntax used for prompt weighting. */
  promptWeighting?: 'sdEmbeds'
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** First Block Cache (FBCache) acceleration. Reuses feature block computations across steps. */
  fbCache?: boolean
  /** Controls the sensitivity threshold for determining when to reuse cached computations. Lower values reuse more aggressively. */
  fbCacheThreshold?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DB Cache (CacheDiT) acceleration. Caches and reuses intermediate transformer block outputs to skip redundant computations. */
  dbCache?: boolean
  /** Controls the sensitivity threshold for DB Cache. Lower values reuse cached blocks more aggressively, higher values prioritize quality. */
  dbCacheThreshold?: number
  /** Controls how many steps to skip between cache refreshes. Higher values skip more steps for faster generation at the cost of quality. */
  dbCacheSkipInterval?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Two-stage generation for improved resolution. Can be enabled with `true` for default settings, or configured as an object for fine-grained control. */
  hiresFix?: true | {
  /** Upscaling model for hires fix. */
  model: 'runware:realesrgan@anime-6b' | 'runware:esrgan@animesharp' | 'runware:esrgan@ultrasharp' | 'runware:504@1'
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Factor by which to upscale the generated image. A value of 2 doubles width and height. */
  upscaleFactor?: 4
}
  /** True Classifier-Free Guidance scale. Higher values increase prompt adherence at the cost of quality. */
  trueCFGScale?: number
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * illustrious architecture params.
 */
export type IllustriousParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Number of layers to skip in the CLIP model. */
  clipSkip?: number
  /** VAE model identifier. Overrides the default VAE included with the base model. */
  vae?: string
  /** Syntax used for prompt weighting. */
  promptWeighting?: 'compel' | 'sdEmbeds'
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DeepCache acceleration. Skips transformer computations in certain steps to speed up generation. */
  deepCache?: boolean
  /** Interval for DeepCache acceleration. A value of 2 skips every other step, 3 skips two out of three, etc. */
  deepCacheInterval?: number
  /** Branch ID for DeepCache acceleration. Determines which U-Net layers are skipped. */
  deepCacheBranchId?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Configuration for identifying and applying ControlNet models. */
  controlNet?: ({
  /** ControlNet model identifier. */
  model: 'runware:20@1' | 'runware:3@1'
  /** Strength of the ControlNet influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the guide image. */
  weight?: number
  /** Reference image for ControlNet guidance (UUID, URL, Data URI, or Base64). */
  guideImage: string
  /** ControlNet guidance mode. */
  controlMode?: 'balanced' | 'controlnet' | 'prompt'
  /** Absolute step number to end ControlNet influence. Must be greater than `startStep` and less than or equal to `steps`. */
  endStep?: number
  /** Percentage of steps to end ControlNet influence. Must be greater than `startStepPercentage`. */
  endStepPercentage?: number
  /** Absolute step number to start ControlNet influence. Must be less than `endStep`. */
  startStep?: number
  /** Percentage of steps to start ControlNet influence. Must be less than `endStepPercentage`. */
  startStepPercentage?: number
})[]
  /** Configuration for IP-Adapter image-prompted generation. */
  ipAdapters?: ({
  /** IP-Adapter model identifier. */
  model: 'runware:55@1' | 'runware:55@2' | 'runware:55@3' | 'runware:55@4'
  /** Strength of the IP-Adapter influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the reference. */
  weight?: number
  /** Images to guide the IP-Adapter (UUID, URL, Data URI, or Base64). */
  guideImages: string[]
  /** Shapes how influence evolves during generation. */
  weightType?: 'normal' | 'ease_in' | 'ease_out' | 'ease_in_out' | 'weak_input' | 'weak_output' | 'weak_middle' | 'strong_middle' | 'style_transfer' | 'composition' | 'strong_style_transfer' | 'style_and_composition' | 'strong_style_and_composition'
  /** Controls composition/layout influence specifically. */
  weightComposition?: number
  /** Determines which embedding components are used and their strength. */
  embedScaling?: 'only_v' | 'kv' | 'kv_penalty_c' | 'k_mean_v_penalty_c'
  /** Controls how multiple reference images are combined. */
  combineMethod?: 'concat' | 'add' | 'subtract' | 'average' | 'norm_average'
})[]
  /** Configuration for running a refiner model on top of the base model output. */
  refiner?: {
  /** Refiner model identifier. */
  model: 'runware:101055@128080'
  /** Absolute step number to switch from the base model to the refiner. */
  startStep?: number
  /** Percentage of total steps at which to switch from the base model to the refiner. */
  startStepPercentage?: number
}
  /** Configuration for textual inversion embeddings. */
  embeddings?: {
  /** Textual Inversion (Embedding) model identifier. */
  model: string
  /** Strength of the embedding influence. */
  weight?: number
}[]
  /** Two-stage generation for improved resolution. Can be enabled with `true` for default settings, or configured as an object for fine-grained control. */
  hiresFix?: true | {
  /** Upscaling model for hires fix. */
  model: 'runware:realesrgan@anime-6b' | 'runware:esrgan@animesharp' | 'runware:esrgan@ultrasharp' | 'runware:504@1'
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Factor by which to upscale the generated image. A value of 2 doubles width and height. */
  upscaleFactor?: 4
}
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * noobai architecture params.
 */
export type NoobaiParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Number of layers to skip in the CLIP model. */
  clipSkip?: number
  /** VAE model identifier. Overrides the default VAE included with the base model. */
  vae?: string
  /** Syntax used for prompt weighting. */
  promptWeighting?: 'compel' | 'sdEmbeds'
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DeepCache acceleration. Skips transformer computations in certain steps to speed up generation. */
  deepCache?: boolean
  /** Interval for DeepCache acceleration. A value of 2 skips every other step, 3 skips two out of three, etc. */
  deepCacheInterval?: number
  /** Branch ID for DeepCache acceleration. Determines which U-Net layers are skipped. */
  deepCacheBranchId?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Configuration for identifying and applying ControlNet models. */
  controlNet?: ({
  /** ControlNet model identifier. */
  model: 'runware:20@1' | 'runware:3@1'
  /** Strength of the ControlNet influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the guide image. */
  weight?: number
  /** Reference image for ControlNet guidance (UUID, URL, Data URI, or Base64). */
  guideImage: string
  /** ControlNet guidance mode. */
  controlMode?: 'balanced' | 'controlnet' | 'prompt'
  /** Absolute step number to end ControlNet influence. Must be greater than `startStep` and less than or equal to `steps`. */
  endStep?: number
  /** Percentage of steps to end ControlNet influence. Must be greater than `startStepPercentage`. */
  endStepPercentage?: number
  /** Absolute step number to start ControlNet influence. Must be less than `endStep`. */
  startStep?: number
  /** Percentage of steps to start ControlNet influence. Must be less than `endStepPercentage`. */
  startStepPercentage?: number
})[]
  /** Configuration for IP-Adapter image-prompted generation. */
  ipAdapters?: ({
  /** IP-Adapter model identifier. */
  model: 'runware:55@1' | 'runware:55@2' | 'runware:55@3' | 'runware:55@4'
  /** Strength of the IP-Adapter influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the reference. */
  weight?: number
  /** Images to guide the IP-Adapter (UUID, URL, Data URI, or Base64). */
  guideImages: string[]
  /** Shapes how influence evolves during generation. */
  weightType?: 'normal' | 'ease_in' | 'ease_out' | 'ease_in_out' | 'weak_input' | 'weak_output' | 'weak_middle' | 'strong_middle' | 'style_transfer' | 'composition' | 'strong_style_transfer' | 'style_and_composition' | 'strong_style_and_composition'
  /** Controls composition/layout influence specifically. */
  weightComposition?: number
  /** Determines which embedding components are used and their strength. */
  embedScaling?: 'only_v' | 'kv' | 'kv_penalty_c' | 'k_mean_v_penalty_c'
  /** Controls how multiple reference images are combined. */
  combineMethod?: 'concat' | 'add' | 'subtract' | 'average' | 'norm_average'
})[]
  /** Configuration for running a refiner model on top of the base model output. */
  refiner?: {
  /** Refiner model identifier. */
  model: 'runware:101055@128080'
  /** Absolute step number to switch from the base model to the refiner. */
  startStep?: number
  /** Percentage of total steps at which to switch from the base model to the refiner. */
  startStepPercentage?: number
}
  /** Configuration for textual inversion embeddings. */
  embeddings?: {
  /** Textual Inversion (Embedding) model identifier. */
  model: string
  /** Strength of the embedding influence. */
  weight?: number
}[]
  /** Two-stage generation for improved resolution. Can be enabled with `true` for default settings, or configured as an object for fine-grained control. */
  hiresFix?: true | {
  /** Upscaling model for hires fix. */
  model: 'runware:realesrgan@anime-6b' | 'runware:esrgan@animesharp' | 'runware:esrgan@ultrasharp' | 'runware:504@1'
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Factor by which to upscale the generated image. A value of 2 doubles width and height. */
  upscaleFactor?: 4
}
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * pony architecture params.
 */
export type PonyParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Number of layers to skip in the CLIP model. */
  clipSkip?: number
  /** VAE model identifier. Overrides the default VAE included with the base model. */
  vae?: string
  /** Syntax used for prompt weighting. */
  promptWeighting?: 'compel' | 'sdEmbeds'
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DeepCache acceleration. Skips transformer computations in certain steps to speed up generation. */
  deepCache?: boolean
  /** Interval for DeepCache acceleration. A value of 2 skips every other step, 3 skips two out of three, etc. */
  deepCacheInterval?: number
  /** Branch ID for DeepCache acceleration. Determines which U-Net layers are skipped. */
  deepCacheBranchId?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Configuration for identifying and applying ControlNet models. */
  controlNet?: ({
  /** ControlNet model identifier. */
  model: 'runware:20@1' | 'runware:3@1'
  /** Strength of the ControlNet influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the guide image. */
  weight?: number
  /** Reference image for ControlNet guidance (UUID, URL, Data URI, or Base64). */
  guideImage: string
  /** ControlNet guidance mode. */
  controlMode?: 'balanced' | 'controlnet' | 'prompt'
  /** Absolute step number to end ControlNet influence. Must be greater than `startStep` and less than or equal to `steps`. */
  endStep?: number
  /** Percentage of steps to end ControlNet influence. Must be greater than `startStepPercentage`. */
  endStepPercentage?: number
  /** Absolute step number to start ControlNet influence. Must be less than `endStep`. */
  startStep?: number
  /** Percentage of steps to start ControlNet influence. Must be less than `endStepPercentage`. */
  startStepPercentage?: number
})[]
  /** Configuration for IP-Adapter image-prompted generation. */
  ipAdapters?: ({
  /** IP-Adapter model identifier. */
  model: 'runware:55@1' | 'runware:55@2' | 'runware:55@3' | 'runware:55@4'
  /** Strength of the IP-Adapter influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the reference. */
  weight?: number
  /** Images to guide the IP-Adapter (UUID, URL, Data URI, or Base64). */
  guideImages: string[]
  /** Shapes how influence evolves during generation. */
  weightType?: 'normal' | 'ease_in' | 'ease_out' | 'ease_in_out' | 'weak_input' | 'weak_output' | 'weak_middle' | 'strong_middle' | 'style_transfer' | 'composition' | 'strong_style_transfer' | 'style_and_composition' | 'strong_style_and_composition'
  /** Controls composition/layout influence specifically. */
  weightComposition?: number
  /** Determines which embedding components are used and their strength. */
  embedScaling?: 'only_v' | 'kv' | 'kv_penalty_c' | 'k_mean_v_penalty_c'
  /** Controls how multiple reference images are combined. */
  combineMethod?: 'concat' | 'add' | 'subtract' | 'average' | 'norm_average'
})[]
  /** Configuration for running a refiner model on top of the base model output. */
  refiner?: {
  /** Refiner model identifier. */
  model: 'runware:101055@128080'
  /** Absolute step number to switch from the base model to the refiner. */
  startStep?: number
  /** Percentage of total steps at which to switch from the base model to the refiner. */
  startStepPercentage?: number
}
  /** Configuration for textual inversion embeddings. */
  embeddings?: {
  /** Textual Inversion (Embedding) model identifier. */
  model: string
  /** Strength of the embedding influence. */
  weight?: number
}[]
  /** Two-stage generation for improved resolution. Can be enabled with `true` for default settings, or configured as an object for fine-grained control. */
  hiresFix?: true | {
  /** Upscaling model for hires fix. */
  model: 'runware:realesrgan@anime-6b' | 'runware:esrgan@animesharp' | 'runware:esrgan@ultrasharp' | 'runware:504@1'
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Factor by which to upscale the generated image. A value of 2 doubles width and height. */
  upscaleFactor?: 4
}
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * sd-1-5 architecture params.
 */
export type Sd15Params = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Number of layers to skip in the CLIP model. */
  clipSkip?: number
  /** VAE model identifier. Overrides the default VAE included with the base model. */
  vae?: string
  /** Syntax used for prompt weighting. */
  promptWeighting?: 'compel' | 'sdEmbeds'
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DeepCache acceleration. Skips transformer computations in certain steps to speed up generation. */
  deepCache?: boolean
  /** Interval for DeepCache acceleration. A value of 2 skips every other step, 3 skips two out of three, etc. */
  deepCacheInterval?: number
  /** Branch ID for DeepCache acceleration. Determines which U-Net layers are skipped. */
  deepCacheBranchId?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Configuration for identifying and applying ControlNet models. */
  controlNet?: ({
  /** ControlNet model identifier. */
  model: 'runware:11@1' | 'runware:12@1' | 'runware:13@1' | 'runware:142@0' | 'runware:17@1' | 'runware:6@1' | 'runware:6@2'
  /** Strength of the ControlNet influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the guide image. */
  weight?: number
  /** Reference image for ControlNet guidance (UUID, URL, Data URI, or Base64). */
  guideImage: string
  /** ControlNet guidance mode. */
  controlMode?: 'balanced' | 'controlnet' | 'prompt'
  /** Absolute step number to end ControlNet influence. Must be greater than `startStep` and less than or equal to `steps`. */
  endStep?: number
  /** Percentage of steps to end ControlNet influence. Must be greater than `startStepPercentage`. */
  endStepPercentage?: number
  /** Absolute step number to start ControlNet influence. Must be less than `endStep`. */
  startStep?: number
  /** Percentage of steps to start ControlNet influence. Must be less than `endStepPercentage`. */
  startStepPercentage?: number
})[]
  /** Configuration for IP-Adapter image-prompted generation. */
  ipAdapters?: ({
  /** IP-Adapter model identifier. */
  model: 'runware:55@10' | 'runware:55@5' | 'runware:55@6' | 'runware:55@7' | 'runware:55@8' | 'runware:55@9'
  /** Strength of the IP-Adapter influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the reference. */
  weight?: number
  /** Images to guide the IP-Adapter (UUID, URL, Data URI, or Base64). */
  guideImages: string[]
  /** Shapes how influence evolves during generation. */
  weightType?: 'normal' | 'ease_in' | 'ease_out' | 'ease_in_out' | 'weak_input' | 'weak_output' | 'weak_middle' | 'strong_middle' | 'style_transfer' | 'composition' | 'strong_style_transfer' | 'style_and_composition' | 'strong_style_and_composition'
  /** Controls composition/layout influence specifically. */
  weightComposition?: number
  /** Determines which embedding components are used and their strength. */
  embedScaling?: 'only_v' | 'kv' | 'kv_penalty_c' | 'k_mean_v_penalty_c'
  /** Controls how multiple reference images are combined. */
  combineMethod?: 'concat' | 'add' | 'subtract' | 'average' | 'norm_average'
})[]
  /** Configuration for textual inversion embeddings. */
  embeddings?: {
  /** Textual Inversion (Embedding) model identifier. */
  model: string
  /** Strength of the embedding influence. */
  weight?: number
}[]
  /** Two-stage generation for improved resolution. Can be enabled with `true` for default settings, or configured as an object for fine-grained control. */
  hiresFix?: true | {
  /** Upscaling model for hires fix. */
  model: 'runware:realesrgan@anime-6b' | 'runware:esrgan@animesharp' | 'runware:esrgan@ultrasharp' | 'runware:504@1'
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Factor by which to upscale the generated image. A value of 2 doubles width and height. */
  upscaleFactor?: 4
}
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * sdxl architecture params.
 */
export type SdxlParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Number of layers to skip in the CLIP model. */
  clipSkip?: number
  /** VAE model identifier. Overrides the default VAE included with the base model. */
  vae?: string
  /** Syntax used for prompt weighting. */
  promptWeighting?: 'compel' | 'sdEmbeds'
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DeepCache acceleration. Skips transformer computations in certain steps to speed up generation. */
  deepCache?: boolean
  /** Interval for DeepCache acceleration. A value of 2 skips every other step, 3 skips two out of three, etc. */
  deepCacheInterval?: number
  /** Branch ID for DeepCache acceleration. Determines which U-Net layers are skipped. */
  deepCacheBranchId?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Configuration for identifying and applying ControlNet models. */
  controlNet?: ({
  /** ControlNet model identifier. */
  model: 'runware:20@1' | 'runware:3@1'
  /** Strength of the ControlNet influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the guide image. */
  weight?: number
  /** Reference image for ControlNet guidance (UUID, URL, Data URI, or Base64). */
  guideImage: string
  /** ControlNet guidance mode. */
  controlMode?: 'balanced' | 'controlnet' | 'prompt'
  /** Absolute step number to end ControlNet influence. Must be greater than `startStep` and less than or equal to `steps`. */
  endStep?: number
  /** Percentage of steps to end ControlNet influence. Must be greater than `startStepPercentage`. */
  endStepPercentage?: number
  /** Absolute step number to start ControlNet influence. Must be less than `endStep`. */
  startStep?: number
  /** Percentage of steps to start ControlNet influence. Must be less than `endStepPercentage`. */
  startStepPercentage?: number
})[]
  /** Configuration for IP-Adapter image-prompted generation. */
  ipAdapters?: ({
  /** IP-Adapter model identifier. */
  model: 'runware:55@1' | 'runware:55@2' | 'runware:55@3' | 'runware:55@4'
  /** Strength of the IP-Adapter influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the reference. */
  weight?: number
  /** Images to guide the IP-Adapter (UUID, URL, Data URI, or Base64). */
  guideImages: string[]
  /** Shapes how influence evolves during generation. */
  weightType?: 'normal' | 'ease_in' | 'ease_out' | 'ease_in_out' | 'weak_input' | 'weak_output' | 'weak_middle' | 'strong_middle' | 'style_transfer' | 'composition' | 'strong_style_transfer' | 'style_and_composition' | 'strong_style_and_composition'
  /** Controls composition/layout influence specifically. */
  weightComposition?: number
  /** Determines which embedding components are used and their strength. */
  embedScaling?: 'only_v' | 'kv' | 'kv_penalty_c' | 'k_mean_v_penalty_c'
  /** Controls how multiple reference images are combined. */
  combineMethod?: 'concat' | 'add' | 'subtract' | 'average' | 'norm_average'
})[]
  /** Configuration for running a refiner model on top of the base model output. */
  refiner?: {
  /** Refiner model identifier. */
  model: 'runware:101055@128080'
  /** Absolute step number to switch from the base model to the refiner. */
  startStep?: number
  /** Percentage of total steps at which to switch from the base model to the refiner. */
  startStepPercentage?: number
}
  /** Configuration for textual inversion embeddings. */
  embeddings?: {
  /** Textual Inversion (Embedding) model identifier. */
  model: string
  /** Strength of the embedding influence. */
  weight?: number
}[]
  /** Two-stage generation for improved resolution. Can be enabled with `true` for default settings, or configured as an object for fine-grained control. */
  hiresFix?: true | {
  /** Upscaling model for hires fix. */
  model: 'runware:realesrgan@anime-6b' | 'runware:esrgan@animesharp' | 'runware:esrgan@ultrasharp' | 'runware:504@1'
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Factor by which to upscale the generated image. A value of 2 doubles width and height. */
  upscaleFactor?: 4
}
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * sdxl-lightning architecture params.
 */
export type SdxlLightningParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Number of layers to skip in the CLIP model. */
  clipSkip?: number
  /** VAE model identifier. Overrides the default VAE included with the base model. */
  vae?: string
  /** Syntax used for prompt weighting. */
  promptWeighting?: 'compel' | 'sdEmbeds'
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DeepCache acceleration. Skips transformer computations in certain steps to speed up generation. */
  deepCache?: boolean
  /** Interval for DeepCache acceleration. A value of 2 skips every other step, 3 skips two out of three, etc. */
  deepCacheInterval?: number
  /** Branch ID for DeepCache acceleration. Determines which U-Net layers are skipped. */
  deepCacheBranchId?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Configuration for identifying and applying ControlNet models. */
  controlNet?: ({
  /** ControlNet model identifier. */
  model: 'runware:20@1' | 'runware:3@1'
  /** Strength of the ControlNet influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the guide image. */
  weight?: number
  /** Reference image for ControlNet guidance (UUID, URL, Data URI, or Base64). */
  guideImage: string
  /** ControlNet guidance mode. */
  controlMode?: 'balanced' | 'controlnet' | 'prompt'
  /** Absolute step number to end ControlNet influence. Must be greater than `startStep` and less than or equal to `steps`. */
  endStep?: number
  /** Percentage of steps to end ControlNet influence. Must be greater than `startStepPercentage`. */
  endStepPercentage?: number
  /** Absolute step number to start ControlNet influence. Must be less than `endStep`. */
  startStep?: number
  /** Percentage of steps to start ControlNet influence. Must be less than `endStepPercentage`. */
  startStepPercentage?: number
})[]
  /** Configuration for IP-Adapter image-prompted generation. */
  ipAdapters?: ({
  /** IP-Adapter model identifier. */
  model: 'runware:55@1' | 'runware:55@2' | 'runware:55@3' | 'runware:55@4'
  /** Strength of the IP-Adapter influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the reference. */
  weight?: number
  /** Images to guide the IP-Adapter (UUID, URL, Data URI, or Base64). */
  guideImages: string[]
  /** Shapes how influence evolves during generation. */
  weightType?: 'normal' | 'ease_in' | 'ease_out' | 'ease_in_out' | 'weak_input' | 'weak_output' | 'weak_middle' | 'strong_middle' | 'style_transfer' | 'composition' | 'strong_style_transfer' | 'style_and_composition' | 'strong_style_and_composition'
  /** Controls composition/layout influence specifically. */
  weightComposition?: number
  /** Determines which embedding components are used and their strength. */
  embedScaling?: 'only_v' | 'kv' | 'kv_penalty_c' | 'k_mean_v_penalty_c'
  /** Controls how multiple reference images are combined. */
  combineMethod?: 'concat' | 'add' | 'subtract' | 'average' | 'norm_average'
})[]
  /** Configuration for running a refiner model on top of the base model output. */
  refiner?: {
  /** Refiner model identifier. */
  model: 'runware:101055@128080'
  /** Absolute step number to switch from the base model to the refiner. */
  startStep?: number
  /** Percentage of total steps at which to switch from the base model to the refiner. */
  startStepPercentage?: number
}
  /** Configuration for textual inversion embeddings. */
  embeddings?: {
  /** Textual Inversion (Embedding) model identifier. */
  model: string
  /** Strength of the embedding influence. */
  weight?: number
}[]
  /** Two-stage generation for improved resolution. Can be enabled with `true` for default settings, or configured as an object for fine-grained control. */
  hiresFix?: true | {
  /** Upscaling model for hires fix. */
  model: 'runware:realesrgan@anime-6b' | 'runware:esrgan@animesharp' | 'runware:esrgan@ultrasharp' | 'runware:504@1'
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Factor by which to upscale the generated image. A value of 2 doubles width and height. */
  upscaleFactor?: 4
}
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * sdxl-turbo architecture params.
 */
export type SdxlTurboParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Number of layers to skip in the CLIP model. */
  clipSkip?: number
  /** VAE model identifier. Overrides the default VAE included with the base model. */
  vae?: string
  /** Syntax used for prompt weighting. */
  promptWeighting?: 'compel' | 'sdEmbeds'
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DeepCache acceleration. Skips transformer computations in certain steps to speed up generation. */
  deepCache?: boolean
  /** Interval for DeepCache acceleration. A value of 2 skips every other step, 3 skips two out of three, etc. */
  deepCacheInterval?: number
  /** Branch ID for DeepCache acceleration. Determines which U-Net layers are skipped. */
  deepCacheBranchId?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Configuration for identifying and applying ControlNet models. */
  controlNet?: ({
  /** ControlNet model identifier. */
  model: 'runware:20@1' | 'runware:3@1'
  /** Strength of the ControlNet influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the guide image. */
  weight?: number
  /** Reference image for ControlNet guidance (UUID, URL, Data URI, or Base64). */
  guideImage: string
  /** ControlNet guidance mode. */
  controlMode?: 'balanced' | 'controlnet' | 'prompt'
  /** Absolute step number to end ControlNet influence. Must be greater than `startStep` and less than or equal to `steps`. */
  endStep?: number
  /** Percentage of steps to end ControlNet influence. Must be greater than `startStepPercentage`. */
  endStepPercentage?: number
  /** Absolute step number to start ControlNet influence. Must be less than `endStep`. */
  startStep?: number
  /** Percentage of steps to start ControlNet influence. Must be less than `endStepPercentage`. */
  startStepPercentage?: number
})[]
  /** Configuration for IP-Adapter image-prompted generation. */
  ipAdapters?: ({
  /** IP-Adapter model identifier. */
  model: 'runware:55@1' | 'runware:55@2' | 'runware:55@3' | 'runware:55@4'
  /** Strength of the IP-Adapter influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the reference. */
  weight?: number
  /** Images to guide the IP-Adapter (UUID, URL, Data URI, or Base64). */
  guideImages: string[]
  /** Shapes how influence evolves during generation. */
  weightType?: 'normal' | 'ease_in' | 'ease_out' | 'ease_in_out' | 'weak_input' | 'weak_output' | 'weak_middle' | 'strong_middle' | 'style_transfer' | 'composition' | 'strong_style_transfer' | 'style_and_composition' | 'strong_style_and_composition'
  /** Controls composition/layout influence specifically. */
  weightComposition?: number
  /** Determines which embedding components are used and their strength. */
  embedScaling?: 'only_v' | 'kv' | 'kv_penalty_c' | 'k_mean_v_penalty_c'
  /** Controls how multiple reference images are combined. */
  combineMethod?: 'concat' | 'add' | 'subtract' | 'average' | 'norm_average'
})[]
  /** Configuration for running a refiner model on top of the base model output. */
  refiner?: {
  /** Refiner model identifier. */
  model: 'runware:101055@128080'
  /** Absolute step number to switch from the base model to the refiner. */
  startStep?: number
  /** Percentage of total steps at which to switch from the base model to the refiner. */
  startStepPercentage?: number
}
  /** Configuration for textual inversion embeddings. */
  embeddings?: {
  /** Textual Inversion (Embedding) model identifier. */
  model: string
  /** Strength of the embedding influence. */
  weight?: number
}[]
  /** Two-stage generation for improved resolution. Can be enabled with `true` for default settings, or configured as an object for fine-grained control. */
  hiresFix?: true | {
  /** Upscaling model for hires fix. */
  model: 'runware:realesrgan@anime-6b' | 'runware:esrgan@animesharp' | 'runware:esrgan@ultrasharp' | 'runware:504@1'
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Factor by which to upscale the generated image. A value of 2 doubles width and height. */
  upscaleFactor?: 4
}
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * z-image architecture params.
 */
export type ZImageParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** First Block Cache (FBCache) acceleration. Reuses feature block computations across steps. */
  fbCache?: boolean
  /** Controls the sensitivity threshold for determining when to reuse cached computations. Lower values reuse more aggressively. */
  fbCacheThreshold?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DB Cache (CacheDiT) acceleration. Caches and reuses intermediate transformer block outputs to skip redundant computations. */
  dbCache?: boolean
  /** Controls the sensitivity threshold for DB Cache. Lower values reuse cached blocks more aggressively, higher values prioritize quality. */
  dbCacheThreshold?: number
  /** Controls how many steps to skip between cache refreshes. Higher values skip more steps for faster generation at the cost of quality. */
  dbCacheSkipInterval?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * z-image-turbo architecture params.
 */
export type ZImageTurboParams = {
  /** Input assets for the task. */
  inputs?: {
  /** Image used as a starting point for the generation (UUID, URL, Data URI, or Base64). */
  seedImage?: string
  /** Image used to specify which areas of the input image should be edited (UUID, URL, Data URI, or Base64). White marks the area to edit, black is preserved. */
  maskImage?: string
}
  /** Text prompt describing elements to include in the generated output. */
  positivePrompt: string
  /** Prompt to guide what to exclude from generation. Ignored when guidance is disabled (CFGScale ≤ 1). */
  negativePrompt?: string
  /** Width of the generated media in pixels. */
  width: number
  /** Height of the generated media in pixels. */
  height: number
  /** Random seed for reproducible generation. When not provided, a random seed is generated. */
  seed?: number
  /** Total number of denoising steps. Higher values generally produce more detailed results but take longer. */
  steps?: number
  /** Scheduler to use for the diffusion process. */
  scheduler?: 'DDIM' | 'DDIMScheduler' | 'DDPMScheduler' | 'DEISMultistepScheduler' | 'Default' | 'DPM++' | 'DPM++ 2M' | 'DPM++ 2M Beta' | 'DPM++ 2M Exponential' | 'DPM++ 2M Karras' | 'DPM++ 2M SDE' | 'DPM++ 2M SDE Beta' | 'DPM++ 2M SDE Exponential' | 'DPM++ 2M SDE Karras' | 'DPM++ 2M SDE Uniform' | 'DPM++ 2M Uniform' | 'DPM++ 3M' | 'DPM++ 3M Beta' | 'DPM++ 3M Exponential' | 'DPM++ 3M Karras' | 'DPM++ 3M SDE Uniform' | 'DPM++ 3M Uniform' | 'DPM++ Beta' | 'DPM++ Exponential' | 'DPM++ Karras' | 'DPM++ SDE' | 'DPM++ SDE Beta' | 'DPM++ SDE Exponential' | 'DPM++ SDE Karras' | 'DPM++ Uniform' | 'DPM++ Uniform Beta' | 'DPM++ Uniform Exponential' | 'DPM++ Uniform Karras' | 'DPMSolverMultistepInverse' | 'DPMSolverMultistepScheduler' | 'DPMSolverSinglestepScheduler' | 'EDMDPMSolverMultistepScheduler' | 'EDMEulerScheduler' | 'Euler' | 'Euler a' | 'Euler Beta' | 'Euler Exponential' | 'Euler Karras' | 'EulerAncestralDiscreteScheduler' | 'EulerDiscreteScheduler' | 'FlowMatchEulerDiscreteScheduler' | 'Heun' | 'HeunDiscreteScheduler' | 'Heun Karras' | 'IPNDMScheduler' | 'IPNDM Uniform' | 'IPNDM Uniform Beta' | 'IPNDM Uniform Exponential' | 'IPNDM Uniform Karras' | 'KDPM2AncestralDiscreteScheduler' | 'KDPM2DiscreteScheduler' | 'LCM' | 'LCMScheduler' | 'LMS' | 'LMSDiscreteScheduler' | 'LMS Karras' | 'PNDMScheduler' | 'TCDScheduler' | 'UniPC' | 'UniPC 2M' | 'UniPC 2M Karras' | 'UniPC 2M Uniform' | 'UniPC 3M' | 'UniPC 3M Karras' | 'UniPC 3M Uniform' | 'UniPC Karras' | 'UniPC Uniform' | 'UniPC Uniform Beta' | 'UniPC Uniform Exponential' | 'UniPC Uniform Karras'
  /** Guidance scale representing how closely the output will resemble the prompt. Higher values produce results more aligned with the prompt. */
  CFGScale?: number
  /** Strength of the transformation. Lower values result in more influence from the original input. */
  strength?: number
  /** Extra context pixels around the masked region during inpainting. The model zooms into the masked area with these additional pixels for better integration. */
  maskMargin?: number
  /** Advanced caching mechanisms to speed up generation. */
  acceleratorOptions?: {
  /** Absolute step number to end caching. Must be greater than `cacheStartStep` and less than or equal to `steps`. */
  cacheEndStep?: number
  /** Percentage of steps to end caching. Alternative to `cacheEndStep`. Must be greater than `cacheStartStepPercentage`. */
  cacheEndStepPercentage?: number
  /** Limits the maximum number of consecutive steps that can use cached computations before forcing a fresh computation. */
  cacheMaxConsecutiveSteps?: number
  /** Absolute step number to start caching. Must be less than `cacheEndStep`. */
  cacheStartStep?: number
  /** Percentage of steps to start caching. Alternative to `cacheStartStep`. Must be less than `cacheEndStepPercentage`. */
  cacheStartStepPercentage?: number
  /** First Block Cache (FBCache) acceleration. Reuses feature block computations across steps. */
  fbCache?: boolean
  /** Controls the sensitivity threshold for determining when to reuse cached computations. Lower values reuse more aggressively. */
  fbCacheThreshold?: number
  /** TeaCache acceleration for transformer-based models. Estimates step differences to skip redundant computations. */
  teaCache?: boolean
  /** Controls the aggressiveness of the TeaCache feature. Lower values prioritize quality, higher values prioritize speed. */
  teaCacheDistance?: number
  /** DB Cache (CacheDiT) acceleration. Caches and reuses intermediate transformer block outputs to skip redundant computations. */
  dbCache?: boolean
  /** Controls the sensitivity threshold for DB Cache. Lower values reuse cached blocks more aggressively, higher values prioritize quality. */
  dbCacheThreshold?: number
  /** Controls how many steps to skip between cache refreshes. Higher values skip more steps for faster generation at the cost of quality. */
  dbCacheSkipInterval?: number
}
  /** Pixel extensions for each boundary direction of the source image. At least one direction is required. */
  outpaint?: {
  /** Number of pixels to extend to the top. */
  top?: number
  /** Number of pixels to extend to the bottom. */
  bottom?: number
  /** Number of pixels to extend to the left. */
  left?: number
  /** Number of pixels to extend to the right. */
  right?: number
  /** Amount of blur to apply to the mask edge. */
  blur?: number
}
  /** Configuration for Low-Rank Adaptation models. */
  lora?: {
  /** LoRA model identifier. */
  model: string
  /** Strength of the LoRA influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the LoRA's style. */
  weight?: number
}[]
  /** Configuration for identifying and applying ControlNet models. */
  controlNet?: ({
  /** ControlNet model identifier. */
  model: 'runware:z-image@turbo-controlnet'
  /** Strength of the ControlNet influence. A value of 0 means no influence. Higher values increase the influence, and negative values can be used to steer away from the guide image. */
  weight?: number
  /** Reference image for ControlNet guidance (UUID, URL, Data URI, or Base64). */
  guideImage: string
  /** ControlNet guidance mode. */
  controlMode?: 'balanced' | 'controlnet' | 'prompt'
  /** Absolute step number to end ControlNet influence. Must be greater than `startStep` and less than or equal to `steps`. */
  endStep?: number
  /** Percentage of steps to end ControlNet influence. Must be greater than `startStepPercentage`. */
  endStepPercentage?: number
  /** Absolute step number to start ControlNet influence. Must be less than `endStep`. */
  startStep?: number
  /** Percentage of steps to start ControlNet influence. Must be less than `endStepPercentage`. */
  startStepPercentage?: number
})[]
  /** Configuration for Ultralytics face enhancement. */
  ultralytics?: {
  /** Face refinement guidance scale. */
  CFGScale?: number
  /** Confidence threshold for detection. */
  confidence?: number
  /** Image size (in pixels) to use for each inpainting region. YOLO detects faces, crops the region, and scales it to this size before running diffusion. Set so most faces land in the 2–4× range of their original pixel size. Going beyond 8× may degrade identity resemblance. */
  inpaintSize?: number
  /** Mask feathering amount. Higher values create softer transitions between the enhanced face region and surrounding areas. */
  maskBlur?: number
  /** Padding around detected face in pixels. Expands the refinement area to include surrounding context like hair and neck. */
  maskPadding?: number
  /** Negative prompt for detection. */
  negativePrompt?: string
  /** Positive prompt for detection. */
  positivePrompt?: string
  /** Number of face refinement steps. */
  steps?: number
  /** Refinement strength. Lower values preserve more of the original, higher values allow more aggressive reconstruction. */
  strength?: number
}
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * ThreeD inference params.
 */
export type ThreeDInferenceParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** 3D output type. */
  outputType?: 'URL'
  /** File format for the generated 3D model. */
  outputFormat?: 'GLB'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  [key: string]: unknown
}

/**
 * Audio inference params.
 */
export type AudioInferenceParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Audio output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated audio. */
  outputFormat?: 'MP3' | 'WAV' | 'FLAC' | 'OGG'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Audio encoding settings. Available sample rates and valid bitrate ranges depend on the output format and number of channels. */
  audioSettings?: {
  /** Audio bitrate in kbps. */
  bitrate?: number
  /** Number of audio channels. 1 for mono, 2 for stereo. */
  channels?: 1 | 2
  /** Audio sample rate in Hz. */
  sampleRate?: 8000 | 11025 | 12000 | 16000 | 22050 | 24000 | 32000 | 44100 | 48000
}
  [key: string]: unknown
}

/**
 * Image inference params.
 */
export type ImageInferenceParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * Text inference params.
 */
export type TextInferenceParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** Array of chat messages forming the conversation context. The final message must use the user role. */
  messages: ({
  /** Role of the message author. */
  role: 'user' | 'assistant'
  /** Text content of the message. */
  content: string
})[]
  /** Output format for the generated text. */
  outputFormat?: 'TEXT'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async' | 'stream'
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** Global inference settings. */
  settings?: Record<string, unknown>
  /** Include token usage statistics in the response. */
  includeUsage?: boolean
  [key: string]: unknown
}

/**
 * Video inference params.
 */
export type VideoInferenceParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Video output type. */
  outputType?: 'URL'
  /** File format for the generated video. */
  outputFormat?: 'MP4' | 'WEBM' | 'MOV'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for video generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Safety checking mode for video generation. */
  mode?: 'fast' | 'full'
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  [key: string]: unknown
}

/**
 * World inference params.
 */
export type WorldInferenceParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** Time-to-live (TTL) in seconds for the recording of a session. */
  ttl?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for the recording of a session. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Safety checking mode for video generation. */
  mode?: 'fast' | 'full'
}
  /** Runware content marking for the recording of a session. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  [key: string]: unknown
}

/**
 * caption operation params.
 */
export type CaptionParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  [key: string]: unknown
}

/**
 * caption-audio operation params.
 */
export type CaptionAudioParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Input assets for the task. */
  inputs: {
  /** Audio input (UUID or URL). */
  audio: string
}
  [key: string]: unknown
}

/**
 * caption-image operation params.
 */
export type CaptionImageParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Input assets for the task. */
  inputs: {
  /** Image input (UUID, URL, Data URI, or Base64). */
  image: string
}
  [key: string]: unknown
}

/**
 * caption-video operation params.
 */
export type CaptionVideoParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Input assets for the task. */
  inputs: {
  /** Video input (UUID or URL). */
  video: string
}
  [key: string]: unknown
}

/**
 * controlnet-preprocess operation params.
 */
export type ControlnetPreprocessParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Input assets for the task. */
  inputs: {
  /** Image input (UUID, URL, Data URI, or Base64). */
  image: string
}
  [key: string]: unknown
}

/**
 * masking operation params.
 */
export type MaskingParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Input assets for the task. */
  inputs: {
  /** Image input (UUID, URL, Data URI, or Base64). */
  image: string
}
  /** Global inference settings. */
  settings?: {
  /** Confidence threshold for detections. Only detections above this score are included. */
  confidence?: number
  /** Maximum number of detections. Prioritizes highest confidence scores if exceeded. */
  maxDetections?: number
  /** Pixel amount to extend (positive) or shrink (negative) the mask area. */
  maskPadding?: number
  /** Blur radius for mask edges, creating smooth transitions. */
  maskBlur?: number
}
  [key: string]: unknown
}

/**
 * prompt-enhance operation params.
 */
export type PromptEnhanceParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** Text prompt to enhance. */
  prompt: string
  /** Maximum length of the enhanced prompt. */
  promptMaxLength?: number
  /** Number of enhanced prompt variations to generate. */
  promptVersions?: number
  [key: string]: unknown
}

/**
 * remove-background operation params.
 */
export type RemoveBackgroundParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  [key: string]: unknown
}

/**
 * remove-background-image operation params.
 */
export type RemoveBackgroundImageParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. PNG and WEBP preserve the alpha channel left by the cut-out. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Input assets for the task. */
  inputs: {
  /** Image input (UUID, URL, Data URI, or Base64). */
  image: string
}
  [key: string]: unknown
}

/**
 * remove-background-video operation params.
 */
export type RemoveBackgroundVideoParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Video output type. */
  outputType?: 'URL'
  /** File format for the generated video. */
  outputFormat?: 'WEBM' | 'MOV'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Input assets for the task. */
  inputs: {
  /** Video input (UUID or URL). */
  video: string
}
  [key: string]: unknown
}

/**
 * tools operation params.
 */
export type ToolsParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the tool to run. */
  model: string
  /** Time-to-live (TTL) in seconds for the output files. */
  ttl?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  [key: string]: unknown
}

/**
 * training operation params.
 */
export type TrainingParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  [key: string]: unknown
}

/**
 * upscale operation params.
 */
export type UpscaleParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  [key: string]: unknown
}

/**
 * upscale-image operation params.
 */
export type UpscaleImageParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Input assets for the task. */
  inputs: {
  /** Image input (UUID, URL, Data URI, or Base64). */
  image: string
}
  [key: string]: unknown
}

/**
 * upscale-video operation params.
 */
export type UpscaleVideoParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Identifier of the model to use for generation. */
  model: string
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Video output type. */
  outputType?: 'URL'
  /** File format for the generated video. */
  outputFormat?: 'MP4' | 'WEBM' | 'MOV'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Input assets for the task. */
  inputs: {
  /** Video input (UUID or URL). */
  video: string
}
  [key: string]: unknown
}

/**
 * vectorize operation params.
 */
export type VectorizeParams = {
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Identifier of the model to use for generation. */
  model: string
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Runware content marking for this SVG. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'full'
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the vectorized output. */
  outputFormat?: 'SVG'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  [key: string]: unknown
}

/**
 * Routed 3D Request
 */
export type RoutedThreeDInferenceParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: '3dInference'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** 3D output type. */
  outputType?: 'URL'
  /** File format for the generated 3D model. */
  outputFormat?: 'GLB'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  [key: string]: unknown
}

/**
 * Routed Audio Request
 */
export type RoutedAudioInferenceParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'audioInference'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Audio output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated audio. */
  outputFormat?: 'MP3' | 'WAV' | 'FLAC' | 'OGG'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Audio encoding settings. Available sample rates and valid bitrate ranges depend on the output format and number of channels. */
  audioSettings?: {
  /** Audio bitrate in kbps. */
  bitrate?: number
  /** Number of audio channels. 1 for mono, 2 for stereo. */
  channels?: 1 | 2
  /** Audio sample rate in Hz. */
  sampleRate?: 8000 | 11025 | 12000 | 16000 | 22050 | 24000 | 32000 | 44100 | 48000
}
  [key: string]: unknown
}

/**
 * Routed Caption Request
 */
export type RoutedCaptionParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'caption'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  [key: string]: unknown
}

/**
 * Routed ControlNet Preprocess Request
 */
export type RoutedControlNetPreprocessParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'controlNetPreprocess'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Input assets for the task. */
  inputs: {
  /** Image input (UUID, URL, Data URI, or Base64). */
  image: string
}
  [key: string]: unknown
}

/**
 * Routed Image Request
 */
export type RoutedImageInferenceParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'imageInference'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for image generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  /** Model-specific advanced configuration options. */
  advancedFeatures?: {
  /** Watermark configuration. Drawn on the image. Layers a model returns next to it are delivered without it. */
  watermark?: {
  /** Watermark text. */
  text?: string
  /** Watermark image (UUID, URL, Data URI, or Base64). */
  image?: string
  /** Watermark position. */
  displayPosition?: 'top-left' | 'top-center' | 'top-right' | 'center-left' | 'center-center' | 'center-right' | 'bottom-left' | 'bottom-center' | 'bottom-right' | 'tiled'
  /** Watermark opacity. */
  opacity?: number
  /** Text color in hex format. */
  fontColor?: string
  /** Background color in hex format. */
  bgColor?: string
}
}
  [key: string]: unknown
}

/**
 * Routed Image Masking Request
 */
export type RoutedImageMaskingParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'imageMasking'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the generated image. */
  outputFormat?: 'JPG' | 'PNG' | 'WEBP'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Input assets for the task. */
  inputs: {
  /** Image input (UUID, URL, Data URI, or Base64). */
  image: string
}
  /** Global inference settings. */
  settings?: {
  /** Confidence threshold for detections. Only detections above this score are included. */
  confidence?: number
  /** Maximum number of detections. Prioritizes highest confidence scores if exceeded. */
  maxDetections?: number
  /** Pixel amount to extend (positive) or shrink (negative) the mask area. */
  maskPadding?: number
  /** Blur radius for mask edges, creating smooth transitions. */
  maskBlur?: number
}
  [key: string]: unknown
}

/**
 * Routed Prompt Enhance Request
 */
export type RoutedPromptEnhanceParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'promptEnhance'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Text prompt to enhance. */
  prompt: string
  /** Maximum length of the enhanced prompt. */
  promptMaxLength?: number
  /** Number of enhanced prompt variations to generate. */
  promptVersions?: number
  [key: string]: unknown
}

/**
 * Routed Remove Background Request
 */
export type RoutedRemoveBackgroundParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'removeBackground'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  [key: string]: unknown
}

/**
 * Routed Text Request
 */
export type RoutedTextInferenceParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'textInference'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Array of chat messages forming the conversation context. The final message must use the user role. */
  messages: ({
  /** Role of the message author. */
  role: 'user' | 'assistant'
  /** Text content of the message. */
  content: string
})[]
  /** Output format for the generated text. */
  outputFormat?: 'TEXT'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async' | 'stream'
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** Global inference settings. */
  settings?: Record<string, unknown>
  /** Include token usage statistics in the response. */
  includeUsage?: boolean
  [key: string]: unknown
}

/**
 * Routed Upscale Request
 */
export type RoutedUpscaleParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'upscale'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  [key: string]: unknown
}

/**
 * Routed Vectorize Request
 */
export type RoutedVectorizeParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'vectorize'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Runware content marking for this SVG. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'full'
  /** Image output type. */
  outputType?: 'URL' | 'base64Data' | 'dataURI'
  /** File format for the vectorized output. */
  outputFormat?: 'SVG'
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  [key: string]: unknown
}

/**
 * Routed Video Request
 */
export type RoutedVideoInferenceParams = {
  /** Identifier of the model to use for generation. */
  model: 'auto'
  /** Model router options. */
  routing?: {
  /** Models the router may choose from. Nothing outside this list is considered, so a request none of them can serve is refused. */
  allowedModels?: string[]
  /** Models the router may not choose. Every other model stays a candidate. */
  excludedModels?: string[]
  /** Relative importance of each dimension when models are compared. Weights, not thresholds. A dimension you leave out is weighed at its default, quality 5, speed 3 and cost 2. */
  preferences?: {
  /** Importance of one dimension. `0` leaves it out of the decision. */
  quality?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  speed?: number
  /** Importance of one dimension. `0` leaves it out of the decision. */
  cost?: number
}
  /** Upper bound on what this request may cost, in USD. A model whose cost cannot be bounded is not chosen. */
  maxPrice?: number
  /** Conditions the result has to meet, in plain words, such as a style or a feature. A model that cannot meet them is not chosen. Output size is set with width and height rather than described here. */
  requirements?: string
}
  /** Identifier for the type of task being performed. */
  taskType: 'videoInference'
  /** Webhook URL that receives JSON responses via HTTP POST when generation tasks complete. For batch requests with multiple results, each completed item triggers a separate webhook call as it becomes available. */
  webhookURL?: string
  /** Include task cost in the response. */
  includeCost?: boolean
  /** Runware content marking for this task. Omit to use the workspace setting. */
  contentMarking?: 'none' | 'c2pa' | 'watermark' | 'full'
  /** Number of results to generate. Each result uses a different seed, producing variations of the same parameters. */
  numberResults?: number
  /** HTTPS URL to upload content to with a PUT request. The request body will contain the raw binary data. */
  uploadEndpoint?: string
  /** Time-to-live (TTL) in seconds for generated content. Only applies when `outputType` is `URL`. */
  ttl?: number
  /** Video output type. */
  outputType?: 'URL'
  /** File format for the generated video. */
  outputFormat?: 'MP4' | 'WEBM' | 'MOV'
  /** Compression quality of the output. Higher values preserve quality but increase file size. */
  outputQuality?: number
  /** Determines how the API delivers task results. */
  deliveryMethod?: 'sync' | 'async'
  /** Content safety checking configuration for video generation. */
  safety?: {
  /** Enable or disable content safety checking. Increases total generation time and adds a small charge on top of the generation cost. */
  checkContent?: boolean
  /** Safety checking mode for video generation. */
  mode?: 'fast' | 'full'
  /** Content blocking before generation. Moderates the request's text, input images and frames of input videos, and rejects the request when any of them is flagged, so nothing is generated or charged. Input audio, documents and YouTube links are not moderated. Adds a short delay before generation starts. */
  blockContent?: boolean
}
  [key: string]: unknown
}

/**
 * Account Management
 */
export type AccountManagementParams = {
  /** The specific account management operation to perform. */
  operation: 'getDetails' | 'getUsageActivity' | 'getUsagePerformance' | 'getUsageErrors'
  /** Start of the usage window (inclusive). */
  startDate?: string
  /** End of the usage window (inclusive). Must be on or after startDate, and the span must not exceed 30 days. */
  endDate?: string
  /** Restrict usage to these model AIRs. Defaults to all models. */
  models?: string[]
  /** Restrict usage to these API key UUIDs. Defaults to all keys. */
  apiKeys?: string[]
  /** Breakdowns to return. */
  groupBy?: ('date' | 'model' | 'apiKey')[]
  /** IANA timezone name used for day-bucketing. */
  timezone?: string
}

/**
 * Get Response
 */
export type GetResponseParams = {

}

/**
 * Get Task Details
 */
export type GetTaskDetailsParams = {

}

/**
 * Image Upload
 */
export type ImageUploadParams = {
  /** Image to upload (URL, Data URI, or Base64). */
  image: string
}

/**
 * Media Storage
 */
export type MediaStorageParams = {
  /** The media storage operation to perform. */
  operation: 'upload' | 'delete'
  /** For upload, the media as a publicly accessible URL, data URI, or base64 string. For delete, the mediaUUID of the media to remove. */
  media: string
}

/**
 * Model Search
 */
export type ModelSearchParams = {
  /** Search query to find models by name, description or AIR ID. */
  search?: string
  /** Filter by model source. */
  source?: 'official' | 'community'
  /** Filter models by category. */
  category?: 'checkpoint' | 'lora' | 'lycoris' | 'vae' | 'embeddings'
  /** Filter by model architecture, such as `flux-1-dev`. */
  architecture?: string
  /** Filter by model capabilities. */
  capabilities?: string[]
  /** Filter by visibility status. */
  visibility?: 'public' | 'private' | 'favorite' | 'owned'
  /** Maximum number of results to return. */
  limit?: number
  /** Number of results to skip for pagination. */
  offset?: number
  /** Sort order for results. A bare field name sorts ascending and a `-` prefix sorts descending, except `popularity`, whose bare value is already descending (most popular first). `_score` sorts by search relevance and has no descending form. Defaults to `_score` when `search` is non-empty, and to `popularity` otherwise. */
  sort?: '_score' | 'popularity' | '-popularity' | 'name' | '-name' | 'addedUnixTimestamp' | '-addedUnixTimestamp' | 'updatedDateUnixTimestamp' | '-updatedDateUnixTimestamp'
}

/**
 * Model Upload
 */
export type ModelUploadParams = {
  /** Category of the model. */
  category: 'checkpoint' | 'lora' | 'lycoris' | 'vae' | 'embeddings'
  /** Type of the model (specific to category). */
  type?: 'base' | 'inpainting' | 'positive' | 'negative'
  /** Architecture of the model. */
  architecture: string
  /** Format of the model file. */
  format: 'safetensors'
  /** Artificial Intelligence Resource identifier. Format: `provider:model@version`. */
  air?: string
  /** Unique identifier for the model. */
  uniqueIdentifier?: string
  /** Name of the model. */
  name: string
  /** Version of the model. */
  version: string
  /** URL where the model file is hosted. */
  downloadURL: string
  /** Default scheduler. */
  defaultScheduler?: string
  /** Default number of inference steps. */
  defaultSteps?: number
  /** Default classifier-free guidance scale. */
  defaultCFG?: number
  /** Default strength for img2img. */
  defaultStrength?: number
  /** Default weight for the model. */
  defaultWeight?: number
  /** Whether the model should be private. */
  private?: boolean
  /** URL of the hero image. */
  heroImageURL?: string
  /** Tags associated with the model. */
  tags?: string[]
  /** List of positive trigger words. */
  positiveTriggerWords?: string
  /** List of negative trigger words. */
  negativeTriggerWords?: string
  /** Short description of the model. */
  shortDescription?: string
  /** Additional comments or notes. */
  comment?: string
}

/**
 * 3D Response
 */
export type ThreeDInferenceResult = {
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
 * Audio Response
 */
export type AudioInferenceResult = {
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
 * Caption Response
 */
export type CaptionResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'caption'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** Machine-readable age classification data. */
  structuredData?: {
  /** Predicted age range of the subject (e.g. `13-20`). */
  ageGroup: string
  /** Confidence score as a percentage. */
  confidence: number
}
  /** Text generated from the input. */
  text?: string
}

/**
 * ControlNet Preprocess Response
 */
export type ControlNetPreprocessResult = {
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
 * Image Response
 */
export type ImageInferenceResult = {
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
 * Image Masking Response
 */
export type ImageMaskingResult = {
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
 * Prompt Enhance Response
 */
export type PromptEnhanceResult = {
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
 * Remove Background Response
 */
export type RemoveBackgroundResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'removeBackground'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID?: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image the background was removed from. */
  inputImageUUID?: string
  /** UUID of the output video. */
  videoUUID?: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Text Inference Response
 */
export type TextInferenceResult = {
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
 * Tools Response
 */
export type ToolsResult = {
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
 * Training Response
 */
export type TrainingResult = {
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
 * Upscale Response
 */
export type UpscaleResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'upscale'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Amount charged for the task in USD, after any discount. Present when `includeCost` is `true` in the request. */
  cost?: number
  /** Task cost in USD at list price, before your organization's discount. Present when `includeCost` is `true` in the request and a discount applies to the task. */
  listCost?: number
  /** UUID of the output image. */
  imageUUID?: string
  /** URL of the output image. */
  imageURL?: string
  /** Base64-encoded image data. */
  imageBase64Data?: string
  /** Data URI of the output image. */
  imageDataURI?: string
  /** UUID of the input image that was upscaled. */
  inputImageUUID?: string
  /** UUID of the output video. */
  videoUUID?: string
  /** URL of the output video. */
  videoURL?: string
  /** Base64-encoded video data. */
  videoBase64Data?: string
  /** Data URI of the output video. */
  videoDataURI?: string
}

/**
 * Vectorize Response
 */
export type VectorizeResult = {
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
 * Video Response
 */
export type VideoInferenceResult = {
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

export type WorldInferenceResult = {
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
 * Task Response
 */
export type GetResponseResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'authentication' | 'imageInference' | 'videoInference' | 'audioInference' | 'textInference' | '3dInference' | 'worldInference' | 'modelSearch' | 'modelUpload' | 'accountManagement' | 'imageUpload' | 'mediaStorage' | 'getResponse' | 'caption' | 'controlNetPreprocess' | 'imageMasking' | 'promptEnhance' | 'removeBackground' | 'upscale' | 'vectorize' | 'training' | 'tools' | 'ping'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Current status of the task. */
  status: 'processing' | 'success' | 'error'
  /** Task progress as a percentage from 0 to 100. Returned while `status` is `processing`, and only for tasks that support progress reporting. */
  progress?: number
  /** Error details if the task failed. */
  error?: {
  /** Error code. */
  code?: string
  /** Error message description. */
  message?: string
}
  [key: string]: unknown
}

/**
 * Media Storage Response
 */
export type MediaStorageResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'mediaStorage'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** The media storage operation that produced this response. */
  operation: 'upload'
  /** UUID of the stored media. */
  mediaUUID: string
  /** URL where the stored media is accessible. */
  mediaURL: string
} | {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'mediaStorage'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** The media storage operation that produced this response. */
  operation: 'delete'
  /** UUID of the stored media. */
  mediaUUID: string
}

/**
 * Model Upload Response
 */
export type ModelUploadResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType?: 'modelUpload'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Status of the upload operation phase. */
  status: 'validated' | 'downloaded' | 'optimized' | 'stored' | 'ready' | 'failed'
  /** Status message or error details. */
  message: string
  /** The AIR identifier of the uploaded model. */
  air?: string
}

/**
 * Account Management Response
 */
export type AccountManagementResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'accountManagement'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** The account management operation that produced this response. */
  operation: 'getDetails'
  /** The name of the organization. */
  organizationName: string
  /** Unique identifier for the organization. */
  organizationUUID: string
  /** AIR source set for the organization in the dashboard. Models uploaded through the API must use it as the source of their `air`. */
  AIRSource?: string
  /** Current account balance. */
  balance: number
  /** List of team members. */
  team: ({
  /** Full name of the team member. */
  name: string
  /** Email address of the team member. */
  email: string
  /** Roles assigned to the team member. */
  roles: ('Owner' | 'Admin' | 'Developer')[]
  /** Date and time when the member joined. */
  joinedAt?: string | null
})[]
  /** List of API keys associated with the account. */
  apiKeys: ({
  /** The API key string (partially masked). */
  apiKey: string
  /** Name or label for the API key. */
  name: string
  /** Description of the API key, or null when it has none. */
  description?: string | null
  /** Whether the API key is active. */
  enabled: boolean
  /** Date and time when the key was created. */
  createdAt: string
  /** Date and time when the key was last used, or null when it has never been used. */
  lastUsedAt?: string | null
  /** Total number of requests made with this key. */
  requests?: number
})[]
  /** Account usage statistics. */
  usage: {
  /** Usage stats for today. */
  today: {
  /** Total credits consumed. */
  credits: number
  /** Total API requests made. */
  requests: number
}
  /** Usage stats for the last 7 days. */
  last7Days: {
  /** Total credits consumed. */
  credits: number
  /** Total API requests made. */
  requests: number
}
  /** Usage stats for the last 30 days. */
  last30Days: {
  /** Total credits consumed. */
  credits: number
  /** Total API requests made. */
  requests: number
}
  /** Total lifetime usage stats. */
  total: {
  /** Total credits consumed. */
  credits: number
  /** Total API requests made. */
  requests: number
}
}
} | {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'accountManagement'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** The account management operation that produced this response. */
  operation: 'getUsageActivity'
  /** Start of the returned window (inclusive). */
  startDate: string
  /** End of the returned window (inclusive). */
  endDate: string
  /** Account usage statistics. */
  usage: {
  /** Per-day breakdown (from groupBy date). */
  timeseries?: {
  /** Rows for this breakdown. */
  data: {
  /** Day bucket. */
  date: string
  /** Number of requests in this bucket. */
  count: number
  /** Amount spent in this bucket. */
  spend: number
}[]
  /** Roll-up totals for a breakdown. Which fields are present depends on the operation. */
  meta: {
  /** Total requests across the window. */
  totalRequests: number
  /** Total results produced across the window. */
  totalResults: number
  /** Total spend across the window. */
  totalSpend: number
  /** Average spend per day. An estimate that drifts between calls. */
  avgDailySpend: number
  /** Projected 30-day spend extrapolated from the window. An estimate that drifts between calls. */
  projectedSpend: number
}
}
  /** Per-model breakdown (from groupBy model). */
  model?: {
  /** Rows for this breakdown. */
  data: {
  /** Day bucket. */
  date?: string
  /** Model AIR. */
  model: string
  /** Human-friendly model name. Falls back to the AIR when none exists. */
  modelName: string
  /** Number of requests in this bucket. */
  count: number
  /** Amount spent in this bucket. */
  spend: number
}[]
  /** Roll-up totals for a breakdown. Which fields are present depends on the operation. */
  meta: {
  /** Total requests across the window. */
  totalRequests: number
  /** Total results produced across the window. */
  totalResults: number
  /** Total spend across the window. */
  totalSpend: number
  /** Average spend per day. An estimate that drifts between calls. */
  avgDailySpend: number
  /** Projected 30-day spend extrapolated from the window. An estimate that drifts between calls. */
  projectedSpend: number
}
}
  /** Per-key breakdown (from groupBy apiKey). */
  apiKey?: {
  /** Rows for this breakdown. */
  data: {
  /** Day bucket. */
  date?: string
  /** API key UUID. */
  apiKey: string
  /** Number of requests in this bucket. */
  count: number
  /** Amount spent in this bucket. */
  spend: number
}[]
  /** Roll-up totals for a breakdown. Which fields are present depends on the operation. */
  meta: {
  /** Total requests across the window. */
  totalRequests: number
  /** Total results produced across the window. */
  totalResults: number
  /** Total spend across the window. */
  totalSpend: number
  /** Average spend per day. An estimate that drifts between calls. */
  avgDailySpend: number
  /** Projected 30-day spend extrapolated from the window. An estimate that drifts between calls. */
  projectedSpend: number
}
}
}
} | {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'accountManagement'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** The account management operation that produced this response. */
  operation: 'getUsagePerformance'
  /** Start of the returned window (inclusive). */
  startDate: string
  /** End of the returned window (inclusive). */
  endDate: string
  /** Account usage statistics. */
  usage: {
  /** Per-day breakdown (from groupBy date). */
  timeseries?: {
  /** Rows for this breakdown. */
  data: ({
  /** Day bucket. */
  date: string
  /** Average inference time in seconds, or null when there were no inferences. */
  avgInferenceTime: number | null
  /** Median inference time in seconds, or null when there were no inferences. */
  p50InferenceTime: number | null
  /** 90th-percentile inference time in seconds, or null when there were no inferences. */
  p90InferenceTime: number | null
  /** 95th-percentile inference time in seconds, or null when there were no inferences. */
  p95InferenceTime: number | null
  /** 99th-percentile inference time in seconds, or null when there were no inferences. */
  p99InferenceTime: number | null
})[]
  /** Roll-up totals for a breakdown. Which fields are present depends on the operation. */
  meta: {
  /** Total requests across the window. */
  totalRequests?: number
  /** Total results produced across the window. */
  totalResults?: number
  /** Total spend across the window. */
  totalSpend?: number
  /** Average spend per day. An estimate that drifts between calls. */
  avgDailySpend?: number
  /** Projected 30-day spend extrapolated from the window. An estimate that drifts between calls. */
  projectedSpend?: number
  /** Average inference time in seconds. */
  avgInferenceTime?: number
  /** Median inference time in seconds. */
  p50InferenceTime?: number
  /** 90th-percentile inference time in seconds. */
  p90InferenceTime?: number
  /** 95th-percentile inference time in seconds. */
  p95InferenceTime?: number
  /** 99th-percentile inference time in seconds. */
  p99InferenceTime?: number
}
}
  /** Per-model breakdown (from groupBy model). */
  model?: {
  /** Rows for this breakdown. */
  data: ({
  /** Day bucket. */
  date?: string
  /** Model AIR. */
  model: string
  /** Human-friendly model name. Falls back to the AIR when none exists. */
  modelName: string
  /** Average inference time in seconds, or null when there were no inferences. */
  avgInferenceTime: number | null
  /** Median inference time in seconds, or null when there were no inferences. */
  p50InferenceTime: number | null
  /** 90th-percentile inference time in seconds, or null when there were no inferences. */
  p90InferenceTime: number | null
  /** 95th-percentile inference time in seconds, or null when there were no inferences. */
  p95InferenceTime: number | null
  /** 99th-percentile inference time in seconds, or null when there were no inferences. */
  p99InferenceTime: number | null
})[]
  /** Roll-up totals for a breakdown. Which fields are present depends on the operation. */
  meta: {
  /** Total requests across the window. */
  totalRequests: number
  /** Total results produced across the window. */
  totalResults: number
  /** Total spend across the window. */
  totalSpend: number
  /** Average spend per day. An estimate that drifts between calls. */
  avgDailySpend: number
  /** Projected 30-day spend extrapolated from the window. An estimate that drifts between calls. */
  projectedSpend: number
  /** Average inference time in seconds. */
  avgInferenceTime: number
  /** Median inference time in seconds. */
  p50InferenceTime: number
  /** 90th-percentile inference time in seconds. */
  p90InferenceTime: number
  /** 95th-percentile inference time in seconds. */
  p95InferenceTime: number
  /** 99th-percentile inference time in seconds. */
  p99InferenceTime: number
}
}
  /** Per-key breakdown (from groupBy apiKey). */
  apiKey?: {
  /** Rows for this breakdown. */
  data: ({
  /** Day bucket. */
  date?: string
  /** API key UUID. */
  apiKey: string
  /** Average inference time in seconds, or null when there were no inferences. */
  avgInferenceTime: number | null
  /** Median inference time in seconds, or null when there were no inferences. */
  p50InferenceTime: number | null
  /** 90th-percentile inference time in seconds, or null when there were no inferences. */
  p90InferenceTime: number | null
  /** 95th-percentile inference time in seconds, or null when there were no inferences. */
  p95InferenceTime: number | null
  /** 99th-percentile inference time in seconds, or null when there were no inferences. */
  p99InferenceTime: number | null
})[]
  /** Roll-up totals for a breakdown. Which fields are present depends on the operation. */
  meta: {
  /** Total requests across the window. */
  totalRequests?: number
  /** Total results produced across the window. */
  totalResults?: number
  /** Total spend across the window. */
  totalSpend?: number
  /** Average spend per day. An estimate that drifts between calls. */
  avgDailySpend?: number
  /** Projected 30-day spend extrapolated from the window. An estimate that drifts between calls. */
  projectedSpend?: number
  /** Average inference time in seconds. */
  avgInferenceTime?: number
  /** Median inference time in seconds. */
  p50InferenceTime?: number
  /** 90th-percentile inference time in seconds. */
  p90InferenceTime?: number
  /** 95th-percentile inference time in seconds. */
  p95InferenceTime?: number
  /** 99th-percentile inference time in seconds. */
  p99InferenceTime?: number
}
}
}
} | {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'accountManagement'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** The account management operation that produced this response. */
  operation: 'getUsageErrors'
  /** Start of the returned window (inclusive). */
  startDate: string
  /** End of the returned window (inclusive). */
  endDate: string
  /** Account usage statistics. */
  usage: {
  /** Per-day breakdown (from groupBy date). */
  timeseries?: {
  /** Rows for this breakdown. */
  data: {
  /** Day bucket. */
  date: string
  /** Number of 4xx (client) errors in this bucket. */
  clientErrors: number
  /** Number of 5xx (server) errors in this bucket. */
  serverErrors: number
}[]
  /** Roll-up totals for a breakdown. Which fields are present depends on the operation. */
  meta: {
  /** Total errors across the window. */
  totalErrors: number
  /** Error rate across the window, as a percentage. */
  errorRate: number
}
}
  /** Per-model breakdown (from groupBy model). */
  model?: {
  /** Rows for this breakdown. */
  data: {
  /** Day bucket. */
  date?: string
  /** Model AIR. */
  model: string
  /** Human-friendly model name. Falls back to the AIR when none exists. */
  modelName: string
  /** Number of 4xx (client) errors in this bucket. */
  clientErrors: number
  /** Number of 5xx (server) errors in this bucket. */
  serverErrors: number
}[]
  /** Roll-up totals for a breakdown. Which fields are present depends on the operation. */
  meta: {
  /** Total errors across the window. */
  totalErrors: number
  /** Error rate across the window, as a percentage. */
  errorRate: number
}
}
  /** Per-key breakdown (from groupBy apiKey). */
  apiKey?: {
  /** Rows for this breakdown. */
  data: {
  /** Day bucket. */
  date?: string
  /** API key UUID. */
  apiKey: string
  /** Number of 4xx (client) errors in this bucket. */
  clientErrors: number
  /** Number of 5xx (server) errors in this bucket. */
  serverErrors: number
}[]
  /** Roll-up totals for a breakdown. Which fields are present depends on the operation. */
  meta: {
  /** Total errors across the window. */
  totalErrors: number
  /** Error rate across the window, as a percentage. */
  errorRate: number
}
}
}
}

/**
 * Get Task Details Response
 */
export type GetTaskDetailsResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'getTaskDetails'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** The original request array sent for this task. The structure of each object depends on the task type. */
  request: Record<string, unknown>[]
  /** The original API response for this task. Contains a `data` array when the task completed successfully, or an `errors` array when the task failed. */
  response: Record<string, unknown>
}

/**
 * Image Upload Response
 */
export type ImageUploadResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'imageUpload'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** UUID of the output image. */
  imageUUID: string
  /** URL of the output image. */
  imageURL: string
}

/**
 * Model Search Response
 */
export type ModelSearchResult = {
  /** Identifier for the type of task this response belongs to. */
  taskType: 'modelSearch'
  /** UUID v4 identifier echoed from the original request, used to match async responses to their tasks. */
  taskUUID: string
  /** Total number of models matching the search criteria. */
  totalResults: number
  /** List of models found. */
  results: ({
  /** Artificial Intelligence Resource identifier. */
  air: string
  /** Model name. */
  name: string
  /** Model category. */
  category: 'checkpoint' | 'lora' | 'lycoris' | 'vae' | 'embeddings'
  /** Model architecture. */
  architecture: string | null
  /** Model capabilities. */
  capabilities: string[]
  /** Model source. */
  source: 'official' | 'community'
  /** Representative image URL. */
  heroImage: string | null
  /** Whether the model is private. */
  private: boolean
  /** Whether the model is favorited. */
  isFavorite?: boolean
  /** Model provider. */
  provider?: string
  /** Short description. */
  shortDescription?: string
  /** Positive trigger words. */
  positiveTriggerWords?: string
  /** Negative trigger words. */
  negativeTriggerWords?: string
  /** Additional comments or notes. */
  comment?: string
  /** Checkpoint type. */
  type?: 'base' | 'inpainting' | 'refiner' | 'pix2pix'
  /** Version of the model. */
  version?: string
  /** Tags associated with the model. */
  tags?: string[]
  /** Unix timestamp of when the model was added. */
  addedUnixTimestamp?: number
  /** Unix timestamp of when the model was last updated. */
  updatedDateUnixTimestamp?: number
  /** Floating point precision of the model weights. */
  floatingPoint?: string
  /** Unique identifier for the model. */
  uniqueIdentifier?: string
  /** Default output width. */
  defaultWidth?: number | null
  /** Default output height. */
  defaultHeight?: number | null
  /** Default number of inference steps. */
  defaultSteps?: number
  /** Default classifier-free guidance scale. */
  defaultCFG?: number
  /** Default scheduler. */
  defaultScheduler?: string
  /** Default strength for img2img. */
  defaultStrength?: number
  /** Default weight for the model. */
  defaultWeight?: number
  /** Default frames per second. */
  defaultFPS?: number
  /** Default number of frames. */
  defaultNumberOfFrames?: number
  /** Default duration in seconds. */
  defaultDuration?: number
  [key: string]: unknown
})[]
  [key: string]: unknown
}

/**
 * Error Response
 */
export type ApiError = {
  errors: {
  /** A short identifier for the error (e.g., invalidApiKey, timeoutProvider). */
  code: string
  /** A human-readable explanation of what went wrong. */
  message: string
  /** The request parameter related to the error, if applicable. */
  parameter?: string
  /** The task type of the request that failed. */
  taskType?: string
  /** The unique identifier of the failed request. */
  taskUUID?: string
  /** A link to relevant documentation. */
  documentation?: string
  [key: string]: unknown
}[]
}


/**
 * Maps schema keys (architecture names, modalities, operations) to their
 * params and result types. Used by `.run<'sdxl'>()`, `.run<'image'>()`,
 * `.run<'upscale-image'>()`, etc.
 */
export type SchemaMap = {
  'exactly-illustrative': { params: ExactlyIllustrativeParams, result: ImageInferenceResult }
  'flux-1-dev': { params: Flux1DevParams, result: ImageInferenceResult }
  'flux-1-kontext-dev': { params: Flux1KontextDevParams, result: ImageInferenceResult }
  'flux-1-schnell': { params: Flux1SchnellParams, result: ImageInferenceResult }
  illustrious: { params: IllustriousParams, result: ImageInferenceResult }
  noobai: { params: NoobaiParams, result: ImageInferenceResult }
  pony: { params: PonyParams, result: ImageInferenceResult }
  'sd-1-5': { params: Sd15Params, result: ImageInferenceResult }
  sdxl: { params: SdxlParams, result: ImageInferenceResult }
  'sdxl-lightning': { params: SdxlLightningParams, result: ImageInferenceResult }
  'sdxl-turbo': { params: SdxlTurboParams, result: ImageInferenceResult }
  'z-image': { params: ZImageParams, result: ImageInferenceResult }
  'z-image-turbo': { params: ZImageTurboParams, result: ImageInferenceResult }
  '3d': { params: ThreeDInferenceParams, result: ThreeDInferenceResult }
  audio: { params: AudioInferenceParams, result: AudioInferenceResult }
  image: { params: ImageInferenceParams, result: ImageInferenceResult }
  text: { params: TextInferenceParams, result: TextInferenceResult }
  video: { params: VideoInferenceParams, result: VideoInferenceResult }
  world: { params: WorldInferenceParams, result: WorldInferenceResult }
  caption: { params: CaptionParams, result: CaptionResult }
  'caption-audio': { params: CaptionAudioParams, result: CaptionResult }
  'caption-image': { params: CaptionImageParams, result: CaptionResult }
  'caption-video': { params: CaptionVideoParams, result: CaptionResult }
  'controlnet-preprocess': { params: ControlnetPreprocessParams, result: ControlNetPreprocessResult }
  masking: { params: MaskingParams, result: ImageMaskingResult }
  'prompt-enhance': { params: PromptEnhanceParams, result: PromptEnhanceResult }
  'remove-background': { params: RemoveBackgroundParams, result: RemoveBackgroundResult }
  'remove-background-image': { params: RemoveBackgroundImageParams, result: RemoveBackgroundResult }
  'remove-background-video': { params: RemoveBackgroundVideoParams, result: RemoveBackgroundResult }
  tools: { params: ToolsParams, result: ToolsResult }
  training: { params: TrainingParams, result: TrainingResult }
  upscale: { params: UpscaleParams, result: UpscaleResult }
  'upscale-image': { params: UpscaleImageParams, result: UpscaleResult }
  'upscale-video': { params: UpscaleVideoParams, result: UpscaleResult }
  vectorize: { params: VectorizeParams, result: VectorizeResult }
}

export type SchemaKey = keyof SchemaMap

/** Utility taskTypes → their params and result types. */
export type UtilityMap = {
  accountManagement: { params: AccountManagementParams, result: AccountManagementResult }
  getResponse: { params: GetResponseParams, result: GetResponseResult }
  getTaskDetails: { params: GetTaskDetailsParams, result: GetTaskDetailsResult }
  imageUpload: { params: ImageUploadParams, result: ImageUploadResult }
  mediaStorage: { params: MediaStorageParams, result: MediaStorageResult }
  modelSearch: { params: ModelSearchParams, result: ModelSearchResult }
  modelUpload: { params: ModelUploadParams, result: ModelUploadResult }
}

export type UtilityKey = keyof UtilityMap

export type RoutedMap = {
  '3dInference': { params: RoutedThreeDInferenceParams, result: ThreeDInferenceResult }
  audioInference: { params: RoutedAudioInferenceParams, result: AudioInferenceResult }
  caption: { params: RoutedCaptionParams, result: CaptionResult }
  controlNetPreprocess: { params: RoutedControlNetPreprocessParams, result: ControlNetPreprocessResult }
  imageInference: { params: RoutedImageInferenceParams, result: ImageInferenceResult }
  imageMasking: { params: RoutedImageMaskingParams, result: ImageMaskingResult }
  promptEnhance: { params: RoutedPromptEnhanceParams, result: PromptEnhanceResult }
  removeBackground: { params: RoutedRemoveBackgroundParams, result: RemoveBackgroundResult }
  textInference: { params: RoutedTextInferenceParams, result: TextInferenceResult }
  upscale: { params: RoutedUpscaleParams, result: UpscaleResult }
  vectorize: { params: RoutedVectorizeParams, result: VectorizeResult }
  videoInference: { params: RoutedVideoInferenceParams, result: VideoInferenceResult }
}

export type RoutedTaskType = keyof RoutedMap

/**
 * Architecture-slug → API taskType. Used by `.run()` when the SDK can identify
 * a community fine-tune by its architecture but not by its model AIR.
 */
export const architectureTaskTypes: Record<string, string> = {
  'exactly-illustrative': 'imageInference',
  'flux-1-dev': 'imageInference',
  'flux-1-kontext-dev': 'imageInference',
  'flux-1-schnell': 'imageInference',
  illustrious: 'imageInference',
  noobai: 'imageInference',
  pony: 'imageInference',
  'sd-1-5': 'imageInference',
  sdxl: 'imageInference',
  'sdxl-lightning': 'imageInference',
  'sdxl-turbo': 'imageInference',
  'z-image': 'imageInference',
  'z-image-turbo': 'imageInference'
}

/**
 * Top-level modalities (image, video, audio, text, 3d) → API taskType.
 * Loose convenience keys for inference across a modality without committing
 * to a specific architecture.
 */
export const modalityTaskTypes: Record<string, string> = {
  '3d': '3dInference',
  audio: 'audioInference',
  image: 'imageInference',
  text: 'textInference',
  video: 'videoInference',
  world: 'worldInference'
}

/**
 * Operation slugs (caption-image, upscale-video, remove-background, etc.) →
 * API taskType. Operations are tasks performed on existing media.
 */
export const operationTaskTypes: Record<string, string> = {
  caption: 'caption',
  'caption-audio': 'caption',
  'caption-image': 'caption',
  'caption-video': 'caption',
  'controlnet-preprocess': 'controlNetPreprocess',
  masking: 'imageMasking',
  'prompt-enhance': 'promptEnhance',
  'remove-background': 'removeBackground',
  'remove-background-image': 'removeBackground',
  'remove-background-video': 'removeBackground',
  tools: 'tools',
  training: 'training',
  upscale: 'upscale',
  'upscale-image': 'upscale',
  'upscale-video': 'upscale',
  vectorize: 'vectorize'
}

/**
 * Curated model AIRs → taskType + canonical model ID. Used by `.run()` to
 * auto-resolve taskType from `params.model`, and by the error layer to build
 * documentation URLs.
 */
export const models: Record<string, { taskType: string, id: string }> = {
  'alibaba:happyhorse@1.0': { taskType: 'videoInference', id: 'alibaba-happyhorse-1-0' },
  'alibaba:happyhorse@1.1': { taskType: 'videoInference', id: 'alibaba-happyhorse-1-1' },
  'alibaba:happyoyster@1.5-adventure': { taskType: 'worldInference', id: 'alibaba-happyoyster-1-5-adventure' },
  'alibaba:happywan@0': { taskType: 'videoInference', id: 'alibaba-happywan' },
  'alibaba:happywan@prime': { taskType: 'videoInference', id: 'alibaba-happywan-prime' },
  'alibaba:qwen-audio@3.1-asr-flash-filetrans': { taskType: 'caption', id: 'alibaba-qwen-audio-3-1-asr-flash-filetrans' },
  'alibaba:qwen-audio@3.1-tts-flash': { taskType: 'audioInference', id: 'alibaba-qwen-audio-3-1-tts-flash' },
  'alibaba:qwen-audio@3.1-tts-next': { taskType: 'audioInference', id: 'alibaba-qwen-audio-3-1-tts-next' },
  'alibaba:qwen-audio@3.1-tts-plus': { taskType: 'audioInference', id: 'alibaba-qwen-audio-3-1-tts-plus' },
  'alibaba:qwen-image-edit@2511': { taskType: 'imageInference', id: 'alibaba-qwen-image-edit-2511' },
  'alibaba:qwen-image@2.0': { taskType: 'imageInference', id: 'alibaba-qwen-image-2-0' },
  'alibaba:qwen-image@2.0-pro': { taskType: 'imageInference', id: 'alibaba-qwen-image-2-0-pro' },
  'alibaba:qwen-image@2.1-pro': { taskType: 'imageInference', id: 'alibaba-qwen-image-2-1-pro' },
  'alibaba:qwen-image@2.1-turbo': { taskType: 'imageInference', id: 'alibaba-qwen-image-2-1-turbo' },
  'alibaba:qwen-image@2512': { taskType: 'imageInference', id: 'alibaba-qwen-image-2512' },
  'alibaba:qwen-image@3.0': { taskType: 'imageInference', id: 'alibaba-qwen-image-3-0' },
  'alibaba:qwen-image@3.0-pro': { taskType: 'imageInference', id: 'alibaba-qwen-image-3-0-pro' },
  'alibaba:qwen-image@3.5': { taskType: 'imageInference', id: 'alibaba-qwen-image-3-5' },
  'alibaba:qwen-image@layered': { taskType: 'imageInference', id: 'alibaba-qwen-image-layered' },
  'alibaba:qwen@3-tts-1.7b-base': { taskType: 'audioInference', id: 'alibaba-qwen3-tts-1-7b-base' },
  'alibaba:qwen@3-tts-1.7b-customvoice': { taskType: 'audioInference', id: 'alibaba-qwen3-tts-1-7b-customvoice' },
  'alibaba:qwen@3-tts-1.7b-voicedesign': { taskType: 'audioInference', id: 'alibaba-qwen3-tts-1-7b-voicedesign' },
  'alibaba:wan@2.6': { taskType: 'videoInference', id: 'alibaba-wan2-6' },
  'alibaba:wan@2.6-flash': { taskType: 'videoInference', id: 'alibaba-wan2-6-flash' },
  'alibaba:wan@2.6-image': { taskType: 'imageInference', id: 'alibaba-wan2-6-image' },
  'alibaba:wan@2.7': { taskType: 'videoInference', id: 'alibaba-wan2-7' },
  'alibaba:wan@2.7-image': { taskType: 'imageInference', id: 'alibaba-wan2-7-image' },
  'alibaba:wan@2.7-image-pro': { taskType: 'imageInference', id: 'alibaba-wan2-7-image-pro' },
  'alibaba:wan@3.0': { taskType: 'videoInference', id: 'alibaba-wan3-0' },
  'alibaba:wan@3.0-prime': { taskType: 'videoInference', id: 'alibaba-wan3-0-prime' },
  'anthropic:claude@fable-5': { taskType: 'textInference', id: 'anthropic-claude-fable-5' },
  'anthropic:claude@haiku-4.5': { taskType: 'textInference', id: 'anthropic-claude-haiku-4-5' },
  'anthropic:claude@opus-4.7': { taskType: 'textInference', id: 'anthropic-claude-opus-4-7' },
  'anthropic:claude@opus-4.8': { taskType: 'textInference', id: 'anthropic-claude-opus-4-8' },
  'anthropic:claude@sonnet-4.6': { taskType: 'textInference', id: 'anthropic-claude-sonnet-4-6' },
  'baidu:ernie-image@0': { taskType: 'imageInference', id: 'baidu-ernie-image' },
  'baidu:ernie-image@turbo': { taskType: 'imageInference', id: 'baidu-ernie-image-turbo' },
  'bfl:1@2': { taskType: 'imageInference', id: 'bfl-flux-1-fill-pro' },
  'bfl:1@3': { taskType: 'imageInference', id: 'bfl-flux-1-expand-pro' },
  'bfl:2@1': { taskType: 'imageInference', id: 'bfl-flux-1-1-pro' },
  'bfl:2@2': { taskType: 'imageInference', id: 'bfl-flux-1-1-pro-ultra' },
  'bfl:3@1': { taskType: 'imageInference', id: 'bfl-flux-1-kontext-pro' },
  'bfl:4@1': { taskType: 'imageInference', id: 'bfl-flux-1-kontext-max' },
  'bfl:5@1': { taskType: 'imageInference', id: 'bfl-flux-2-pro' },
  'bfl:6@1': { taskType: 'imageInference', id: 'bfl-flux-2-flex' },
  'bfl:7@1': { taskType: 'imageInference', id: 'bfl-flux-2-max' },
  'bfl:flux@3-image': { taskType: 'imageInference', id: 'bfl-flux-3-image' },
  'bfl:flux@3-image-klein': { taskType: 'imageInference', id: 'bfl-flux-3-image-klein' },
  'bfl:flux@3-image-klein-base': { taskType: 'imageInference', id: 'bfl-flux-3-image-klein-base' },
  'bfl:flux@3-video': { taskType: 'videoInference', id: 'bfl-flux-3-video' },
  'bfl:flux@3.1-image': { taskType: 'imageInference', id: 'bfl-flux-3-1-image' },
  'bfl:flux@3.1-video': { taskType: 'videoInference', id: 'bfl-flux-3-1-video' },
  'bfl:flux@erase': { taskType: 'imageInference', id: 'bfl-flux-erase' },
  'bfl:flux@outpainting': { taskType: 'imageInference', id: 'bfl-flux-outpainting' },
  'bfl:flux@video-edit-fast': { taskType: 'videoInference', id: 'bfl-flux-video-edit-fast' },
  'bfl:flux@video-upscale': { taskType: 'upscale', id: 'bfl-flux-3-upscaler' },
  'bfl:flux@vto': { taskType: 'imageInference', id: 'bfl-flux-virtual-try-on' },
  'boogu:image@0.1-edit': { taskType: 'imageInference', id: 'boogu-image-0-1-edit' },
  'boogu:image@0.1-edit-turbo': { taskType: 'imageInference', id: 'boogu-image-0-1-edit-turbo' },
  'bria:10@1': { taskType: 'imageInference', id: 'bria-3-2' },
  'bria:11@1': { taskType: 'imageInference', id: 'bria-image-replace-background' },
  'bria:2@1': { taskType: 'removeBackground', id: 'bria-rmbg-v2-0' },
  'bria:20@1': { taskType: 'imageInference', id: 'bria-fibo-2-0' },
  'bria:20@3': { taskType: 'imageInference', id: 'bria-fibo-lite' },
  'bria:21@1': { taskType: 'imageInference', id: 'bria-fibo-2-0-edit' },
  'bria:21@2': { taskType: 'imageInference', id: 'bria-fibo-edit-tools' },
  'bria:50@1': { taskType: 'upscale', id: 'bria-video-increase-resolution' },
  'bria:51@1': { taskType: 'removeBackground', id: 'bria-video-background-removal' },
  'bria:52@1': { taskType: 'upscale', id: 'bria-image-increase-resolution' },
  'bria:60@1': { taskType: 'videoInference', id: 'bria-video-eraser' },
  'bria:rmbg@3.0': { taskType: 'removeBackground', id: 'bria-rmbg-3-0' },
  'bytedance:2@1': { taskType: 'videoInference', id: 'bytedance-seedance-1-0-pro' },
  'bytedance:2@2': { taskType: 'videoInference', id: 'bytedance-seedance-1-0-pro-fast' },
  'bytedance:5@0': { taskType: 'imageInference', id: 'bytedance-seedream-4-0' },
  'bytedance:5@1': { taskType: 'videoInference', id: 'bytedance-omnihuman-1' },
  'bytedance:5@2': { taskType: 'videoInference', id: 'bytedance-omnihuman-1-5' },
  'bytedance:50@1': { taskType: 'upscale', id: 'bytedance-video-upscaler' },
  'bytedance:seed-audio@1.0': { taskType: 'audioInference', id: 'bytedance-seed-audio-1-0' },
  'bytedance:seed-audio@1.5': { taskType: 'audioInference', id: 'bytedance-seed-audio-1-5' },
  'bytedance:seed3d@3.0': { taskType: '3dInference', id: 'bytedance-seed3d-3-0' },
  'bytedance:seedance@2.0': { taskType: 'videoInference', id: 'bytedance-seedance-2-0' },
  'bytedance:seedance@2.0-fast': { taskType: 'videoInference', id: 'bytedance-seedance-2-0-fast' },
  'bytedance:seedance@2.0-mini': { taskType: 'videoInference', id: 'bytedance-seedance-2-0-mini' },
  'bytedance:seedance@2.5': { taskType: 'videoInference', id: 'bytedance-seedance-2-5' },
  'bytedance:seedance@2.5-flash': { taskType: 'videoInference', id: 'bytedance-seedance-2-5-flash' },
  'bytedance:seedance@2.6': { taskType: 'videoInference', id: 'bytedance-seedance-2-6' },
  'bytedance:seedance@2.6-flash': { taskType: 'videoInference', id: 'bytedance-seedance-2-6-flash' },
  'bytedance:seedream@4.5': { taskType: 'imageInference', id: 'bytedance-seedream-4-5' },
  'bytedance:seedream@5.0-flash': { taskType: 'imageInference', id: 'bytedance-seedream-5-0-flash' },
  'bytedance:seedream@5.0-lite': { taskType: 'imageInference', id: 'bytedance-seedream-5-0-lite' },
  'bytedance:seedream@5.0-pro': { taskType: 'imageInference', id: 'bytedance-seedream-5-0-pro' },
  'bytedance:seedream@5.5': { taskType: 'imageInference', id: 'bytedance-seedream-5-5' },
  'bytedance:video-enhancement@pro': { taskType: 'upscale', id: 'bytedance-video-enhancement-pro' },
  'bytedance:video-enhancement@standard': { taskType: 'upscale', id: 'bytedance-video-enhancement-standard' },
  'civitai:101055@128078': { taskType: 'imageInference', id: 'stabilityai-stable-diffusion-xl-v1-0-vae-fix' },
  'creatify:aurora@0': { taskType: 'videoInference', id: 'creatify-aurora-v1' },
  'creatify:aurora@fast': { taskType: 'videoInference', id: 'creatify-aurora-v1-fast' },
  'exactly:illustrative@training': { taskType: 'training', id: 'exactly-illustrative-training' },
  'exactly:photo@bright-pulse': { taskType: 'imageInference', id: 'exactly-photo-bright-pulse' },
  'exactly:photo@distant-reality': { taskType: 'imageInference', id: 'exactly-photo-distant-reality' },
  'exactly:photo@extreme-contrast': { taskType: 'imageInference', id: 'exactly-photo-extreme-contrast' },
  'exactly:photo@grain-film-look': { taskType: 'imageInference', id: 'exactly-photo-grain-film-look' },
  'exactly:photo@journey': { taskType: 'imageInference', id: 'exactly-photo-journey' },
  'exactly:photo@warm-light': { taskType: 'imageInference', id: 'exactly-photo-warm-light' },
  'fishaudio:drama@3': { taskType: 'audioInference', id: 'fish-audio-drama-3' },
  'fishaudio:s2.1@pro': { taskType: 'audioInference', id: 'fish-audio-s2-1-pro' },
  'fishaudio:s3@pro': { taskType: 'audioInference', id: 'fish-audio-s3-pro' },
  'google:3@2': { taskType: 'videoInference', id: 'google-veo-3-1' },
  'google:3@3': { taskType: 'videoInference', id: 'google-veo-3-1-fast' },
  'google:4@1': { taskType: 'imageInference', id: 'google-nano-banana' },
  'google:4@2': { taskType: 'imageInference', id: 'google-nano-banana-pro' },
  'google:4@3': { taskType: 'imageInference', id: 'google-nano-banana-2' },
  'google:gemini-nano-banana@3': { taskType: 'imageInference', id: 'google-gemini-nano-banana-3' },
  'google:gemini-transcribe@1': { taskType: 'caption', id: 'google-gemini-transcribe-1' },
  'google:gemini@3-flash': { taskType: 'textInference', id: 'google-gemini-3-flash' },
  'google:gemini@3.1-flash-lite': { taskType: 'textInference', id: 'google-gemini-3-1-flash-lite' },
  'google:gemini@3.1-pro': { taskType: 'textInference', id: 'google-gemini-3-1-pro' },
  'google:gemini@3.5-flash': { taskType: 'textInference', id: 'google-gemini-3-5-flash' },
  'google:gemini@3.8-flash-lite-tts': { taskType: 'audioInference', id: 'google-gemini-3-8-flash-lite-tts' },
  'google:gemini@3.8-flash-tts': { taskType: 'audioInference', id: 'google-gemini-3-8-flash-tts' },
  'google:gemini@omni-flash-1.2': { taskType: 'videoInference', id: 'google-gemini-omni-flash-1-2' },
  'google:lyria@3-clip': { taskType: 'audioInference', id: 'google-lyria-3-clip' },
  'google:lyria@3-pro': { taskType: 'audioInference', id: 'google-lyria-3-pro' },
  'google:lyria@4': { taskType: 'audioInference', id: 'google-lyria-4' },
  'google:nano-banana@2-lite': { taskType: 'imageInference', id: 'google-nano-banana-2-lite' },
  'google:nano-banana@2.1': { taskType: 'imageInference', id: 'google-nano-banana-2-1' },
  'google:veo@3.1-lite': { taskType: 'videoInference', id: 'google-veo-3-1-lite' },
  'heygen:avatar@4': { taskType: 'videoInference', id: 'heygen-avatar-iv' },
  'heygen:avatar@5': { taskType: 'videoInference', id: 'heygen-avatar-v' },
  'heygen:avatar@6': { taskType: 'videoInference', id: 'heygen-avatar-6' },
  'heygen:avatar@6-turbo': { taskType: 'videoInference', id: 'heygen-avatar-6-turbo' },
  'heygen:video-agent@0': { taskType: 'videoInference', id: 'heygen-video-agent' },
  'heygen:video-translate@1.0': { taskType: 'videoInference', id: 'heygen-video-translate-1-0' },
  'heygen:video@1.0': { taskType: 'videoInference', id: 'heygen-video-1-0' },
  'heygen:voice@1.0': { taskType: 'audioInference', id: 'heygen-voice-1-0' },
  'heygen:voice@1.0-turbo': { taskType: 'audioInference', id: 'heygen-voice-1-0-turbo' },
  'heygen:voice@1.0-turbo-free': { taskType: 'audioInference', id: 'heygen-voice-1-0-turbo-free' },
  'hyper3d:rodin@gen-2': { taskType: '3dInference', id: 'hyper3d-rodin-gen-2' },
  'hyper3d:rodin@gen-2.5': { taskType: '3dInference', id: 'hyper3d-rodin-gen-2-5' },
  'hyper3d:smart-low-poly@0': { taskType: '3dInference', id: 'hyper3d-smart-low-poly' },
  'ideogram:2@1': { taskType: 'imageInference', id: 'ideogram-2a' },
  'ideogram:2@2': { taskType: 'imageInference', id: 'ideogram-2a-remix' },
  'ideogram:3@1': { taskType: 'imageInference', id: 'ideogram-2-0' },
  'ideogram:3@2': { taskType: 'imageInference', id: 'ideogram-2-0-remix' },
  'ideogram:4.5@0': { taskType: 'imageInference', id: 'ideogram-4-5' },
  'ideogram:4.5@precise-edit': { taskType: 'imageInference', id: 'ideogram-4-5-precise-edit' },
  'ideogram:4.6@0': { taskType: 'imageInference', id: 'ideogram-4-6' },
  'ideogram:4.6@layerize': { taskType: 'imageInference', id: 'ideogram-4-6-layerize' },
  'ideogram:4.6@precise-edit': { taskType: 'imageInference', id: 'ideogram-4-6-precise-edit' },
  'ideogram:4@0': { taskType: 'imageInference', id: 'ideogram-4-0' },
  'ideogram:4@1': { taskType: 'imageInference', id: 'ideogram-3-0' },
  'ideogram:4@2': { taskType: 'imageInference', id: 'ideogram-3-0-remix' },
  'ideogram:4@3': { taskType: 'imageInference', id: 'ideogram-3-0-edit' },
  'ideogram:4@4': { taskType: 'imageInference', id: 'ideogram-3-0-reframe' },
  'ideogram:4@5': { taskType: 'imageInference', id: 'ideogram-3-0-replace-background' },
  'ideogram:4@q': { taskType: 'imageInference', id: 'ideogram-4-0q' },
  'ideogram:4@remix': { taskType: 'imageInference', id: 'ideogram-4-0-remix' },
  'ideogram:layerize-text@0': { taskType: 'imageInference', id: 'ideogram-layerize-text' },
  'ideogram:object-remover@0': { taskType: 'imageInference', id: 'ideogram-object-remover' },
  'ideogram:remove-background@0': { taskType: 'removeBackground', id: 'ideogram-remove-background' },
  'ideogram:vector@1.0': { taskType: 'vectorize', id: 'ideogram-vector-1-0' },
  'inworld:tts@2': { taskType: 'audioInference', id: 'inworld-tts-2' },
  'klingai:6@0': { taskType: 'videoInference', id: 'klingai-2-5-turbo-standard' },
  'klingai:6@1': { taskType: 'videoInference', id: 'klingai-2-5-turbo-pro' },
  'klingai:7@1': { taskType: 'videoInference', id: 'klingai-lip-sync' },
  'klingai:avatar@2.0-pro': { taskType: 'videoInference', id: 'klingai-avatar-2-0-pro' },
  'klingai:avatar@2.0-standard': { taskType: 'videoInference', id: 'klingai-avatar-2-0-standard' },
  'klingai:kling-image@3': { taskType: 'imageInference', id: 'klingai-image-3-0' },
  'klingai:kling-image@4.0': { taskType: 'imageInference', id: 'klingai-image-4-0' },
  'klingai:kling-image@o1': { taskType: 'imageInference', id: 'klingai-image-o1' },
  'klingai:kling-image@o3': { taskType: 'imageInference', id: 'klingai-image-o3' },
  'klingai:kling-video@2.6-pro': { taskType: 'videoInference', id: 'klingai-video-2-6-pro' },
  'klingai:kling-video@2.6-standard': { taskType: 'videoInference', id: 'klingai-video-2-6-standard' },
  'klingai:kling-video@3-4k': { taskType: 'videoInference', id: 'klingai-video-3-0-4k' },
  'klingai:kling-video@3-pro': { taskType: 'videoInference', id: 'klingai-video-3-0-pro' },
  'klingai:kling-video@3-standard': { taskType: 'videoInference', id: 'klingai-video-3-0-standard' },
  'klingai:kling-video@3.0-turbo': { taskType: 'videoInference', id: 'klingai-video-3-0-turbo' },
  'klingai:kling-video@4.0': { taskType: 'videoInference', id: 'klingai-video-4-0' },
  'klingai:kling-video@4.0-flash': { taskType: 'videoInference', id: 'klingai-video-4-0-flash' },
  'klingai:kling-video@4.5-preview': { taskType: 'videoInference', id: 'klingai-video-4-5-preview' },
  'klingai:kling-video@o3-4k': { taskType: 'videoInference', id: 'klingai-video-3-0-omni-4k' },
  'klingai:kling-video@o3-pro': { taskType: 'videoInference', id: 'klingai-video-3-0-omni-pro' },
  'klingai:kling-video@o3-standard': { taskType: 'videoInference', id: 'klingai-video-3-0-omni-standard' },
  'klingai:kling@o1': { taskType: 'videoInference', id: 'klingai-video-o1-pro' },
  'klingai:kling@o1-standard': { taskType: 'videoInference', id: 'klingai-video-o1-standard' },
  'krea:krea@2-large': { taskType: 'imageInference', id: 'krea-2-large' },
  'krea:krea@2-medium': { taskType: 'imageInference', id: 'krea-2-medium' },
  'krea:krea@2-medium-turbo': { taskType: 'imageInference', id: 'krea-2-medium-turbo' },
  'krea:krea@2-raw': { taskType: 'imageInference', id: 'krea-2-raw' },
  'krea:krea@2-turbo': { taskType: 'imageInference', id: 'krea-2-turbo' },
  'krea:krea@3': { taskType: 'imageInference', id: 'krea-3' },
  'lightricks:ltx@2': { taskType: 'videoInference', id: 'lightricks-ltx-2' },
  'lightricks:ltx@2.3': { taskType: 'videoInference', id: 'lightricks-ltx-2-3' },
  'lightricks:ltx@2.3-fast': { taskType: 'videoInference', id: 'lightricks-ltx-2-3-fast' },
  'lightricks:ltx@2.3-pro': { taskType: 'videoInference', id: 'lightricks-ltx-2-3-pro' },
  'lightricks:ltx@2.5-fast': { taskType: 'videoInference', id: 'lightricks-ltx-2-5-fast' },
  'lightricks:ltx@2.5-pro': { taskType: 'videoInference', id: 'lightricks-ltx-2-5-pro' },
  'lightricks:ltx@compositing': { taskType: 'videoInference', id: 'lightricks-ltx-compositing' },
  'lightricks:ltx@reframe': { taskType: 'videoInference', id: 'lightricks-ltx-reframe' },
  'lightricks:ltx@shot-edit': { taskType: 'videoInference', id: 'lightricks-ltx-shot-edit' },
  'luma:ray@3.2': { taskType: 'videoInference', id: 'luma-ray3-2' },
  'luma:uni@1': { taskType: 'imageInference', id: 'luma-uni-1' },
  'luma:uni@1-max': { taskType: 'imageInference', id: 'luma-uni-1-max' },
  'meshy:meshy@6': { taskType: '3dInference', id: 'meshy-6' },
  'meshy:meshy@7.5': { taskType: '3dInference', id: 'meshy-7-5' },
  'meta:muse@image': { taskType: 'imageInference', id: 'meta-muse-image' },
  'meta:muse@image-2': { taskType: 'imageInference', id: 'meta-muse-image-2' },
  'meta:muse@video-2': { taskType: 'videoInference', id: 'meta-muse-video-2' },
  'meta:sam@3d': { taskType: '3dInference', id: 'meta-sam-3d-objects' },
  'microsoft:mai-transcribe@2.5': { taskType: 'caption', id: 'microsoft-mai-transcribe-2-5' },
  'microsoft:mai-voice@2.1': { taskType: 'audioInference', id: 'microsoft-mai-voice-2-1' },
  'microsoft:mai-voice@2.1-flash': { taskType: 'audioInference', id: 'microsoft-mai-voice-2-1-flash' },
  'microsoft:trellis-2@4b': { taskType: '3dInference', id: 'microsoft-trellis-2' },
  'minimax:1@1': { taskType: 'videoInference', id: 'minimax-01' },
  'minimax:2@1': { taskType: 'videoInference', id: 'minimax-01-director' },
  'minimax:2@3': { taskType: 'videoInference', id: 'minimax-01-live' },
  'minimax:3@1': { taskType: 'videoInference', id: 'minimax-hailuo-02' },
  'minimax:4@1': { taskType: 'videoInference', id: 'minimax-hailuo-2-3' },
  'minimax:4@2': { taskType: 'videoInference', id: 'minimax-hailuo-2-3-fast' },
  'minimax:h3@0': { taskType: 'videoInference', id: 'minimax-h3' },
  'minimax:h3@fast': { taskType: 'videoInference', id: 'minimax-h3-fast' },
  'minimax:h3@highspeed': { taskType: 'videoInference', id: 'minimax-h3-highspeed' },
  'minimax:h3@image': { taskType: 'imageInference', id: 'minimax-h3-image' },
  'minimax:h3@image-highspeed': { taskType: 'imageInference', id: 'minimax-h3-image-highspeed' },
  'minimax:h3@lite': { taskType: 'videoInference', id: 'minimax-h3-lite' },
  'minimax:h3@max': { taskType: 'videoInference', id: 'minimax-h3-max' },
  'minimax:h3@max-turbo': { taskType: 'videoInference', id: 'minimax-h3-max-turbo' },
  'minimax:m3@0': { taskType: 'textInference', id: 'minimax-m3' },
  'minimax:music@2.6': { taskType: 'audioInference', id: 'minimax-music-2-6' },
  'minimax:music@cover': { taskType: 'audioInference', id: 'minimax-music-cover' },
  'minimax:speech@02': { taskType: 'audioInference', id: 'minimax-speech-02' },
  'minimax:speech@2.8': { taskType: 'audioInference', id: 'minimax-speech-2-8' },
  'mirelo:1@1': { taskType: 'audioInference', id: 'mirelo-sfx-1-5' },
  'openai:gpt-image@2': { taskType: 'imageInference', id: 'openai-gpt-image-2' },
  'openai:gpt-image@2.5-flare': { taskType: 'imageInference', id: 'openai-gpt-image-2-5-flare' },
  'openai:gpt-image@2.5-sunburst': { taskType: 'imageInference', id: 'openai-gpt-image-2-5-sunburst' },
  'openai:gpt-image@2.6-flare': { taskType: 'imageInference', id: 'openai-gpt-image-2-6-flare' },
  'openai:gpt-image@2.6-sunburst': { taskType: 'imageInference', id: 'openai-gpt-image-2-6-sunburst' },
  'openai:gpt@5.4': { taskType: 'textInference', id: 'openai-gpt-5-4' },
  'openai:gpt@5.4-mini': { taskType: 'textInference', id: 'openai-gpt-5-4-mini' },
  'openai:gpt@5.4-nano': { taskType: 'textInference', id: 'openai-gpt-5-4-nano' },
  'openai:gpt@5.4-pro': { taskType: 'textInference', id: 'openai-gpt-5-4-pro' },
  'openai:gpt@5.5': { taskType: 'textInference', id: 'openai-gpt-5-5' },
  'picsart:1@1': { taskType: 'vectorize', id: 'picsart-image-vectorizer' },
  'pixverse:1@1': { taskType: 'videoInference', id: 'pixverse-v3-5' },
  'pixverse:1@2': { taskType: 'videoInference', id: 'pixverse-v4' },
  'pixverse:1@3': { taskType: 'videoInference', id: 'pixverse-v4-5' },
  'pixverse:1@5': { taskType: 'videoInference', id: 'pixverse-v5' },
  'pixverse:1@5-fast': { taskType: 'videoInference', id: 'pixverse-v5-fast' },
  'pixverse:1@6': { taskType: 'videoInference', id: 'pixverse-v5-5' },
  'pixverse:1@7': { taskType: 'videoInference', id: 'pixverse-v5-6' },
  'pixverse:1@8': { taskType: 'videoInference', id: 'pixverse-v6' },
  'pixverse:lipsync@1': { taskType: 'videoInference', id: 'pixverse-lipsync' },
  'pixverse:modify@0': { taskType: 'videoInference', id: 'pixverse-modify' },
  'pixverse:pixverse@6-max': { taskType: 'videoInference', id: 'pixverse-v6-max' },
  'pixverse:pixverse@7': { taskType: 'videoInference', id: 'pixverse-v7' },
  'prunaai:1@1': { taskType: 'imageInference', id: 'prunaai-p-image' },
  'prunaai:2@1': { taskType: 'imageInference', id: 'prunaai-p-image-edit' },
  'prunaai:p-image@2': { taskType: 'imageInference', id: 'prunaai-p-image-2' },
  'prunaai:p-image@ideogram': { taskType: 'imageInference', id: 'prunaai-p-image-ideogram' },
  'prunaai:p-image@try-on': { taskType: 'imageInference', id: 'prunaai-p-image-try-on' },
  'prunaai:p-image@upscale': { taskType: 'upscale', id: 'prunaai-p-image-upscale' },
  'prunaai:p-video@0': { taskType: 'videoInference', id: 'prunaai-p-video' },
  'prunaai:p-video@2': { taskType: 'videoInference', id: 'prunaai-p-video-2' },
  'prunaai:p-video@2-pro': { taskType: 'videoInference', id: 'prunaai-p-video-2-pro' },
  'prunaai:p-video@2-pro-avatar': { taskType: 'videoInference', id: 'prunaai-p-video-2-pro-avatar' },
  'prunaai:p-video@2-pro-lipsync': { taskType: 'videoInference', id: 'prunaai-p-video-2-pro-lipsync' },
  'prunaai:p-video@2-pro-replace': { taskType: 'videoInference', id: 'prunaai-p-video-2-pro-replace' },
  'prunaai:p-video@animate': { taskType: 'videoInference', id: 'prunaai-p-video-animate' },
  'prunaai:p-video@avatar': { taskType: 'videoInference', id: 'prunaai-p-video-avatar' },
  'prunaai:p-video@edit': { taskType: 'videoInference', id: 'prunaai-p-video-edit' },
  'prunaai:p-video@replace': { taskType: 'videoInference', id: 'prunaai-p-video-replace' },
  'prunaai:p-video@upscale': { taskType: 'upscale', id: 'prunaai-p-video-upscale' },
  'recraft:1@1': { taskType: 'vectorize', id: 'recraft-vectorize' },
  'recraft:remove-background@0': { taskType: 'removeBackground', id: 'recraft-remove-background' },
  'recraft:v4-pro@0': { taskType: 'imageInference', id: 'recraft-v4-pro' },
  'recraft:v4-pro@vector': { taskType: 'vectorize', id: 'recraft-v4-pro-vector' },
  'recraft:v4.1-pro@0': { taskType: 'imageInference', id: 'recraft-v4-1-pro' },
  'recraft:v4.1-utility-pro@0': { taskType: 'imageInference', id: 'recraft-v4-1-utility-pro' },
  'recraft:v4.1-utility@0': { taskType: 'imageInference', id: 'recraft-v4-1-utility' },
  'recraft:v4.1@0': { taskType: 'imageInference', id: 'recraft-v4-1' },
  'recraft:v4.1@flash': { taskType: 'imageInference', id: 'recraft-v4-1-flash' },
  'recraft:v4@0': { taskType: 'imageInference', id: 'recraft-v4' },
  'recraft:v4@styles': { taskType: 'imageInference', id: 'recraft-v4-styles' },
  'recraft:v4@styles-pro': { taskType: 'imageInference', id: 'recraft-v4-styles-pro' },
  'recraft:v4@styles-pro-vector': { taskType: 'vectorize', id: 'recraft-v4-styles-pro-vector' },
  'recraft:v4@styles-vector': { taskType: 'vectorize', id: 'recraft-v4-styles-vector' },
  'recraft:v4@vector': { taskType: 'vectorize', id: 'recraft-v4-vector' },
  'rundiffusion:110@101': { taskType: 'imageInference', id: 'rundiffusion-juggernaut-lightning-flux' },
  'rundiffusion:120@100': { taskType: 'imageInference', id: 'rundiffusion-juggernaut-base-flux' },
  'rundiffusion:130@100': { taskType: 'imageInference', id: 'rundiffusion-juggernaut-pro-flux' },
  'rundiffusion:200@100': { taskType: 'imageInference', id: 'rundiffusion-juggernaut-z' },
  'rundiffusion:300@100': { taskType: 'imageInference', id: 'rundiffusion-juggernaut-z-fast' },
  'runware:100@1': { taskType: 'imageInference', id: 'bfl-flux-1-schnell' },
  'runware:101@1': { taskType: 'imageInference', id: 'bfl-flux-1-dev' },
  'runware:102@1': { taskType: 'imageInference', id: 'bfl-flux-1-fill-dev' },
  'runware:106@1': { taskType: 'imageInference', id: 'bfl-flux-1-kontext-dev' },
  'runware:107@1': { taskType: 'imageInference', id: 'krea-flux-1-krea-dev' },
  'runware:108@1': { taskType: 'imageInference', id: 'alibaba-qwen-image' },
  'runware:108@20': { taskType: 'imageInference', id: 'alibaba-qwen-image-edit' },
  'runware:108@22': { taskType: 'imageInference', id: 'alibaba-qwen-image-edit-plus' },
  'runware:109@1': { taskType: 'removeBackground', id: 'rembg-v1-4' },
  'runware:111@1': { taskType: 'imageInference', id: 'flux-1-dev-srpo' },
  'runware:112@1': { taskType: 'removeBackground', id: 'birefnet-v1-base' },
  'runware:112@10': { taskType: 'removeBackground', id: 'birefnet-portrait' },
  'runware:112@2': { taskType: 'removeBackground', id: 'birefnet-v1-base-cod' },
  'runware:112@3': { taskType: 'removeBackground', id: 'birefnet-dis' },
  'runware:112@5': { taskType: 'removeBackground', id: 'birefnet-general' },
  'runware:112@6': { taskType: 'removeBackground', id: 'birefnet-general-resolution-512x512-fp16' },
  'runware:112@7': { taskType: 'removeBackground', id: 'birefnet-hrsod-dhu' },
  'runware:112@8': { taskType: 'removeBackground', id: 'birefnet-massive-tr-dis5k-tr-tes' },
  'runware:112@9': { taskType: 'removeBackground', id: 'birefnet-matting' },
  'runware:150@2': { taskType: 'caption', id: 'meta-llava-1-6-mistral-7b' },
  'runware:151@1': { taskType: 'caption', id: 'openai-clip-vit-l-14' },
  'runware:152@1': { taskType: 'caption', id: 'alibaba-qwen2-5-vl-3b-instruct' },
  'runware:152@2': { taskType: 'caption', id: 'alibaba-qwen2-5-vl-7b-instruct' },
  'runware:152@50': { taskType: 'caption', id: 'qwen2-5-vl-7b-age-detector' },
  'runware:153@1': { taskType: 'caption', id: 'vit-age-classifier' },
  'runware:154@1': { taskType: 'caption', id: 'open-age-detection' },
  'runware:201@1': { taskType: 'videoInference', id: 'alibaba-wan2-5-preview' },
  'runware:201@10': { taskType: 'imageInference', id: 'alibaba-wan2-5-preview-image' },
  'runware:300@1': { taskType: 'imageInference', id: 'object-eraser' },
  'runware:35@1': { taskType: 'imageMasking', id: 'yolov8n-face' },
  'runware:35@10': { taskType: 'imageMasking', id: 'mediapipe-eyes-lips-mesh' },
  'runware:35@11': { taskType: 'imageMasking', id: 'mediapipe-nose-eyes-mesh' },
  'runware:35@12': { taskType: 'imageMasking', id: 'mediapipe-nose-lips-mesh' },
  'runware:35@13': { taskType: 'imageMasking', id: 'mediapipe-nose-mesh' },
  'runware:35@14': { taskType: 'imageMasking', id: 'mediapipe-lips-mesh' },
  'runware:35@15': { taskType: 'imageMasking', id: 'mediapipe-eyes-mesh' },
  'runware:35@2': { taskType: 'imageMasking', id: 'yolov8s-face' },
  'runware:35@3': { taskType: 'imageMasking', id: 'yolov8n-hand' },
  'runware:35@4': { taskType: 'imageMasking', id: 'yolov8n-person-seg' },
  'runware:35@5': { taskType: 'imageMasking', id: 'yolov8s-person-seg' },
  'runware:35@6': { taskType: 'imageMasking', id: 'mediapipe-face-full' },
  'runware:35@7': { taskType: 'imageMasking', id: 'mediapipe-face-short' },
  'runware:35@8': { taskType: 'imageMasking', id: 'mediapipe-face-mesh' },
  'runware:35@9': { taskType: 'imageMasking', id: 'mediapipe-face-mesh-eyes-only' },
  'runware:400@1': { taskType: 'imageInference', id: 'bfl-flux-2-dev' },
  'runware:400@2': { taskType: 'imageInference', id: 'bfl-flux-2-klein-9b' },
  'runware:400@3': { taskType: 'imageInference', id: 'bfl-flux-2-klein-9b-base' },
  'runware:400@4': { taskType: 'imageInference', id: 'bfl-flux-2-klein-4b' },
  'runware:400@5': { taskType: 'imageInference', id: 'bfl-flux-2-klein-4b-base' },
  'runware:400@6': { taskType: 'imageInference', id: 'bfl-flux-2-klein-9b-kv' },
  'runware:5@1': { taskType: 'imageInference', id: 'stabilityai-stable-diffusion-3' },
  'runware:500@1': { taskType: 'upscale', id: 'clarity' },
  'runware:501@1': { taskType: 'upscale', id: 'ccsr' },
  'runware:502@1': { taskType: 'upscale', id: 'stable-diffusion-latent-upscaler' },
  'runware:503@1': { taskType: 'upscale', id: 'swinir' },
  'runware:504@1': { taskType: 'upscale', id: 'real-esrgan' },
  'runware:97@1': { taskType: 'imageInference', id: 'hidream-i1-full' },
  'runware:97@2': { taskType: 'imageInference', id: 'hidream-i1-dev' },
  'runware:97@3': { taskType: 'imageInference', id: 'hidream-i1-fast' },
  'runware:ace-step@v1.5-base': { taskType: 'audioInference', id: 'ace-step-v1-5-base' },
  'runware:ace-step@v1.5-turbo': { taskType: 'audioInference', id: 'ace-step-v1-5-turbo' },
  'runware:ace-step@v1.5-xl-base': { taskType: 'audioInference', id: 'ace-step-v1-5-xl-base' },
  'runware:ace-step@v1.5-xl-sft': { taskType: 'audioInference', id: 'ace-step-v1-5-xl-sft' },
  'runware:ace-step@v1.5-xl-turbo': { taskType: 'audioInference', id: 'ace-step-v1-5-xl-turbo' },
  'runware:controlnet-preprocess@canny': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-canny' },
  'runware:controlnet-preprocess@depth': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-depth' },
  'runware:controlnet-preprocess@lineart': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-lineart' },
  'runware:controlnet-preprocess@lineart-anime': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-lineart-anime' },
  'runware:controlnet-preprocess@mlsd': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-mlsd' },
  'runware:controlnet-preprocess@normalbae': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-normalbae' },
  'runware:controlnet-preprocess@openpose': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-openpose' },
  'runware:controlnet-preprocess@scribble': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-scribble' },
  'runware:controlnet-preprocess@seg': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-seg' },
  'runware:controlnet-preprocess@shuffle': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-shuffle' },
  'runware:controlnet-preprocess@softedge': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-softedge' },
  'runware:controlnet-preprocess@tile': { taskType: 'controlNetPreprocess', id: 'controlnet-preprocess-tile' },
  'runware:ffmpeg@0': { taskType: 'tools', id: 'ffmpeg' },
  'runware:flux-1-dev@style-lora-training': { taskType: 'training', id: 'runware-flux-1-dev-style-lora-training' },
  'runware:flux-2-klein-4b@style-lora-training': { taskType: 'training', id: 'runware-flux-2-klein-4b-style-lora-training' },
  'runware:flux-2-klein-9b@style-lora-training': { taskType: 'training', id: 'runware-flux-2-klein-9b-style-lora-training' },
  'runware:kandinsky-5.0-image-lite@1': { taskType: 'imageInference', id: 'kandinsky-5-0-image-lite' },
  'runware:llama-3.1-8b@prompt-enhancer': { taskType: 'promptEnhance', id: 'llama-3-1-8b-prompt-enhancer' },
  'runware:qwen-image@style-lora-training': { taskType: 'training', id: 'runware-qwen-image-style-lora-training' },
  'runware:twinflow-z-image-turbo@0': { taskType: 'imageInference', id: 'twinflow-z-image-turbo' },
  'runware:z-image@0': { taskType: 'imageInference', id: 'alibaba-z-image' },
  'runware:z-image@style-lora-training': { taskType: 'training', id: 'runware-z-image-style-lora-training' },
  'runware:z-image@turbo': { taskType: 'imageInference', id: 'alibaba-z-image-turbo' },
  'runway:1@1': { taskType: 'videoInference', id: 'runway-gen-4-turbo' },
  'runway:1@2': { taskType: 'videoInference', id: 'runway-gen-4-5' },
  'runway:4@1': { taskType: 'imageInference', id: 'runway-gen-4-image' },
  'runway:4@2': { taskType: 'imageInference', id: 'runway-gen-4-image-turbo' },
  'runway:aleph@2.0': { taskType: 'videoInference', id: 'runway-aleph-2-0' },
  'skywork:skyreels@v4': { taskType: 'videoInference', id: 'skywork-skyreels-v4' },
  'sourceful:riverflow-2.0@fast': { taskType: 'imageInference', id: 'sourceful-riverflow-2-0-fast' },
  'sourceful:riverflow-2.0@pro': { taskType: 'imageInference', id: 'sourceful-riverflow-2-0-pro' },
  'sourceful:riverflow-2.5@fast': { taskType: 'imageInference', id: 'sourceful-riverflow-2-5-fast' },
  'sourceful:riverflow-2.5@pro': { taskType: 'imageInference', id: 'sourceful-riverflow-2-5-pro' },
  'sync:3@0': { taskType: 'videoInference', id: 'sync-3' },
  'sync:lipsync-2-pro@1': { taskType: 'videoInference', id: 'sync-lipsync-2-pro' },
  'sync:lipsync-2@1': { taskType: 'videoInference', id: 'sync-lipsync-2' },
  'sync:react-1@1': { taskType: 'videoInference', id: 'sync-react-1' },
  'tencent:hunyuan-3d@3.1-pro': { taskType: '3dInference', id: 'tencent-hunyuan-3d-3-1-pro' },
  'tencent:hunyuan-3d@3.1-rapid': { taskType: '3dInference', id: 'tencent-hunyuan-3d-3-1-rapid' },
  'tencent:hunyuan-3d@3.6': { taskType: '3dInference', id: 'tencent-hunyuan-3d-3-6' },
  'tencent:hy-image@3.5': { taskType: 'imageInference', id: 'tencent-hy-image-3-5' },
  'topazlabs:aion@1': { taskType: 'videoInference', id: 'topazlabs-aion-1' },
  'topazlabs:apollo-fast@2': { taskType: 'videoInference', id: 'topazlabs-apollo-fast-2' },
  'topazlabs:apollo@8': { taskType: 'videoInference', id: 'topazlabs-apollo-8' },
  'topazlabs:chronos-fast@3': { taskType: 'videoInference', id: 'topazlabs-chronos-fast-3' },
  'topazlabs:chronos@2': { taskType: 'videoInference', id: 'topazlabs-chronos-2' },
  'topazlabs:face-recovery@3': { taskType: 'upscale', id: 'topazlabs-face-recovery-3' },
  'topazlabs:hyperion-bit-depth@3': { taskType: 'videoInference', id: 'topazlabs-hyperion-bit-depth-3' },
  'topazlabs:hyperion-hdr@3': { taskType: 'videoInference', id: 'topazlabs-hyperion-hdr-3' },
  'topazlabs:proteus@4': { taskType: 'upscale', id: 'topazlabs-proteus-4' },
  'topazlabs:starlight-precise@2.5': { taskType: 'upscale', id: 'topazlabs-starlight-precise-2-5' },
  'topazlabs:starlight@2.7': { taskType: 'upscale', id: 'topazlabs-starlight-2-7' },
  'topazlabs:wonder@3.5': { taskType: 'upscale', id: 'topazlabs-wonder-3-5' },
  'topazlabs:wonder@4': { taskType: 'upscale', id: 'topazlabs-wonder-4' },
  'tripo:p2@0': { taskType: '3dInference', id: 'tripo-p2' },
  'tripo:v3.1@0': { taskType: '3dInference', id: 'tripo-v3-1' },
  'tripo:v3.5@0': { taskType: '3dInference', id: 'tripo-v3-5' },
  'veed:fabric@1.0-hosted': { taskType: 'videoInference', id: 'veed-fabric-1-0-hosted' },
  'vidu:1@0': { taskType: 'videoInference', id: 'vidu-q1-classic' },
  'vidu:1@1': { taskType: 'videoInference', id: 'vidu-q1' },
  'vidu:2@0': { taskType: 'videoInference', id: 'vidu-2-0' },
  'vidu:3@1': { taskType: 'videoInference', id: 'vidu-q2-pro' },
  'vidu:3@2': { taskType: 'videoInference', id: 'vidu-q2-turbo' },
  'vidu:4@1': { taskType: 'videoInference', id: 'vidu-q3' },
  'vidu:4@2': { taskType: 'videoInference', id: 'vidu-q3-turbo' },
  'vidu:q1@image': { taskType: 'imageInference', id: 'vidu-q1-image' },
  'vidu:q4@preview': { taskType: 'videoInference', id: 'vidu-q4-preview' },
  'xai:grok-imagine@image': { taskType: 'imageInference', id: 'xai-grok-imagine-image' },
  'xai:grok-imagine@image-2.0': { taskType: 'imageInference', id: 'xai-grok-imagine-image-2-0' },
  'xai:grok-imagine@video': { taskType: 'videoInference', id: 'xai-grok-imagine-video' },
  'xai:grok-imagine@video-1.5': { taskType: 'videoInference', id: 'xai-grok-imagine-video-1-5' },
  'xai:grok-imagine@video-1.5-lite': { taskType: 'videoInference', id: 'xai-grok-imagine-video-1-5-lite' },
  'xai:grok@4.3': { taskType: 'textInference', id: 'xai-grok-4-3' },
  'xai:tts@0': { taskType: 'audioInference', id: 'xai-tts' },
  'zai:glm@5.1': { taskType: 'textInference', id: 'zai-glm-5-1' }
}

/** The AIR of every curated model. */
export type ModelAIR =
  | 'alibaba:happyhorse@1.0'
  | 'alibaba:happyhorse@1.1'
  | 'alibaba:happyoyster@1.5-adventure'
  | 'alibaba:happywan@0'
  | 'alibaba:happywan@prime'
  | 'alibaba:qwen-audio@3.1-asr-flash-filetrans'
  | 'alibaba:qwen-audio@3.1-tts-flash'
  | 'alibaba:qwen-audio@3.1-tts-next'
  | 'alibaba:qwen-audio@3.1-tts-plus'
  | 'alibaba:qwen-image-edit@2511'
  | 'alibaba:qwen-image@2.0'
  | 'alibaba:qwen-image@2.0-pro'
  | 'alibaba:qwen-image@2.1-pro'
  | 'alibaba:qwen-image@2.1-turbo'
  | 'alibaba:qwen-image@2512'
  | 'alibaba:qwen-image@3.0'
  | 'alibaba:qwen-image@3.0-pro'
  | 'alibaba:qwen-image@3.5'
  | 'alibaba:qwen-image@layered'
  | 'alibaba:qwen@3-tts-1.7b-base'
  | 'alibaba:qwen@3-tts-1.7b-customvoice'
  | 'alibaba:qwen@3-tts-1.7b-voicedesign'
  | 'alibaba:wan@2.6'
  | 'alibaba:wan@2.6-flash'
  | 'alibaba:wan@2.6-image'
  | 'alibaba:wan@2.7'
  | 'alibaba:wan@2.7-image'
  | 'alibaba:wan@2.7-image-pro'
  | 'alibaba:wan@3.0'
  | 'alibaba:wan@3.0-prime'
  | 'anthropic:claude@fable-5'
  | 'anthropic:claude@haiku-4.5'
  | 'anthropic:claude@opus-4.7'
  | 'anthropic:claude@opus-4.8'
  | 'anthropic:claude@sonnet-4.6'
  | 'baidu:ernie-image@0'
  | 'baidu:ernie-image@turbo'
  | 'bfl:1@2'
  | 'bfl:1@3'
  | 'bfl:2@1'
  | 'bfl:2@2'
  | 'bfl:3@1'
  | 'bfl:4@1'
  | 'bfl:5@1'
  | 'bfl:6@1'
  | 'bfl:7@1'
  | 'bfl:flux@3-image'
  | 'bfl:flux@3-image-klein'
  | 'bfl:flux@3-image-klein-base'
  | 'bfl:flux@3-video'
  | 'bfl:flux@3.1-image'
  | 'bfl:flux@3.1-video'
  | 'bfl:flux@erase'
  | 'bfl:flux@outpainting'
  | 'bfl:flux@video-edit-fast'
  | 'bfl:flux@video-upscale'
  | 'bfl:flux@vto'
  | 'boogu:image@0.1-edit'
  | 'boogu:image@0.1-edit-turbo'
  | 'bria:10@1'
  | 'bria:11@1'
  | 'bria:2@1'
  | 'bria:20@1'
  | 'bria:20@3'
  | 'bria:21@1'
  | 'bria:21@2'
  | 'bria:50@1'
  | 'bria:51@1'
  | 'bria:52@1'
  | 'bria:60@1'
  | 'bria:rmbg@3.0'
  | 'bytedance:2@1'
  | 'bytedance:2@2'
  | 'bytedance:5@0'
  | 'bytedance:5@1'
  | 'bytedance:5@2'
  | 'bytedance:50@1'
  | 'bytedance:seed-audio@1.0'
  | 'bytedance:seed-audio@1.5'
  | 'bytedance:seed3d@3.0'
  | 'bytedance:seedance@2.0'
  | 'bytedance:seedance@2.0-fast'
  | 'bytedance:seedance@2.0-mini'
  | 'bytedance:seedance@2.5'
  | 'bytedance:seedance@2.5-flash'
  | 'bytedance:seedance@2.6'
  | 'bytedance:seedance@2.6-flash'
  | 'bytedance:seedream@4.5'
  | 'bytedance:seedream@5.0-flash'
  | 'bytedance:seedream@5.0-lite'
  | 'bytedance:seedream@5.0-pro'
  | 'bytedance:seedream@5.5'
  | 'bytedance:video-enhancement@pro'
  | 'bytedance:video-enhancement@standard'
  | 'civitai:101055@128078'
  | 'creatify:aurora@0'
  | 'creatify:aurora@fast'
  | 'exactly:illustrative@training'
  | 'exactly:photo@bright-pulse'
  | 'exactly:photo@distant-reality'
  | 'exactly:photo@extreme-contrast'
  | 'exactly:photo@grain-film-look'
  | 'exactly:photo@journey'
  | 'exactly:photo@warm-light'
  | 'fishaudio:drama@3'
  | 'fishaudio:s2.1@pro'
  | 'fishaudio:s3@pro'
  | 'google:3@2'
  | 'google:3@3'
  | 'google:4@1'
  | 'google:4@2'
  | 'google:4@3'
  | 'google:gemini-nano-banana@3'
  | 'google:gemini-transcribe@1'
  | 'google:gemini@3-flash'
  | 'google:gemini@3.1-flash-lite'
  | 'google:gemini@3.1-pro'
  | 'google:gemini@3.5-flash'
  | 'google:gemini@3.8-flash-lite-tts'
  | 'google:gemini@3.8-flash-tts'
  | 'google:gemini@omni-flash-1.2'
  | 'google:lyria@3-clip'
  | 'google:lyria@3-pro'
  | 'google:lyria@4'
  | 'google:nano-banana@2-lite'
  | 'google:nano-banana@2.1'
  | 'google:veo@3.1-lite'
  | 'heygen:avatar@4'
  | 'heygen:avatar@5'
  | 'heygen:avatar@6'
  | 'heygen:avatar@6-turbo'
  | 'heygen:video-agent@0'
  | 'heygen:video-translate@1.0'
  | 'heygen:video@1.0'
  | 'heygen:voice@1.0'
  | 'heygen:voice@1.0-turbo'
  | 'heygen:voice@1.0-turbo-free'
  | 'hyper3d:rodin@gen-2'
  | 'hyper3d:rodin@gen-2.5'
  | 'hyper3d:smart-low-poly@0'
  | 'ideogram:2@1'
  | 'ideogram:2@2'
  | 'ideogram:3@1'
  | 'ideogram:3@2'
  | 'ideogram:4.5@0'
  | 'ideogram:4.5@precise-edit'
  | 'ideogram:4.6@0'
  | 'ideogram:4.6@layerize'
  | 'ideogram:4.6@precise-edit'
  | 'ideogram:4@0'
  | 'ideogram:4@1'
  | 'ideogram:4@2'
  | 'ideogram:4@3'
  | 'ideogram:4@4'
  | 'ideogram:4@5'
  | 'ideogram:4@q'
  | 'ideogram:4@remix'
  | 'ideogram:layerize-text@0'
  | 'ideogram:object-remover@0'
  | 'ideogram:remove-background@0'
  | 'ideogram:vector@1.0'
  | 'inworld:tts@2'
  | 'klingai:6@0'
  | 'klingai:6@1'
  | 'klingai:7@1'
  | 'klingai:avatar@2.0-pro'
  | 'klingai:avatar@2.0-standard'
  | 'klingai:kling-image@3'
  | 'klingai:kling-image@4.0'
  | 'klingai:kling-image@o1'
  | 'klingai:kling-image@o3'
  | 'klingai:kling-video@2.6-pro'
  | 'klingai:kling-video@2.6-standard'
  | 'klingai:kling-video@3-4k'
  | 'klingai:kling-video@3-pro'
  | 'klingai:kling-video@3-standard'
  | 'klingai:kling-video@3.0-turbo'
  | 'klingai:kling-video@4.0'
  | 'klingai:kling-video@4.0-flash'
  | 'klingai:kling-video@4.5-preview'
  | 'klingai:kling-video@o3-4k'
  | 'klingai:kling-video@o3-pro'
  | 'klingai:kling-video@o3-standard'
  | 'klingai:kling@o1'
  | 'klingai:kling@o1-standard'
  | 'krea:krea@2-large'
  | 'krea:krea@2-medium'
  | 'krea:krea@2-medium-turbo'
  | 'krea:krea@2-raw'
  | 'krea:krea@2-turbo'
  | 'krea:krea@3'
  | 'lightricks:ltx@2'
  | 'lightricks:ltx@2.3'
  | 'lightricks:ltx@2.3-fast'
  | 'lightricks:ltx@2.3-pro'
  | 'lightricks:ltx@2.5-fast'
  | 'lightricks:ltx@2.5-pro'
  | 'lightricks:ltx@compositing'
  | 'lightricks:ltx@reframe'
  | 'lightricks:ltx@shot-edit'
  | 'luma:ray@3.2'
  | 'luma:uni@1'
  | 'luma:uni@1-max'
  | 'meshy:meshy@6'
  | 'meshy:meshy@7.5'
  | 'meta:muse@image'
  | 'meta:muse@image-2'
  | 'meta:muse@video-2'
  | 'meta:sam@3d'
  | 'microsoft:mai-transcribe@2.5'
  | 'microsoft:mai-voice@2.1'
  | 'microsoft:mai-voice@2.1-flash'
  | 'microsoft:trellis-2@4b'
  | 'minimax:1@1'
  | 'minimax:2@1'
  | 'minimax:2@3'
  | 'minimax:3@1'
  | 'minimax:4@1'
  | 'minimax:4@2'
  | 'minimax:h3@0'
  | 'minimax:h3@fast'
  | 'minimax:h3@highspeed'
  | 'minimax:h3@image'
  | 'minimax:h3@image-highspeed'
  | 'minimax:h3@lite'
  | 'minimax:h3@max'
  | 'minimax:h3@max-turbo'
  | 'minimax:m3@0'
  | 'minimax:music@2.6'
  | 'minimax:music@cover'
  | 'minimax:speech@02'
  | 'minimax:speech@2.8'
  | 'mirelo:1@1'
  | 'openai:gpt-image@2'
  | 'openai:gpt-image@2.5-flare'
  | 'openai:gpt-image@2.5-sunburst'
  | 'openai:gpt-image@2.6-flare'
  | 'openai:gpt-image@2.6-sunburst'
  | 'openai:gpt@5.4'
  | 'openai:gpt@5.4-mini'
  | 'openai:gpt@5.4-nano'
  | 'openai:gpt@5.4-pro'
  | 'openai:gpt@5.5'
  | 'picsart:1@1'
  | 'pixverse:1@1'
  | 'pixverse:1@2'
  | 'pixverse:1@3'
  | 'pixverse:1@5'
  | 'pixverse:1@5-fast'
  | 'pixverse:1@6'
  | 'pixverse:1@7'
  | 'pixverse:1@8'
  | 'pixverse:lipsync@1'
  | 'pixverse:modify@0'
  | 'pixverse:pixverse@6-max'
  | 'pixverse:pixverse@7'
  | 'prunaai:1@1'
  | 'prunaai:2@1'
  | 'prunaai:p-image@2'
  | 'prunaai:p-image@ideogram'
  | 'prunaai:p-image@try-on'
  | 'prunaai:p-image@upscale'
  | 'prunaai:p-video@0'
  | 'prunaai:p-video@2'
  | 'prunaai:p-video@2-pro'
  | 'prunaai:p-video@2-pro-avatar'
  | 'prunaai:p-video@2-pro-lipsync'
  | 'prunaai:p-video@2-pro-replace'
  | 'prunaai:p-video@animate'
  | 'prunaai:p-video@avatar'
  | 'prunaai:p-video@edit'
  | 'prunaai:p-video@replace'
  | 'prunaai:p-video@upscale'
  | 'recraft:1@1'
  | 'recraft:remove-background@0'
  | 'recraft:v4-pro@0'
  | 'recraft:v4-pro@vector'
  | 'recraft:v4.1-pro@0'
  | 'recraft:v4.1-utility-pro@0'
  | 'recraft:v4.1-utility@0'
  | 'recraft:v4.1@0'
  | 'recraft:v4.1@flash'
  | 'recraft:v4@0'
  | 'recraft:v4@styles'
  | 'recraft:v4@styles-pro'
  | 'recraft:v4@styles-pro-vector'
  | 'recraft:v4@styles-vector'
  | 'recraft:v4@vector'
  | 'rundiffusion:110@101'
  | 'rundiffusion:120@100'
  | 'rundiffusion:130@100'
  | 'rundiffusion:200@100'
  | 'rundiffusion:300@100'
  | 'runware:100@1'
  | 'runware:101@1'
  | 'runware:102@1'
  | 'runware:106@1'
  | 'runware:107@1'
  | 'runware:108@1'
  | 'runware:108@20'
  | 'runware:108@22'
  | 'runware:109@1'
  | 'runware:111@1'
  | 'runware:112@1'
  | 'runware:112@10'
  | 'runware:112@2'
  | 'runware:112@3'
  | 'runware:112@5'
  | 'runware:112@6'
  | 'runware:112@7'
  | 'runware:112@8'
  | 'runware:112@9'
  | 'runware:150@2'
  | 'runware:151@1'
  | 'runware:152@1'
  | 'runware:152@2'
  | 'runware:152@50'
  | 'runware:153@1'
  | 'runware:154@1'
  | 'runware:201@1'
  | 'runware:201@10'
  | 'runware:300@1'
  | 'runware:35@1'
  | 'runware:35@10'
  | 'runware:35@11'
  | 'runware:35@12'
  | 'runware:35@13'
  | 'runware:35@14'
  | 'runware:35@15'
  | 'runware:35@2'
  | 'runware:35@3'
  | 'runware:35@4'
  | 'runware:35@5'
  | 'runware:35@6'
  | 'runware:35@7'
  | 'runware:35@8'
  | 'runware:35@9'
  | 'runware:400@1'
  | 'runware:400@2'
  | 'runware:400@3'
  | 'runware:400@4'
  | 'runware:400@5'
  | 'runware:400@6'
  | 'runware:5@1'
  | 'runware:500@1'
  | 'runware:501@1'
  | 'runware:502@1'
  | 'runware:503@1'
  | 'runware:504@1'
  | 'runware:97@1'
  | 'runware:97@2'
  | 'runware:97@3'
  | 'runware:ace-step@v1.5-base'
  | 'runware:ace-step@v1.5-turbo'
  | 'runware:ace-step@v1.5-xl-base'
  | 'runware:ace-step@v1.5-xl-sft'
  | 'runware:ace-step@v1.5-xl-turbo'
  | 'runware:controlnet-preprocess@canny'
  | 'runware:controlnet-preprocess@depth'
  | 'runware:controlnet-preprocess@lineart'
  | 'runware:controlnet-preprocess@lineart-anime'
  | 'runware:controlnet-preprocess@mlsd'
  | 'runware:controlnet-preprocess@normalbae'
  | 'runware:controlnet-preprocess@openpose'
  | 'runware:controlnet-preprocess@scribble'
  | 'runware:controlnet-preprocess@seg'
  | 'runware:controlnet-preprocess@shuffle'
  | 'runware:controlnet-preprocess@softedge'
  | 'runware:controlnet-preprocess@tile'
  | 'runware:ffmpeg@0'
  | 'runware:flux-1-dev@style-lora-training'
  | 'runware:flux-2-klein-4b@style-lora-training'
  | 'runware:flux-2-klein-9b@style-lora-training'
  | 'runware:kandinsky-5.0-image-lite@1'
  | 'runware:llama-3.1-8b@prompt-enhancer'
  | 'runware:qwen-image@style-lora-training'
  | 'runware:twinflow-z-image-turbo@0'
  | 'runware:z-image@0'
  | 'runware:z-image@style-lora-training'
  | 'runware:z-image@turbo'
  | 'runway:1@1'
  | 'runway:1@2'
  | 'runway:4@1'
  | 'runway:4@2'
  | 'runway:aleph@2.0'
  | 'skywork:skyreels@v4'
  | 'sourceful:riverflow-2.0@fast'
  | 'sourceful:riverflow-2.0@pro'
  | 'sourceful:riverflow-2.5@fast'
  | 'sourceful:riverflow-2.5@pro'
  | 'sync:3@0'
  | 'sync:lipsync-2-pro@1'
  | 'sync:lipsync-2@1'
  | 'sync:react-1@1'
  | 'tencent:hunyuan-3d@3.1-pro'
  | 'tencent:hunyuan-3d@3.1-rapid'
  | 'tencent:hunyuan-3d@3.6'
  | 'tencent:hy-image@3.5'
  | 'topazlabs:aion@1'
  | 'topazlabs:apollo-fast@2'
  | 'topazlabs:apollo@8'
  | 'topazlabs:chronos-fast@3'
  | 'topazlabs:chronos@2'
  | 'topazlabs:face-recovery@3'
  | 'topazlabs:hyperion-bit-depth@3'
  | 'topazlabs:hyperion-hdr@3'
  | 'topazlabs:proteus@4'
  | 'topazlabs:starlight-precise@2.5'
  | 'topazlabs:starlight@2.7'
  | 'topazlabs:wonder@3.5'
  | 'topazlabs:wonder@4'
  | 'tripo:p2@0'
  | 'tripo:v3.1@0'
  | 'tripo:v3.5@0'
  | 'veed:fabric@1.0-hosted'
  | 'vidu:1@0'
  | 'vidu:1@1'
  | 'vidu:2@0'
  | 'vidu:3@1'
  | 'vidu:3@2'
  | 'vidu:4@1'
  | 'vidu:4@2'
  | 'vidu:q1@image'
  | 'vidu:q4@preview'
  | 'xai:grok-imagine@image'
  | 'xai:grok-imagine@image-2.0'
  | 'xai:grok-imagine@video'
  | 'xai:grok-imagine@video-1.5'
  | 'xai:grok-imagine@video-1.5-lite'
  | 'xai:grok@4.3'
  | 'xai:tts@0'
  | 'zai:glm@5.1'

/** Loose params for untyped `.run()` calls — model + anything. */
export type RunParams = {
  model: string
  [key: string]: unknown
}
