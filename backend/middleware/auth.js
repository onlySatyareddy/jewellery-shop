const jwt = require('jsonwebtoken')
const { User } = require('../models')
const { logger } = require('../utils/logger')

// ════════════════════════════════════════════════════
// AUTHENTICATION MIDDLEWARE
// ════════════════════════════════════════════════════

/**
 * Verify JWT token and attach user to request
 */
const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({
        status: 'error',
        message: 'Access denied. No token provided.',
      })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
    const user = await User.findById(decoded.userId)

    if (!user) {
      return res.status(401).json({
        status: 'error',
        message: 'User not found.',
      })
    }

    if (!user.isActive) {
      return res.status(403).json({
        status: 'error',
        message: 'Account is deactivated.',
      })
    }

    req.user = user
    req.userId = user._id
    req.token = token

    next()
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({
        status: 'error',
        message: 'Token expired. Please login again.',
      })
    }

    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid token.',
      })
    }

    logger.error('Auth middleware error:', err)
    next(err)
  }
}

/**
 * Optional authentication - attaches user if token valid, but doesn't block
 */
const optionalAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key')
      const user = await User.findById(decoded.userId)

      if (user && user.isActive) {
        req.user = user
        req.userId = user._id
      }
    }

    next()
  } catch {
    // Silently fail - no user attached
    next()
  }
}

/**
 * Authorize specific roles
 */
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Not authenticated.',
      })
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied. Insufficient permissions.',
      })
    }

    next()
  }
}

/**
 * Admin only middleware
 */
const adminOnly = authorize('admin')

/**
 * Worker or Admin middleware
 */
const workerOrAdmin = authorize('admin', 'worker')

module.exports = {
  authenticate,
  optionalAuth,
  authorize,
  adminOnly,
  workerOrAdmin,
}
