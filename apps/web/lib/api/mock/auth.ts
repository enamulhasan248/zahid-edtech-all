import type { AuthTokens, AuthUser } from '../types'
import { courses, loginFailures, MOCK_SESSION_KEY, users, type MockUser } from './db'
import { fail, mock, tokenFor } from './transport'

const LOCK_AFTER = 5
const LOCK_MS = 15 * 60_000

export function toAuthUser(u: MockUser): AuthUser {
  return {
    id: u.id,
    email: u.email,
    fullName: u.fullName,
    role: u.role,
    status: u.status,
    preferredLocale: u.preferredLocale,
    emailVerifiedAt: u.emailVerifiedAt,
    mustChangePassword: u.mustChangePassword,
    tempPasswordExpiresAt: u.tempPasswordExpiresAt,
    avatarUrl: null,
    courseRoles: courses
      .filter((c) => c.teacherIds.includes(u.id))
      .map((c) => ({
        courseId: c.id,
        role: c.courseAdminId === u.id ? 'COURSE_ADMIN' : 'TEACHER',
      })),
  }
}

// The refresh "cookie": localStorage in the browser, absent on the server (server renders are anonymous).
const store = {
  get: () => (typeof localStorage === 'undefined' ? null : localStorage.getItem(MOCK_SESSION_KEY)),
  set: (id: string | null) => {
    if (typeof localStorage === 'undefined') return
    if (id) localStorage.setItem(MOCK_SESSION_KEY, id)
    else localStorage.removeItem(MOCK_SESSION_KEY)
  },
}

const issue = (u: MockUser): AuthTokens => {
  store.set(u.id)
  return { accessToken: tokenFor(u.id), user: toAuthUser(u) }
}

export const findUser = (id: string | null) => (id ? users.find((u) => u.id === id) : undefined)

export function requireUser(userId: string | null): MockUser {
  const u = findUser(userId)
  if (!u) fail(401, 'UNAUTHORIZED', 'Not signed in')
  if (u.status !== 'ACTIVE') fail(401, 'SESSION_REVOKED', 'Session revoked')
  return u
}

mock('POST /auth/login', ({ body }) => {
  const { email, password } = (body ?? {}) as { email?: string; password?: string }
  const key = String(email ?? '')
    .trim()
    .toLowerCase()
  const state = loginFailures.get(key) ?? { count: 0, lockedUntil: null }
  if (state.lockedUntil && state.lockedUntil > Date.now()) {
    fail(423, 'ACCOUNT_LOCKED', 'Locked', {
      lockedUntil: new Date(state.lockedUntil).toISOString(),
    })
  }
  const u = users.find((x) => x.email === key)
  if (!u || u.password !== password) {
    const count = state.count + 1
    const lockedUntil = count >= LOCK_AFTER ? Date.now() + LOCK_MS : null
    loginFailures.set(key, { count: lockedUntil ? 0 : count, lockedUntil })
    if (lockedUntil) {
      fail(423, 'ACCOUNT_LOCKED', 'Locked', { lockedUntil: new Date(lockedUntil).toISOString() })
    }
    fail(401, 'INVALID_CREDENTIALS', 'Wrong email or password')
  }
  loginFailures.delete(key)
  if (u.status === 'SUSPENDED') fail(403, 'ACCOUNT_SUSPENDED', 'Suspended')
  if (u.status === 'DEACTIVATED') fail(403, 'USER_NOT_ACTIVE', 'Deactivated')
  if (
    u.mustChangePassword &&
    u.tempPasswordExpiresAt &&
    Date.parse(u.tempPasswordExpiresAt) < Date.now()
  ) {
    fail(403, 'TEMP_PASSWORD_EXPIRED', 'Temporary password expired')
  }
  return issue(u)
})

mock('POST /auth/refresh', () => {
  const u = findUser(store.get())
  if (!u || u.status !== 'ACTIVE') {
    store.set(null)
    fail(401, 'SESSION_EXPIRED', 'No session')
  }
  return issue(u)
})

mock('POST /auth/logout', () => {
  store.set(null)
})

mock('GET /me', ({ userId }) => toAuthUser(requireUser(userId)))
