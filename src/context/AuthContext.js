import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api, setToken } from '../services/api'

const AuthContext = createContext(null)
const KEY = 'cdc_token'

const storage = {
  get() {
    try {
      return localStorage.getItem(KEY)
    } catch {
      return null
    }
  },
  set(value) {
    try {
      if (value) localStorage.setItem(KEY, value)
      else localStorage.removeItem(KEY)
    } catch {
      /* navegador sin almacenamiento: la sesión dura lo que la pestaña */
    }
  },
}

export function AuthProvider({ children }) {
  const [member, setMember] = useState(null)
  const [loading, setLoading] = useState(true)

  const startSession = useCallback((token, data) => {
    setToken(token)
    storage.set(token)
    setMember(data)
  }, [])

  const logout = useCallback(() => {
    setToken(null)
    storage.set(null)
    setMember(null)
  }, [])

  const refresh = useCallback(async () => {
    const { member: data } = await api.get('/members/me')
    setMember(data)
    return data
  }, [])

  const login = useCallback(
    async (email, password) => {
      const { token, member: data } = await api.post('/auth/login', { email, password })
      startSession(token, data)
      return data
    },
    [startSession],
  )

  useEffect(() => {
    const token = storage.get()
    if (!token) {
      setLoading(false)
      return
    }
    setToken(token)
    api
      .get('/members/me')
      .then(({ member: data }) => setMember(data))
      .catch(() => logout())
      .finally(() => setLoading(false))
  }, [logout])

  const value = useMemo(
    () => ({ member, setMember, loading, login, logout, refresh, startSession }),
    [member, loading, login, logout, refresh, startSession],
  )
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
