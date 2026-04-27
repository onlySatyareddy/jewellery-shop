const nodemailer = require('nodemailer')
const { logger } = require('../backend/utils/logger')

// ── Transporter ───────────────────────────────────────
let transporter = null

const getTransporter = () => {
  if (transporter) return transporter

  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    pool: true,
    maxConnections: 5,
    maxMessages: 100,
  })

  transporter.verify((err) => {
    if (err) logger.warn('Email transporter not ready:', err.message)
    else logger.info('✅ Email transporter ready')
  })

  return transporter
}

// ── Base HTML template ────────────────────────────────
const baseTemplate = (content) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Shayam Jewellary</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0D0B08; font-family: 'Georgia', serif; color: #EDE6D8; }
    .wrapper { max-width: 600px; margin: 0 auto; background: #1A1410; }
    .header { background: #1A1410; border-bottom: 1px solid rgba(201,168,76,0.2); padding: 32px 40px; text-align: center; }
    .logo { font-size: 22px; letter-spacing: 8px; color: #EDE6D8; font-weight: 300; }
    .logo-sub { font-size: 9px; letter-spacing: 5px; color: rgba(201,168,76,0.6); text-transform: uppercase; margin-top: 4px; }
    .ornament { display: flex; align-items: center; gap: 12px; justify-content: center; margin: 12px 0 0; }
    .ornament-line { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(201,168,76,0.3), transparent); max-width: 80px; }
    .diamond { width: 5px; height: 5px; background: #C9A84C; transform: rotate(45deg); }
    .body { padding: 40px; }
    .greeting { font-size: 24px; font-weight: 300; color: #EDE6D8; margin-bottom: 12px; }
    p { font-size: 14px; color: rgba(237,230,216,0.55); line-height: 1.8; margin-bottom: 14px; }
    .order-box { border: 1px solid rgba(201,168,76,0.15); padding: 24px; margin: 24px 0; }
    .order-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(201,168,76,0.06); font-size: 13px; }
    .order-row:last-child { border-bottom: none; }
    .order-label { color: rgba(237,230,216,0.35); }
    .order-value { color: rgba(237,230,216,0.75); }
    .order-total { color: #C9A84C; font-size: 18px; }
    .status-badge { display: inline-block; padding: 4px 14px; border: 1px solid rgba(201,168,76,0.3); background: rgba(201,168,76,0.08); color: #C9A84C; font-size: 10px; letter-spacing: 3px; text-transform: uppercase; }
    .cta { text-align: center; margin: 32px 0; }
    .cta a { display: inline-block; padding: 14px 36px; background: linear-gradient(135deg, #C9A84C, #A07830); color: #1A1410; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; text-decoration: none; font-weight: 500; }
    .footer { border-top: 1px solid rgba(201,168,76,0.1); padding: 24px 40px; text-align: center; }
    .footer p { font-size: 11px; color: rgba(237,230,216,0.2); line-height: 1.6; margin: 0; }
    .footer a { color: rgba(201,168,76,0.5); text-decoration: none; }
    .divider { height: 1px; background: linear-gradient(90deg, transparent, rgba(201,168,76,0.15), transparent); margin: 24px 0; }
    .highlight { color: #C9A84C; }
    .timeline-step { display: flex; align-items: flex-start; gap: 14px; padding: 10px 0; }
    .timeline-dot { width: 8px; height: 8px; border-radius: 50%; background: #C9A84C; margin-top: 4px; flex-shrink: 0; }
    .timeline-dot.empty { background: transparent; border: 1px solid rgba(201,168,76,0.3); }
    .timeline-text { font-size: 12px; color: rgba(237,230,216,0.5); }
    .timeline-text strong { color: rgba(237,230,216,0.75); display: block; font-size: 13px; margin-bottom: 2px; }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <div class="logo">SHAYAM</div>
      <div class="logo-sub">Jewellary</div>
      <div class="ornament">
        <div class="ornament-line"></div>
        <div class="diamond"></div>
        <div class="ornament-line"></div>
      </div>
    </div>
    ${content}
    <div class="footer">
      <p>
        Shayam Jewellary · Johari Bazaar, Jaipur, Rajasthan — 302003<br/>
        <a href="tel:+919876543210">+91 98765 43210</a> &nbsp;·&nbsp;
        <a href="mailto:hello@shayamjewellary.com">hello@shayamjewellary.com</a>
      </p>
      <p style="margin-top: 10px">
        © 2026 Shayam Jewellary. &nbsp;
        <a href="https://shayamjewellary.com/unsubscribe">Unsubscribe</a>
      </p>
    </div>
  </div>
</body>
</html>
`

// ── Send helper ───────────────────────────────────────
const sendMail = async ({ to, subject, html }) => {
  if (!process.env.SMTP_USER) {
    logger.warn('Email not configured — skipping send to:', to)
    return
  }

  try {
    const info = await getTransporter().sendMail({
      from: process.env.EMAIL_FROM || 'Shayam Jewellary <noreply@shayamjewellary.com>',
      to,
      subject,
      html,
    })
    logger.info(`Email sent to ${to} — Message ID: ${info.messageId}`)
    return info
  } catch (err) {
    logger.error('Email send failed:', err.message)
    // Don't throw — email is non-critical
  }
}

// ════════════════════════════════════════════════════
// ORDER CONFIRMATION
// ════════════════════════════════════════════════════
const sendOrderConfirmation = async ({ user, order }) => {
  const html = baseTemplate(`
    <div class="body">
      <div class="greeting">Thank you, ${user.name.split(' ')[0]}.</div>
      <p>Your order has been placed successfully. Our team will review your customisation details and confirm them within 4 hours.</p>

      <div class="order-box">
        <div class="order-row">
          <span class="order-label">Order Number</span>
          <span class="order-value highlight">#${order.orderNumber}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Item</span>
          <span class="order-value">${order.customization?.shape?.label || 'Custom Jewellery'}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Metal</span>
          <span class="order-value">${order.customization?.material?.label || '—'}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Stone</span>
          <span class="order-value">${order.customization?.stone?.label || '—'}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Size</span>
          <span class="order-value">${order.customization?.size || '—'}</span>
        </div>
        <div class="divider"></div>
        <div class="order-row">
          <span class="order-label">Order Total</span>
          <span class="order-value">₹${order.totalPrice.toLocaleString('en-IN')}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Advance Paid (50%)</span>
          <span class="order-value highlight">₹${order.advanceAmount.toLocaleString('en-IN')}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Balance Due (after production)</span>
          <span class="order-value">₹${order.balanceAmount.toLocaleString('en-IN')}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Status</span>
          <span class="status-badge">Order Placed</span>
        </div>
        <div class="order-row">
          <span class="order-label">Estimated Completion</span>
          <span class="order-value">12–18 working days</span>
        </div>
      </div>

      <div class="divider"></div>

      <p style="font-size: 13px; color: rgba(237,230,216,0.4);">
        <strong style="color: rgba(237,230,216,0.6);">What happens next?</strong>
      </p>

      <div class="timeline-step">
        <div class="timeline-dot"></div>
        <div class="timeline-text"><strong>Design Confirmation</strong>Our team reviews your customisation details (within 4 hrs)</div>
      </div>
      <div class="timeline-step">
        <div class="timeline-dot empty"></div>
        <div class="timeline-text"><strong>Manufacturing</strong>Your piece is assigned to a master artisan in Jaipur</div>
      </div>
      <div class="timeline-step">
        <div class="timeline-dot empty"></div>
        <div class="timeline-text"><strong>Quality Check</strong>Three-stage inspection before packaging</div>
      </div>
      <div class="timeline-step">
        <div class="timeline-dot empty"></div>
        <div class="timeline-text"><strong>Balance Payment & Delivery</strong>We collect the remaining 50% before dispatch</div>
      </div>

      <div class="cta">
        <a href="https://shayamjewellary.com/track/${order._id}">Track Your Order</a>
      </div>

      <p style="font-size: 12px; text-align: center; color: rgba(237,230,216,0.2);">
        Questions? Reply to this email or WhatsApp us at +91 98765 43210
      </p>
    </div>
  `)

  await sendMail({
    to: user.email,
    subject: `Order Confirmed — #${order.orderNumber} | Shayam Jewellary`,
    html,
  })
}

// ════════════════════════════════════════════════════
// ORDER STATUS UPDATE
// ════════════════════════════════════════════════════
const sendStatusUpdate = async ({ user, order, newStatus, note }) => {
  const statusMessages = {
    'Design Confirmed': { headline: 'Design Confirmed ✓', body: 'Your customisation has been reviewed and approved by our design team. We\'ve assigned your piece to a master artisan who will begin work immediately.' },
    'Manufacturing': { headline: 'Your Piece is Being Crafted', body: 'Your jewellery has entered our Jaipur workshop. Our artisan has begun the wax casting process — the first step in bringing your design to life.' },
    'Quality Check': { headline: 'Quality Inspection Underway', body: 'Your piece has cleared manufacturing and is now in our three-stage quality inspection. We check weight, finish, stone setting, and hallmark compliance.' },
    'Ready to Ship': { headline: 'Ready to Ship — Final Payment Due', body: 'Your piece has passed all quality checks and is packaged in your velvet presentation box. Please complete the balance payment to initiate delivery.' },
    'Delivered': { headline: 'Delivered — Enjoy Your Piece ✦', body: 'We hope your Shayam piece brings you joy for generations. Remember, your lifetime maintenance pledge is active — bring it in anytime for complimentary cleaning and polishing.' },
  }

  const msg = statusMessages[newStatus] || { headline: `Update: ${newStatus}`, body: note || 'Your order status has been updated.' }

  const html = baseTemplate(`
    <div class="body">
      <div class="greeting">${msg.headline}</div>
      <p>${msg.body}</p>

      ${note && note !== msg.body ? `<p style="border-left: 2px solid rgba(201,168,76,0.3); padding-left: 16px; color: rgba(237,230,216,0.4); font-style: italic;">${note}</p>` : ''}

      <div class="order-box">
        <div class="order-row">
          <span class="order-label">Order</span>
          <span class="order-value highlight">#${order.orderNumber}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Current Status</span>
          <span class="status-badge">${newStatus}</span>
        </div>
        ${newStatus === 'Ready to Ship' ? `
        <div class="order-row">
          <span class="order-label">Balance Due</span>
          <span class="order-value highlight">₹${order.balanceAmount.toLocaleString('en-IN')}</span>
        </div>
        ` : ''}
      </div>

      <div class="cta">
        <a href="https://shayamjewellary.com/track/${order._id}">
          ${newStatus === 'Ready to Ship' ? 'Pay Balance & Track Order' : 'Track Live Progress'}
        </a>
      </div>
    </div>
  `)

  await sendMail({
    to: user.email,
    subject: `Order #${order.orderNumber} — ${newStatus} | Shayam Jewellary`,
    html,
  })
}

// ════════════════════════════════════════════════════
// PAYMENT RECEIPT
// ════════════════════════════════════════════════════
const sendPaymentReceipt = async ({ user, order, payment }) => {
  const isAdvance = payment.type === 'advance'

  const html = baseTemplate(`
    <div class="body">
      <div class="greeting">Payment ${isAdvance ? 'Advance' : 'Balance'} Received ✓</div>
      <p>
        We have received your ${isAdvance ? '50% advance' : 'balance'} payment of
        <span class="highlight">₹${payment.amount.toLocaleString('en-IN')}</span> for order #${order.orderNumber}.
        ${isAdvance ? 'Your order has now entered our production queue.' : 'Your piece will be dispatched within 24 hours.'}
      </p>

      <div class="order-box">
        <div class="order-row">
          <span class="order-label">Payment ID</span>
          <span class="order-value" style="font-family: monospace; font-size: 12px;">${payment.gatewayPaymentId}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Amount Paid</span>
          <span class="order-value highlight">₹${payment.amount.toLocaleString('en-IN')}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Payment Type</span>
          <span class="order-value">${isAdvance ? '50% Advance' : 'Balance Payment'}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Date</span>
          <span class="order-value">${new Date(payment.paidAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Order Total</span>
          <span class="order-value">₹${order.totalPrice.toLocaleString('en-IN')}</span>
        </div>
        ${isAdvance ? `
        <div class="order-row">
          <span class="order-label">Balance Remaining</span>
          <span class="order-value">₹${order.balanceAmount.toLocaleString('en-IN')}</span>
        </div>
        ` : ''}
      </div>

      <p style="font-size: 12px; color: rgba(237,230,216,0.25); text-align: center;">
        Save this email as your payment receipt. GSTIN: 08ABCDE1234F1Z5
      </p>

      <div class="cta">
        <a href="https://shayamjewellary.com/track/${order._id}">View Order Status</a>
      </div>
    </div>
  `)

  await sendMail({
    to: user.email,
    subject: `Payment Receipt — ₹${payment.amount.toLocaleString('en-IN')} | #${order.orderNumber}`,
    html,
  })
}

// ════════════════════════════════════════════════════
// WELCOME EMAIL
// ════════════════════════════════════════════════════
const sendWelcome = async ({ user }) => {
  const html = baseTemplate(`
    <div class="body">
      <div class="greeting">Welcome, ${user.name.split(' ')[0]}.</div>
      <p>
        You've joined a family of over 50,000 people who trust Shayam Jewellary
        with their most precious moments. We're honoured.
      </p>

      <div class="divider"></div>

      <p style="font-size: 13px; color: rgba(237,230,216,0.5);">Here's what you can do with your account:</p>

      ${[
        ['Browse in 3D', 'Explore our collection with full 360° product viewers and dynamic lighting.'],
        ['Customise Your Design', 'Use our studio to build a piece from scratch — metal, stone, engraving and all.'],
        ['Track Live Production', 'Watch your order move through every stage of crafting in real time.'],
        ['Lifetime Maintenance', 'Every Shayam piece comes with a lifetime polishing and prong-tightening pledge.'],
      ].map(([title, body]) => `
        <div style="margin: 16px 0; padding-left: 16px; border-left: 1px solid rgba(201,168,76,0.2);">
          <div style="color: rgba(237,230,216,0.75); font-size: 13px; margin-bottom: 4px;">${title}</div>
          <div style="color: rgba(237,230,216,0.35); font-size: 12px;">${body}</div>
        </div>
      `).join('')}

      <div class="cta">
        <a href="https://shayamjewellary.com/collection">Explore Collection</a>
      </div>
    </div>
  `)

  await sendMail({
    to: user.email,
    subject: 'Welcome to Shayam Jewellary ✦',
    html,
  })
}

// ════════════════════════════════════════════════════
// ADMIN: New order notification
// ════════════════════════════════════════════════════
const notifyAdminNewOrder = async ({ order, user }) => {
  if (!process.env.ADMIN_EMAIL) return

  const html = baseTemplate(`
    <div class="body">
      <div class="greeting">New Order Received</div>
      <p>A new order has been placed and advance payment confirmed.</p>

      <div class="order-box">
        <div class="order-row">
          <span class="order-label">Order Number</span>
          <span class="order-value highlight">#${order.orderNumber}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Customer</span>
          <span class="order-value">${user.name} (${user.email})</span>
        </div>
        <div class="order-row">
          <span class="order-label">Metal</span>
          <span class="order-value">${order.customization?.material?.label || '—'}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Stone</span>
          <span class="order-value">${order.customization?.stone?.label || '—'}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Order Total</span>
          <span class="order-value">₹${order.totalPrice.toLocaleString('en-IN')}</span>
        </div>
        <div class="order-row">
          <span class="order-label">Advance Received</span>
          <span class="order-value highlight">₹${order.advanceAmount.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div class="cta">
        <a href="https://shayamjewellary.com/admin/orders">Open Admin Panel</a>
      </div>
    </div>
  `)

  await sendMail({
    to: process.env.ADMIN_EMAIL,
    subject: `🆕 New Order #${order.orderNumber} — ₹${order.advanceAmount.toLocaleString('en-IN')} advance received`,
    html,
  })
}

module.exports = {
  sendOrderConfirmation,
  sendStatusUpdate,
  sendPaymentReceipt,
  sendWelcome,
  notifyAdminNewOrder,
}
