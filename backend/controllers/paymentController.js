const crypto = require('crypto')
const { Order, Payment } = require('../models')
const { logger } = require('../utils/logger')

// ════════════════════════════════════════════════════
// PAYMENT CONTROLLERS
// ════════════════════════════════════════════════════

/**
 * Create Razorpay order
 */
exports.createOrder = async (req, res, next) => {
  try {
    const { orderId, type } = req.body // type: 'advance' | 'balance'

    const order = await Order.findById(orderId)
    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found',
      })
    }

    // Verify order belongs to user
    if (order.userId.toString() !== req.userId.toString()) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied',
      })
    }

    // Check if payment already made
    if (type === 'advance' && order.advancePaid) {
      return res.status(400).json({
        status: 'error',
        message: 'Advance payment already completed',
      })
    }

    if (type === 'balance' && order.balancePaid) {
      return res.status(400).json({
        status: 'error',
        message: 'Balance payment already completed',
      })
    }

    const amount = type === 'advance' ? order.advanceAmount : order.balanceAmount

    // In production: Create actual Razorpay order
    // const razorpayOrder = await razorpay.orders.create({
    //   amount: amount * 100, // paise
    //   currency: 'INR',
    //   receipt: `receipt_${orderId}_${type}`,
    // })

    // Create payment record
    const payment = await Payment.create({
      orderId,
      userId: req.userId,
      type,
      amount,
      currency: 'INR',
      gateway: 'razorpay',
      status: 'created',
      // gatewayOrderId: razorpayOrder.id, // in production
      gatewayOrderId: `order_${Date.now()}`, // mock
    })

    res.json({
      status: 'success',
      data: {
        paymentId: payment._id,
        razorpayOrderId: payment.gatewayOrderId,
        amount: amount * 100, // paise
        currency: 'INR',
        key: process.env.RAZORPAY_KEY_ID || 'rzp_test_mock',
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Verify payment
 */
exports.verifyPayment = async (req, res, next) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      paymentId,
    } = req.body

    // In production: Verify signature
    // const body = razorpay_order_id + '|' + razorpay_payment_id
    // const expectedSignature = crypto
    //   .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    //   .update(body)
    //   .digest('hex')
    //
    // if (expectedSignature !== razorpay_signature) {
    //   return res.status(400).json({
    //     status: 'error',
    //     message: 'Invalid signature',
    //   })
    // }

    const payment = await Payment.findById(paymentId)
    if (!payment) {
      return res.status(404).json({
        status: 'error',
        message: 'Payment record not found',
      })
    }

    // Update payment record
    payment.status = 'paid'
    payment.gatewayPaymentId = razorpay_payment_id
    payment.gatewaySignature = razorpay_signature
    payment.paidAt = new Date()
    await payment.save()

    // Update order
    const order = await Order.findById(payment.orderId)
    if (payment.type === 'advance') {
      order.advancePaid = true
      order.advancePaidAt = new Date()
      order.advancePaymentId = razorpay_payment_id
    } else {
      order.balancePaid = true
      order.balancePaidAt = new Date()
      order.balancePaymentId = razorpay_payment_id
    }
    await order.save()

    // Socket notification
    const io = req.app.get('io')
    if (io) {
      io.to(`order-${order._id}`).emit('payment:confirmed', {
        orderId: order._id,
        paymentId: payment._id,
        amount: payment.amount,
        type: payment.type,
        timestamp: new Date().toISOString(),
      })
    }

    logger.info(`Payment verified: ${razorpay_payment_id} for order ${order.orderNumber}`)

    res.json({
      status: 'success',
      message: 'Payment verified successfully',
      data: {
        payment,
        order: {
          id: order._id,
          orderNumber: order.orderNumber,
          status: order.status,
        },
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get payment details
 */
exports.getPayment = async (req, res, next) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate('orderId', 'orderNumber totalPrice')
      .populate('userId', 'name email')

    if (!payment) {
      return res.status(404).json({
        status: 'error',
        message: 'Payment not found',
      })
    }

    // Check if user owns this payment or is admin
    if (
      payment.userId._id.toString() !== req.userId.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        status: 'error',
        message: 'Access denied',
      })
    }

    res.json({
      status: 'success',
      data: { payment },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get user's payments
 */
exports.getMyPayments = async (req, res, next) => {
  try {
    const payments = await Payment.find({ userId: req.userId })
      .populate('orderId', 'orderNumber')
      .sort({ createdAt: -1 })

    res.json({
      status: 'success',
      data: { payments },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Process refund (admin only)
 */
exports.processRefund = async (req, res, next) => {
  try {
    const { amount, reason } = req.body

    const payment = await Payment.findById(req.params.id)
    if (!payment) {
      return res.status(404).json({
        status: 'error',
        message: 'Payment not found',
      })
    }

    if (payment.status !== 'paid') {
      return res.status(400).json({
        status: 'error',
        message: 'Payment is not in paid status',
      })
    }

    // Update payment
    payment.status = 'refunded'
    payment.refundAmount = amount || payment.amount
    payment.refundedAt = new Date()
    payment.metadata = { ...payment.metadata, refundReason: reason }
    await payment.save()

    // Update order
    const order = await Order.findById(payment.orderId)
    order.refundAmount = (order.refundAmount || 0) + (amount || payment.amount)
    await order.save()

    logger.info(`Refund processed for payment: ${payment._id}`)

    res.json({
      status: 'success',
      message: 'Refund processed successfully',
      data: { payment },
    })
  } catch (err) {
    next(err)
  }
}
