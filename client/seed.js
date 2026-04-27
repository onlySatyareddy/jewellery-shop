require('dotenv').config()
const mongoose = require('mongoose')
const bcrypt = require('bcryptjs')
const { User, Product, Order, Payment } = require('../backend/models')
const { logger } = require('../backend/utils/logger')

const PRODUCTS = [
  {
    name: 'Empress Solitaire Ring',
    category: 'Ring',
    description: 'A timeless solitaire design featuring a hand-selected brilliant-cut diamond set in an 18k gold band with a six-prong cathedral setting.',
    shortDescription: 'Classic cathedral solitaire with brilliant diamond',
    basePrice: 48500,
    makingCharge: 8500,
    weight: 4.2,
    isFeatured: true,
    isActive: true,
    tags: ['ring', 'solitaire', 'diamond', 'bestseller'],
    specifications: [
      { label: 'Metal Purity', value: '18k (75%)' },
      { label: 'Setting Type', value: 'Prong / Cathedral' },
      { label: 'Ring Width', value: '2.5mm' },
      { label: 'Certification', value: 'BIS Hallmark + GIA' },
      { label: 'Warranty', value: 'Lifetime Maintenance' },
      { label: 'Making Time', value: '12–18 Working Days' },
    ],
    customizationOptions: {
      materials: [
        { id: 'yellow-gold', label: '18k Yellow Gold', color: '#C9A84C', priceAdd: 0 },
        { id: 'rose-gold', label: '18k Rose Gold', color: '#E8A090', priceAdd: 2000 },
        { id: 'white-gold', label: '18k White Gold', color: '#D4D4D4', priceAdd: 3500 },
        { id: 'platinum', label: 'Platinum 950', color: '#E8E8EC', priceAdd: 12000 },
      ],
      stones: [
        { id: 'diamond', label: 'Diamond', carat: '0.50ct', color: '#F0F0FF', clarity: 'VS1', priceAdd: 0 },
        { id: 'ruby', label: 'Ruby', carat: '0.60ct', color: '#CC2020', clarity: 'AA', priceAdd: -5000 },
        { id: 'sapphire', label: 'Sapphire', carat: '0.60ct', color: '#1A35A0', clarity: 'AA', priceAdd: -3000 },
        { id: 'emerald', label: 'Emerald', carat: '0.55ct', color: '#1A7040', clarity: 'A', priceAdd: -2000 },
      ],
      sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9'],
      engravings: [
        { id: 'none', label: 'No Engraving', priceAdd: 0 },
        { id: 'roman', label: 'Roman Numerals', priceAdd: 1500 },
        { id: 'name', label: 'Custom Name', priceAdd: 2000 },
        { id: 'infinity', label: 'Infinity Symbol', priceAdd: 1000 },
      ],
    },
  },
  {
    name: 'Luna Crescent Necklace',
    category: 'Necklace',
    description: 'A crescent-shaped pendant featuring pavé-set diamonds along its inner arc, suspended from an 18-inch handmade gold chain.',
    shortDescription: 'Diamond pavé crescent pendant on 18k gold chain',
    basePrice: 82000,
    makingCharge: 10000,
    weight: 8.6,
    isFeatured: true,
    isActive: true,
    tags: ['necklace', 'diamond', 'pavé', 'new'],
    specifications: [
      { label: 'Chain Length', value: '18 inches (adjustable to 16")' },
      { label: 'Pendant Size', value: '22mm × 14mm' },
      { label: 'Diamond Count', value: '18 stones, 0.36ct total' },
      { label: 'Certification', value: 'BIS Hallmark + IGI' },
    ],
    customizationOptions: {
      materials: [
        { id: 'yellow-gold', label: '18k Yellow Gold', color: '#C9A84C', priceAdd: 0 },
        { id: 'white-gold', label: '18k White Gold', color: '#D4D4D4', priceAdd: 4000 },
        { id: 'rose-gold', label: '18k Rose Gold', color: '#E8A090', priceAdd: 2500 },
      ],
      stones: [
        { id: 'diamond', label: 'Diamond Pavé', carat: '0.36ct total', color: '#F0F0FF', clarity: 'VS2', priceAdd: 0 },
        { id: 'sapphire', label: 'Sapphire Pavé', carat: '0.40ct total', color: '#1A35A0', clarity: 'AA', priceAdd: -4000 },
      ],
      sizes: [],
      engravings: [
        { id: 'none', label: 'No Engraving', priceAdd: 0 },
        { id: 'initial', label: 'Single Initial', priceAdd: 800 },
      ],
    },
  },
  {
    name: 'Celestial Bangle',
    category: 'Bracelet',
    description: 'A smooth-finished sterling silver bangle with a subtle hammered texture and a gold-plated interior.',
    shortDescription: 'Hammered silver bangle with gold-plated interior',
    basePrice: 28500,
    makingCharge: 3500,
    weight: 22.0,
    isFeatured: false,
    isActive: true,
    tags: ['bracelet', 'silver', 'bangle'],
    specifications: [
      { label: 'Inner Diameter', value: '58mm (standard) / custom' },
      { label: 'Width', value: '8mm' },
      { label: 'Finish', value: 'Hammered + polished' },
    ],
    customizationOptions: {
      materials: [
        { id: 'silver', label: 'Sterling Silver 925', color: '#C0C0C0', priceAdd: 0 },
        { id: 'silver-gold', label: 'Silver with Gold Plating', color: '#D4B06A', priceAdd: 3000 },
      ],
      stones: [],
      sizes: ['Small (54mm)', 'Medium (58mm)', 'Large (62mm)'],
      engravings: [
        { id: 'none', label: 'No Engraving', priceAdd: 0 },
        { id: 'name', label: 'Custom Name', priceAdd: 1500 },
      ],
    },
  },
  {
    name: 'Royal Kundan Choker',
    category: 'Necklace',
    description: 'A traditional Rajasthani kundan choker with hand-set ruby stones, enamel back work, and a five-row pearl drop fringe.',
    shortDescription: 'Traditional kundan choker with ruby and pearl drops',
    basePrice: 125000,
    makingCharge: 20000,
    weight: 68.0,
    isFeatured: true,
    isActive: true,
    tags: ['necklace', 'kundan', 'ruby', 'bridal', 'limited'],
    specifications: [
      { label: 'Length', value: '14 inches (choker fit)' },
      { label: 'Stones', value: 'Natural Ruby + Fresh Water Pearl' },
      { label: 'Back Work', value: 'Meenakari enamel' },
      { label: 'Making Time', value: '21–28 Working Days' },
    ],
    customizationOptions: {
      materials: [
        { id: 'yellow-gold', label: '22k Yellow Gold', color: '#C9A84C', priceAdd: 0 },
        { id: 'gold-plated', label: '18k Gold Plated Silver', color: '#D4B06A', priceAdd: -40000 },
      ],
      stones: [
        { id: 'ruby', label: 'Ruby (natural)', carat: '18ct total', color: '#CC2020', clarity: 'A', priceAdd: 0 },
        { id: 'emerald', label: 'Emerald (natural)', carat: '18ct total', color: '#1A7040', clarity: 'A', priceAdd: 8000 },
      ],
      sizes: [],
      engravings: [],
    },
  },
  {
    name: 'Aria Diamond Drops',
    category: 'Earrings',
    description: 'Delicate drop earrings with a single brilliant-cut diamond suspended from a gold bezel, moving freely for maximum sparkle.',
    shortDescription: 'Floating brilliant diamond drop earrings',
    basePrice: 32000,
    makingCharge: 5000,
    weight: 2.8,
    isFeatured: false,
    isActive: true,
    tags: ['earrings', 'diamond', 'drop'],
    specifications: [
      { label: 'Drop Length', value: '18mm' },
      { label: 'Stone', value: '2 × 0.15ct Diamond, SI1' },
      { label: 'Backing', value: 'Push back with comfort disc' },
    ],
    customizationOptions: {
      materials: [
        { id: 'yellow-gold', label: '18k Yellow Gold', color: '#C9A84C', priceAdd: 0 },
        { id: 'white-gold', label: '18k White Gold', color: '#D4D4D4', priceAdd: 2500 },
        { id: 'rose-gold', label: '18k Rose Gold', color: '#E8A090', priceAdd: 1500 },
      ],
      stones: [
        { id: 'diamond', label: 'Diamond', carat: '2 × 0.15ct', color: '#F0F0FF', clarity: 'SI1', priceAdd: 0 },
        { id: 'sapphire', label: 'Blue Sapphire', carat: '2 × 0.18ct', color: '#1A35A0', clarity: 'AA', priceAdd: -3000 },
      ],
      sizes: [],
      engravings: [],
    },
  },
  {
    name: 'Infinity Band Ring',
    category: 'Ring',
    description: 'A sleek, modern infinity-shaped half-eternity band with channel-set stones running along the outer surface.',
    shortDescription: 'Channel-set infinity half-eternity band',
    basePrice: 22000,
    makingCharge: 4000,
    weight: 3.1,
    isFeatured: false,
    isActive: true,
    tags: ['ring', 'band', 'infinity', 'modern'],
    customizationOptions: {
      materials: [
        { id: 'yellow-gold', label: '18k Yellow Gold', color: '#C9A84C', priceAdd: 0 },
        { id: 'rose-gold', label: '18k Rose Gold', color: '#E8A090', priceAdd: 1500 },
        { id: 'white-gold', label: '18k White Gold', color: '#D4D4D4', priceAdd: 2000 },
      ],
      stones: [
        { id: 'diamond', label: 'Diamond', carat: '0.25ct total', color: '#F0F0FF', clarity: 'VS2', priceAdd: 0 },
        { id: 'sapphire', label: 'Sapphire', carat: '0.28ct total', color: '#1A35A0', clarity: 'A', priceAdd: -2000 },
      ],
      sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5'],
      engravings: [
        { id: 'none', label: 'No Engraving', priceAdd: 0 },
        { id: 'name', label: 'Custom Name', priceAdd: 1500 },
      ],
    },
  },
]

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    logger.info('Connected to MongoDB for seeding...')

    // ── Clear existing data ────────────────────────
    await Promise.all([
      User.deleteMany({}),
      Product.deleteMany({}),
      Order.deleteMany({}),
      Payment.deleteMany({}),
    ])
    logger.info('Cleared existing data')

    // ── Create users ───────────────────────────────
    const adminUser = await User.create({
      name: 'Suresh Shayam',
      email: 'admin@shayamjewellary.com',
      password: 'Admin@12345',
      phone: '+919876543210',
      role: 'admin',
      emailVerified: true,
    })

    const worker1 = await User.create({
      name: 'Ramesh Kumar',
      email: 'ramesh@shayamjewellary.com',
      password: 'Worker@12345',
      phone: '+919876543211',
      role: 'worker',
      emailVerified: true,
    })

    const worker2 = await User.create({
      name: 'Sunita Devi',
      email: 'sunita@shayamjewellary.com',
      password: 'Worker@12345',
      phone: '+919876543212',
      role: 'worker',
      emailVerified: true,
    })

    const customer1 = await User.create({
      name: 'Priya Sharma',
      email: 'priya@example.com',
      password: 'Customer@12345',
      phone: '+919876543213',
      role: 'user',
      emailVerified: true,
    })

    const customer2 = await User.create({
      name: 'Arjun Mehta',
      email: 'arjun@example.com',
      password: 'Customer@12345',
      phone: '+919876543214',
      role: 'user',
      emailVerified: true,
    })

    logger.info(`Created ${5} users (1 admin, 2 workers, 2 customers)`)

    // ── Create products ────────────────────────────
    const products = await Product.insertMany(PRODUCTS)
    logger.info(`Created ${products.length} products`)

    // ── Create sample orders ───────────────────────
    const order1 = await Order.create({
      userId: customer1._id,
      productId: products[0]._id,
      customization: {
        material: { id: 'rose-gold', label: '18k Rose Gold', color: '#E8A090' },
        stone: { id: 'diamond', label: 'Diamond', carat: '0.50ct', clarity: 'VS1' },
        shape: { id: 'round', label: 'Round Solitaire' },
        size: '7',
        engraving: { id: 'name', label: 'Custom Name' },
        engravingText: 'Priya & Arjun',
      },
      deliveryAddress: {
        name: 'Priya Sharma',
        phone: '+919876543213',
        line1: '204, Skyline Apartments',
        line2: 'Bandra West',
        city: 'Mumbai',
        state: 'Maharashtra',
        pincode: '400050',
      },
      basePrice: 48500,
      makingCharge: 8500,
      materialUpgrade: 2000,
      stoneAdjustment: 0,
      engravingCharge: 2000,
      totalPrice: 61000,
      advanceAmount: 30500,
      balanceAmount: 30500,
      advancePaid: true,
      advancePaidAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      advancePaymentId: 'pay_test_seed_001',
      status: 'Manufacturing',
      assignedTo: worker1._id,
      estimatedCompletionDate: new Date(Date.now() + 12 * 24 * 60 * 60 * 1000),
      timeline: [
        { status: 'Order Placed', note: 'Order created.', updatedBy: customer1._id, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) },
        { status: 'Design Confirmed', note: 'Design reviewed and approved.', updatedBy: adminUser._id, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000) },
        { status: 'Manufacturing', note: 'Assigned to Ramesh Kumar. Wax casting started.', updatedBy: adminUser._id, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) },
      ],
    })

    const order2 = await Order.create({
      userId: customer2._id,
      productId: products[1]._id,
      customization: {
        material: { id: 'yellow-gold', label: '18k Yellow Gold', color: '#C9A84C' },
        stone: { id: 'diamond', label: 'Diamond Pavé', carat: '0.36ct total', clarity: 'VS2' },
        shape: { id: 'crescent', label: 'Crescent' },
        size: null,
        engraving: { id: 'none', label: 'No Engraving' },
      },
      deliveryAddress: {
        name: 'Arjun Mehta',
        phone: '+919876543214',
        line1: '12, Green Park Extension',
        city: 'New Delhi',
        state: 'Delhi',
        pincode: '110016',
      },
      basePrice: 82000,
      makingCharge: 10000,
      totalPrice: 92000,
      advanceAmount: 46000,
      balanceAmount: 46000,
      advancePaid: true,
      advancePaidAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      balancePaid: true,
      balancePaidAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      status: 'Delivered',
      timeline: [
        { status: 'Order Placed', note: 'Order created.', updatedBy: customer2._id },
        { status: 'Design Confirmed', note: 'Approved.', updatedBy: adminUser._id },
        { status: 'Manufacturing', note: 'Production started.', updatedBy: adminUser._id },
        { status: 'Quality Check', note: 'Passed all checks.', updatedBy: adminUser._id },
        { status: 'Ready to Ship', note: 'Packaged.', updatedBy: adminUser._id },
        { status: 'Delivered', note: 'Delivered via Blue Dart.', updatedBy: adminUser._id },
      ],
    })

    // Create payment records
    await Payment.insertMany([
      {
        orderId: order1._id,
        userId: customer1._id,
        type: 'advance',
        amount: 30500,
        gateway: 'razorpay',
        gatewayOrderId: 'order_test_seed_001',
        gatewayPaymentId: 'pay_test_seed_001',
        status: 'paid',
        paidAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        orderId: order2._id,
        userId: customer2._id,
        type: 'advance',
        amount: 46000,
        gateway: 'razorpay',
        gatewayOrderId: 'order_test_seed_002',
        gatewayPaymentId: 'pay_test_seed_002',
        status: 'paid',
        paidAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      },
      {
        orderId: order2._id,
        userId: customer2._id,
        type: 'balance',
        amount: 46000,
        gateway: 'razorpay',
        gatewayOrderId: 'order_test_seed_003',
        gatewayPaymentId: 'pay_test_seed_003',
        status: 'paid',
        paidAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      },
    ])

    logger.info('Created 2 sample orders with payments')

    // ── Summary ────────────────────────────────────
    console.log('\n' + '═'.repeat(50))
    console.log('  SEED COMPLETE')
    console.log('═'.repeat(50))
    console.log('\n  LOGIN CREDENTIALS\n')
    console.log('  Admin:    admin@shayamjewellary.com  / Admin@12345')
    console.log('  Worker:   ramesh@shayamjewellary.com / Worker@12345')
    console.log('  Customer: priya@example.com          / Customer@12345')
    console.log('\n' + '═'.repeat(50) + '\n')

    process.exit(0)
  } catch (err) {
    logger.error('Seed failed:', err)
    process.exit(1)
  }
}

seed()
