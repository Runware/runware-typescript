import {
  afterEach,
  describe,
  it,
  expect,
  jest,
} from 'bun:test'

import { createClient, isRunwareError } from '../src/index'
import type { TaskPayload } from '../src/types/sdk'
import {
  advance, createServer, imageParams, successItem,
} from './ws-server'

type Row = Record<string, unknown>

const json = (status: number, body: unknown) => ({
  ok: status < 400, status, statusText: String(status), json: async () => body,
})

const processing = (taskUUID: string): Row => ({ taskUUID, taskType: 'imageInference', status: 'processing' })

// Plays the REST API: answers an async submission with its ACK, or `refuse`,
// and each getResponse with the next set of rows in `polls`.
const restApi = (polls: Row[][], refuse?: Row, refuseStatus = 400) => {
  const sent: TaskPayload[] = []
  let poll = 0
  const fetchImpl = async (url: string, init: RequestInit) => {
    if (url.includes('/resolve/')) {
      const requestSchema = { type: 'object', required: ['positivePrompt'] }
      return json(200, { requestSchema, responseSchema: null })
    }
    const [task] = JSON.parse(init.body as string) as TaskPayload[]
    sent.push(task!)
    if (task!.taskType === 'getResponse') {
      const rows = polls[Math.min(poll, polls.length - 1)]!
      poll += 1
      return json(200, { data: rows.map((row) => ({ ...row, taskUUID: task!.taskUUID })) })
    }
    if (refuse) { return json(refuseStatus, { errors: [refuse] }) }
    return json(200, { data: [{ taskType: task!.taskType, taskUUID: task!.taskUUID }] })
  }
  return { sent, fetchImpl }
}

type Fetch = (url: string, init: RequestInit) => Promise<unknown>

const restClient = async (fetchImpl: Fetch) => createClient({
  apiKey: 'k',
  transport: 'rest',
  maxRetries: 0,
  dependencies: { fetch: fetchImpl as unknown as typeof fetch },
})

describe('submit over REST', () => {
  it('returns once the task is accepted, and result() waits for its results', async () => {
    const api = restApi([
      [processing('x'), processing('x')], [successItem('x', 'i1'), successItem('x', 'i2')],
    ])
    const client = await restClient(api.fetchImpl)
    const task = await client.submit({ ...imageParams, numberResults: 2 })

    expect(task).toEqual({ taskUUID: api.sent[0]!.taskUUID, taskType: 'imageInference', numberResults: 2 })
    expect(api.sent).toHaveLength(1)
    expect(api.sent[0]!.deliveryMethod).toBe('async')

    const seen: Row[] = []
    const results = await client.result(task, { onResult: (item) => seen.push(item) })
    expect(results.map((item) => (item as Row).imageUUID)).toEqual(['i1', 'i2'])
    expect(seen).toHaveLength(2)
  })

  it('waits for the recording of a live session, whose access data getResponse() reads', async () => {
    const access = { ...processing('x'), taskType: 'worldInference', outputs: { session: { token: 't' } } }
    const recording = {
      taskUUID: 'x', taskType: 'worldInference', status: 'success', videoURL: 'https://vm/v1.mp4',
    }
    const session = {
      taskType: 'worldInference',
      model: 'alibaba:happyoyster@1.5-adventure',
      inputs: { worldId: 'w' },
      duration: 60,
    } as const

    const runApi = restApi([[access], [recording]])
    const ran = await (await restClient(runApi.fetchImpl)).run(session)
    expect(ran.map((item) => (item as Row).videoURL)).toEqual([recording.videoURL])

    const api = restApi([[access], [access], [recording]])
    const client = await restClient(api.fetchImpl)
    const task = await client.submit(session)
    const rows = await client.getResponse({ taskUUID: task.taskUUID })
    expect((rows[0] as Row).outputs).toEqual(access.outputs)
    const collected = await client.result(task)
    expect(collected.map((item) => (item as Row).videoURL)).toEqual([recording.videoURL])
  })

  it('raises a refused task at submit, and polls nothing', async () => {
    const api = restApi([], { code: 'invalidPositivePrompt', message: 'Bad prompt', parameter: 'positivePrompt' })
    const client = await restClient(api.fetchImpl)
    const error = await client.submit(imageParams).catch((caught: unknown) => caught)

    expect(isRunwareError(error) && error.parameter).toBe('positivePrompt')
    expect(api.sent.map((task) => task.taskType)).toEqual(['imageInference'])
  })

  it('raises a refusal the API answers with a 200 at submit', async () => {
    const api = restApi([], { code: 'invalidWidth', message: 'Bad width', parameter: 'width' }, 200)
    const client = await restClient(api.fetchImpl)
    const error = await client.submit(imageParams).catch((caught: unknown) => caught)

    expect(isRunwareError(error) && error.parameter).toBe('width')
    expect(api.sent).toHaveLength(1)
  })

  it('refuses another delivery method before sending anything', async () => {
    const api = restApi([])
    const client = await restClient(api.fetchImpl)
    const error = await client.submit({ ...imageParams, deliveryMethod: 'sync' }).catch((caught: unknown) => caught)

    expect(isRunwareError(error) && error.code).toBe('validation')
    expect(api.sent).toHaveLength(0)
  })

  it('refuses a signal that already aborted, and sends nothing', async () => {
    const api = restApi([])
    const client = await restClient(api.fetchImpl)
    const error = await client.submit(imageParams, { signal: AbortSignal.abort() })
      .catch((caught: unknown) => caught)

    expect(isRunwareError(error) && error.code).toBe('aborted')
    expect(api.sent).toHaveLength(0)
  })

  it('validates before sending when asked', async () => {
    const api = restApi([])
    const client = await restClient(api.fetchImpl)
    const { positivePrompt: _left, ...withoutPrompt } = imageParams
    const submitting = client.submit(withoutPrompt, { validate: true })
    const error = await submitting.catch((caught: unknown) => caught)

    expect(isRunwareError(error) && error.code).toBe('validation')
    expect(api.sent).toHaveLength(0)
  })

  it('names the task type of a failed row read by taskUUID alone', async () => {
    const api = restApi([[{taskType: 'imageInference', status: 'error', error: { code: 'providerError', message: 'Provider failed' }}]])
    const client = await restClient(api.fetchImpl)
    const error = await client.result('elsewhere').catch((caught: unknown) => caught)

    expect(isRunwareError(error) && error.taskType).toBe('imageInference')
  })

  it('waits for every row when only the taskUUID is known', async () => {
    const api = restApi([
      [processing('x'), processing('x'), processing('x')], [successItem('x', 'i1'), processing('x'), processing('x')], [successItem('x', 'i1'), successItem('x', 'i2'), successItem('x', 'i3')],
    ])
    const client = await restClient(api.fetchImpl)
    const results = await client.result('elsewhere')

    expect(results.map((item) => item.imageUUID)).toEqual(['i1', 'i2', 'i3'])
    expect(api.sent.every((task) => task.taskType === 'getResponse' && task.taskUUID === 'elsewhere')).toBe(true)
  })

  it('waits for numberResults even while getResponse lists fewer rows', async () => {
    const api = restApi([[successItem('x', 'i1')], [successItem('x', 'i1'), successItem('x', 'i2')]])
    const client = await restClient(api.fetchImpl)
    const results = await client.result({ taskUUID: 't', taskType: 'imageInference', numberResults: 2 })

    expect(results.map((item) => item.imageUUID)).toEqual(['i1', 'i2'])
  })

  it('stops waiting on abort and waits again later for the same task', async () => {
    const api = restApi([[processing('x')], [processing('x')], [successItem('x')]])
    const client = await restClient(api.fetchImpl)
    const task = await client.submit(imageParams)

    const controller = new AbortController()
    setTimeout(() => controller.abort(), 200)
    const waiting = client.result(task, { signal: controller.signal })
    const aborted = await waiting.catch((caught: unknown) => caught)
    expect(isRunwareError(aborted) && aborted.code).toBe('aborted')
    expect(isRunwareError(aborted) && aborted.taskUUID).toBe(task.taskUUID)

    const results = await client.result(task)
    expect(results).toHaveLength(1)
  })

  it('names the task in the error of an aborted run(), so result() can wait for it', async () => {
    const api = restApi([[processing('x')], [processing('x')], [successItem('x')]])
    const client = await restClient(api.fetchImpl)
    const controller = new AbortController()
    setTimeout(() => controller.abort(), 200)
    const running = client.run(imageParams, { signal: controller.signal })
    const aborted = await running.catch((caught: unknown) => caught)

    expect(isRunwareError(aborted) && aborted.taskUUID).toBe(api.sent[0]!.taskUUID)
    const results = await client.result(isRunwareError(aborted) ? aborted.taskUUID! : '')
    expect(results).toHaveLength(1)
  })

  it('refuses to start waiting with a signal that already aborted', async () => {
    const api = restApi([[successItem('x')]])
    const client = await restClient(api.fetchImpl)
    const error = await client.result('t', { signal: AbortSignal.abort() }).catch((caught: unknown) => caught)

    expect(isRunwareError(error) && error.code).toBe('aborted')
    expect(api.sent).toHaveLength(0)
  })
})

describe('submit over WebSocket', () => {
  it('returns on the ACK, and result() polls on the same socket', async () => {
    const server = createServer()
    let polls = 0
    server.onTask((task, deliver) => {
      if (task.taskType === 'getResponse') {
        polls += 1
        deliver({ data: [polls === 1 ? processing(task.taskUUID) : successItem(task.taskUUID)] })
        return
      }
      deliver({ data: [{ taskType: task.taskType, taskUUID: task.taskUUID }] })
    })
    const client = await createClient({
      apiKey: 'k',
      retryDelay: 1,
      dependencies: { WebSocket: server.WebSocket },
    })
    try {
      const task = await client.submit(imageParams)
      expect(server.sentOn('getResponse')).toHaveLength(0)
      expect(task.taskType).toBe('imageInference')

      const results = await client.result(task)
      expect(results[0]!.imageURL).toBe('https://example.com/img.jpg')
      expect(server.sockets).toHaveLength(1)
    } finally {
      await client.disconnect()
    }
  })

  it('waits on a fresh client for every row of a task submitted elsewhere', async () => {
    const server = createServer()
    let polls = 0
    server.onTask((task, deliver) => {
      polls += 1
      const first = polls > 1 ? successItem(task.taskUUID, 'i1') : processing(task.taskUUID)
      const second = polls > 2 ? successItem(task.taskUUID, 'i2') : processing(task.taskUUID)
      deliver({ data: [first, second] })
    })
    const client = await createClient({
      apiKey: 'k',
      retryDelay: 1,
      dependencies: { WebSocket: server.WebSocket },
    })
    try {
      const results = await client.result('elsewhere')
      expect(results.map((item) => item.imageUUID)).toEqual(['i1', 'i2'])
    } finally {
      await client.disconnect()
    }
  })

  it('serves two waits on the same task, and a getResponse read between them', async () => {
    const server = createServer()
    let polls = 0
    server.onTask((task, deliver) => {
      if (task.taskType === 'getResponse') {
        polls += 1
        deliver({ data: [polls <= 3 ? processing(task.taskUUID) : successItem(task.taskUUID)] })
        return
      }
      deliver({ data: [{ taskType: task.taskType, taskUUID: task.taskUUID }] })
    })
    const client = await createClient({
      apiKey: 'k',
      retryDelay: 1,
      dependencies: { WebSocket: server.WebSocket },
    })
    try {
      const task = await client.submit(imageParams)
      const first = client.result(task)
      const second = client.result(task)
      const read = await client.getResponse({ taskUUID: task.taskUUID })
      expect(read.map((row) => row.status)).toEqual(['processing'])

      const [one, two] = await Promise.all([first, second])
      expect(one).toHaveLength(1)
      expect(two).toHaveLength(1)
    } finally {
      await client.disconnect()
    }
  })

  it('names the task type of a failed row read by taskUUID alone', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      deliver({
        data: [{
          taskUUID: task.taskUUID, taskType: 'imageInference', status: 'error', error: { code: 'providerError', message: 'Provider failed' },
        }],
      })
    })
    const client = await createClient({
      apiKey: 'k',
      retryDelay: 1,
      dependencies: { WebSocket: server.WebSocket },
    })
    try {
      const error = await client.result('elsewhere').catch((caught: unknown) => caught)
      expect(isRunwareError(error) && error.taskType).toBe('imageInference')
    } finally {
      await client.disconnect()
    }
  })

  it('waits for numberResults even while getResponse lists fewer rows', async () => {
    const server = createServer()
    let polls = 0
    server.onTask((task, deliver) => {
      polls += 1
      const rows = [successItem(task.taskUUID, 'i1'), successItem(task.taskUUID, 'i2')]
      deliver({ data: rows.slice(0, polls) })
    })
    const client = await createClient({
      apiKey: 'k',
      retryDelay: 1,
      dependencies: { WebSocket: server.WebSocket },
    })
    try {
      const results = await client.result({ taskUUID: 't', taskType: 'imageInference', numberResults: 2 })
      expect(results.map((item) => item.imageUUID)).toEqual(['i1', 'i2'])
    } finally {
      await client.disconnect()
    }
  })

  it('names the task in the error of a submit() aborted before its ACK', async () => {
    const server = createServer()
    const client = await createClient({
      apiKey: 'k',
      retryDelay: 1,
      dependencies: { WebSocket: server.WebSocket },
    })
    try {
      const controller = new AbortController()
      setTimeout(() => controller.abort(), 100)
      const submitting = client.submit(imageParams, { signal: controller.signal })
      const error = await submitting.catch((caught: unknown) => caught)

      expect(isRunwareError(error) && error.code).toBe('aborted')
      expect(isRunwareError(error) && error.taskUUID).toBe(server.received[0]!.task.taskUUID)
    } finally {
      await client.disconnect()
    }
  })

  it('raises a refused task at submit', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      deliver({
        errors: [{
          code: 'invalidWidth', message: 'Bad width', parameter: 'width', taskUUID: task.taskUUID, 
        }], 
      })
    })
    const client = await createClient({
      apiKey: 'k',
      retryDelay: 1,
      dependencies: { WebSocket: server.WebSocket },
    })
    try {
      const error = await client.submit(imageParams).catch((caught: unknown) => caught)
      expect(isRunwareError(error) && error.parameter).toBe('width')
    } finally {
      await client.disconnect()
    }
  })
})

// What getResponse answers for a taskUUID it has no record of.
const unknown = (taskUUID: string): Row => ({ taskUUID, taskType: 'getResponse', status: 'processing' })

const settle = async (outcome: Promise<unknown>, ms: number) => {
  let settled: unknown = 'pending'
  outcome.then((value) => { settled = value }, (error: unknown) => { settled = error })
  await advance(ms)
  return settled
}

describe('result() for a taskUUID the API does not know', () => {
  afterEach(() => { jest.useRealTimers() })

  it('fails as not found once getResponse has had no record of it for 30s', async () => {
    const api = restApi([[unknown('x')]])
    const client = await restClient(api.fetchImpl)
    jest.useFakeTimers()
    const outcome = client.result('typo')

    expect(await settle(outcome, 30_000)).toBe('pending')
    const error = await settle(outcome, 6000)
    expect(isRunwareError(error) && [error.code, error.taskUUID]).toEqual(['notFound', 'typo'])
  })

  it('keeps waiting past 30s for a task it knows that is still processing', async () => {
    const api = restApi([[processing('x')]])
    const client = await restClient(api.fetchImpl)
    jest.useFakeTimers()

    expect(await settle(client.result('slow'), 60_000)).toBe('pending')
  })

  it('fails as not found over WebSocket too', async () => {
    const server = createServer()
    server.onTask((task, deliver) => { deliver({ data: [unknown(task.taskUUID)] }) })
    const client = await createClient({
      apiKey: 'k',
      retryDelay: 1,
      dependencies: { WebSocket: server.WebSocket },
    })
    jest.useFakeTimers()
    try {
      const outcome = client.result('typo')
      expect(await settle(outcome, 30_000)).toBe('pending')
      const error = await settle(outcome, 6000)
      expect(isRunwareError(error) && [error.code, error.taskUUID]).toEqual(['notFound', 'typo'])
    } finally {
      jest.useRealTimers()
      await client.disconnect()
    }
  })
})

describe('run() for a task getResponse has no record of', () => {
  afterEach(() => { jest.useRealTimers() })

  // The API took the task, so run() waits for it rather than failing while it
  // runs and is billed.
  it('keeps waiting past 30s over REST', async () => {
    const api = restApi([[unknown('x')]])
    const client = await restClient(api.fetchImpl)
    jest.useFakeTimers()

    expect(await settle(client.run({ ...imageParams, deliveryMethod: 'async' }), 60_000)).toBe('pending')
  })

  it('keeps waiting past 30s for a sync task handed off still processing', async () => {
    const fetchImpl = async (url: string, init: RequestInit) => {
      if (url.includes('/resolve/')) {
        return json(200, { requestSchema: { type: 'object' }, responseSchema: null })
      }
      const [task] = JSON.parse(init.body as string) as TaskPayload[]
      if (task!.taskType === 'getResponse') { return json(200, { data: [unknown(task!.taskUUID)] }) }
      return json(200, { data: [{ ...processing(task!.taskUUID), taskType: task!.taskType }] })
    }
    const client = await restClient(fetchImpl)
    jest.useFakeTimers()

    expect(await settle(client.run({ ...imageParams, deliveryMethod: 'sync' }), 60_000)).toBe('pending')
  })

  it('keeps waiting past 30s over WebSocket', async () => {
    const server = createServer()
    server.onTask((task, deliver) => {
      deliver({
        data: [task.taskType === 'getResponse'
          ? unknown(task.taskUUID)
          : { taskType: task.taskType, taskUUID: task.taskUUID }],
      })
    })
    const client = await createClient({
      apiKey: 'k',
      retryDelay: 1,
      dependencies: { WebSocket: server.WebSocket },
    })
    jest.useFakeTimers()
    try {
      expect(await settle(client.run({ ...imageParams, deliveryMethod: 'async' }), 60_000)).toBe('pending')
    } finally {
      jest.useRealTimers()
      await client.disconnect()
    }
  })
})
