import { useCallback } from 'react'
import { useAuthStore } from '../store/authStore'

const USERS_KEY = 'lunarArumoniaUsers'
const AUTH_KEY = 'lunarArumoniaAuth'

const getStoredUsers = () => {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

const saveStoredUsers = (users) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

const saveAuth = (user, token) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(AUTH_KEY, JSON.stringify({ user, token }))
}

const clearStoredAuth = () => {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(AUTH_KEY)
}

export const useAuth = () => {
  const { user, token, setUser, setToken, clearAuth } = useAuthStore()

  const login = useCallback(async (email, password) => {
    const users = getStoredUsers()
    const existing = users.find((user) => user.email.toLowerCase() === email.toLowerCase())
    if (!existing || existing.password !== password) {
      throw new Error('Invalid email or password')
    }

    const authToken = `${existing.id}-${Date.now()}`
    const authUser = { id: existing.id, name: existing.name, email: existing.email, conditions: existing.conditions, goals: existing.goals, onboardingDone: existing.onboardingDone }
    setUser(authUser)
    setToken(authToken)
    saveAuth(authUser, authToken)
    return { user: authUser, token: authToken }
  }, [setUser, setToken])

  const signup = useCallback(async (name, email, password) => {
    const users = getStoredUsers()
    const existing = users.find((user) => user.email.toLowerCase() === email.toLowerCase())
    if (existing) {
      throw new Error('Email already in use')
    }

    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`
    const newUser = {
      id,
      name,
      email,
      password,
      conditions: [],
      goals: [],
      onboardingDone: false,
    }
    const updatedUsers = [...users, newUser]
    saveStoredUsers(updatedUsers)

    const authToken = `${id}-${Date.now()}`
    const authUser = { id, name, email, conditions: [], goals: [], onboardingDone: false }
    setUser(authUser)
    setToken(authToken)
    saveAuth(authUser, authToken)

    return { user: authUser, token: authToken }
  }, [setUser, setToken])

  const updateUser = useCallback((updates) => {
    if (!user) return
    const users = getStoredUsers()
    const updatedUser = { ...user, ...updates }
    const updatedUsers = users.map((stored) => stored.id === user.id ? { ...stored, ...updates } : stored)
    saveStoredUsers(updatedUsers)
    setUser(updatedUser)
    saveAuth(updatedUser, token)
  }, [user, token, setUser])

  const logout = useCallback(() => {
    clearAuth()
    clearStoredAuth()
  }, [clearAuth])

  return { user, token, login, signup, logout, updateUser, isAuthenticated: !!user }
}
