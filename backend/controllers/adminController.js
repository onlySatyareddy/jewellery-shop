const { Order, Product, User, ProductionTask } = require('../models')
const { emitToWorker } = require('../utils/socketHandlers')

// ════════════════════════════════════════════════════
// ADMIN CONTROLLERS
// ════════════════════════════════════════════════════

/**
 * Get dashboard statistics
 */
exports.getDashboard = async (req, res, next) => {
  try {
    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const [
      totalOrders,
      todayOrders,
      activeOrders,
      pendingApprovals,
      inProduction,
      totalRevenue,
      todayRevenue,
    ] = await Promise.all([
      Order.countDocuments(),
      Order.countDocuments({ createdAt: { $gte: today } }),
      Order.countDocuments({
        status: { $nin: ['Delivered', 'Cancelled'] },
      }),
      Order.countDocuments({ status: 'Order Placed' }),
      Order.countDocuments({ status: 'Manufacturing' }),
      Order.aggregate([
        { $match: { advancePaid: true } },
        { $group: { _id: null, total: { $sum: '$advanceAmount' } } },
      ]),
      Order.aggregate([
        { $match: { createdAt: { $gte: today }, advancePaid: true } },
        { $group: { _id: null, total: { $sum: '$advanceAmount' } } },
      ]),
    ])

    res.json({
      status: 'success',
      data: {
        totalOrders,
        todayOrders,
        activeOrders,
        pendingApprovals,
        inProduction,
        totalRevenue: totalRevenue[0]?.total || 0,
        todayRevenue: todayRevenue[0]?.total || 0,
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get all orders (admin view)
 */
exports.getOrders = async (req, res, next) => {
  try {
    const {
      status,
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      order = 'desc',
    } = req.query

    const query = {}
    if (status) query.status = status

    const skip = (Number(page) - 1) * Number(limit)
    const sort = { [sortBy]: order === 'desc' ? -1 : 1 }

    const [orders, total] = await Promise.all([
      Order.find(query)
        .populate('userId', 'name email phone')
        .populate('productId', 'name category')
        .populate('assignedTo', 'name')
        .sort(sort)
        .skip(skip)
        .limit(Number(limit)),
      Order.countDocuments(query),
    ])

    res.json({
      status: 'success',
      data: { orders },
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Assign order to worker
 */
exports.assignOrder = async (req, res, next) => {
  try {
    const { workerId, estimatedCompletionDate } = req.body

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      {
        assignedTo: workerId,
        estimatedCompletionDate,
        status: 'Manufacturing',
        $push: {
          timeline: {
            status: 'Manufacturing',
            note: `Assigned to worker`,
            timestamp: new Date(),
          },
        },
      },
      { new: true }
    )

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found',
      })
    }

    // Create production task
    const task = await ProductionTask.create({
      orderId: order._id,
      assignedTo: workerId,
      stage: 'Wax Casting',
      deadline: estimatedCompletionDate,
      priority: 'Normal',
      status: 'Pending',
    })

    // Notify worker via socket
    const io = req.app.get('io')
    if (io) {
      emitToWorker(io, workerId, 'task:assigned', {
        taskId: task._id,
        orderNumber: order.orderNumber,
        stage: 'Wax Casting',
      })
    }

    res.json({
      status: 'success',
      data: { order, task },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get all workers
 */
exports.getWorkers = async (req, res, next) => {
  try {
    const workers = await User.find({ role: 'worker' }).select(
      'name email phone isActive'
    )

    res.json({
      status: 'success',
      data: { workers },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get production tasks
 */
exports.getTasks = async (req, res, next) => {
  try {
    const { status, workerId, page = 1, limit = 20 } = req.query

    const query = {}
    if (status) query.status = status
    if (workerId) query.assignedTo = workerId

    const skip = (Number(page) - 1) * Number(limit)

    const [tasks, total] = await Promise.all([
      ProductionTask.find(query)
        .populate('orderId', 'orderNumber customization')
        .populate('assignedTo', 'name')
        .populate('assignedBy', 'name')
        .sort({ createdAt: -1 })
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
 * Get all customers
 */
exports.getCustomers = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, search } = req.query

    const query = { role: 'user' }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ]
    }

    const skip = (Number(page) - 1) * Number(limit)

    const [customers, total] = await Promise.all([
      User.find(query)
        .select('name email phone isActive createdAt lastLogin')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit)),
      User.countDocuments(query),
    ])

    res.json({
      status: 'success',
      data: { customers },
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Toggle customer status
 */
exports.toggleCustomer = async (req, res, next) => {
  try {
    const customer = await User.findById(req.params.id)
    if (!customer || customer.role !== 'user') {
      return res.status(404).json({
        status: 'error',
        message: 'Customer not found',
      })
    }

    customer.isActive = !customer.isActive
    await customer.save()

    res.json({
      status: 'success',
      data: {
        customer: {
          id: customer._id,
          name: customer.name,
          isActive: customer.isActive,
        },
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get analytics
 */
exports.getAnalytics = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query

    const dateFilter = {}
    if (startDate) dateFilter.$gte = new Date(startDate)
    if (endDate) dateFilter.$lte = new Date(endDate)

    const matchStage = Object.keys(dateFilter).length > 0
      ? { createdAt: dateFilter }
      : {}

    const [
      ordersByStatus,
      revenueByDay,
      topProducts,
      newCustomers,
    ] = await Promise.all([
      // Orders by status
      Order.aggregate([
        { $match: matchStage },
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),

      // Revenue by day (last 30 days)
      Order.aggregate([
        { $match: { ...matchStage, advancePaid: true } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            revenue: { $sum: '$advanceAmount' },
            orders: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
        { $limit: 30 },
      ]),

      // Top products
      Order.aggregate([
        { $match: matchStage },
        {
          $group: {
            _id: '$productId',
            orders: { $sum: 1 },
            revenue: { $sum: '$totalPrice' },
          },
        },
        { $sort: { orders: -1 } },
        { $limit: 5 },
        {
          $lookup: {
            from: 'products',
            localField: '_id',
            foreignField: '_id',
            as: 'product',
          },
        },
        { $unwind: '$product' },
      ]),

      // New customers
      User.countDocuments({
        role: 'user',
        ...(Object.keys(dateFilter).length > 0 && { createdAt: dateFilter }),
      }),
    ])

    res.json({
      status: 'success',
      data: {
        ordersByStatus,
        revenueByDay,
        topProducts,
        newCustomers,
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Create worker account
 */
exports.createWorker = async (req, res, next) => {
  try {
    const { name, email, phone, password } = req.body

    // Check if email exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({
        status: 'error',
        message: 'Email already registered',
      })
    }

    // Create worker
    const worker = await User.create({
      name,
      email,
      phone,
      password,
      role: 'worker',
    })

    res.status(201).json({
      status: 'success',
      data: {
        worker: {
          id: worker._id,
          name: worker.name,
          email: worker.email,
          phone: worker.phone,
          role: worker.role,
        },
      },
    })
  } catch (err) {
    next(err)
  }
}
