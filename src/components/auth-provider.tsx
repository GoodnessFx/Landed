'use client'

import { createContext, useContext, useEffect, useState, useCallback } from 'react'

export type UserSession = {
  id: string | number
  email: string
  name: string | null
  avatar: string | null
  language: string
} | null

const AuthContext = createContext<{
  user: UserSession
  isLoading: boolean
  signIn: (email: string, name?: string | null, avatar?: string | null) => Promise<void>
  signOut: () => Promise<void>
  refresh: () => Promise<void>
}>({
  user: null,
  isLoading: true,
  signIn: async () => {},
  signOut: async () => {},
  refresh: async () => {},
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/session', { cache: 'no-store' })
      const data = await res.json()
      setUser(data.user ?? null)
    } catch {
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const signIn = async (email: string, name?: string | null, avatar?: string | null) => {
    const res = await fetch('/api/auth/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, name, avatar }),
    })
    if (!res.ok) throw new Error('Sign in failed')
    const data = await res.json()
    setUser(data.user)
  }

  const signOut = async () => {
    await fetch('/api/auth/signout', { method: 'POST' })
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signOut, refresh }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
