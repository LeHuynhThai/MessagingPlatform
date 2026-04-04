import api from './api'

export interface AuthResponse {
  accessToken: string
  expiresAt: string
  userId: number
  username: string
  displayName: string | null
}

export interface RegisterPayload {
  username: string
  email: string
  password: string
  displayName?: string
}

export interface LoginPayload {
  usernameOrEmail: string
  password: string
}

export const register = (payload: RegisterPayload) =>
  api.post<AuthResponse>('/api/auth/register', payload)

export const login = (payload: LoginPayload) =>
  api.post<AuthResponse>('/api/auth/login', payload)
