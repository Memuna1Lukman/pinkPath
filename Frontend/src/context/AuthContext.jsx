import { useCallback, useEffect, useMemo, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { getCurrentUser, login as loginRequest, logout as logoutRequest, register as registerRequest } from '../api/auth'
import { AUTH_EXPIRED_EVENT, TOKEN_STORAGE_KEY, setAccessToken } from '../api/client'
import { AuthContext } from './authContext'

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const [user, setUser] = useState(null)
  const [isHydrating, setIsHydrating] = useState(true)

  const refreshUser = useCallback(async () => {
    try {
      const nextUser = await getCurrentUser()
      setUser(nextUser)
      return nextUser
    } catch (error) {
      if (error.status !== 401) throw error

      setAccessToken(null)
      setUser(null)
      return null
    }
  }, [])

  useEffect(() => {
    let active = true

    const hydrate = async () => {
      try {
        const nextUser = await getCurrentUser()
        if (active) setUser(nextUser)
      } catch (error) {
        if (error.status !== 401) {
          console.error('Unable to restore PinkPath session.', error)
        }
        if (active) setUser(null)
      } finally {
        if (active) setIsHydrating(false)
      }
    }

    const handleAuthExpired = () => {
      setAccessToken(null)
      setUser(null)
      queryClient.clear()
    }

    const handleStorageChange = (event) => {
      if (event.key !== TOKEN_STORAGE_KEY) return

      queryClient.clear()
      if (!event.newValue) {
        setUser(null)
        return
      }

      refreshUser().catch((error) => {
        console.error('Unable to refresh the PinkPath session.', error)
        setUser(null)
      })
    }

    window.addEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired)
    window.addEventListener('storage', handleStorageChange)
    hydrate()

    return () => {
      active = false
      window.removeEventListener(AUTH_EXPIRED_EVENT, handleAuthExpired)
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [queryClient, refreshUser])

  const login = useCallback(async (credentials) => {
    await loginRequest(credentials)
    return refreshUser()
  }, [refreshUser])

  const register = useCallback(async (userDetails) => {
    const createdUser = await registerRequest(userDetails)
    await login({ email: userDetails.email, password: userDetails.password })
    return createdUser
  }, [login])

  const logout = useCallback(async () => {
    try {
      await logoutRequest()
    } finally {
      setAccessToken(null)
      setUser(null)
      queryClient.clear()
    }
  }, [queryClient])

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    isHydrating,
    login,
    logout,
    refreshUser,
    register,
  }), [isHydrating, login, logout, refreshUser, register, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
