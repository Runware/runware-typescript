import { describe, it, expect } from 'bun:test'
import {
  mkdtempSync, mkdirSync, readFileSync, writeFileSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const ROOT = resolve(import.meta.dirname, '..')
const TSC = join(ROOT, 'node_modules', '.bin', 'tsc')

const run = (args: string[], cwd: string) => {
  const result = Bun.spawnSync([TSC, ...args], { cwd, stdout: 'pipe', stderr: 'pipe' })
  return { code: result.exitCode, output: `${result.stdout.toString()}${result.stderr.toString()}` }
}

// A consumer compiled under `moduleResolution: nodenext`, which resolves the
// published declarations the way Node does: relative imports need extensions.
const consumer = `import { createClient } from '@runware/sdk'

const client = await createClient({ apiKey: 'x' })
declare const envKey: string | undefined
await createClient({ apiKey: envKey })
await createClient()
declare const seed: number | undefined
const images = await client.run({ model: 'runware:101@1', positivePrompt: 'a cat', width: 1024, height: 1024, seed })
const url: string | undefined = images[0]?.imageURL
declare const textModel: string | undefined
const messages = [{ role: 'user', content: 'Hi' }] as const
await client.stream({ model: 'google:gemini@3-flash', messages })
await client.stream({ model: textModel, messages })
// @ts-expect-error a typed result refuses this, an untyped one would not
const wrong: number = images[0]?.imageURL
export { url, wrong }
`

// A misspelled field on a curated model, whose error has to name the field, at
// the field, without the errors of the signatures that do not apply.
const misspelled = `import { createClient } from '@runware/sdk'

const client = await createClient({ apiKey: 'x' })
await client.run({ model: 'runware:400@2', positivePromt: 'a cat', width: 1024, height: 1024 })
await client.submit({ model: 'runware:400@2', positivePromt: 'a cat', width: 1024, height: 1024 })
`

describe('published declarations', () => {
  it('type-check in a nodenext project, with and without skipLibCheck, and name a misspelled field', () => {
    const project = mkdtempSync(join(tmpdir(), 'runware-sdk-dts-'))
    const pkg = join(project, 'node_modules', '@runware', 'sdk')
    mkdirSync(pkg, { recursive: true })
    const manifest = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf-8')) as Record<string, unknown>
    writeFileSync(join(pkg, 'package.json'), JSON.stringify({
      name: manifest.name,
      type: manifest.type,
      types: manifest.types,
      exports: manifest.exports,
    }))

    const emit = run(['--emitDeclarationOnly',
      '--outDir',
      join(pkg, 'dist'),
      '-p',
      'tsconfig.json'], ROOT)
    expect(emit.output).toBe('')

    writeFileSync(join(project, 'package.json'), JSON.stringify({ type: 'module' }))
    writeFileSync(join(project, 'index.ts'), consumer)
    writeFileSync(join(project, 'tsconfig.json'), JSON.stringify({
      compilerOptions: {
        module: 'nodenext',
        moduleResolution: 'nodenext',
        target: 'es2022',
        strict: true,
        exactOptionalPropertyTypes: true,
        noEmit: true,
        types: [],
      },
      include: ['index.ts'],
    }))

    expect(run(['-p', '.'], project).output).toBe('')
    expect(run(['-p', '.', '--skipLibCheck'], project).output).toBe('')

    writeFileSync(join(project, 'misspelled.ts'), misspelled)
    writeFileSync(join(project, 'tsconfig.misspelled.json'), JSON.stringify({
      extends: './tsconfig.json',
      include: ['misspelled.ts'],
    }))
    const errors = run(['-p',
      'tsconfig.misspelled.json',
      '--pretty',
      'false'], project).output
    expect(errors).toContain('misspelled.ts(4,44): error TS2769')
    expect(errors).toContain('misspelled.ts(5,47): error TS2769')
    expect(errors.split('\'positivePromt\' does not exist in type \'BflFlux2Klein9bParams')).toHaveLength(3)
    expect(errors).not.toContain('Overload 1 of')
  }, 120_000)
})
