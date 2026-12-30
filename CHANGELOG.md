# Changelog

## 3.8.0

### Added

- Parameter and result types for these models. The SDK runs any Runware model, including ones released after the version you have installed, and looks each one up when you call it.
  - Bria RMBG 3.0 (`bria:rmbg@3.0`)
  - Fish Audio Drama 3 (`fishaudio:drama@3`)
  - Gemini 3.8 Flash-Lite TTS (`google:gemini@3.8-flash-lite-tts`)
  - Gemini Transcribe 1 (`google:gemini-transcribe@1`)
  - Hy Image 3.5 (`tencent:hy-image@3.5`)
  - Lyria 4 (`google:lyria@4`)
  - MAI-Voice-2.1 (`microsoft:mai-voice@2.1`)
  - MAI-Voice-2.1-Flash (`microsoft:mai-voice@2.1-flash`)
  - Qwen-Audio-3.1-ASR-Flash-Filetrans (`alibaba:qwen-audio@3.1-asr-flash-filetrans`)
  - Qwen-Audio-3.1-TTS-Flash (`alibaba:qwen-audio@3.1-tts-flash`)
  - Qwen-Audio-3.1-TTS-Next (`alibaba:qwen-audio@3.1-tts-next`)
  - Qwen-Image-3.5 (`alibaba:qwen-image@3.5`)
  - Rodin Gen-2.5 (`hyper3d:rodin@gen-2.5`)
  - Smart Low-Poly (`hyper3d:smart-low-poly@0`)
  - Topaz Labs Hyperion 3 Bit-Depth (`topazlabs:hyperion-bit-depth@3`)
  - Topaz Labs Hyperion 3 HDR (`topazlabs:hyperion-hdr@3`)
  - Tripo P2 (`tripo:p2@0`)
  - Vidu Q4 Preview (`vidu:q4@preview`)
- `contentMarking` in the params of HappyOyster 1.5 Adventure (`alibaba:happyoyster@1.5-adventure`).

### Changed

- `audioSettings.sampleRate` is typed as the rates the API takes: 8000, 11025, 12000, 16000, 22050, 24000, 32000, 44100 and 48000. It was any number, so a variable typed as `number` no longer compiles there.
- `duration` of HappyOyster 1.5 Adventure takes any number of seconds from 60 to 600. It took 60, 90 or 120.

### Removed

- `lowpoly` is gone from `settings.meshType` of Meshy-6 (`meshy:meshy@6`), because the model no longer makes low-poly meshes. Use `settings.lowPoly` of Meshy-7.5 (`meshy:meshy@7.5`).

## 3.7.0

### Added

- Parameter and result types for HappyOyster 1.5 Adventure (`alibaba:happyoyster@1.5-adventure`). The SDK runs any Runware model, including ones released after the version you have installed, and looks each one up when you call it.
- `WorldInferenceParams` and `WorldInferenceResult`, the types of the new `worldInference` task, and `run<'world'>()`.
- `listCost` on every result that has `cost`, and on text streams. It is the price before your organization's discount, and the API returns it when a discount applies.

### Fixed

- An error for a request that was canceled or timed out no longer fails the other requests on the same WebSocket connection.

## 3.6.0

### Added

- Parameter and result types for these models. The SDK runs any Runware model, including ones released after the version you have installed, and looks each one up when you call it.
  - Fish Audio S3 Pro (`fishaudio:s3@pro`)
  - FLUX 3.1 Video (`bfl:flux@3.1-video`)
  - Hy3D 3.6 (`tencent:hunyuan-3d@3.6`)
  - Ideogram 4.6 Layerize (`ideogram:4.6@layerize`)
  - Kling 4.5 Preview (`klingai:kling-video@4.5-preview`)
  - LTX Reframe (`lightricks:ltx@reframe`)
  - LTX-2.3 Pro (`lightricks:ltx@2.3-pro`)
  - MAI-Transcribe-2.5 (`microsoft:mai-transcribe@2.5`)
  - MiniMax Speech 02 (`minimax:speech@02`)
  - Muse Image 2 (`meta:muse@image-2`)
  - Muse Video 2 (`meta:muse@video-2`)
  - P-Image-2 (`prunaai:p-image@2`)
  - PixVerse V7 (`pixverse:pixverse@7`)
  - Qwen-Audio-3.1-TTS-Plus (`alibaba:qwen-audio@3.1-tts-plus`)
  - Seed Audio 1.5 (`bytedance:seed-audio@1.5`)
  - Seed3D 3.0 (`bytedance:seed3d@3.0`)
  - Seedance 2.6 (`bytedance:seedance@2.6`)
  - Seedance 2.6 Flash (`bytedance:seedance@2.6-flash`)
  - Topaz Labs Aion (`topazlabs:aion@1`)
  - Topaz Labs Apollo (`topazlabs:apollo@8`)
  - Topaz Labs Apollo Fast (`topazlabs:apollo-fast@2`)
  - Topaz Labs Chronos (`topazlabs:chronos@2`)
  - Topaz Labs Chronos Fast (`topazlabs:chronos-fast@3`)
  - Topaz Labs Starlight 2.7 (`topazlabs:starlight@2.7`)
- `contentMarking` in the params of the image, video and audio models that take it. It picks the marks of one task, `none`, `c2pa`, `watermark` or `full`, over the workspace setting. See [Content Marking](https://runware.ai/docs/models-api/content-marking#choosing-marks-per-task).
- `CaptionAudioParams`, the params of a `caption` task on an audio file.
- `4k` in `resolution`, and `settings.dynamicRange`, for HappyWan Prime (`alibaba:happywan@prime`).
- `outputs` on the results of Gemini Nano Banana 3 (`google:gemini-nano-banana@3`), which holds the layers it returns.
- `includeUsage`, and `usage` on the results, for Gemini Omni Flash 1.2 (`google:gemini@omni-flash-1.2`).
- `speech.tone`, a list of pronunciation rules, for MiniMax Speech 2.8 (`minimax:speech@2.8`).
- `optionsOverride` in each of the `settings.segments` of sync-3 (`sync:3@0`).

### Changed

- `speech.voice` and `speech.voices` of Fish Audio S2.1 Pro (`fishaudio:s2.1@pro`) take any Fish Audio voice ID. They were limited to a list.

### Removed

- `inputs.video`, `settings.extend` and `settings.reframe` are gone from the params of LTX-2.3 (`lightricks:ltx@2.3`), and `positivePrompt` is required. To extend a video use LTX-2.3 Pro (`lightricks:ltx@2.3-pro`), and to reframe one use LTX Reframe (`lightricks:ltx@reframe`).
- `photoMaker` is gone from the params of the SDXL models (`SdxlParams` and `civitai:101055@128078`), and `acePlusPlus` from FLUX.1 Fill [dev] (`runware:102@1`). [Image editing models](https://runware.ai/docs/models#best-image-editing) replace both.
- Types for these models:
  - Dia2 2B (`runware:dia2@2b`), removed on December 22, 2026
  - Gemini 3.1 Flash TTS (`google:gemini@3.1-flash-tts`), removed on December 18, 2026
  - GPT-5 Mini (`openai:gpt@5-mini`), removed on December 11, 2026
  - GPT-5 Nano (`openai:gpt@5-nano`), removed on December 11, 2026
  - Inworld TTS-1.5 Max (`inworld:tts@1.5-max`), removed on December 15, 2026
  - Inworld TTS-1.5 Mini (`inworld:tts@1.5-mini`), removed on December 15, 2026

### Fixed

- The types of these models no longer offer schedulers the API refuses:
  - Juggernaut Z (`rundiffusion:200@100`), Juggernaut Z Fast (`rundiffusion:300@100`) and Z-Image (`runware:z-image@0`), `Euler Exponential`
  - Kandinsky 5.0 Image Lite (`runware:kandinsky-5.0-image-lite@1`), `Euler Trailing`, `DDPM` and `PNDM`

## 3.5.1

### Fixed

- If a network or server error interrupts a schema lookup, the next call with `validate: true` retries it. Previously the SDK skipped validation for that model until the cache was cleared.

## 3.5.0

### Added

- `ErrorDetails.condition` types every key the API sends: `parameters`, `values`, `count` and `provided`.

### Fixed

- Calls made at the same time right after creating the client wait for the registry. Only the first one did, and the others looked the model up in the snapshot bundled with the SDK, so a model released after the installed version failed with `unknownModel`.

## 3.4.0

### Added

- Parameter and result types for these models. The SDK runs any Runware model, including ones released after the version you have installed, and looks each one up when you call it.
  - Gemini Nano Banana 3 (`google:gemini-nano-banana@3`)
  - LTX Compositing (`lightricks:ltx@compositing`)
  - LTX Shot Edit (`lightricks:ltx@shot-edit`)
  - Meshy-7.5 (`meshy:meshy@7.5`)
  - Tripo H3.5 (`tripo:v3.5@0`)
- `volume`, `speed`, `pitch` and `emotion` in the `speech` params of MiniMax Speech 2.8 (`minimax:speech@2.8`).
- `inputImageUUID` on background removal and upscale results, the UUID of the image the task took as input.
- `role` on the output files of 3D, tool and training results. It names an extra file, such as `lowPoly` for the low-poly version of a 3D model. The main file has no role.

### Removed

- Types for the `krea-2-raw-oss` and `krea-2-turbo-oss` architectures: `Krea2RawOssParams`, `Krea2TurboOssParams` and their `SchemaMap` entries.

## 3.3.0

### Added

- `ErrorDetails` types the rest of the rule fields the API sends: `exclusiveMin`, `multipleOf`, `maxLengthNonAscii`, `pattern`, `groups`, `position`, `actual` and `fps`.

### Fixed

- `apiCode` and `details` are set only for the codes of the API's error catalog. A model outside the catalog leaves both unset, so read its `message` instead.

## 3.2.0

### Added

- `apiCode` holds the code the API answered with, such as `invalidValue`, next to the `code` category. Errors the SDK raises on its own leave it unset.
- `details` holds the fields the API sent next to the code, under the API's names. A model with stable errors sends the rule the request broke, such as `min`, `max` or `allowedValues`. See [Errors](https://runware.ai/docs/models-api/errors#rule-fields).

### Fixed

- `retryAfter` was set only on Serverless errors. A Models API error that names a wait, such as `serviceOverloaded`, carries it now, and the SDK's own retry over REST waits that long.

## 3.1.0

### Added

- Parameter and result types for these models. The SDK runs any Runware model, including ones released after the version you have installed, and looks each one up when you call it.
  - FLUX 3.1 Image (`bfl:flux@3.1-image`)
  - HappyWan (`alibaba:happywan@0`)
  - HappyWan Prime (`alibaba:happywan@prime`)
  - Nano Banana (`google:4@1`)
  - PixVerse V6 Max (`pixverse:pixverse@6-max`)
  - Recraft Background Remover (`recraft:remove-background@0`)

### Changed

- `width` and `height` are required in the params types of Qwen-Image-Edit (`runware:108@20`) and Qwen-Image-Edit-2511 (`alibaba:qwen-image-edit@2511`). The API already refused a request without them.

### Removed

- Types for these models.
  - Gemini Omni Flash 1.1 (`google:gemini@omni-flash-1.1`), removed on December 3, 2026

### Fixed

- 49 error codes the API sends raised `unknown`. Each raises its category now, such as `validation` for `fetchFailed` and `unreachableMedia`, `serverError` for `modelProcessingError`, `provider` for `serviceBFLUnavailable` and `rateLimit` for `concurrentRequestLimitExceeded`.
- The codes of a failed task on a model with stable errors raise their category: `rejectedContent` raises `safety`, `rejectedRequest` raises `validation`, `unavailableProvider` and `failedGeneration` raise `provider`, and `timedOutTask` raises `timeout`. When the API says such a failure is not retryable, `retryable` is `false`.
- A provider's refusal of the request itself, `providerBadRequest`, `providerRequiredParameter`, `providerUnprocessableEntity` or `providerUnsupportedParameter`, raises `validation`, which is not retryable. It raised `provider`, which is.
- `invalidApiKeys` and `tooManyApiKeys` raise `validation`. They raised `auth`.
- `throttleForAccountsWithLowCreditBalance` raises `rateLimit`. It raised `quota`.

## 3.0.3

### Fixed

- After a WebSocket reconnect, an async request is sent again at least one second after the original. It could go up to a millisecond sooner.

## 3.0.2

### Fixed

- An invalid response from a provider, such as an empty one, raises `provider` and is retryable. It raised `validation`, which is not.
- A model whose queue is full, or a worker that is temporarily unavailable, raises `serverError` and is retryable. Both raised `unknown`.

## 3.0.1

### Fixed

- `run()` no longer fails with `notFound` when `getResponse` has had no record of the task for 30 seconds. The API took the task, which keeps running and is billed whether or not `run()` waits for it. `result()` still fails, since it is given a taskUUID that may be wrong.

## 3.0.0

### Added

- `ModelResult<'air'>`, the result type of one curated model, as `ModelParams<'air'>` is its params type. See [TypeScript](https://github.com/Runware/runware-typescript#typescript).
- `outputs` on the results of these models, which return it:
  - FLUX 3 Video (`bfl:flux@3-video`)
  - Gemini Omni Flash 1.2 (`google:gemini@omni-flash-1.2`)
  - HeyGen Voice 1.0 (`heygen:voice@1.0`)
  - HeyGen Voice 1.0 Turbo (`heygen:voice@1.0-turbo`)
  - HeyGen Voice 1.0 Turbo Free (`heygen:voice@1.0-turbo-free`)
  - Ideogram Layerize Text (`ideogram:layerize-text@0`)
  - Lyria 3 Clip (`google:lyria@3-clip`)
  - Lyria 3 Pro (`google:lyria@3-pro`)
  - Recraft V4 Styles (`recraft:v4@styles`)
  - Recraft V4 Styles Pro (`recraft:v4@styles-pro`)
  - Recraft V4 Styles Pro Vector (`recraft:v4@styles-pro-vector`)
  - Recraft V4 Styles Vector (`recraft:v4@styles-vector`)
  - Seedance 2.5 (`bytedance:seedance@2.5`)
  - Seedream 5.0 Flash (`bytedance:seedream@5.0-flash`)
  - Seedream 5.0 Pro (`bytedance:seedream@5.0-pro`)
  - Seedream 5.5 (`bytedance:seedream@5.5`)
- `reasoningContent` on the results of these models:
  - Claude Fable 5 (`anthropic:claude@fable-5`)
  - MiniMax M3 (`minimax:m3@0`)
- `structuredPrompt` on the results of these models:
  - Ideogram 4.0 (`ideogram:4@0`)
  - Ideogram 4.0 Remix (`ideogram:4@remix`)
- `thoughtSignature` on the results of Gemini 3.5 Flash (`google:gemini@3.5-flash`).

### Changed

- **Breaking:** a call on a curated model written as a literal AIR returns that model's own result type, with the fields that model returns, instead of every field of its task. Reading a field the model never returns, most often `seed` or `usage`, such as `seed` on GPT Image 2.5 Flare (`openai:gpt-image@2.5-flare`), no longer compiles. It was always `undefined`.

## 2.1.0

### Added

- `createClient()` reads `RUNWARE_API_KEY` when no `apiKey` is passed, on runtimes that have `process.env` (Node, Bun, Deno with `--allow-env`). On Cloudflare Workers or in a browser, pass `apiKey`. `apiKey` also accepts `undefined`, so `createClient({ apiKey: process.env.RUNWARE_API_KEY })` compiles under `strict`.

### Fixed

- An async request the API turned down over REST, such as an invalid parameter or missing credits, said the task "may still be running" and pointed at `getResponse`. It now comes back as the API's own error.
- A misspelled field on a curated model gets only the error that applies, at the field, instead of the errors of every `run()` and `submit()` signature first.

## 2.0.0

### Added

- `submit()` sends a task and returns once the API has accepted it. `result()` waits for its results as `run()` does, with what `submit()` returned or with the taskUUID alone, from the same process or another. See [Submit now, collect later](https://github.com/Runware/runware-typescript#submit-now-collect-later).
- Every error of `run()`, `submit()` and `result()` includes the task's `taskUUID`, so `client.result(error.taskUUID)` collects a task whose wait was aborted.
- Parameter types per model. A misspelled field, a value of the wrong type or a missing required field fails to compile, and the error gives the field. `ModelParams<'runware:400@2'>` is a model's type, for a params object you declare before the call.
- When the connection drops before the reply of a sync task, `run()` reads the result back with `getTaskDetails`, for a single inference task with one result.
- `safety.blockContent` moderates the request's text, input images and input videos before generation, and rejects a flagged request with no charge.
- `usage.promptTokensDetails` and `usage.completionTokensDetails`.
- `includeUsage` and `usage` on GPT-Image-2.5 Flare, GPT-Image-2.5 Sunburst, GPT-Image-2.6 Flare, GPT-Image-2.6 Sunburst, MiniMax H3 Image, MiniMax H3 Image Highspeed, Nano Banana 2 Lite and Nano Banana 2.1.
- Parameter and result types for these models. The SDK runs any Runware model, including ones released after the version you have installed, and looks each one up when you call it.
  - Gemini 3.8 Flash TTS (`google:gemini@3.8-flash-tts`)
  - HeyGen Avatar 6 (`heygen:avatar@6`)
  - HeyGen Avatar 6 Turbo (`heygen:avatar@6-turbo`)
  - Ideogram 4.6 (`ideogram:4.6@0`)
  - Ideogram 4.6 Precise Edit (`ideogram:4.6@precise-edit`)
  - Kling IMAGE 4.0 (`klingai:kling-image@4.0`)
  - Lyria 3 Clip (`google:lyria@3-clip`)
  - Lyria 3 Pro (`google:lyria@3-pro`)
  - P-Video-2-Pro-Lipsync (`prunaai:p-video@2-pro-lipsync`)

### Changed

- **Breaking:** a call on a model written as a literal AIR is type-checked against that model's parameters. Besides real mistakes, these stop compiling: a value TypeScript widens to `string` where the model takes a fixed set, such as `role: 'user'` in an array declared without `as const`, a generic wrapper such as `<M extends string>(model: M) => client.run({ model, ... })`, and a model typed as a union of more than 25 AIRs.
- **Breaking:** `TextInferenceResult.usage` is optional. Check it before reading it.
- **Breaking:** `CollectionMetadata.order` is optional.
- **Breaking:** a network failure raises a `RunwareError` with code `connection` and the original error as its `cause`, instead of a `TypeError`.
- **Breaking:** a sync task, or an async text or audio task, that times out fails with `retryable: false` instead of being sent again, since it may be running. The SDK sent it again before, and it could run and be billed twice.
- The first request opens the WebSocket, so `connect()` is optional.
- `stream()` refuses a model that does not stream text.
- `width` and `height` are optional on the FLUX.2 models (`runware:400@1` to `runware:400@6`, `bfl:5@1`, `bfl:6@1`), which take the size of a reference image, and on Krea 2 Raw, Krea 2 Turbo, Seedream 5.0 Lite, Wan2.6 Image, Wan2.7 Image and Wan2.7 Image Pro, which use their default size.

### Deprecated

- `usage.thinkingTokens`, in favor of `usage.completionTokensDetails.reasoningTokens`.

### Removed

- Types for these models:
  - GPT Image 1 Mini (`openai:1@2`), deactivated on December 1, 2026
  - GPT Image 1.5 (`openai:4@1`), deactivated on December 1, 2026
  - MiniMax M2.7 (`minimax:m2.7@0`), removed on November 18, 2026
  - MiniMax M2.7 Highspeed (`minimax:m2.7@highspeed`), removed on November 18, 2026

### Fixed

- An error raised after a task may have started has `retryable: false`, the `taskUUID` and the request that reads the result, so code that retries on `retryable` never runs a task twice.
- A request held during a WebSocket reconnect that was never sent fails as retryable, and its message says so.
- `run(params, { timeout })` applies on REST.
- `listCollections()` and `getCollection()` type each collection's fields. `CollectionWithModels` had lost every field except `models`.
- The type declarations compile under `moduleResolution: nodenext`. They gave 21 errors, and every type became `any` with `skipLibCheck`.
- `run()` no longer hangs when `connect()` or `disconnect()` overlaps its first connection, or after a `disconnect()` that was not awaited.
- After a `disconnect()` during a reconnect backoff, the next connection reconnects on its own when it drops.
- A `disconnect()` or a closed socket during authentication no longer keeps the process alive, and an authentication reply after `disconnect()` no longer leaves the client marked as connected.
- When the API key is rejected while requests wait for the connection, they fail with `authFailed`.

## Earlier versions

Releases before 2.0.0 have no entry here. Their notes, from 1.10.0, are on the GitHub releases.
