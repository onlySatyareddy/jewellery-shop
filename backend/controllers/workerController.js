const { ProductionTask, Order } = require('../models')
const { logger } = require('../utils/logger')

// ════════════════════════════════════════════════════
// WORKER CONTROLLERS
// ════════════════════════════════════════════════════

/**
 * Get worker's assigned tasks
 */
exports.getMyTasks = async (req, res, next) => {
  try {
    const workerId = req.userId
    const { status, page = 1, limit = 20 } = req.query

    const query = { assignedTo: workerId }
    if (status) query.status = status

    const skip = (Number(page) - 1) * Number(limit)

    const [tasks, total] = await Promise.all([
      ProductionTask.find(query)
        .populate('orderId', 'orderNumber customization productId')
        .populate('assignedBy', 'name')
        .sort({ deadline: 1, priority: -1 })
        .skip(skip)
        .limit(Number(limit)),
      ProductionTask.countDocuments(query),
    ])

    res.json({
      status: 'success',
      data: { tasks },
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get single task details
 */
exports.getTask = async (req, res, next) => {
  try {
    const task = await ProductionTask.findOne({
      _id: req.params.id,
      assignedTo: req.userId,
    })
      .populate('orderId')
      .populate('assignedBy', 'name')

    if (!task) {
      return res.status(404).json({
        status: 'error',
        message: 'Task not found',
      })
    }

    res.json({
      status: 'success',
      data: { task },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Update task status
 */
exports.updateTaskStatus = async (req, res, next) => {
  try {
    const { status, workerNotes, materialUsed } = req.body
    const workerId = req.userId

    const task = await ProductionTask.findOne({
      _id: req.params.id,
      assignedTo: workerId,
    })

    if (!task) {
      return res.status(404).json({
        status: 'error',
        message: 'Task not found',
      })
    }

    // Update task
    task.status = status
    if (workerNotes) task.workerNotes = workerNotes
    if (materialUsed) task.materialUsed = materialUsed

    if (status === 'Completed') {
      task.completedAt = new Date()

      // Update order timeline
      const order = await Order.findById(task.orderId)
      order.timeline.push({
        status: order.status,
        note: `Stage completed: ${task.stage}`,
        updatedBy: workerId,
        timestamp: new Date(),
      })
      await order.save()
    }

    await task.save()

    // Notify admins via socket
    const io = req.app.get('io')
    if (io) {
      io.to('admin-room').emit('task:updated', {
        taskId: task._id,
        status,
        workerNotes,
        updatedBy: workerId,
        timestamp: new Date().toISOString(),
      })
    }

    logger.info(`Task ${task._id} updated by worker ${workerId}: ${status}`)

    res.json({
      status: 'success',
      data: { task },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Upload task images
 */
exports.uploadTaskImages = async (req, res, next) => {
  try {
    const workerId = req.userId
    const { images } = req.body

    const task = await ProductionTask.findOne({
      _id: req.params.id,
      assignedTo: workerId,
    })

    if (!task) {
      return res.status(404).json({
        status: 'error',
        message: 'Task not found',
      })
    }

    // Add new images
    task.images = [...(task.images || []), ...images]
    await task.save()

    res.json({
      status: 'success',
      data: { task },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get worker dashboard stats
 */
exports.getDashboard = async (req, res, next) => {
  try {
    const workerId = req.userId

    const [
      totalTasks,
      pendingTasks,
      inProgressTasks,
      completedTasks,
      overdueTasks,
    ] = await Promise.all([
      ProductionTask.countDocuments({ assignedTo: workerId }),
      ProductionTask.countDocuments({ assignedTo: workerId, status: 'Pending' }),
      ProductionTask.countDocuments({ assignedTo: workerId, status: 'In Progress' }),
      ProductionTask.countDocuments({ assignedTo: workerId, status: 'Completed' }),
      ProductionTask.countDocuments({
        assignedTo: workerId,
        status: { $nin: ['Completed'] },
        deadline: { $lt: new Date() },
      }),
    ])

    // Get upcoming deadlines
    const upcomingTasks = await ProductionTask.find({
      assignedTo: workerId,
      status: { $nin: ['Completed'] },
    })
      .populate('orderId', 'orderNumber')
      .sort({ deadline: 1 })
      .limit(5)

    res.json({
      status: 'success',
      data: {
        stats: {
          totalTasks,
          pendingTasks,
          inProgressTasks,
          completedTasks,
          overdueTasks,
        },
        upcomingTasks,
      },
    })
  } catch (err) {
    next(err)
  }
}
