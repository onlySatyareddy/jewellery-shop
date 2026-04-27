import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, EyeOff, ArrowRight, Mail, Lock, User, Phone } from 'lucide-react'
import { useAuthStore } from './context/cartStore'
import { authAPI } from './src/services/api'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const login = useAuthStore((s) => s.login)

  // Get redirect path from query params
  const params = new URLSearchParams(location.search)
  const redirect = params.get('redirect') || '/'

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (isLogin) {
        // Real login API call
        const data = await authAPI.login({
          email: formData.email,
          password: formData.password,
        })
        
        login(data.data.user, data.data.accessToken, data.data.refreshToken)
        toast.success('Welcome back!', {
          style: { background: '#1A1410', color: '#EDE6D8', border: '1px solid rgba(201,168,76,0.3)', fontFamily: 'Jost' },
        })
        navigate(redirect)
      } else {
        // Registration validation
        if (formData.password !== formData.confirmPassword) {
          toast.error('Passwords do not match', {
            style: { background: '#1A1410', color: '#EDE6D8', border: '1px solid rgba(201,168,76,0.3)', fontFamily: 'Jost' },
          })
          setLoading(false)
          return
        }

        // Real register API call
        const data = await authAPI.register({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        })
        
        login(data.data.user, data.data.accessToken, data.data.refreshToken)
        toast.success('Account created! Welcome to Shayam.', {
          style: { background: '#1A1410', color: '#EDE6D8', border: '1px solid rgba(201,168,76,0.3)', fontFamily: 'Jost' },
        })
        navigate('/')
      }
    } catch (err) {
      toast.error(err.message || 'Authentication failed', {
        style: { background: '#1A1410', color: '#EDE6D8', border: '1px solid rgba(201,168,76,0.3)', fontFamily: 'Jost' },
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-onyx-800 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/">
            <div className="font-display font-light text-gold-400 text-2xl tracking-[0.3em]">
              SHAYAM
            </div>
            <div className="text-[9px] tracking-[3px] uppercase text-ivory/40 mt-1">
              Jewellary
            </div>
          </Link>
        </div>

        {/* Form Container */}
        <div className="bg-onyx-900/50 border border-gold-400/15 p-8">
          {/* Tabs */}
          <div className="flex border-b border-gold-400/15 mb-6">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 pb-4 text-[11px] tracking-[2px] uppercase transition-colors ${
                isLogin
                  ? 'text-gold-400 border-b border-gold-400'
                  : 'text-ivory/30 hover:text-ivory/50'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 pb-4 text-[11px] tracking-[2px] uppercase transition-colors ${
                !isLogin
                  ? 'text-gold-400 border-b border-gold-400'
                  : 'text-ivory/30 hover:text-ivory/50'
              }`}
            >
              Create Account
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              {/* Name (register only) */}
              {!isLogin && (
                <div>
                  <label className="text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2 block">
                    Full Name
                  </label>
                  <div className="relative">
                    <User
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/20"
                    />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Priya Sharma"
                      className="input-luxury pl-12"
                    />
                  </div>
                </div>
              )}

              {/* Email */}
              <div>
                <label className="text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2 block">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/20"
                  />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="priya@example.com"
                    className="input-luxury pl-12"
                  />
                </div>
              </div>

              {/* Phone (register only) */}
              {!isLogin && (
                <div>
                  <label className="text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2 block">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/20"
                    />
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+91 98765 43210"
                      className="input-luxury pl-12"
                    />
                  </div>
                </div>
              )}

              {/* Password */}
              <div>
                <label className="text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2 block">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    size={16}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/20"
                  />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={8}
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    placeholder="••••••••"
                    className="input-luxury pl-12 pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-ivory/20 hover:text-ivory/40 transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Confirm Password (register only) */}
              {!isLogin && (
                <div>
                  <label className="text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2 block">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-ivory/20"
                    />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          confirmPassword: e.target.value,
                        })
                      }
                      placeholder="••••••••"
                      className="input-luxury pl-12"
                    />
                  </div>
                </div>
              )}

              {/* Forgot Password (login only) */}
              {isLogin && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-[10px] tracking-[1px] text-gold-400/60 hover:text-gold-400 transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="btn-gold w-full justify-center py-4 mt-2 disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-onyx-800/40 border-t-onyx-800 rounded-full animate-spin" />
                    {isLogin ? 'Signing In...' : 'Creating Account...'}
                  </span>
                ) : (
                  <>
                    <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
                    <ArrowRight size={14} />
                  </>
                )}
              </button>
            </motion.form>
          </AnimatePresence>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gold-400/10" />
            <span className="text-ivory/20 text-[10px] tracking-[2px] uppercase">
              Or
            </span>
            <div className="flex-1 h-px bg-gold-400/10" />
          </div>

          {/* Social Login */}
          <button className="w-full flex items-center justify-center gap-3 border border-gold-400/15 py-3 text-ivory/60 hover:text-ivory/80 hover:border-gold-400/30 transition-all">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="text-sm">Continue with Google</span>
          </button>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-8">
          <Link
            to="/"
            className="text-ivory/30 text-sm hover:text-gold-400 transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}
