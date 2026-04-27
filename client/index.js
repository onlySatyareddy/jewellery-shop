const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')

// ════════════════════════════════════════════════════
// USER MODEL
// ════════════════════════════════════════════════════
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [80, 'Name cannot exceed 80 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    phone: {
      type: String,
      trim: true,
      match: [/^(\+91)?[6-9]\d{9}$/, 'Please provide a valid Indian phone number'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false, // Never return password in queries
    },
    role: {
      type: String,
      enum: ['user', 'admin', 'worker'],
      default: 'user',
    },
    avatar: { type: String },
    addresses: [
      {
        label: { type: String, default: 'Home' },
        name: String,
        phone: String,
        line1: String,
        line2: String,
        city: String,
        state: String,
        pincode: String,
        isDefault: { type: Boolean, default: false },
      },
    ],
    wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    isActive: { type: Boolean, default: true },
    lastLogin: { type: Date },
    passwordResetToken: String,
    passwordResetExpires: Date,
    emailVerified: { type: Boolean, default: false },
    emailVerificationToken: String,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
)

// Hash password before save
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  this.password = await bcrypt.hash(this.password, 12)
  next()
})

// Compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password)
}

// Virtual: orders
userSchema.virtual('orders', {
  ref: 'Order',
  localField: '_id',
  foreignField: 'userId',
})

const User = mongoose.model('User', userSchema)


// ════════════════════════════════════════════════════
// PRODUCT MODEL
// ════════════════════════════════════════════════════
const customizationOptionSchema = new mongoose.Schema({
  materials: [
    {
      id: String,
      label: String,
      color: String,
      priceAdd: { type: Number, default: 0 },
    },
  ],
  stones: [
    {
      id: String,
      label: String,
      carat: String,
      color: String,
      clarity: String,
      priceAdd: { type: Number, default: 0 },
    },
  ],
  sizes: [String],
  engravings: [
    {
      id: String,
      label: String,
      priceAdd: { type: Number, default: 0 },
    },
  ],
})

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Ring', 'Necklace', 'Bracelet', 'Earrings', 'Anklet', 'Set', 'Pendant'],
    },
    description: { type: String, required: true },
    shortDescription: { type: String, maxlength: 160 },
    basePrice: { type: Number, required: true, min: 0 },
    makingCharge: { type: Number, required: true, min: 0 },
    weight: { type: Number, required: true },
    model3DUrl: { type: String }, // CDN URL for .glb file
    images: [{ type: String }],
    thumbnail: { type: String },
    tags: [{ type: String, lowercase: true }],
    customizationOptions: customizationOptionSchema,
    specifications: [
      {
        label: { type: String },
        value: { type: String },
      },
    ],
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
    isCustomizable: { type: Boolean, default: true },
    viewCount: { type: Number, default: 0 },
    orderCount: { type: Number, default: 0 },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    reviewCount: { type: Number, default: 0 },
    seoTitle: String,
    seoDescription: String,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
)

// Auto-generate slug from name
productSchema.pre('save', function (next) {
  if (this.isModified('name')) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .trim()
  }
  next()
})

// Virtual: total price
productSchema.virtual('totalPrice').get(function () {
  return this.basePrice + this.makingCharge
})

const Product = mongoose.model('Product', productSchema)


// ════════════════════════════════════════════════════
// ORDER MODEL
// ════════════════════════════════════════════════════
const ORDER_STATUSES = [
  'Order Placed',
  'Design Confirmed',
  'Manufacturing',
  'Quality Check',
  'Ready to Ship',
  'Delivered',
  'Cancelled',
  'Refund Initiated',
]

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
    },
    isCustomOrder: { type: Boolean, default: false },

    // Customization snapshot at order time
    customization: {
      material: { id: String, label: String, color: String },
      stone: { id: String, label: String, carat: String, clarity: String },
      shape: { id: String, label: String },
      size: String,
      engraving: { id: String, label: String },
      engravingText: { type: String, maxlength: 30 },
    },

    // Pricing
    basePrice: { type: Number, required: true },
    makingCharge: { type: Number, required: true },
    materialUpgrade: { type: Number, default: 0 },
    stoneAdjustment: { type: Number, default: 0 },
    engravingCharge: { type: Number, default: 0 },
    totalPrice: { type: Number, required: true },
    advanceAmount: { type: Number, required: true },
    balanceAmount: { type: Number, required: true },

    // Payment state
    advancePaid: { type: Boolean, default: false },
    advancePaidAt: Date,
    advancePaymentId: String,
    balancePaid: { type: Boolean, default: false },
    balancePaidAt: Date,
    balancePaymentId: String,

    // Status
    status: {
      type: String,
      enum: ORDER_STATUSES,
      default: 'Order Placed',
    },

    // Delivery address (snapshot)
    deliveryAddress: {
      name: String,
      phone: String,
      line1: String,
      line2: String,
      city: String,
      state: String,
      pincode: String,
    },

    // Timeline log
    timeline: [
      {
        status: { type: String, enum: ORDER_STATUSES },
        note: String,
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        timestamp: { type: Date, default: Date.now },
      },
    ],

    // Workshop
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    estimatedCompletionDate: Date,
    trackingNumber: String,
    courierPartner: String,

    // Internal
    adminNotes: String,
    cancelReason: String,
    refundAmount: Number,
    refundedAt: Date,
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
)

// Auto-generate order number
orderSchema.pre('save', async function (next) {
  if (!this.orderNumber) {
    const count = await mongoose.model('Order').countDocuments()
    this.orderNumber = `SJ-${String(count + 1).padStart(4, '0')}`
  }
  next()
})

const Order = mongoose.model('Order', orderSchema)


// ════════════════════════════════════════════════════
// PRODUCTION TASK MODEL
// ════════════════════════════════════════════════════
const productionTaskSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    stage: {
      type: String,
      enum: ['Wax Casting', 'Metal Casting', 'Filing & Finishing', 'Stone Setting', 'Polishing', 'Quality Check', 'Packaging'],
      required: true,
    },
    priority: {
      type: String,
      enum: ['Low', 'Normal', 'High', 'Urgent'],
      default: 'Normal',
    },
    deadline: { type: Date, required: true },
    completedAt: Date,
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Completed', 'Blocked'],
      default: 'Pending',
    },
    materialUsed: [
      {
        material: String,
        quantity: Number,
        unit: String,
      },
    ],
    notes: String,
    workerNotes: String,
    images: [String], // Progress images
  },
  { timestamps: true }
)

const ProductionTask = mongoose.model('ProductionTask', productionTaskSchema)


// ════════════════════════════════════════════════════
// PAYMENT MODEL
// ════════════════════════════════════════════════════
const paymentSchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['advance', 'balance'], required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'INR' },
    gateway: { type: String, enum: ['razorpay', 'stripe'], default: 'razorpay' },
    gatewayOrderId: String,
    gatewayPaymentId: String,
    gatewaySignature: String,
    status: {
      type: String,
      enum: ['created', 'attempted', 'paid', 'failed', 'refunded'],
      default: 'created',
    },
    paidAt: Date,
    refundedAt: Date,
    refundId: String,
    refundAmount: Number,
    metadata: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
)

const Payment = mongoose.model('Payment', paymentSchema)


module.exports = { User, Product, Order, ProductionTask, Payment }
