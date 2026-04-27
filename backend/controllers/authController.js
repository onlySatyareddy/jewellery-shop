const jwt = require('jsonwebtoken')
const crypto = require('crypto')
const { User } = require('../models')
const { logger } = require('../utils/logger')

// Generate tokens
const generateTokens = (userId) => {
  const accessToken = jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'your-secret-key',
    { expiresIn: '15m' }
  )
  const refreshToken = jwt.sign(
    { userId, type: 'refresh' },
    process.env.JWT_REFRESH_SECRET || 'your-refresh-secret',
    { expiresIn: '7d' }
  )
  return { accessToken, refreshToken }
}

// ════════════════════════════════════════════════════
// AUTH CONTROLLERS
// ════════════════════════════════════════════════════

/**
 * Register new user
 */
exports.register = async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body

    // Check if user exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({
        status: 'error',
        message: 'Email already registered',
      })
    }

    // Create user
    const user = await User.create({
      name,
      email,
      phone,
      password,
      role: 'user',
    })

    const { accessToken, refreshToken } = generateTokens(user._id)

    logger.info(`New user registered: ${email}`)

    res.status(201).json({
      status: 'success',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        },
        accessToken,
        refreshToken,
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Login user
 */
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    // Check user exists
    const user = await User.findOne({ email }).select('+password')
    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials',
      })
    }

    // Check password
    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid credentials',
      })
    }

    // Check if active
    if (!user.isActive) {
      return res.status(403).json({
        status: 'error',
        message: 'Account deactivated',
      })
    }

    // Update last login
    user.lastLogin = new Date()
    await user.save()

    const { accessToken, refreshToken } = generateTokens(user._id)

    logger.info(`User logged in: ${email}`)

    res.json({
      status: 'success',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          avatar: user.avatar,
        },
        accessToken,
        refreshToken,
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Refresh access token
 */
exports.refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body

    if (!refreshToken) {
      return res.status(401).json({
        status: 'error',
        message: 'Refresh token required',
      })
    }

    const decoded = jwt.verify(
      refreshToken,
      process.env.JWT_REFRESH_SECRET || 'your-refresh-secret'
    )

    const user = await User.findById(decoded.userId)
    if (!user || !user.isActive) {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid refresh token',
      })
    }

    const tokens = generateTokens(user._id)

    res.json({
      status: 'success',
      data: {
        accessToken: tokens.accessToken,
        refreshToken: tokens.refreshToken,
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get current user
 */
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      })
    }

    res.json({
      status: 'success',
      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          avatar: user.avatar,
          addresses: user.addresses,
        },
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Update password
 */
exports.updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body

    const user = await User.findById(req.userId).select('+password')
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      })
    }

    const isMatch = await user.comparePassword(currentPassword)
    if (!isMatch) {
      return res.status(400).json({
        status: 'error',
        message: 'Current password is incorrect',
      })
    }

    user.password = newPassword
    await user.save()

    logger.info(`Password updated for user: ${user.email}`)

    res.json({
      status: 'success',
      message: 'Password updated successfully',
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Logout user (client-side only for JWT, but we can track)
 */
exports.logout = async (req, res) => {
  // JWT is stateless, so we just acknowledge
  // In production, you might want to blacklist tokens
  res.json({
    status: 'success',
    message: 'Logged out successfully',
  })
}
