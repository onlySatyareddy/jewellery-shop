// ════════════════════════════════════════════════════
// PAYMENT SERVICE - Razorpay Integration
// ════════════════════════════════════════════════════

const crypto = require('crypto')
const { logger } = require('../utils/logger')

// In production, import Razorpay SDK
// const Razorpay = require('razorpay')

/**
 * Initialize Razorpay (mock for development)
 */
const initRazorpay = () => {
  if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
    // In production:
    // return new Razorpay({
    //   key_id: process.env.RAZORPAY_KEY_ID,
    //   key_secret: process.env.RAZORPAY_KEY_SECRET,
    // })
    return null
  }
  return null
}

const razorpay = initRazorpay()

/**
 * Create Razorpay order
 */
exports.createRazorpayOrder = async (amount, currency = 'INR', receipt) => {
  try {
    if (!razorpay) {
      // Mock order for development
      logger.info('Mock Razorpay order created')
      return {
        id: `order_${Date.now()}`,
        amount: amount * 100, // paise
        currency,
        receipt,
        status: 'created',
      }
    }

    // In production:
    // const order = await razorpay.orders.create({
    //   amount: amount * 100,
    //   currency,
    //   receipt,
    // })
    // return order

    return null
  } catch (err) {
    logger.error('Razorpay order creation error:', err)
    throw err
  }
}

/**
 * Verify Razorpay payment signature
 */
exports.verifySignature = (orderId, paymentId, signature) => {
  try {
    const body = orderId + '|' + paymentId
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'test-secret')
      .update(body)
      .digest('hex')

    return expectedSignature === signature
  } catch (err) {
    logger.error('Signature verification error:', err)
    return false
  }
}

/**
 * Capture payment
 */
exports.capturePayment = async (paymentId, amount) => {
  try {
    if (!razorpay) {
      logger.info('Mock payment capture')
      return { status: 'captured' }
    }

    // In production:
    // return await razorpay.payments.capture(paymentId, amount)

    return null
  } catch (err) {
    logger.error('Payment capture error:', err)
    throw err
  }
}

/**
 * Refund payment
 */
exports.refundPayment = async (paymentId, amount) => {
  try {
    if (!razorpay) {
      logger.info('Mock refund processed')
      return { status: 'refunded', id: `refund_${Date.now()}` }
    }

    // In production:
    // return await razorpay.payments.refund(paymentId, { amount: amount * 100 })

    return null
  } catch (err) {
    logger.error('Refund error:', err)
    throw err
  }
}

/**
 * Fetch payment details
 */
exports.fetchPayment = async (paymentId) => {
  try {
    if (!razorpay) {
      return { id: paymentId, status: 'captured' }
    }

    // In production:
    // return await razorpay.payments.fetch(paymentId)

    return null
  } catch (err) {
    logger.error('Fetch payment error:', err)
    throw err
  }
}

/**
 * Calculate payment split (50% advance, 50% balance)
 */
exports.calculatePaymentSplit = (totalAmount) => {
  const advanceAmount = Math.round(totalAmount * 0.5)
  const balanceAmount = totalAmount - advanceAmount

  return {
    totalAmount,
    advanceAmount,
    balanceAmount,
    advancePercentage: 50,
    balancePercentage: 50,
  }
}
