const express = require('express')
const { Order, Product, User } = require('../models')
const { emitToOrder, emitToAdmins } = require('../utils/socketHandlers')
const { logger } = require('../utils/logger')

const router = express.Router()

// ── Create new order ─────────────────────────────────
router.post('/create', async (req, res, next) => {
  try {
    const { userId, productId, customization, deliveryAddress } = req.body

    // Get product for pricing
    const product = await Product.findById(productId)
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found',
      })
    }

    // Calculate prices
    const materialUpgrade = customization.material?.priceAdd || 0
    const stoneAdjustment = customization.stone?.priceAdd || 0
    const engravingCharge = customization.engraving?.priceAdd || 0

    const totalPrice =
      product.basePrice +
      product.makingCharge +
      materialUpgrade +
      stoneAdjustment +
      engravingCharge

    const advanceAmount = Math.round(totalPrice * 0.5)
    const balanceAmount = totalPrice - advanceAmount

    // Create order
    const order = await Order.create({
      userId,
      productId,
      customization,
      deliveryAddress,
      basePrice: product.basePrice,
      makingCharge: product.makingCharge,
      materialUpgrade,
      stoneAdjustment,
      engravingCharge,
      totalPrice,
      advanceAmount,
      balanceAmount,
      status: 'Order Placed',
      timeline: [
        {
          status: 'Order Placed',
          note: 'Order created successfully',
          timestamp: new Date(),
        },
      ],
    })

    // Populate for response
    await order.populate('productId userId')

    // Notify admins via socket
    const io = req.app.get('io')
    if (io) {
      emitToAdmins(io, 'order:new', {
        orderId: order._id,
        orderNumber: order.orderNumber,
        customerName: order.userId.name,
      })
    }

    logger.info(`New order created: ${order.orderNumber}`)

    res.status(201).json({
      status: 'success',
      data: { order },
    })
  } catch (err) {
    next(err)
  }
})

// ── Get my orders ───────────────────────────────────
router.get('/my', async (req, res, next) => {
  try {
    const { userId } = req.query
    const { page = 1, limit = 10 } = req.query

    const skip = (Number(page) - 1) * Number(limit)

    const [orders, total] = await Promise.all([
      Order.find({ userId })
        .populate('productId', 'name category thumbnail images')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Order.countDocuments({ userId }),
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
})

// ── Get single order ────────────────────────────────
router.get('/:id', async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('productId')
      .populate('userId', 'name email phone')
      .populate('assignedTo', 'name')

    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found',
      })
    }

    res.json({
      status: 'success',
      data: { order },
    })
  } catch (err) {
    next(err)
  }
})

// ── Update order status ─────────────────────────────
router.put('/:id/status', async (req, res, next) => {
  try {
    const { status, note, updatedBy } = req.body

    const order = await Order.findById(req.params.id)
    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found',
      })
    }

    // Update status
    order.status = status
    order.timeline.push({
      status,
      note,
      updatedBy,
      timestamp: new Date(),
    })

    // If delivered, set delivered date
    if (status === 'Delivered') {
      order.deliveredAt = new Date()
    }

    await order.save()

    // Socket notification
    const io = req.app.get('io')
    if (io) {
      emitToOrder(io, req.params.id, 'order:status-update', {
        orderId: req.params.id,
        status,
        note,
        timestamp: new Date().toISOString(),
      })
    }

    logger.info(`Order ${order.orderNumber} status updated to: ${status}`)

    res.json({
      status: 'success',
      data: { order },
    })
  } catch (err) {
    next(err)
  }
})

// ── Cancel order ────────────────────────────────────
router.post('/:id/cancel', async (req, res, next) => {
  try {
    const { reason } = req.body

    const order = await Order.findById(req.params.id)
    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found',
      })
    }

    // Check if can cancel (only before manufacturing)
    const cancellableStatuses = ['Order Placed', 'Design Confirmed']
    if (!cancellableStatuses.includes(order.status)) {
      return res.status(400).json({
        status: 'error',
        message: 'Order cannot be cancelled at this stage',
      })
    }

    order.status = 'Cancelled'
    order.cancelReason = reason
    order.timeline.push({
      status: 'Cancelled',
      note: reason,
      timestamp: new Date(),
    })

    await order.save()

    logger.info(`Order ${order.orderNumber} cancelled: ${reason}`)

    res.json({
      status: 'success',
      message: 'Order cancelled successfully',
      data: { order },
    })
  } catch (err) {
    next(err)
  }
})

module.exports = router
