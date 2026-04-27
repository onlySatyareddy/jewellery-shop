const nodemailer = require('nodemailer')
const { logger } = require('../utils/logger')

// ════════════════════════════════════════════════════
// EMAIL SERVICE
// ════════════════════════════════════════════════════

// Create transporter
const createTransporter = () => {
  if (!process.env.SMTP_HOST) {
    return null
  }

  return nodemailer.createTransporter({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

const transporter = createTransporter()

/**
 * Send email helper
 */
const sendEmail = async (options) => {
  if (!transporter) {
    logger.warn('Email not configured - skipping email send')
    return null
  }

  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'Shayam Jewellary <noreply@shayamjewellary.com>',
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    }

    const info = await transporter.sendMail(mailOptions)
    logger.info(`Email sent: ${info.messageId}`)
    return info
  } catch (err) {
    logger.error('Email send error:', err)
    throw err
  }
}

/**
 * Send welcome email
 */
exports.sendWelcomeEmail = async (user) => {
  const subject = 'Welcome to Shayam Jewellary'
  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1A1410;">
      <div style="background: #0D0B08; padding: 40px; text-align: center;">
        <h1 style="color: #C9A84C; font-weight: 300; letter-spacing: 4px; margin: 0;">SHAYAM JEWELLARY</h1>
        <p style="color: #EDE6D8; font-size: 12px; letter-spacing: 2px; margin: 10px 0 0;">Handcrafted in Jaipur</p>
      </div>
      <div style="padding: 40px; background: #FAFAFA;">
        <h2 style="font-weight: 400; color: #1A1410;">Namaste, ${user.name}</h2>
        <p>Welcome to the world of bespoke jewellery. Your account has been created successfully.</p>
        <p style="margin-top: 30px;">Explore our collection and create your perfect piece with our 3D customization studio.</p>
        <div style="text-align: center; margin-top: 40px;">
          <a href="${process.env.FRONTEND_URL}/collection" 
             style="background: #C9A84C; color: #0D0B08; padding: 15px 30px; 
                    text-decoration: none; font-size: 12px; letter-spacing: 2px;
                    text-transform: uppercase;">Explore Collection</a>
        </div>
      </div>
      <div style="padding: 20px 40px; background: #1A1410; text-align: center;">
        <p style="color: #EDE6D8; font-size: 11px; margin: 0;">
          © 2024 Shayam Jewellary. Handcrafted with love in Jaipur.
        </p>
      </div>
    </div>
  `

  return sendEmail({
    to: user.email,
    subject,
    html,
  })
}

/**
 * Send order confirmation email
 */
exports.sendOrderConfirmation = async (order, user) => {
  const subject = `Order Confirmed: ${order.orderNumber}`
  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1A1410;">
      <div style="background: #0D0B08; padding: 40px; text-align: center;">
        <h1 style="color: #C9A84C; font-weight: 300; letter-spacing: 4px; margin: 0;">SHAYAM JEWELLARY</h1>
      </div>
      <div style="padding: 40px; background: #FAFAFA;">
        <h2 style="font-weight: 400;">Order Confirmation</h2>
        <p>Dear ${user.name},</p>
        <p>Thank you for your order. We're honoured to craft your bespoke piece.</p>
        
        <div style="background: #fff; border: 1px solid #C9A84C40; padding: 25px; margin: 25px 0;">
          <p style="margin: 0 0 10px; font-size: 14px; color: #666;">Order Number</p>
          <p style="margin: 0; font-size: 20px; letter-spacing: 2px; color: #C9A84C;">${order.orderNumber}</p>
        </div>
        
        <table style="width: 100%; margin-top: 20px;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #eee;">Total Amount</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #eee; text-align: right;">₹${order.totalPrice.toLocaleString()}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #eee;">Advance (50%)</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #eee; text-align: right;">₹${order.advanceAmount.toLocaleString()}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid #eee;">Balance (50%)</td>
            <td style="padding: 10px 0; border-bottom: 1px solid #eee; text-align: right;">₹${order.balanceAmount.toLocaleString()}</td>
          </tr>
        </table>
        
        <p style="margin-top: 30px; font-size: 13px; color: #666;">
          You can track your order status at any time using the link below.
        </p>
        
        <div style="text-align: center; margin-top: 30px;">
          <a href="${process.env.FRONTEND_URL}/track/${order._id}" 
             style="background: #C9A84C; color: #0D0B08; padding: 15px 30px; 
                    text-decoration: none; font-size: 12px; letter-spacing: 2px;
                    text-transform: uppercase;">Track Order</a>
        </div>
      </div>
    </div>
  `

  return sendEmail({
    to: user.email,
    subject,
    html,
  })
}

/**
 * Send payment receipt
 */
exports.sendPaymentReceipt = async (payment, order, user) => {
  const subject = `Payment Receipt: ${order.orderNumber}`
  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1A1410;">
      <div style="background: #0D0B08; padding: 40px; text-align: center;">
        <h1 style="color: #C9A84C; font-weight: 300; letter-spacing: 4px; margin: 0;">SHAYAM JEWELLARY</h1>
      </div>
      <div style="padding: 40px; background: #FAFAFA;">
        <h2 style="font-weight: 400;">Payment Receipt</h2>
        <p>Dear ${user.name},</p>
        <p>We have received your payment. Thank you for choosing Shayam Jewellary.</p>
        
        <div style="background: #fff; border: 1px solid #C9A84C40; padding: 25px; margin: 25px 0;">
          <table style="width: 100%;">
            <tr>
              <td style="padding: 8px 0; color: #666;">Order Number</td>
              <td style="padding: 8px 0; text-align: right;">${order.orderNumber}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Payment Type</td>
              <td style="padding: 8px 0; text-align: right; text-transform: capitalize;">${payment.type}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Amount Paid</td>
              <td style="padding: 8px 0; text-align: right; font-size: 18px; color: #C9A84C;">₹${payment.amount.toLocaleString()}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Payment ID</td>
              <td style="padding: 8px 0; text-align: right; font-size: 11px;">${payment.gatewayPaymentId}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Date</td>
              <td style="padding: 8px 0; text-align: right;">${new Date(payment.paidAt).toLocaleDateString()}</td>
            </tr>
          </table>
        </div>
        
        <p style="font-size: 13px; color: #666; margin-top: 30px;">
          ${payment.type === 'advance' 
            ? 'Your order is now confirmed and will enter production. We will notify you when the balance payment is due.'
            : 'Thank you for completing the payment. Your order is now ready for dispatch.'}
        </p>
      </div>
    </div>
  `

  return sendEmail({
    to: user.email,
    subject,
    html,
  })
}

/**
 * Send order status update
 */
exports.sendOrderStatusUpdate = async (order, user, status, note) => {
  const statusMessages = {
    'Design Confirmed': 'Your design has been confirmed and we will begin crafting your piece.',
    'Manufacturing': 'Your jewellery is now being handcrafted by our artisans.',
    'Quality Check': 'Your piece has passed our rigorous quality inspection.',
    'Ready to Ship': 'Your order is packed and ready for dispatch.',
    'Delivered': 'Your order has been delivered. We hope you love your bespoke piece!',
  }

  const subject = `Order Update: ${order.orderNumber}`
  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1A1410;">
      <div style="background: #0D0B08; padding: 40px; text-align: center;">
        <h1 style="color: #C9A84C; font-weight: 300; letter-spacing: 4px; margin: 0;">SHAYAM JEWELLARY</h1>
      </div>
      <div style="padding: 40px; background: #FAFAFA;">
        <h2 style="font-weight: 400;">Order Status Update</h2>
        <p>Dear ${user.name},</p>
        
        <div style="background: #fff; border-left: 4px solid #C9A84C; padding: 20px; margin: 25px 0;">
          <p style="margin: 0; font-size: 14px; color: #666;">Current Status</p>
          <p style="margin: 10px 0 0; font-size: 18px; color: #C9A84C; font-weight: 500;">${status}</p>
          ${note ? `<p style="margin: 10px 0 0; font-size: 13px; color: #888;">Note: ${note}</p>` : ''}
        </div>
        
        <p>${statusMessages[status] || 'Your order has been updated.'}</p>
        
        <div style="text-align: center; margin-top: 30px;">
          <a href="${process.env.FRONTEND_URL}/track/${order._id}" 
             style="background: #C9A84C; color: #0D0B08; padding: 15px 30px; 
                    text-decoration: none; font-size: 12px; letter-spacing: 2px;
                    text-transform: uppercase;">Track Order</a>
        </div>
      </div>
    </div>
  `

  return sendEmail({
    to: user.email,
    subject,
    html,
  })
}

/**
 * Send password reset email
 */
exports.sendPasswordReset = async (user, resetToken) => {
  const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`
  
  const subject = 'Password Reset Request'
  const html = `
    <div style="font-family: 'Georgia', serif; max-width: 600px; margin: 0 auto; color: #1A1410;">
      <div style="background: #0D0B08; padding: 40px; text-align: center;">
        <h1 style="color: #C9A84C; font-weight: 300; letter-spacing: 4px; margin: 0;">SHAYAM JEWELLARY</h1>
      </div>
      <div style="padding: 40px; background: #FAFAFA;">
        <h2 style="font-weight: 400;">Password Reset</h2>
        <p>Dear ${user.name},</p>
        <p>You requested a password reset. Click the button below to reset your password:</p>
        
        <div style="text-align: center; margin: 40px 0;">
          <a href="${resetUrl}" 
             style="background: #C9A84C; color: #0D0B08; padding: 15px 30px; 
                    text-decoration: none; font-size: 12px; letter-spacing: 2px;
                    text-transform: uppercase;">Reset Password</a>
        </div>
        
        <p style="font-size: 12px; color: #666;">
          This link will expire in 1 hour. If you didn't request this, please ignore this email.
        </p>
        
        <p style="font-size: 11px; color: #888; word-break: break-all;">
          ${resetUrl}
        </p>
      </div>
    </div>
  `

  return sendEmail({
    to: user.email,
    subject,
    html,
  })
}

module.exports.sendEmail = sendEmail
