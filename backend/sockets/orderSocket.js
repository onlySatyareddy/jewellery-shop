const { logger } = require('../utils/logger')

// ════════════════════════════════════════════════════
// ORDER SOCKET HANDLERS
// ════════════════════════════════════════════════════

/**
 * Handle order tracking subscription
 */
exports.handleOrderTrack = (socket, io, data) => {
  const { orderId } = data
  if (!orderId) return

  socket.join(`order-${orderId}`)
  logger.info(`Socket ${socket.id} joined order room: ${orderId}`)

  // Acknowledge subscription
  socket.emit('order:track-ack', { orderId, status: 'subscribed' })
}

/**
 * Handle order tracking unsubscription
 */
exports.handleOrderUntrack = (socket, io, data) => {
  const { orderId } = data
  if (!orderId) return

  socket.leave(`order-${orderId}`)
  logger.info(`Socket ${socket.id} left order room: ${orderId}`)
}

/**
 * Handle order status update
 */
exports.handleStatusUpdate = (socket, io, data) => {
  const { orderId, status, note } = data

  logger.info(`Order ${orderId} status updated to: ${status}`)

  // Broadcast to all clients watching this order
  io.to(`order-${orderId}`).emit('order:status-update', {
    orderId,
    status,
    note,
    timestamp: new Date().toISOString(),
  })

  // Also notify admins
  io.to('admin-room').emit('order:updated', {
    orderId,
    status,
    note,
    timestamp: new Date().toISOString(),
  })
}

/**
 * Handle new order notification
 */
exports.handleNewOrder = (socket, io, data) => {
  const { orderId, orderNumber, customerName } = data

  logger.info(`New order received: ${orderNumber}`)

  // Notify all admins
  io.to('admin-room').emit('order:new', {
    orderId,
    orderNumber,
    customerName,
    timestamp: new Date().toISOString(),
  })
}

/**
 * Emit order status to specific order room
 */
exports.emitToOrder = (io, orderId, event, data) => {
  io.to(`order-${orderId}`).emit(event, {
    ...data,
    timestamp: new Date().toISOString(),
  })
}
