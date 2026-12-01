import { request } from '../client'
import type { AuthTokens, AuthUser } from '../types'

export const login = (email: string, password: string) =>
  request<AuthTokens>('/auth/login', { method: 'POST', body: { email, password } })

export const logout = () => request<void>('/auth/logout', { method: 'POST' })

export const getMe = () => request<AuthUser>('/me')
