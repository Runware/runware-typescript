import { describe, it, expect } from 'bun:test'

import { emitType } from '../scripts/generate-types'

const TASK_FIELDS = ['taskType', 'taskUUID', 'model']

const model = (properties: Record<string, unknown>, extra: Record<string, unknown> = {}) => ({
  type: 'object',
  additionalProperties: false,
  required: TASK_FIELDS,
  properties: {
    taskType: { const: 'imageInference' },
    taskUUID: { type: 'string' },
    model: { const: 'runware:1@1' },
    ...properties,
  },
  ...extra,
})

const object = (properties: Record<string, unknown>, additionalProperties = false) => ({ type: 'object', additionalProperties, properties })

const array = (items?: unknown) => ({ type: 'array', ...(items ? { items } : {}) })

const modelParams = (schema: Record<string, unknown>) => emitType('P', schema, {
  stripTaskFields: false,
  optional: ['taskType', 'taskUUID'],
  input: true,
})

describe('per-model params types', () => {
  it('leave taskType and taskUUID optional and keep every other required field', () => {
    const out = modelParams(model(
      { positivePrompt: { type: 'string' } },
      { required: [...TASK_FIELDS, 'positivePrompt'] },
    ))
    expect(out).toContain('  taskType?: \'imageInference\' | undefined\n')
    expect(out).toContain('  taskUUID?: string | undefined\n')
    expect(out).toContain('  model: \'runware:1@1\'\n')
    expect(out).toContain('  positivePrompt: string\n')
  })

  it('keep the object shape when a union only says which fields a branch requires', () => {
    const promptRequired = { required: ['positivePrompt'] }
    const framesRequired = { properties: { inputs: { required: ['frameImages'] } }, required: ['inputs'] }
    const out = modelParams(model({
      positivePrompt: { type: 'string' },
      inputs: object({ frameImages: array({ type: 'string' }) }),
    }, { anyOf: [promptRequired, framesRequired] }))
    expect(out).toStartWith('export type P = {\n')
    expect(out).toContain('  positivePrompt?: string | undefined\n')
    expect(out).toContain('frameImages?: readonly string[] | undefined')
  })

  it('render a union of complete variants as a union', () => {
    const out = modelParams(model({
      mode: { type: 'string', oneOf: [{ const: 'fast' }, { const: 'full' }] },
      grain: { oneOf: [{ type: 'boolean' }, object({ strength: { type: 'number' } })] },
      seedImage: { type: 'string', anyOf: [{ format: 'uri' }, { pattern: '^data:' }] },
    }))
    expect(out).toContain('  mode?: \'fast\' | \'full\' | undefined\n')
    expect(out).toContain('  grain?: boolean | {\n  strength?: number | undefined\n} | undefined\n')
    expect(out).toContain('  seedImage?: string | undefined\n')
  })

  it('let an object the schema leaves open take any other key', () => {
    const out = modelParams(model({
      open: object({ style: { type: 'string' } }, true),
      closed: object({ style: { type: 'string' } }),
    }))
    expect(out).toContain('  open?: {\n  style?: string | undefined\n  [key: string]: unknown\n} | undefined\n')
    expect(out).toContain('  closed?: {\n  style?: string | undefined\n} | undefined\n')
  })

  it('take readonly arrays at every depth, so a params object declared as const fits', () => {
    const out = modelParams(model({
      boxes: array(array({ type: 'number' })),
      frames: array({ oneOf: [{ type: 'string' }, { type: 'number' }] }),
      anything: array(),
      either: { oneOf: [{ type: 'string' }, array({ type: 'string' })] },
      merged: { allOf: [object({ tags: array({ type: 'string' }) })] },
    }))
    expect(out).toContain('  boxes?: readonly (readonly number[])[] | undefined\n')
    expect(out).toContain('  frames?: readonly (string | number)[] | undefined\n')
    expect(out).toContain('  anything?: readonly unknown[] | undefined\n')
    expect(out).toContain('  either?: string | readonly string[] | undefined\n')
    expect(out).toContain('  merged?: {\n  tags?: readonly string[] | undefined\n} | undefined\n')
  })
})

describe('other types', () => {
  it('keep the schema shape: mutable arrays, plain optional fields, required task fields', () => {
    const out = emitType('R', model({
      items: array(array({ type: 'string' })),
      nested: object({ style: { type: 'string' } }),
    }), { stripTaskFields: false })
    expect(out).toContain('  taskType: \'imageInference\'\n')
    expect(out).toContain('  taskUUID: string\n')
    expect(out).toContain('  items?: string[][]\n')
    expect(out).toContain('  nested?: {\n  style?: string\n}\n')
  })
})
