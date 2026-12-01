// Mock backend (D-013). Handlers mirror the real endpoints and raise the real DB/API error codes.
// shortcut: data lives in module memory, separately on server and in each browser tab; mutations are
// lost on reload and are not shared between SSR and client. Replace with the live API (NEXT_PUBLIC_API_MODE=live).
import { ApiError } from '../errors'
import type { HttpMethod, TransportRequest, TransportResponse } from '../client'

export interface MockContext {
  params: Record<string, string>
  query: URLSearchParams
  body: unknown
  /** Signed-in user id from the bearer token, or null. */
  userId: string | null
  headers: Record<string, string>
}
export type MockHandler = (ctx: MockContext) => unknown | Promise<unknown>

interface Route {
  method: HttpMethod
  regex: RegExp
  keys: string[]
  handler: MockHandler
}
const routes: Route[] = []

/** Register a handler: `mock('GET /courses/:slug', ctx => …)`. */
export function mock(route: `${HttpMethod} /${string}`, handler: MockHandler) {
  const [method, path] = route.split(' ') as [HttpMethod, string]
  const keys: string[] = []
  const pattern = path.replace(/:(\w+)/g, (_, k: string) => (keys.push(k), '([^/]+)'))
  routes.push({ method, regex: new RegExp(`^${pattern}$`), keys, handler })
}

export const MOCK_TOKEN_PREFIX = 'mock.'
export const tokenFor = (userId: string) => `${MOCK_TOKEN_PREFIX}${userId}`

/** Throw from a handler to answer with an error body (same shape as the real API). */
export function fail(status: number, code: string, message = code, details?: unknown): never {
  throw new ApiError(status, { code, message, details })
}

const latency = () => {
  const ms = Number(
    process.env.NEXT_PUBLIC_MOCK_LATENCY ?? (process.env.NODE_ENV === 'test' ? 0 : 250),
  )
  return ms > 0 ? new Promise((r) => setTimeout(r, ms * (0.6 + Math.random() * 0.8))) : undefined
}

let loaded: Promise<unknown> | null = null

export async function mockTransport(req: TransportRequest): Promise<TransportResponse> {
  loaded ??= import('./handlers')
  await loaded
  await latency()
  const auth = req.headers.authorization?.replace(/^Bearer /, '') ?? ''
  const userId = auth.startsWith(MOCK_TOKEN_PREFIX) ? auth.slice(MOCK_TOKEN_PREFIX.length) : null

  for (const route of routes) {
    const match = route.method === req.method && route.regex.exec(req.path)
    if (!match) continue
    const params = Object.fromEntries(
      route.keys.map((k, i) => [k, decodeURIComponent(match[i + 1])]),
    )
    try {
      const body = await route.handler({
        params,
        query: req.query,
        // JSON round-trips mimic the wire: callers can't share or mutate mock state.
        body: req.body === undefined ? undefined : JSON.parse(JSON.stringify(req.body)),
        userId,
        headers: req.headers,
      })
      return {
        status: body === undefined ? 204 : 200,
        body: body === undefined ? null : JSON.parse(JSON.stringify(body)),
      }
    } catch (e) {
      if (e instanceof ApiError) return { status: e.status, body: e.toJSON() }
      // A bug in a mock handler is a server error, not a network failure.
      console.error(`[mock] ${req.method} ${req.path} crashed`, e)
      return { status: 500, body: { code: 'INTERNAL_ERROR', message: String(e) } }
    }
  }
  return {
    status: 404,
    body: { code: 'NOT_FOUND', message: `No mock for ${req.method} ${req.path}` },
  }
}
