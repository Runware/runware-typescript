import {
  describe,
  it,
  expect,
  beforeAll,
} from 'bun:test'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

import { models } from '../src/index'

const TASK_MAP_PATH = resolve(import.meta.dirname, '../src/types/task-map.ts')

describe('Generated task-map.ts', () => {
  let content: string

  beforeAll(async () => {
    content = await readFile(TASK_MAP_PATH, 'utf-8')
  })

  it('has the auto-generated header', () => {
    expect(content).toContain('AUTO-GENERATED from schema-map@')
  })

  it('exports SchemaMap type', () => {
    expect(content).toContain('export type SchemaMap')
  })

  it('exports UtilityMap type', () => {
    expect(content).toContain('export type UtilityMap')
  })

  it('exports RoutedMap keyed by taskType', () => {
    expect(content).toContain('export type RoutedMap')
    expect(content).toMatch(/^  imageInference: \{ params: RoutedImageInferenceParams, result: ImageInferenceResult \}$/m)
    expect(content).toMatch(/^export type RoutedImageInferenceParams = \{\n(?:.*\n)*?  model: 'auto'$/m)
  })

  it('declares routing only on routed params', () => {
    const routing = content.match(/^  routing\?: \{$/gm) ?? []
    const routed = content.match(/^export type Routed\w+Params = \{$/gm) ?? []
    expect(routing.length).toBe(routed.length)
  })

  it('exports the three runtime taskType maps (model/architecture/modality)', () => {
    expect(content).toContain('export const models')
    expect(content).toContain('export const architectureTaskTypes')
    expect(content).toContain('export const modalityTaskTypes')
    expect(content).toContain('export const operationTaskTypes')
  })

  it('has sdxl in SchemaMap', () => {
    expect(content).toMatch(/sdxl:\s*\{/)
  })

  it('has video in SchemaMap', () => {
    expect(content).toMatch(/video:\s*\{/)
  })

  it('has no duplicate type declarations', () => {
    const typeDeclarations = content.match(/^export type \w+/gm) ?? []
    const names = typeDeclarations.map((decl) => decl.replace('export type ', ''))
    const duplicates = names.filter((name, i) => names.indexOf(name) !== i)
    expect(duplicates, `Duplicate types found: ${duplicates.join(', ')}`).toEqual([])
  })

  it('has no "unknown | unknown" artifacts', () => {
    expect(content).not.toContain('unknown | unknown')
  })

  it('types a parameter by its own type when its union only adds constraints', () => {
    expect(content).toMatch(/^  search\?: string$/m)
    expect(content).toMatch(/^  seedImage\?: string$/m)
    expect(content).toMatch(/^  outpaint\?: \{$/m)
    expect(content).not.toMatch(/^\s+\w+\??: unknown$/m)
  })

  it('contains JSDoc comments for params', () => {
    // At least some properties should have JSDoc
    const jsdocCount = (content.match(/\/\*\*.*\*\//g) ?? []).length
    expect(jsdocCount).toBeGreaterThan(10)
  })

  it('has index signatures on inference types', () => {
    expect(content).toContain('[key: string]: unknown')
  })

  it('emits RunParams type', () => {
    expect(content).toContain('export type RunParams')
  })

  it('SchemaMap entries reference existing types', () => {
    // Extract all type references from SchemaMap
    const schemaMapMatch = content.match(/export type SchemaMap = \{([^}]+)\}/s)
    expect(schemaMapMatch).not.toBeNull()

    const entries = schemaMapMatch![1]
    const referencedTypes = [...entries.matchAll(/params: (\w+)/g)].map((match) => match[1])

    for (const typeName of referencedTypes) {
      expect(content, `Referenced type ${typeName} should exist`)
        .toContain(`export type ${typeName}`)
    }
  })

  it('types the params and the result of every curated model', async () => {
    for (const file of ['model-params', 'model-results']) {
      const generated = await readFile(resolve(import.meta.dirname, `../src/types/${file}.ts`), 'utf-8')
      const untyped = Object.keys(models).filter((air) => !generated.includes(`\n  '${air}': `))
      expect(untyped, file).toEqual([])
    }
  })
})

