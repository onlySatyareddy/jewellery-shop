const express = require('express')
const crypto = require('crypto')
const { Order, Payment } = require('../models')
const { logger } = require('../utils/logger')

const router = express.Router()

// ── Create Razorpay order ──────────────────────────
router.post('/create-order', async (req, res, next) => {
  try {
    const { orderId, type } = req.body // type: 'advance' | 'balance'

    const order = await Order.findById(orderId)
    if (!order) {
      return res.status(404).json({
        status: 'error',
        message: 'Order not found',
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
      userId: order.userId,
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
})

// ── Verify payment ─────────────────────────────────
router.post('/verify', async (req, res, next) => {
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
})

// ── Get payment details ────────────────────────────
router.get('/:id', async (req, res, next) => {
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

    res.json({
      status: 'success',
      data: { payment },
    })
  } catch (err) {
    next(err)
  }
})

module.exports = router
