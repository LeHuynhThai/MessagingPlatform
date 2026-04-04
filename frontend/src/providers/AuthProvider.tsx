import React, { createContext, useState, useCallback, useEffect } from 'react'
import * as authService from '@/services/auth'
import type { AuthResponse } from '@/services/auth'
import api from '@/services/api'

interface AuthUser {
  userId: number
  username: string
  displayName: string | null
  accessToken: string
  expiresAt: string
}

interface AuthContextValue {
  user: AuthUser | null
  isAuthenticated: boolean
  login: (usernameOrEmail: string, password: string) => Promise<void>
  register: (username: string, email: string, password: string) => Promise<void>
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

function storeUser(user: AuthUser): void {
  localStorage.setItem('access_token', user.accessToken)
  localStorage.setItem('auth_user', JSON.stringify(user))
}

function clearUser(): void {
  localStorage.removeItem('access_token')
  localStorage.removeItem('auth_user')
}

// Load persisted user from localStorage. Returns null if missing or token expired.
function loadUser(): AuthUser | null {
  const raw = localStorage.getItem('auth_user')
  if (!raw) return null
  try {
    const user = JSON.parse(raw) as AuthUser
    if (new Date(user.expiresAt) <= new Date()) {
      clearUser()
      return null
    }
    return user
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => loadUser())

  // Restore Authorization header on app load if a valid session exists
  useEffect(() => {
    const token = localStorage.getItem('access_token')
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
  }, [])

  const applyAuthData = useCallback((data: AuthResponse): void => {
    const authUser: AuthUser = {
      userId: data.userId,
      username: data.username,
      displayName: data.displayName,
      accessToken: data.accessToken,
      expiresAt: data.expiresAt,
    }
    storeUser(authUser)
    api.defaults.headers.common['Authorization'] = `Bearer ${data.accessToken}`
    setUser(authUser)
  }, [])

  const login = useCallback(
    async (usernameOrEmail: string, password: string): Promise<void> => {
      const { data } = await authService.login({ usernameOrEmail, password })
      applyAuthData(data)
    },
    [applyAuthData],
  )

  const register = useCallback(
    async (username: string, email: string, password: string): Promise<void> => {
      const { data } = await authService.register({ username, email, password })
      applyAuthData(data)
    },
    [applyAuthData],
  )

  const logout = useCallback((): void => {
    clearUser()
    delete api.defaults.headers.common['Authorization']
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: user !== null, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
