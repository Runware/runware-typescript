/**
 * TypeScript type generator for the Runware SDK.
 *
 * Reads `schema-map.json` from the schemas service — the same bundle the
 * Python generator consumes — and emits `src/types/task-map.ts`,
 * `src/types/model-params.ts` and `src/types/model-results.ts`.
 *
 * Source resolution order:
 *   1. `RUNWARE_SCHEMA_MAP_PATH` env var (a path to a local JSON file)
 *   2. `https://schemas.runware.ai/releases/<version>/schema-map.json` over HTTPS
 *   3. A local checkout fallback (paired-repo dev setup)
 *
 * Bump the version pin in `src/_schemas-version.ts` to advance the snapshot.
 * Usage:
 *   bun run scripts/generate-types.ts [--strict]
 */

import { existsSync, readFileSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'

import { SCHEMAS_VERSION } from '../src/_schemas-version'

const ROOT = resolve(import.meta.dirname, '..')
const OUTPUT_PATH = join(ROOT, 'src', 'types', 'task-map.ts')
// Types only, kept apart from task-map.ts so the bundle's source map does not
// carry them.
const MODEL_PARAMS_PATH = join(ROOT, 'src', 'types', 'model-params.ts')
const MODEL_RESULTS_PATH = join(ROOT, 'src', 'types', 'model-results.ts')
// Optional local checkout fallback for offline dev. Real usage hits REMOTE_URL.
const LOCAL_FALLBACK = resolve(ROOT, '..', 'schemas', 'dist-worker', 'schema-map.json')
const REMOTE_URL = `https://schemas.runware.ai/releases/${SCHEMAS_VERSION}/schema-map.json`

// Canonical fallbacks for bundles that pre-date the modalities/operations keys.
// Once every published bundle carries those keys, these can be removed.
const FALLBACK_MODALITY_TASK_TYPES: Record<string, string> = {
  image: 'imageInference',
  video: 'videoInference',
  audio: 'audioInference',
  text: 'textInference',
  '3d': '3dInference',
}
const FALLBACK_OPERATION_TASK_TYPES: Record<string, string> = {
  'caption-image': 'caption',
  'controlnet-preprocess': 'controlNetPreprocess',
  masking: 'imageMasking',
  'prompt-enhance': 'promptEnhance',
  'remove-background-image': 'removeBackground',
  training: 'training',
  'upscale-image': 'upscale',
  vectorize: 'vectorize',
}

type Json = Record<string, unknown>

type InferenceEntry = {
  slug: string
  air?: string
  requestSchema?: Json
  responseSchema?: Json | null
  responseType?: string
}

type UtilityEntry = {
  slug: string
  requestSchema?: Json
  responseSchema?: Json | null
}

type SchemaMap = {
  inference?: InferenceEntry[]
  architectures?: Record<string, Json>
  modalities?: Record<string, Json>
  operations?: Record<string, Json>
  auto?: Record<string, Json>
  utilities?: UtilityEntry[]
  responseTypes?: Record<string, Json>
  errors?: Record<string, Json>
}

// --------------------------------------------------------------------- loaders

const loadFromUrl = async (url: string): Promise<SchemaMap> => {
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${response.statusText}`)
  }
  return (await response.json()) as SchemaMap
}

const loadFromFile = (path: string): SchemaMap =>
  JSON.parse(readFileSync(path, 'utf-8')) as SchemaMap

const loadSchemaMap = async (): Promise<SchemaMap> => {
  const override = process.env.RUNWARE_SCHEMA_MAP_PATH
  if (override) {
    console.log(`Reading schema-map.json from ${override} (override).`)
    return loadFromFile(override)
  }

  try {
    console.log(`Fetching ${REMOTE_URL}`)
    return await loadFromUrl(REMOTE_URL)
  } catch (error) {
    console.warn(`Remote fetch failed (${(error as Error).message}). Falling back to local checkout.`)
  }

  if (existsSync(LOCAL_FALLBACK)) {
    console.log(`Reading ${LOCAL_FALLBACK} (local fallback).`)
    return loadFromFile(LOCAL_FALLBACK)
  }

  throw new Error(`Could not load schema-map. Tried ${REMOTE_URL} and ${LOCAL_FALLBACK}. `
    + 'Set RUNWARE_SCHEMA_MAP_PATH to a local schema-map.json.')
}

// ------------------------------------------------------- JSON schema → TS type

const toPascalCase = (s: string): string =>
  s.replace(/^3d/, 'ThreeD')
    .replace(/-([a-z0-9])/g, (_, ch) => ch.toUpperCase())
    .replace(/^([a-z])/, (_, ch) => ch.toUpperCase())

const SHAPE_KEYWORDS = [
  'type',
  'const',
  'enum',
  'properties',
  'items',
  'oneOf',
  'anyOf',
  'allOf',
]

const describesShape = (schema: any): boolean =>
  SHAPE_KEYWORDS.some((keyword) => schema?.[keyword] !== undefined)

// Under an object with its own properties, a variant's properties narrow those
// (a field required in one branch), and rendering the variants alone would drop
// every other field.
const unionVariants = (schema: any): any[] | undefined => {
  const variants = schema.oneOf ?? schema.anyOf
  if (!Array.isArray(variants) || schema.properties !== undefined) { return undefined }
  if (schema.type !== undefined && !variants.some(describesShape)) { return undefined }
  return variants
}

// Params types (`input`) take readonly arrays and let an optional field hold
// `undefined`, so a params object declared `as const`, or built under
// `exactOptionalPropertyTypes`, still fits. Result types keep the schema's shape.
const schemaToTs = (schema: any, input = false): string => {
  if (!schema || typeof schema !== 'object') { return 'unknown' }

  if (schema.const !== undefined) {
    return typeof schema.const === 'string' ? `'${schema.const}'` : String(schema.const)
  }
  if (schema.enum) {
     
    const variants = [...new Set(schema.enum.map((v: any) =>
      typeof v === 'string' ? `'${v}'` : String(v)))]
    return variants.join(' | ')
  }
  const variants = unionVariants(schema)
  if (variants) {
    const types = [...new Set(variants.map((sub: any) => schemaToTs(sub, input)))]
    return types.length === 1 ? types[0] : types.join(' | ')
  }
  if (schema.allOf && !schema.type) {
    return schemaToTs(mergeAllOf(schema.allOf), input)
  }

  const type = schema.type

  if (type === 'string') { return 'string' }
  if (type === 'number' || type === 'integer') { return 'number' }
  if (type === 'boolean') { return 'boolean' }
  if (type === 'null') { return 'null' }
  if (type === 'array') {
    const itemType = schemaToTs(schema.items, input)
    const array = /\||^readonly /.test(itemType) ? `(${itemType})[]` : `${itemType}[]`
    return input ? `readonly ${array}` : array
  }
  if (type === 'object' || schema.properties) {
    return objectToTs(schema, input)
  }
  if (Array.isArray(type)) {
    return type.map((t: string) => {
      if (t === 'string') { return 'string' }
      if (t === 'number' || t === 'integer') { return 'number' }
      if (t === 'boolean') { return 'boolean' }
      if (t === 'null') { return 'null' }
      return 'unknown'
    }).join(' | ')
  }
  return 'unknown'
}

 
const propertyType = (schema: any, optional: string, input = false): string =>
  `${schemaToTs(schema, input)}${input && optional ? ' | undefined' : ''}`

const objectToTs = (schema: any, input: boolean): string => {
  const props = schema.properties
  if (!props || Object.keys(props).length === 0) {
    return 'Record<string, unknown>'
  }
  const required = new Set<string>(schema.required ?? [])
  const lines: string[] = []
   
  for (const [key, sub] of Object.entries(props) as [string, any][]) {
    if (sub.description) { lines.push(`/** ${sub.description} */`) }
    const optional = required.has(key) ? '' : '?'
    lines.push(`${key}${optional}: ${propertyType(sub, optional, input)}`)
  }
  if (schema.additionalProperties === true) { lines.push('[key: string]: unknown') }
  return `{\n${lines.map((l) => '  ' + l).join('\n')}\n}`
}

 
const mergeAllOf = (allOf: any[]): any => {
   
  const merged: any = { type: 'object', properties: {}, required: [] }
  for (const sub of allOf) {
    if (sub.properties) { Object.assign(merged.properties, sub.properties) }
    if (sub.required) { merged.required.push(...sub.required) }
  }
  return merged
}

type EmitOpts = {
  stripTaskFields?: boolean
  // Required by the schema but filled in by the SDK when left out.
  optional?: string[]
  input?: boolean
  indexSignature?: boolean
  description?: string
}

export const emitType = (name: string, schema: Json | undefined, opts?: EmitOpts): string => {
  const lines: string[] = []

   
  const s: any = schema ?? {}
  if (opts?.description || s.title) {
    lines.push('/**')
    lines.push(` * ${opts?.description ?? s.title}`)
    lines.push(' */')
  }

  // Discriminated union (oneOf/anyOf of closed variants): these schemas have no
  // top-level properties, so delegate to schemaToTs, which renders each object
  // variant and joins them with `|`.
  if (unionVariants(s)) {
    lines.push(`export type ${name} = ${schemaToTs(s)}`)
    return lines.join('\n')
  }

  const props = { ...(s.properties ?? {}) }
  const required: string[] = [...(s.required ?? [])]

  if (opts?.stripTaskFields !== false) {
    delete props.taskType
    delete props.taskUUID
    for (const f of ['taskType', 'taskUUID']) {
      const idx = required.indexOf(f)
      if (idx !== -1) { required.splice(idx, 1) }
    }
  }

  const requiredSet = new Set(required.filter((key) => !opts?.optional?.includes(key)))
  const propLines: string[] = []
   
  for (const [key, sub] of Object.entries(props) as [string, any][]) {
    if (sub.description) { propLines.push(`  /** ${sub.description} */`) }
    const optional = requiredSet.has(key) ? '' : '?'
    propLines.push(`  ${key}${optional}: ${propertyType(sub, optional, opts?.input)}`)
  }
  if (opts?.indexSignature || s.additionalProperties === true) { propLines.push('  [key: string]: unknown') }

  lines.push(`export type ${name} = {`)
  lines.push(propLines.join('\n'))
  lines.push('}')
  return lines.join('\n')
}

 
const extractTaskType = (schema: any): string | undefined => {
  const tt = schema?.properties?.taskType?.const
  return typeof tt === 'string' ? tt : undefined
}

// A task whose models return different shapes (upscale: image or video) gets
// one type with every field, required only where every shape requires it.
const mergeShapes = (taskType: string, shapes: Json[]): Json => {
  if (shapes.length === 1) { return shapes[0] }

  const properties: Json = {}
  for (const shape of shapes) {
    for (const [key, value] of Object.entries((shape.properties ?? {}) as Json)) {
      if (!(key in properties)) { properties[key] = value }
    }
  }

  const requiredIn = (shape: Json) => (shape.required ?? []) as string[]
  const required = requiredIn(shapes[0])
    .filter((key) => shapes.every((shape) => requiredIn(shape).includes(key)))
  const words = taskType.replace(/[A-Z]/g, (letter) => ` ${letter}`)
  const title = `${words[0].toUpperCase()}${words.slice(1)} Response`

  return {
    ...shapes[0], title, properties, required,
  }
}

// ----------------------------------------------------------------- main driver

const main = async () => {
  const strict = process.argv.includes('--strict') || process.env.STRICT === '1'
  const warnings: string[] = []
  const warn = (message: string) => {
    warnings.push(message)
    console.warn(message)
  }

  const schemaMap = await loadSchemaMap()

  type EntryKind = 'architecture' | 'modality' | 'operation'
  type ArchEntry = { key: string, typeName: string, taskType: string, kind: EntryKind }
  const archEntries: ArchEntry[] = []
  const resultMap = new Map<string, string>()
  const utilEntries: Array<{ taskType: string, paramsType: string }> = []

  const header = `/**
 * AUTO-GENERATED from schema-map@${SCHEMAS_VERSION} — do not edit manually.
 * Run: bun run scripts/generate-types.ts
 */
`
  const output: string[] = [header]

  // ----- architectures -----
  const sortedArchitectures = Object.entries(schemaMap.architectures ?? {})
    .sort(([a], [b]) => a.localeCompare(b))
  for (const [key, schema] of sortedArchitectures) {
    const taskType = extractTaskType(schema) ?? 'imageInference'
    const typeName = toPascalCase(key) + 'Params'
    output.push(emitType(typeName, schema, {
      stripTaskFields: true,
      indexSignature: true,
      description: `${key} architecture params.`,
    }))
    output.push('')
    archEntries.push({
      key, typeName, taskType, kind: 'architecture', 
    })
  }

  // The bundle lists a modality it does not know yet, such as `world`, under
  // `operations`. Its taskType tells it apart.
  const listedOperations = Object.entries(schemaMap.operations ?? {})
  const isModality = ([, schema]: [string, Json]) => (
    extractTaskType(schema)?.endsWith('Inference') ?? false
  )

  // ----- modalities -----
  const unlisted = Object.fromEntries(listedOperations.filter(isModality))
  const modalities = {...schemaMap.modalities, ...unlisted}
  if (Object.keys(modalities).length === 0) {
    warn('schema-map.json carries no `modalities` key — emitting fallback mappings only, no per-modality Params interfaces.')
  }
  for (const [key, schema] of Object.entries(modalities).sort(([a], [b]) => a.localeCompare(b))) {
    const taskType = extractTaskType(schema) ?? FALLBACK_MODALITY_TASK_TYPES[key] ?? key + 'Inference'
    const typeName = toPascalCase(taskType) + 'Params'
    output.push(emitType(typeName, schema, {
      stripTaskFields: true,
      indexSignature: true,
      description: `${toPascalCase(key)} inference params.`,
    }))
    output.push('')
    archEntries.push({
      key, typeName, taskType, kind: 'modality', 
    })
  }

  // ----- operations -----
  const operations = Object.fromEntries(listedOperations.filter((entry) => !isModality(entry)))
  if (Object.keys(operations).length === 0) {
    warn('schema-map.json carries no `operations` key — emitting fallback mappings only, no per-operation Params interfaces.')
  }
  const emittedOpTypeNames = new Set<string>()
  for (const [key, schema] of Object.entries(operations).sort(([a], [b]) => a.localeCompare(b))) {
    const taskType = extractTaskType(schema) ?? FALLBACK_OPERATION_TASK_TYPES[key]
    if (!taskType) {
      warn(`  ⚠ operation '${key}' has no taskType and no fallback`)
      continue
    }
    const typeName = toPascalCase(key) + 'Params'
    if (emittedOpTypeNames.has(typeName)) { continue }
    emittedOpTypeNames.add(typeName)

    output.push(emitType(typeName, schema, {
      stripTaskFields: true,
      indexSignature: true,
      description: `${key} operation params.`,
    }))
    output.push('')
    archEntries.push({
      key, typeName, taskType, kind: 'operation', 
    })
  }

  const routedEntries: Array<{ taskType: string, typeName: string }> = []
  const routed = Object.entries(schemaMap.auto ?? {}).sort(([a], [b]) => a.localeCompare(b))
  for (const [key, schema] of routed) {
    const taskType = extractTaskType(schema)
    if (!taskType) {
      warn(`  ⚠ auto '${key}' has no taskType`)
      continue
    }
    const typeName = 'Routed' + toPascalCase(taskType) + 'Params'
    const { taskUUID: _taskUUID, ...properties } = (schema.properties ?? {}) as Json
    const required = ((schema.required ?? []) as string[]).filter((name) => name !== 'taskUUID')
    output.push(emitType(typeName, { ...schema, properties, required }, { stripTaskFields: false }))
    output.push('')
    routedEntries.push({ taskType, typeName })
  }

  // ----- utilities -----
  const skipUtils = new Set(['authentication', 'ping'])
  const sortedUtilities = (schemaMap.utilities ?? []).slice()
    .sort((a, b) => a.slug.localeCompare(b.slug))
  for (const entry of sortedUtilities) {
    const taskType = extractTaskType(entry.requestSchema)
    if (!taskType || skipUtils.has(taskType)) { continue }
    const typeName = toPascalCase(taskType) + 'Params'
    output.push(emitType(typeName, entry.requestSchema, { stripTaskFields: true }))
    output.push('')
    utilEntries.push({ taskType, paramsType: typeName })
  }

  // ----- responses (inference + utilities) -----
  // Inference responses skip getResponse too — it's not emitted as a result of
  // inference. Utility responses keep it; the `getResponse` utility carries
  // the canonical result-shape schema we use across all inference responses.
  const seenResult = new Set<string>()
  const skipInferenceResp = new Set(['authentication', 'getResponse', 'ping'])
  const skipUtilityResp = new Set(['authentication', 'ping'])

  // A model's own response drops fields its shared type declares when the model
  // never returns them (seed on a model that takes none), so a task's result
  // type comes from the shared types its models reference, all of them merged.
  // When none references one, because the bundle has no responseTypes or because
  // its models declare their own response, the first model's response stands for
  // the task.
  const resultShapes = new Map<string, Json[]>()
  const responseTypes = schemaMap.responseTypes
  if (responseTypes) {
    const slugsByTask = new Map<string, Set<string>>()
    for (const entry of schemaMap.inference ?? []) {
      const slug = entry.responseType
      const taskType = (slug) ? extractTaskType(responseTypes[slug]) : undefined
      if (!slug || !taskType || skipInferenceResp.has(taskType)) { continue }
      slugsByTask.set(taskType, (slugsByTask.get(taskType) ?? new Set<string>()).add(slug))
    }
    for (const [taskType, slugs] of slugsByTask) {
      resultShapes.set(taskType, [...slugs].sort().map((slug) => responseTypes[slug]))
    }
  }
  for (const entry of schemaMap.inference ?? []) {
    const taskType = extractTaskType(entry.responseSchema)
    if (!entry.responseSchema || !taskType) { continue }
    if (resultShapes.has(taskType) || skipInferenceResp.has(taskType)) { continue }
    resultShapes.set(taskType, [entry.responseSchema])
  }

  for (const [taskType, shapes] of [...resultShapes].sort(([a], [b]) => a.localeCompare(b))) {
    seenResult.add(taskType)
    const typeName = toPascalCase(taskType) + 'Result'
    output.push(emitType(typeName, mergeShapes(taskType, shapes), { stripTaskFields: false }))
    output.push('')
    resultMap.set(taskType, typeName)
  }
  for (const entry of schemaMap.utilities ?? []) {
    if (!entry.responseSchema) { continue }
    const taskType = extractTaskType(entry.responseSchema) ?? extractTaskType(entry.requestSchema)
    if (!taskType || seenResult.has(taskType) || skipUtilityResp.has(taskType)) { continue }
    seenResult.add(taskType)
    const typeName = toPascalCase(taskType) + 'Result'
    output.push(emitType(typeName, entry.responseSchema, { stripTaskFields: false }))
    output.push('')
    resultMap.set(taskType, typeName)
  }

  // ----- error type -----
  const errorSchema = schemaMap.errors?.['error.json']
    ?? Object.values(schemaMap.errors ?? {})[0]
  if (errorSchema) {
    output.push(emitType('ApiError', errorSchema, { stripTaskFields: false }))
    output.push('')
  }

  // ----- curated models -----
  type ModelEntry = {
    model: string, taskType: string, id: string, requestSchema: Json, responseSchema?: Json | null,
  }
  const modelEntries: ModelEntry[] = []
  for (const entry of schemaMap.inference ?? []) {
    if (!entry.air || !entry.requestSchema) { continue }
    const taskType = extractTaskType(entry.requestSchema)
    if (!taskType) { continue }
    modelEntries.push({
      model: entry.air,
      taskType,
      id: entry.slug,
      requestSchema: entry.requestSchema,
      responseSchema: entry.responseSchema,
    })
  }

  // ----- SchemaMap + UtilityMap -----
  const schemaMapLines: string[] = []
  for (const { key, typeName, taskType } of archEntries) {
    const resultType = resultMap.get(taskType)
    if (!resultType) {
      warn(`  ⚠ No result type for '${key}' (taskType: ${taskType})`)
      continue
    }
    const quotedKey = /^\d|[- ]/.test(key) ? `'${key}'` : key
    schemaMapLines.push(`  ${quotedKey}: { params: ${typeName}, result: ${resultType} }`)
  }

  const utilMapLines: string[] = []
  for (const { taskType, paramsType } of utilEntries) {
    const resultType = resultMap.get(taskType)
    if (!resultType) {
      warn(`  ⚠ No result type for utility '${taskType}'`)
      continue
    }
    utilMapLines.push(`  ${taskType}: { params: ${paramsType}, result: ${resultType} }`)
  }

  const routedMapLines: string[] = []
  for (const { taskType, typeName } of routedEntries) {
    const resultType = resultMap.get(taskType)
    if (!resultType) {
      warn(`  ⚠ No result type for routed '${taskType}'`)
      continue
    }
    const quotedKey = /^\d|[- ]/.test(taskType) ? `'${taskType}'` : taskType
    routedMapLines.push(`  ${quotedKey}: { params: ${typeName}, result: ${resultType} }`)
  }

  const schemaMapKeys = new Set(schemaMapLines.map((l) => l.trim().split(':')[0].replace(/'/g, '')))

  // ----- taskType maps -----
  const architectureLines: string[] = []
  const modalityLines: string[] = []
  const operationLines: string[] = []
  const seenKeys = new Set<string>()
  for (const { key, taskType, kind } of archEntries) {
    if (seenKeys.has(key) || !schemaMapKeys.has(key)) { continue }
    seenKeys.add(key)
    const quotedKey = /^\d|[- ]/.test(key) ? `'${key}'` : key
    const line = `  ${quotedKey}: '${taskType}'`
    if (kind === 'modality') { modalityLines.push(line) }
    else if (kind === 'operation') { operationLines.push(line) }
    else { architectureLines.push(line) }
  }

  // Fall back to the canonical maps when the bundle is pre-keyed.
  if (modalityLines.length === 0) {
    for (const [k, v] of Object.entries(FALLBACK_MODALITY_TASK_TYPES)) {
      const quotedKey = /^\d|[- ]/.test(k) ? `'${k}'` : k
      modalityLines.push(`  ${quotedKey}: '${v}'`)
    }
  }
  if (operationLines.length === 0) {
    for (const [k, v] of Object.entries(FALLBACK_OPERATION_TASK_TYPES)) {
      const quotedKey = /^\d|[- ]/.test(k) ? `'${k}'` : k
      operationLines.push(`  ${quotedKey}: '${v}'`)
    }
  }

  // ----- models + ModelParamsMap + ModelResultMap -----
  const modelLines: string[] = []
  const modelParamsLines: string[] = []
  const modelResultLines: string[] = []
  const modelParamsOutput: string[] = [`${header}import type { ModelAIR } from './task-map.js'
`]
  const modelResultsOutput: string[] = []
  // A model without its own response falls back to its task's result type.
  const taskResultImports = new Set<string>(['ModelAIR'])
  const curatedModels: string[] = []
  const seenModels = new Set<string>()
  const sortedModels = modelEntries.sort((a, b) => a.model.localeCompare(b.model))
  for (const {
    model, taskType, id, requestSchema, responseSchema,
  } of sortedModels) {
    if (seenModels.has(model)) { continue }
    seenModels.add(model)
    modelLines.push(`  '${model}': { taskType: '${taskType}', id: '${id}' }`)
    const resultType = resultMap.get(taskType)
    if (!resultType) { continue }
    const paramsType = toPascalCase(id) + 'Params'
    modelParamsOutput.push(emitType(paramsType, requestSchema, {
      stripTaskFields: false,
      optional: ['taskType', 'taskUUID'],
      input: true,
      description: `Params for \`${model}\`.`,
    }))
    modelParamsOutput.push('')
    modelParamsLines.push(`  '${model}': ${paramsType}`)
    curatedModels.push(model)
    if (responseSchema) {
      const modelResultType = toPascalCase(id) + 'Result'
      modelResultsOutput.push(emitType(modelResultType, responseSchema, {
        stripTaskFields: false,
        description: `Result of \`${model}\`.`,
      }))
      modelResultsOutput.push('')
      modelResultLines.push(`  '${model}': ${modelResultType}`)
    } else {
      taskResultImports.add(resultType)
      modelResultLines.push(`  '${model}': ${resultType}`)
    }
  }

  output.push(`
/**
 * Maps schema keys (architecture names, modalities, operations) to their
 * params and result types. Used by \`.run<'sdxl'>()\`, \`.run<'image'>()\`,
 * \`.run<'upscale-image'>()\`, etc.
 */
export type SchemaMap = {
${schemaMapLines.join('\n')}
}

export type SchemaKey = keyof SchemaMap

/** Utility taskTypes → their params and result types. */
export type UtilityMap = {
${utilMapLines.join('\n')}
}

export type UtilityKey = keyof UtilityMap

export type RoutedMap = {
${routedMapLines.join('\n')}
}

export type RoutedTaskType = keyof RoutedMap

/**
 * Architecture-slug → API taskType. Used by \`.run()\` when the SDK can identify
 * a community fine-tune by its architecture but not by its model AIR.
 */
export const architectureTaskTypes: Record<string, string> = {
${architectureLines.join(',\n')}
}

/**
 * Top-level modalities (image, video, audio, text, 3d) → API taskType.
 * Loose convenience keys for inference across a modality without committing
 * to a specific architecture.
 */
export const modalityTaskTypes: Record<string, string> = {
${modalityLines.join(',\n')}
}

/**
 * Operation slugs (caption-image, upscale-video, remove-background, etc.) →
 * API taskType. Operations are tasks performed on existing media.
 */
export const operationTaskTypes: Record<string, string> = {
${operationLines.join(',\n')}
}

/**
 * Curated model AIRs → taskType + canonical model ID. Used by \`.run()\` to
 * auto-resolve taskType from \`params.model\`, and by the error layer to build
 * documentation URLs.
 */
export const models: Record<string, { taskType: string, id: string }> = {
${modelLines.join(',\n')}
}

/** The AIR of every curated model. */
export type ModelAIR =
${curatedModels.map((model) => `  | '${model}'`).join('\n')}

/** Loose params for untyped \`.run()\` calls — model + anything. */
export type RunParams = {
  model: string
  [key: string]: unknown
}
`)

  modelParamsOutput.push(`/**
 * Curated model AIRs → params type. \`client.run({ model: 'inworld:tts@2', ... })\`
 * checks its params against this model's own schema.
 */
export type ModelParamsMap = {
${modelParamsLines.join('\n')}
}

/** Params of one curated model: \`ModelParams<'inworld:tts@2'>\`. */
export type ModelParams<M extends ModelAIR> = ModelParamsMap[M]
`)

  modelResultsOutput.unshift(`${header}import type { ${[...taskResultImports].sort().join(', ')} } from './task-map.js'
`)
  modelResultsOutput.push(`/**
 * Curated model AIRs → result type, the fields that model returns:
 * \`client.run({ model: 'inworld:tts@2', ... })\` returns \`InworldTts2Result[]\`.
 */
export type ModelResultMap = {
${modelResultLines.join('\n')}
}

/** Result of one curated model: \`ModelResult<'inworld:tts@2'>\`. */
export type ModelResult<M extends ModelAIR> = ModelResultMap[M]
`)

  await writeFile(OUTPUT_PATH, output.join('\n'), 'utf-8')
  await writeFile(MODEL_PARAMS_PATH, modelParamsOutput.join('\n'), 'utf-8')
  await writeFile(MODEL_RESULTS_PATH, modelResultsOutput.join('\n'), 'utf-8')

  const lineCount = output.join('\n').split('\n').length
  console.log(`\n✅ ${OUTPUT_PATH}, ${MODEL_PARAMS_PATH}, ${MODEL_RESULTS_PATH}`)
  console.log(`   ${archEntries.length} schema entries, ${utilEntries.length} utilities, ${lineCount} lines`)

  if (strict && warnings.length > 0) {
    console.error(`\n❌ strict mode: ${warnings.length} warning(s) — failing build`)
    process.exit(1)
  }
}

if (import.meta.main) {
  main().catch((e) => { console.error(e); process.exit(1) })
}
