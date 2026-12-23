/**
 * Compile-time checks on the params `run` and `stream` take. `bun run
 * typecheck` fails when a call marked `@ts-expect-error` compiles, or when an
 * unmarked one does not. The functions are never called.
 */
import { describe, it, expect } from 'bun:test'

import type {
  ImageInferenceParams,
  ImageInferenceResult,
  ModelAIR,
  ModelParams,
  ModelParamsMap,
  ModelResult,
  ModelResultMap,
  RunParams,
  RunwareClient,
  SchemaKey,
  SchemaMap,
} from '../src/index'

type Same<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false

type AnyResult = SchemaMap[SchemaKey]['result'][]

const image = {
  model: 'runware:400@2', positivePrompt: 'a cat', width: 1024, height: 1024,
} as const

const curated = async (client: RunwareClient, seed: number | undefined) => {
  const images = await client.run({
    ...image, taskType: 'imageInference', taskUUID: 'x', seed, 
  })
  const typed: Same<typeof images, ImageInferenceResult[]> = true

  // @ts-expect-error a misspelled field
  await client.run({ ...image, positivePromt: 'a cat' })
  // @ts-expect-error a value of the wrong type
  await client.run({ ...image, width: 'wide' })
  // @ts-expect-error a required field left out
  await client.run({ model: 'runware:400@2', width: 1024, height: 1024 })
  // @ts-expect-error the taskType of another task
  await client.run({ ...image, taskType: 'videoInference' })

  await client.run({ ...image, inputs: { referenceImages: ['https://example.com/a.png'] } } as const)
  const reference = { referenceImages: ['https://example.com/a.png'] }
  await client.run({ model: 'runware:400@2', positivePrompt: 'a cat', inputs: reference })

  const params: ModelParams<'runware:400@2'> = { ...image }
  await client.run(params)
  // @ts-expect-error a misspelled field in a declared params object
  const misspelled: ModelParams<'runware:400@2'> = { ...image, positivePromt: 'a cat' }

  const task = await client.submit({ ...image })
  const collected = await client.result(task)
  const collectedTyped: Same<typeof collected, ImageInferenceResult[]> = true
  // @ts-expect-error submit checks a curated model's params as run does
  await client.submit({ ...image, positivePromt: 'a cat' })
  const elsewhere = await client.result('a-task-uuid')
  const elsewhereLoose: Same<typeof elsewhere, Record<string, unknown>[]> = true
  const annotated = await client.result<ImageInferenceResult>('a-task-uuid')
  const annotatedTyped: Same<typeof annotated, ImageInferenceResult[]> = true

  return [typed,
    misspelled,
    collectedTyped,
    elsewhereLoose,
    annotatedTyped]
}

// A curated model's result has the fields that model returns, not every field
// of its task.
const results = async (
  client: RunwareClient,
  seedream: ModelResult<'bytedance:seedream@5.5'>,
  m3: ModelResult<'minimax:m3@0'>,
  world: ModelResult<'alibaba:happyoyster@1.5-adventure'>,
) => {
  const flare = await client.run({ model: 'openai:gpt-image@2.5-flare', positivePrompt: 'a cat' })
  const flareTyped: Same<typeof flare, ModelResult<'openai:gpt-image@2.5-flare'>[]> = true
  // @ts-expect-error a field of imageInference this model never returns
  const seed = flare[0].seed
  const later = await client.result(await client.submit({ model: 'openai:gpt-image@2.5-flare', positivePrompt: 'a cat' }))
  const laterTyped: Same<typeof later, ModelResult<'openai:gpt-image@2.5-flare'>[]> = true

  return [flareTyped,
    seed,
    laterTyped,
    seedream.outputs,
    m3.reasoningContent,
    world.outputs?.worldId]
}

// Anything that is not a curated AIR written as a literal keeps the params and
// result types it had before curated models were checked.
const loose = async (client: RunwareClient, someModel: string, flag: boolean) => {
  const other = await client.run({ model: 'civitai:1@1', positivePrompt: 'a cat', anything: 1 })
  const otherResult: Same<typeof other, AnyResult> = true

  const modality: ImageInferenceParams = { model: 'runware:400@2', positivePromt: 'a cat' }
  const fromModality = await client.run(modality)
  const modalityResult: Same<typeof fromModality, AnyResult> = true

  const runParams: RunParams = { model: someModel, positivePromt: 'a cat' }
  const fromRunParams = await client.run(runParams)
  const runParamsResult: Same<typeof fromRunParams, Record<string, unknown>[]> = true

  await client.run({ model: someModel, positivePromt: 'a cat' })
  await client.run({
    model: flag ? 'runware:400@2' : 'civitai:1@1', positivePrompt: 'a cat', width: 1024, height: 1024,
  })
  await client.run<'image'>({ model: 'runware:400@2', positivePromt: 'a cat' })

  const wrapped: Parameters<RunwareClient['run']>[0] = { model: 'my:1@1', anything: 1 }
  type Returned = Awaited<ReturnType<RunwareClient['run']>>
  const returned: Same<Returned, Record<string, unknown>[]> = true

  const routed = await client.run({
    taskType: 'imageInference', model: 'auto', positivePrompt: 'a cat', width: 1024, height: 1024,
  })
  const routedResult: Same<typeof routed, ImageInferenceResult[]> = true

  return [otherResult,
    modalityResult,
    runParamsResult,
    wrapped,
    returned,
    routedResult]
}

const streams = async (
  client: RunwareClient,
  env: string | undefined,
  params: Record<string, unknown>,
) => {
  const messages = [{ role: 'user', content: 'Hi' }] as const
  await client.stream({ model: 'google:gemini@3-flash', messages })
  // @ts-expect-error a misspelled field on a curated text model
  await client.stream({ model: 'google:gemini@3-flash', mesages: messages })
  // @ts-expect-error a model that does not stream text
  await client.stream(image)

  await client.stream({ model: 'civitai:1@1', anything: 1 })
  await client.stream({ model: env, messages })
  await client.stream(params)
}

describe('run and stream params types', () => {
  it('cover every curated model', () => {
    expect(true satisfies Same<keyof ModelParamsMap, ModelAIR>).toBe(true)
    expect(true satisfies Same<keyof ModelResultMap, ModelAIR>).toBe(true)
    expect([curated,
      results,
      loose,
      streams].every((check) => typeof check === 'function')).toBe(true)
  })
})
