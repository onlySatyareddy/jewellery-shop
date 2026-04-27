const Redis = require('ioredis')
const { logger } = require('../utils/logger')

let redis = null

const connectRedis = async () => {
  // Skip if Redis not configured
  if (!process.env.REDIS_HOST) {
    logger.info('Redis not configured - skipping')
    return null
  }

  try {
    redis = new Redis({
      host: process.env.REDIS_HOST,
      port: process.env.REDIS_PORT || 6379,
      password: process.env.REDIS_PASSWORD || undefined,
      retryStrategy: (times) => {
        const delay = Math.min(times * 50, 2000)
        return delay
      },
      maxRetriesPerRequest: 3,
    })

    redis.on('connect', () => {
      logger.info('✅ Redis connected')
    })

    redis.on('error', (err) => {
      logger.error('Redis error:', err.message)
    })

    // Test connection
    await redis.ping()
    return redis
  } catch (err) {
    logger.error('❌ Redis connection failed:', err.message)
    // Continue without Redis - app will use fallback
    return null
  }
}

const getRedis = () => redis

// Cache helpers
const cacheGet = async (key) => {
  if (!redis) return null
  try {
    const value = await redis.get(key)
    return value ? JSON.parse(value) : null
  } catch (err) {
    logger.error('Cache get error:', err.message)
    return null
  }
}

const cacheSet = async (key, value, ttl = 3600) => {
  if (!redis) return
  try {
    await redis.setex(key, ttl, JSON.stringify(value))
  } catch (err) {
    logger.error('Cache set error:', err.message)
  }
}

const cacheDelete = async (key) => {
  if (!redis) return
  try {
    await redis.del(key)
  } catch (err) {
    logger.error('Cache delete error:', err.message)
  }
}

const cacheClearPattern = async (pattern) => {
  if (!redis) return
  try {
    const keys = await redis.keys(pattern)
    if (keys.length > 0) {
      await redis.del(...keys)
    }
  } catch (err) {
    logger.error('Cache clear pattern error:', err.message)
  }
}

module.exports = {
  connectRedis,
  getRedis,
  cacheGet,
  cacheSet,
  cacheDelete,
  cacheClearPattern,
}
