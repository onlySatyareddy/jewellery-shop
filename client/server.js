require('dotenv').config()
const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const mongoose = require('mongoose')
const cors = require('cors')
const helmet = require('helmet')
const compression = require('compression')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
const mongoSanitize = require('express-mongo-sanitize')
const hpp = require('hpp')

const { connectRedis } = require('../backend/config/redis')
const { logger } = require('../backend/utils/logger')
const { setupSocketHandlers } = require('../backend/utils/socketHandlers')

// ── Routes ────────────────────────────────────────────
const authRoutes = require('../backend/routes/auth')
const productRoutes = require('../backend/routes/products')
const orderRoutes = require('../backend/routes/orders')
const paymentRoutes = require('../backend/routes/payments')
const adminRoutes = require('../backend/routes/admin')
const userRoutes = require('../backend/routes/users')
const uploadRoutes = require('../backend/routes/upload')

const app = express()
const server = http.createServer(app)

// ── Socket.io Setup ───────────────────────────────────
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true,
  },
})

// Make io available throughout app
app.set('io', io)
setupSocketHandlers(io)

// ── Security Middleware ───────────────────────────────
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' },
}))

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
}))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
  message: { status: 'error', message: 'Too many requests. Please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
})

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { status: 'error', message: 'Too many auth attempts. Try again in 15 minutes.' },
})

app.use('/api/', limiter)
app.use('/api/auth/', authLimiter)

// Body parsing + sanitization
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))
app.use(mongoSanitize())
app.use(hpp())
app.use(compression())

// Logging
app.use(morgan('combined', {
  stream: { write: (msg) => logger.info(msg.trim()) }
}))

// Static files for 3D model uploads
app.use('/uploads', express.static('uploads'))

// ── Database Connection ───────────────────────────────
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    logger.info('✅ MongoDB connected')
  } catch (err) {
    logger.error('❌ MongoDB connection failed:', err.message)
    process.exit(1)
  }
}

// ── API Routes ────────────────────────────────────────
app.use('/api/auth', authRoutes)
app.use('/api/products', productRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/payments', paymentRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/users', userRoutes)
app.use('/api/upload', uploadRoutes)

// ── Health Check ──────────────────────────────────────
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    env: process.env.NODE_ENV,
  })
})

// ── 404 Handler ───────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ status: 'error', message: 'Route not found' })
})

// ── Global Error Handler ──────────────────────────────
app.use((err, req, res, next) => {
  logger.error(`${err.status || 500} — ${err.message} — ${req.originalUrl}`)

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message)
    return res.status(400).json({ status: 'error', message: 'Validation failed', errors })
  }

  // Mongoose duplicate key
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0]
    return res.status(400).json({ status: 'error', message: `${field} already exists` })
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ status: 'error', message: 'Invalid token' })
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({ status: 'error', message: 'Token expired. Please login again.' })
  }

  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
})

// ── Boot ──────────────────────────────────────────────
const PORT = process.env.PORT || 5000

const start = async () => {
  await connectDB()
  await connectRedis()

  server.listen(PORT, () => {
    logger.info(`🚀 Server running on port ${PORT} in ${process.env.NODE_ENV} mode`)
    logger.info(`📡 Socket.io ready`)
  })
}

start()

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received. Closing gracefully...')
  server.close(() => {
    mongoose.connection.close()
    process.exit(0)
  })
})
