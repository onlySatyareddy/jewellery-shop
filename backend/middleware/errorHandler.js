const { logger } = require('../utils/logger')

// ════════════════════════════════════════════════════
// ERROR HANDLER MIDDLEWARE
// ════════════════════════════════════════════════════

/**
 * Handle MongoDB duplicate key error
 */
const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0]
  const value = err.keyValue[field]
  return {
    status: 'error',
    message: `${field} '${value}' already exists.`,
    field,
  }
}

/**
 * Handle MongoDB validation error
 */
const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((e) => ({
    field: e.path,
    message: e.message,
  }))

  return {
    status: 'error',
    message: 'Validation failed',
    errors,
  }
}

/**
 * Handle JWT errors
 */
const handleJWTError = (err) => {
  if (err.name === 'TokenExpiredError') {
    return {
      status: 'error',
      message: 'Token expired. Please login again.',
      code: 'TOKEN_EXPIRED',
    }
  }

  return {
    status: 'error',
    message: 'Invalid token.',
    code: 'INVALID_TOKEN',
  }
}

/**
 * Handle Multer file upload errors
 */
const handleMulterError = (err) => {
  if (err.code === 'LIMIT_FILE_SIZE') {
    return {
      status: 'error',
      message: 'File too large. Maximum size is 50MB.',
    }
  }

  return {
    status: 'error',
    message: err.message || 'File upload failed.',
  }
}

/**
 * Global error handler middleware
 */
const errorHandler = (err, req, res, next) => {
  // Log the error
  logger.error(`${err.status || 500} — ${err.message} — ${req.originalUrl}`)

  let error = {
    status: 'error',
    message: err.message || 'Internal server error',
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    error = handleDuplicateKeyError(err)
    return res.status(400).json(error)
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    error = handleValidationError(err)
    return res.status(400).json(error)
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    error = handleJWTError(err)
    return res.status(401).json(error)
  }

  // Multer errors
  if (err.name === 'MulterError') {
    error = handleMulterError(err)
    return res.status(400).json(error)
  }

  // Custom error with status
  if (err.status) {
    return res.status(err.status).json(error)
  }

  // Generic 500 error
  const statusCode = err.statusCode || 500

  // Include stack trace in development
  if (process.env.NODE_ENV === 'development') {
    error.stack = err.stack
  }

  res.status(statusCode).json(error)
}

/**
 * 404 Not Found handler
 */
const notFound = (req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Route ${req.originalUrl} not found`,
  })
}

/**
 * Async handler wrapper - eliminates try/catch blocks
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next)
}

module.exports = {
  errorHandler,
  notFound,
  asyncHandler,
}
