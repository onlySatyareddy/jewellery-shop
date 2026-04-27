const express = require('express')
const { authController } = require('../controllers')
const { authenticate } = require('../middleware/auth')

const router = express.Router()

// ── Public Routes ────────────────────────────────────
router.post('/register', authController.register)
router.post('/login', authController.login)
router.post('/refresh', authController.refresh)

// ── Protected Routes ─────────────────────────────────
router.get('/me', authenticate, authController.getMe)
router.put('/update-password', authenticate, authController.updatePassword)
router.post('/logout', authenticate, authController.logout)

module.exports = router
