import { useCallback } from 'react'
import { useAuthStore } from '../context/cartStore'
import { authAPI } from '../services/api'
import toast from 'react-hot-toast'

// ════════════════════════════════════════════════════
// AUTHENTICATION HOOK
// ════════════════════════════════════════════════════

export const useAuth = () => {
  const { user, token, isAuthenticated, login: storeLogin, logout: storeLogout, updateUser } = useAuthStore()

  /**
   * Login user
   */
  const login = useCallback(async (email, password) => {
    try {
      const data = await authAPI.login({ email, password })
      storeLogin(data.data.user, data.data.accessToken, data.data.refreshToken)
      toast.success('Welcome back!')
      return { success: true, user: data.data.user }
    } catch (err) {
      toast.error(err.message || 'Login failed')
      return { success: false, error: err.message }
    }
  }, [storeLogin])

  /**
   * Register user
   */
  const register = useCallback(async (userData) => {
    try {
      const data = await authAPI.register(userData)
      storeLogin(data.data.user, data.data.accessToken, data.data.refreshToken)
      toast.success('Account created successfully!')
      return { success: true, user: data.data.user }
    } catch (err) {
      toast.error(err.message || 'Registration failed')
      return { success: false, error: err.message }
    }
  }, [storeLogin])

  /**
   * Logout user
   */
  const logout = useCallback(() => {
    storeLogout()
    toast.success('Logged out successfully')
  }, [storeLogout])

  /**
   * Update profile
   */
  const updateProfile = useCallback(async (updates) => {
    try {
      const data = await authAPI.updateProfile(updates)
      updateUser(data.data.user)
      toast.success('Profile updated')
      return { success: true }
    } catch (err) {
      toast.error(err.message || 'Update failed')
      return { success: false, error: err.message }
    }
  }, [updateUser])

  /**
   * Check if user has required role
   */
  const hasRole = useCallback((roles) => {
    if (!user) return false
    if (Array.isArray(roles)) {
      return roles.includes(user.role)
    }
    return user.role === roles
  }, [user])

  /**
   * Check if user is admin
   */
  const isAdmin = useCallback(() => {
    return user?.role === 'admin'
  }, [user])

  /**
   * Check if user is worker
   */
  const isWorker = useCallback(() => {
    return user?.role === 'worker'
  }, [user])

  return {
    // State
    user,
    token,
    isAuthenticated,
    
    // Actions
    login,
    register,
    logout,
    updateProfile,
    
    // Helpers
    hasRole,
    isAdmin,
    isWorker,
  }
}
