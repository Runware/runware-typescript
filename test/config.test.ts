import {
  describe,
  it,
  expect,
  afterEach,
} from 'bun:test'

import {
  createConfig,
  createNodeDependencies,
  isNodeJS,
  DEFAULT_CONFIG,
} from '../src/config'

describe('Configuration module', () => {
  const savedKey = process.env.RUNWARE_API_KEY
  afterEach(() => {
    if (savedKey === undefined) {
      delete process.env.RUNWARE_API_KEY
    } else {
      process.env.RUNWARE_API_KEY = savedKey
    }
  })

  it('should throw an error when apiKey is missing', () => {
    delete process.env.RUNWARE_API_KEY
    expect(() => createConfig({}))
      .toThrow('API key is required')
    expect(() => createConfig({ apiKey: undefined }))
      .toThrow('API key is required')
  })

  it('reads RUNWARE_API_KEY when no apiKey is passed', () => {
    process.env.RUNWARE_API_KEY = 'env-key'
    expect(createConfig({}).apiKey).toBe('env-key')
    expect(createConfig({ apiKey: undefined }).apiKey).toBe('env-key')
    expect(createConfig({ apiKey: '' }).apiKey).toBe('env-key')
  })

  it('asks for the key where the runtime has no process, as edge runtimes and browsers', () => {
    process.env.RUNWARE_API_KEY = 'env-key'
    const saved = globalThis.process
    // @ts-expect-error removed for this test only
    delete globalThis.process
    try {
      expect(() => createConfig({})).toThrow('API key is required')
    } finally {
      globalThis.process = saved
    }
  })

  it('prefers the apiKey passed over RUNWARE_API_KEY', () => {
    process.env.RUNWARE_API_KEY = 'env-key'
    expect(createConfig({ apiKey: 'passed-key' }).apiKey).toBe('passed-key')
  })

  it('asks for the key where reading the environment throws, as Deno does without --allow-env', () => {
    process.env.RUNWARE_API_KEY = 'env-key'
    const env = Object.getOwnPropertyDescriptor(process, 'env')!
    Object.defineProperty(process, 'env', {
      configurable: true,
      get: () => { throw new Error('Requires env access') },
    })
    try {
      expect(() => createConfig({})).toThrow('API key is required')
    } finally {
      Object.defineProperty(process, 'env', env)
    }
  })

  it('should merge user config with defaults', () => {
    const userConfig = {
      apiKey: 'test-key',
      httpBaseUrl: 'https://example.com',
      transport: 'rest' as const,
      debug: true,
    }

    const config = createConfig(userConfig)

    expect(config).toMatchObject({
      ...DEFAULT_CONFIG,
      ...userConfig,
    })
    expect(config.log).toBeDefined()
    expect(typeof config.log.connection).toBe('function')
    expect(typeof config.log.error).toBe('function')
  })
})

describe('isNodeJS', () => {
  afterEach(() => {
    delete (globalThis as any).window
  })

  it('detects Node when no browser globals are present', () => {
    expect(isNodeJS()).toBe(true)
  })

  it('is false in a browser even when a bundler shims process', () => {
    // esm.sh / webpack / vite define a `process` shim in the browser; taking
    // the Node path there resolves the `ws` stub, which throws at connect.
    ;(globalThis as any).window = { document: {} }
    expect(isNodeJS()).toBe(false)
  })
})

describe('createNodeDependencies', () => {
  // Snapshot/restore globalThis.WebSocket between tests
  let originalWS: unknown

  afterEach(() => {
    if (originalWS === undefined) {
      delete (globalThis as any).WebSocket
    } else {
      (globalThis as any).WebSocket = originalWS
    }
  })

  it('prefers the ws package on Node so the handshake can set a User-Agent', async () => {
    originalWS = (globalThis as any).WebSocket
    // Even with a native global present, ws must win: native WebSocket ignores
    // handshake headers, so the client can't be identified over it.
    const fakeWS = function () {} as unknown
    ;(globalThis as any).WebSocket = fakeWS

    const deps = await createNodeDependencies()
    expect(deps.WebSocket).toBeDefined()
    expect(deps.WebSocket).not.toBe(fakeWS as never)
    expect(typeof deps.WebSocket).toBe('function')
  })

  it('resolves the ws package even when native WebSocket is unavailable', async () => {
    originalWS = (globalThis as any).WebSocket
    delete (globalThis as any).WebSocket

    const deps = await createNodeDependencies()
    // ws is a peer dep (installed here as devDep); older Node without a native
    // global still gets a working WebSocket implementation.
    expect(deps.WebSocket).toBeDefined()
    expect(typeof deps.WebSocket).toBe('function')
  })
})
