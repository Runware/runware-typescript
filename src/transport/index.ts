import type { SDKConfig, TransportType } from '../types/sdk.js'
import type { Transport } from '../types/transport.js'

import { createWebSocketTransport } from './websocket.js'
import { createRestTransport } from './rest.js'

export const createTransport = (type: TransportType | undefined, config: SDKConfig): Transport => {
  if (type === 'websocket') {
    return createWebSocketTransport(config)
  } else if (type === 'rest') {
    return createRestTransport(config)
  } else {
    throw new Error(`Unsupported transport type: ${type}`)
  }
}
