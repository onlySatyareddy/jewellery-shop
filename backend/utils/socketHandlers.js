const { logger } = require('./logger')

// Store active connections
const activeConnections = new Map()
const orderRooms = new Map()

const setupSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    logger.info(`Socket connected: ${socket.id}`)

    // ── Authenticate socket ─────────────────────────
    socket.on('auth', (data) => {
      const { userId, role } = data
      activeConnections.set(socket.id, { userId, role, socket })
      socket.userId = userId
      socket.role = role

      logger.info(`Socket ${socket.id} authenticated as ${role} (${userId})`)

      // Join role-based rooms
      if (role === 'admin') {
        socket.join('admin-room')
      }
      if (role === 'worker') {
        socket.join('worker-room')
        socket.join(`worker-${userId}`)
      }
    })

    // ── Order tracking ───────────────────────────────
    socket.on('order:track', (data) => {
      const { orderId } = data
      if (!orderId) return

      socket.join(`order-${orderId}`)
      logger.info(`Socket ${socket.id} joined order room: ${orderId}`)

      // Track which sockets are watching this order
      if (!orderRooms.has(orderId)) {
        orderRooms.set(orderId, new Set())
      }
      orderRooms.get(orderId).add(socket.id)
    })

    socket.on('order:untrack', (data) => {
      const { orderId } = data
      if (!orderId) return

      socket.leave(`order-${orderId}`)
      logger.info(`Socket ${socket.id} left order room: ${orderId}`)

      if (orderRooms.has(orderId)) {
        orderRooms.get(orderId).delete(socket.id)
      }
    })

    // ── Task updates (workers) ───────────────────────
    socket.on('task:update', (data) => {
      const { taskId, status, workerNotes } = data
      const userId = socket.userId

      if (!userId) {
        socket.emit('error', { message: 'Not authenticated' })
        return
      }

      logger.info(`Task ${taskId} updated by worker ${userId}: ${status}`)

      // Notify admins
      io.to('admin-room').emit('task:updated', {
        taskId,
        status,
        workerNotes,
        updatedBy: userId,
        timestamp: new Date().toISOString(),
      })

      // Acknowledge to worker
      socket.emit('task:update-ack', { taskId, status })
    })

    // ── Production updates ──────────────────────────
    socket.on('production:update', (data) => {
      const { orderId, stage, note } = data

      logger.info(`Production update for order ${orderId}: ${stage}`)

      // Broadcast to all clients watching this order
      io.to(`order-${orderId}`).emit('production:update', {
        orderId,
        stage,
        note,
        timestamp: new Date().toISOString(),
      })

      // Also notify admins
      io.to('admin-room').emit('production:update', {
        orderId,
        stage,
        note,
        timestamp: new Date().toISOString(),
      })
    })

    // ── Order status updates ────────────────────────
    socket.on('order:status-update', (data) => {
      const { orderId, status, note } = data

      logger.info(`Order ${orderId} status updated to: ${status}`)

      io.to(`order-${orderId}`).emit('order:status-update', {
        orderId,
        status,
        note,
        timestamp: new Date().toISOString(),
      })
    })

    // ── Payment notifications ──────────────────────
    socket.on('payment:received', (data) => {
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
    })

    // ── Task assignment (admin to worker) ───────────
    socket.on('task:assign', (data) => {
      const { taskId, workerId, orderNumber, stage } = data

      logger.info(`Task ${taskId} assigned to worker ${workerId}`)

      // Notify specific worker
      io.to(`worker-${workerId}`).emit('task:assigned', {
        taskId,
        orderNumber,
        stage,
        timestamp: new Date().toISOString(),
      })
    })

    // ── New order notification ─────────────────────
    socket.on('order:new', (data) => {
      const { orderId, orderNumber, customerName } = data

      logger.info(`New order received: ${orderNumber}`)

      // Notify all admins
      io.to('admin-room').emit('order:new', {
        orderId,
        orderNumber,
        customerName,
        timestamp: new Date().toISOString(),
      })
    })

    // ── Disconnect ─────────────────────────────────
    socket.on('disconnect', (reason) => {
      logger.info(`Socket disconnected: ${socket.id} (${reason})`)

      // Clean up from order rooms
      orderRooms.forEach((sockets, orderId) => {
        sockets.delete(socket.id)
        if (sockets.size === 0) {
          orderRooms.delete(orderId)
        }
      })

      // Clean up from active connections
      activeConnections.delete(socket.id)
    })
  })

  return io
}

// Helper to emit events from outside socket handlers
const emitToOrder = (io, orderId, event, data) => {
  io.to(`order-${orderId}`).emit(event, data)
}

const emitToAdmins = (io, event, data) => {
  io.to('admin-room').emit(event, data)
}

const emitToWorker = (io, workerId, event, data) => {
  io.to(`worker-${workerId}`).emit(event, data)
}

module.exports = {
  setupSocketHandlers,
  emitToOrder,
  emitToAdmins,
  emitToWorker,
}
