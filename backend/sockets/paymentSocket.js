const { logger } = require('../utils/logger')

// ════════════════════════════════════════════════════
// PAYMENT SOCKET HANDLERS
// ════════════════════════════════════════════════════

/**
 * Handle payment received
 */
exports.handlePaymentReceived = (socket, io, data) => {
  const { orderId, paymentId, amount, type } = data

  logger.info(`Payment received for order ${orderId}: ₹${amount} (${type})`)

  // Notify customer watching this order
  io.to(`order-${orderId}`).emit('payment:confirmed', {
    orderId,
    paymentId,
    amount,
    type,
    timestamp: new Date().toISOString(),
  })

  // Notify admins
  io.to('admin-room').emit('payment:received', {
    orderId,
    paymentId,
    amount,
    type,
    timestamp: new Date().toISOString(),
  })
}

/**
 * Handle payment failed
 */
exports.handlePaymentFailed = (socket, io, data) => {
  const { orderId, paymentId, reason } = data

  logger.warn(`Payment failed for order ${orderId}: ${reason}`)

  // Notify customer
  io.to(`order-${orderId}`).emit('payment:failed', {
    orderId,
    paymentId,
    reason,
    timestamp: new Date().toISOString(),
  })

  // Notify admins
  io.to('admin-room').emit('payment:failed', {
    orderId,
    paymentId,
    reason,
    timestamp: new Date().toISOString(),
  })
}

/**
 * Emit payment confirmation
 */
exports.emitPaymentConfirmed = (io, orderId, data) => {
  io.to(`order-${orderId}`).emit('payment:confirmed', {
    ...data,
    timestamp: new Date().toISOString(),
  })
}
