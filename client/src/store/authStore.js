import { create } from 'zustand'

const getInitialAuth = () => {
  if (typeof window === 'undefined') {
    return { user: null, token: null }
  }

  try {
    const saved = window.localStorage.getItem('lunarArumoniaAuth')
    if (!saved) return { user: null, token: null }
    return JSON.parse(saved)
  } catch {
    return { user: null, token: null }
  }
}

export const useAuthStore = create((set) => ({
  ...getInitialAuth(),
  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  clearAuth: () => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('lunarArumoniaAuth')
    }
    set({ user: null, token: null })
  },
}))

export const useUserStore = create((set) => ({
  userProfile: null,
  setUserProfile: (profile) => set({ userProfile: profile }),
  clearUserProfile: () => set({ userProfile: null }),
}))
