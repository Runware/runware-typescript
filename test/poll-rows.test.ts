import {
  afterEach,
  describe,
  it,
  expect,
  jest,
} from 'bun:test'

import { createClient, isRunwareError } from '../src/index'
import type { TaskPayload } from '../src/types/sdk'
import { advance, createServer, imageParams } from './ws-server'

type Row = Record<string, unknown>
// What getResponse answers for each poll: rows, or a poll that does not get
// through (a 503 over REST, a dropped socket over WebSocket).
type Reply = (ms: number) => unknown[] | 'fail'

// What getResponse answers for a taskUUID it has no record of.
const noRecord: Row = { taskType: 'getResponse', status: 'processing' }
const running: Row = { taskType: 'imageInference', status: 'processing' }
const done = (imageUUID: string): Row => ({
  taskType: 'imageInference', status: 'success', imageUUID, imageURL: 'https://example.com/i.jpg',
})

const json = (status: number, body: unknown) => ({
  ok: status < 400, status, statusText: String(status), json: async () => body,
})

const isObject = (row: unknown): row is Row => typeof row === 'object' && row !== null && !Array.isArray(row)

// Plays the API: acknowledges an async task, answers a sync one `processing`,
// and answers each getResponse with `reply`, given the milliseconds since the
// first getResponse.
const playApi = async (transport: 'rest' | 'websocket', reply: Reply) => {
  const polls: number[] = []
  let first: number | undefined
  const answer = (taskUUID: string) => {
    first ??= Date.now()
    const ms = Date.now() - first
    polls.push(ms)
    const rows = reply(ms)
    return rows === 'fail' ? rows : rows.map((row) => (isObject(row) ? { ...row, taskUUID } : row))
  }
  const acknowledge = (task: TaskPayload) => ({
    data: [{
      taskType: task.taskType,
      taskUUID: task.taskUUID,
      ...(task.deliveryMethod === 'sync' ? { status: 'processing' } : {}),
    }],
  })

  if (transport === 'rest') {
    const fetchImpl = async (_url: string, init: RequestInit) => {
      const [task] = JSON.parse(init.body as string) as TaskPayload[]
      if (task!.taskType !== 'getResponse') { return json(200, acknowledge(task!)) }
      const rows = answer(task!.taskUUID)
      return rows === 'fail' ? json(503, null) : json(200, { data: rows })
    }
    const client = await createClient({
      apiKey: 'k',
      transport: 'rest',
      maxRetries: 1,
      retryDelay: 1,
      dependencies: { fetch: fetchImpl as unknown as typeof fetch },
    })
    return {
      client, polls, server: undefined, close: async () => {},
    }
  }

  const server = createServer()
  server.onTask((task, deliver) => {
    if (task.taskType !== 'getResponse') {
      deliver(acknowledge(task))
      return
    }
    const rows = answer(task.taskUUID)
    if (rows === 'fail') {
      server.drop()
      return
    }
    deliver({ data: rows })
  })
  const client = await createClient({
    apiKey: 'k',
    retryDelay: 1,
    dependencies: { WebSocket: server.WebSocket },
  })
  return {
    client, polls, server, close: async () => client.disconnect(),
  }
}

let closeApi = async () => {}

afterEach(async () => {
  jest.useRealTimers()
  await closeApi()
})

const startApi = async (transport: 'rest' | 'websocket', reply: Reply) => {
  const api = await playApi(transport, reply)
  closeApi = api.close
  jest.useFakeTimers()
  return api
}

const settle = async (outcome: Promise<unknown>, ms: number) => {
  let settled: unknown = 'pending'
  outcome.then((value) => { settled = value }, (error: unknown) => { settled = error })
  await advance(ms)
  return settled
}

// The poll between 20s and 25s after the first one, which comes at 24.6s.
const between = (ms: number) => ms >= 20_000 && ms < 25_000

const imageUUIDs = (results: unknown) => (results as Row[]).map((row) => row.imageUUID)

const notFound = (outcome: unknown) => isRunwareError(outcome) && [outcome.code, outcome.taskUUID]

describe.each(['rest', 'websocket'] as const)('a task getResponse has no record of, over %s', (transport) => {
  it('run() waits past 30s of no record, since the API acknowledged the task', async () => {
    const { client } = await startApi(transport, (ms) => (ms < 60_000 ? [noRecord] : [done('i1')]))

    expect(imageUUIDs(await settle(client.run(imageParams), 80_000))).toEqual(['i1'])
  })

  it('result() fails once every row of each reply has had no record for 30s', async () => {
    // No record from the poll at 16.1s, so it has lasted 28.5s at 44.6s and 38.5s at 54.6s.
    const reply = (ms: number) => (ms < 16_000 ? [running] : [noRecord, noRecord])
    const { client } = await startApi(transport, reply)
    const outcome = client.result('typo')

    expect(await settle(outcome, 51_000)).toBe('pending')
    expect(notFound(await settle(outcome, 10_000))).toEqual(['notFound', 'typo'])
  })

  it('result() counts no record only in a row: a row of the task starts it over', async () => {
    const { client } = await startApi(transport, (ms) => (between(ms) ? [running] : [noRecord]))
    const outcome = client.result('typo')

    expect(await settle(outcome, 51_000)).toBe('pending')
    expect(notFound(await settle(outcome, 20_000))).toEqual(['notFound', 'typo'])
  })

  it('result() starts the count over after a poll that had to go out again', async () => {
    let failed = false
    const { client, polls } = await startApi(transport, (ms) => {
      if (ms < 20_000 || failed) { return [noRecord] }
      failed = true
      return 'fail'
    })
    const outcome = client.result('typo')

    expect(await settle(outcome, 51_000)).toBe('pending')
    expect(failed).toBe(true)
    expect(notFound(await settle(outcome, 20_000))).toEqual(['notFound', 'typo'])
    expect(polls.filter((ms) => ms >= 20_000 && ms < 30_000)).toHaveLength(2)
  })

  it('result() keeps waiting for every row when a reply has no record of the task', async () => {
    const { client } = await startApi(transport, (ms) => (ms === 0 ? [done('i1'), running] : [noRecord, noRecord]))
    const outcome = client.result('t')

    expect(await settle(outcome, 30_000)).toBe('pending')
    expect(notFound(await settle(outcome, 10_000))).toEqual(['notFound', 't'])
  })

  it('result() reads a reply with any row of the task as a record of it', async () => {
    const { client } = await startApi(transport, () => [noRecord, running])

    expect(await settle(client.result('slow'), 61_000)).toBe('pending')
  })

  it('returns without waiting for a row that cannot finish, or a row with no record', async () => {
    const cancelled = { taskType: 'imageInference', status: 'cancelled' }
    const { client, polls } = await startApi(transport, () => [done('i1'), cancelled, noRecord])

    expect(imageUUIDs(await settle(client.run(imageParams), 5000))).toEqual(['i1'])
    expect(polls).toHaveLength(1)
  })
})

// Only REST hands a sync task still running over to polling, and the WebSocket
// transport routes rows by taskUUID, so an empty reply or a row it cannot route
// never reaches a WebSocket poll.
describe('a task getResponse has no record of, over REST', () => {
  it('run() waits past 30s of no record for a sync task handed back processing', async () => {
    const { client } = await startApi('rest', (ms) => (ms < 60_000 ? [noRecord] : [done('i1')]))
    const outcome = client.run({ ...imageParams, deliveryMethod: 'sync' })

    expect(imageUUIDs(await settle(outcome, 80_000))).toEqual(['i1'])
  })

  it('result() starts the count over after an empty reply', async () => {
    const { client } = await startApi('rest', (ms) => (between(ms) ? [] : [noRecord]))
    const outcome = client.result('typo')

    expect(await settle(outcome, 51_000)).toBe('pending')
    expect(notFound(await settle(outcome, 20_000))).toEqual(['notFound', 'typo'])
  })

  it('result() reads a row it cannot read as a record of the task', async () => {
    const { client } = await startApi('rest', () => [noRecord, 'x'])

    expect(await settle(client.result('slow'), 61_000)).toBe('pending')
  })

  it('waits for a row it cannot read', async () => {
    const { client, polls } = await startApi('rest', (ms) => (ms === 0 ? [done('i1'), ['x']] : [done('i1')]))
    const seen: unknown[] = []
    const outcome = client.run(imageParams, { onResult: (row) => seen.push(row.imageUUID) })

    expect(imageUUIDs(await settle(outcome, 5000))).toEqual(['i1'])
    expect(polls).toHaveLength(2)
    expect(seen).toEqual(['i1'])
  })

  it('result() reads a null row as a record of the task', async () => {
    const { client } = await startApi('rest', () => [noRecord, null])

    expect(await settle(client.result('slow'), 61_000)).toBe('pending')
  })

  it('reads a null row as an empty one, and does not wait for it', async () => {
    const { client, polls } = await startApi('rest', () => [done('i1'), null])
    const seen: unknown[] = []
    const outcome = client.run(imageParams, { onResult: (row) => seen.push(row.imageUUID) })

    expect(imageUUIDs(await settle(outcome, 5000))).toEqual(['i1'])
    expect(polls).toHaveLength(1)
    expect(seen).toEqual(['i1'])
  })
})

describe('a task getResponse has no record of, over WebSocket', () => {
  it('result() keeps the count across a poll held for a reconnect', async () => {
    let cut = false
    const api = await startApi('websocket', (ms) => {
      if (between(ms) && !cut) {
        cut = true
        // The network goes down after this reply, until after the next poll is due at 34.6s.
        setTimeout(() => {
          api.server!.state.down = true
          api.server!.drop()
          setTimeout(() => { api.server!.state.down = false }, 12_000)
        }, 0)
      }
      return [noRecord]
    })
    const outcome = api.client.result('typo')

    expect(notFound(await settle(outcome, 51_000))).toEqual(['notFound', 'typo'])
    expect(api.server!.sockets.length).toBeGreaterThan(1)
    expect(api.polls.filter((ms) => ms > 34_000)).toHaveLength(1)
  })

  it('result() starts the count over when a held poll is lost on the next connection', async () => {
    let stage = 'up'
    const api = await startApi('websocket', (ms) => {
      if (stage === 'outage') {
        // The held poll goes out on the new connection, which drops before answering.
        stage = 'lost'
        return 'fail'
      }
      if (between(ms) && stage === 'up') {
        stage = 'outage'
        setTimeout(() => {
          api.server!.state.down = true
          api.server!.drop()
          setTimeout(() => { api.server!.state.down = false }, 12_000)
        }, 0)
      }
      return [noRecord]
    })
    const outcome = api.client.result('typo')

    expect(await settle(outcome, 61_000)).toBe('pending')
    expect(stage).toBe('lost')
    expect(notFound(await settle(outcome, 30_000))).toEqual(['notFound', 'typo'])
  })

  it('result() keeps the count across an error frame that reaches no poll', async () => {
    const api = await startApi('websocket', () => [noRecord])
    let first: number | undefined
    api.server!.onTask((task, deliver) => {
      first ??= Date.now()
      deliver({ data: [{ ...noRecord, taskUUID: task.taskUUID }] })
      if (between(Date.now() - first)) {
        setTimeout(() => {
          deliver({ errors: [{ code: 'invalidModel', message: 'Another call failed', taskUUID: task.taskUUID }] })
        }, 2000)
      }
    })
    const outcome = api.client.result('typo')

    expect(notFound(await settle(outcome, 41_000))).toEqual(['notFound', 'typo'])
  })

  it('result() starts the count over on a reply that lists the task and reaches no poll', async () => {
    const api = await startApi('websocket', () => [noRecord])
    let first: number | undefined
    api.server!.onTask((task, deliver) => {
      first ??= Date.now()
      const rows = [{ ...noRecord, taskUUID: task.taskUUID }]
      deliver({ data: rows })
      // A second reply for the same poll, as another wait on the task would get.
      if (between(Date.now() - first)) {
        deliver({ data: [noRecord, running].map((row) => ({ ...row, taskUUID: task.taskUUID })) })
      }
    })
    const outcome = api.client.result('typo')

    expect(await settle(outcome, 51_000)).toBe('pending')
    expect(notFound(await settle(outcome, 20_000))).toEqual(['notFound', 'typo'])
  })
})
