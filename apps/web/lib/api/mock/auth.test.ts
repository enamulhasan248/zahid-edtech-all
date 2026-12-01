import { refreshSession, setAccessToken } from '../client'
import { getMe, login, logout } from '../endpoints/auth'
import { DEMO_PASSWORD, loginFailures } from './db'

beforeEach(() => {
  localStorage.clear()
  loginFailures.clear()
  setAccessToken(null)
})

it('logs in, returns course roles, and restores the session via refresh', async () => {
  const { accessToken, user } = await login('Tanvir@shikhi.example ', DEMO_PASSWORD)
  expect(user.role).toBe('TEACHER')
  expect(user.courseRoles).toEqual(
    expect.arrayContaining([
      { courseId: 'c-1', role: 'TEACHER' },
      { courseId: 'c-2', role: 'COURSE_ADMIN' },
    ]),
  )
  setAccessToken(accessToken)
  expect((await getMe()).id).toBe(user.id)

  setAccessToken(null) // page reload: memory token gone, refresh "cookie" remains
  expect(await refreshSession()).toBe(true)
  expect((await getMe()).id).toBe(user.id)
})

it('locks the account after 5 wrong passwords', async () => {
  for (let i = 0; i < 4; i++) {
    await expect(login('ayesha@shikhi.example', 'nope')).rejects.toMatchObject({
      code: 'INVALID_CREDENTIALS',
    })
  }
  await expect(login('ayesha@shikhi.example', 'nope')).rejects.toMatchObject({
    code: 'ACCOUNT_LOCKED',
    status: 423,
  })
  // Even the right password is refused while locked.
  await expect(login('ayesha@shikhi.example', DEMO_PASSWORD)).rejects.toMatchObject({
    code: 'ACCOUNT_LOCKED',
  })
})

it('refuses suspended accounts', async () => {
  await expect(login('sabbir@shikhi.example', DEMO_PASSWORD)).rejects.toMatchObject({
    code: 'ACCOUNT_SUSPENDED',
  })
})

it('logout ends the session', async () => {
  const { accessToken } = await login('ayesha@shikhi.example', DEMO_PASSWORD)
  setAccessToken(accessToken)
  await logout()
  setAccessToken(null)
  expect(await refreshSession()).toBe(false)
})
