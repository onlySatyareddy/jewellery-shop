const { logger } = require('../utils/logger')

// ════════════════════════════════════════════════════
// TASK SOCKET HANDLERS (Production Tasks)
// ════════════════════════════════════════════════════

/**
 * Handle task update from worker
 */
exports.handleTaskUpdate = (socket, io, data) => {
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
}

/**
 * Handle task assignment (admin to worker)
 */
exports.handleTaskAssign = (socket, io, data) => {
  const { taskId, workerId, orderNumber, stage } = data

  logger.info(`Task ${taskId} assigned to worker ${workerId}`)

  // Notify specific worker
  io.to(`worker-${workerId}`).emit('task:assigned', {
    taskId,
    orderNumber,
    stage,
    timestamp: new Date().toISOString(),
  })
}

/**
 * Handle production stage update
 */
exports.handleProductionUpdate = (socket, io, data) => {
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
}

/**
 * Emit task to specific worker
 */
exports.emitToWorker = (io, workerId, event, data) => {
  io.to(`worker-${workerId}`).emit(event, {
    ...data,
    timestamp: new Date().toISOString(),
  })
}

/**
 * Emit task update to admins
 */
exports.emitToAdmins = (io, event, data) => {
  io.to('admin-room').emit(event, {
    ...data,
    timestamp: new Date().toISOString(),
  })
}
