const { Product } = require('../models')
const { cacheGet, cacheSet, cacheDelete, cacheClearPattern } = require('../config/redis')

// ════════════════════════════════════════════════════
// PRODUCT CONTROLLERS
// ════════════════════════════════════════════════════

/**
 * Get all products with filtering
 */
exports.getProducts = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      category,
      featured,
      search,
      minPrice,
      maxPrice,
      sortBy = 'createdAt',
    } = req.query

    // Build cache key
    const cacheKey = `products:${JSON.stringify(req.query)}`

    // Check cache
    const cached = await cacheGet(cacheKey)
    if (cached) {
      return res.json({
        status: 'success',
        fromCache: true,
        ...cached,
      })
    }

    // Build query
    const query = { isActive: true }

    if (category) query.category = category
    if (featured) query.isFeatured = featured === 'true'
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } },
      ]
    }
    if (minPrice || maxPrice) {
      query.basePrice = {}
      if (minPrice) query.basePrice.$gte = Number(minPrice)
      if (maxPrice) query.basePrice.$lte = Number(maxPrice)
    }

    // Build sort
    let sort = {}
    switch (sortBy) {
      case 'price-asc':
        sort = { basePrice: 1 }
        break
      case 'price-desc':
        sort = { basePrice: -1 }
        break
      case 'popularity':
        sort = { orderCount: -1 }
        break
      default:
        sort = { createdAt: -1 }
    }

    // Execute query
    const skip = (Number(page) - 1) * Number(limit)

    const [products, total] = await Promise.all([
      Product.find(query)
        .sort(sort)
        .skip(skip)
        .limit(Number(limit))
        .lean(),
      Product.countDocuments(query),
    ])

    const result = {
      data: { products },
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)),
    }

    // Cache for 5 minutes
    await cacheSet(cacheKey, result, 300)

    res.json({
      status: 'success',
      ...result,
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get single product
 */
exports.getProduct = async (req, res, next) => {
  try {
    const { id } = req.params

    // Check cache
    const cacheKey = `product:${id}`
    const cached = await cacheGet(cacheKey)
    if (cached) {
      return res.json({
        status: 'success',
        fromCache: true,
        data: { product: cached },
      })
    }

    const product = await Product.findById(id).lean()

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found',
      })
    }

    // Increment view count (async, don't wait)
    Product.findByIdAndUpdate(id, { $inc: { viewCount: 1 } }).exec()

    // Cache for 10 minutes
    await cacheSet(cacheKey, product, 600)

    res.json({
      status: 'success',
      data: { product },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Create product (admin only)
 */
exports.createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body)

    // Clear products cache
    await cacheClearPattern('products:*')

    res.status(201).json({
      status: 'success',
      data: { product },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Update product (admin only)
 */
exports.updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found',
      })
    }

    // Clear caches
    await cacheDelete(`product:${req.params.id}`)
    await cacheClearPattern('products:*')

    res.json({
      status: 'success',
      data: { product },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Delete product (admin only)
 */
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Product not found',
      })
    }

    // Clear caches
    await cacheDelete(`product:${req.params.id}`)
    await cacheClearPattern('products:*')

    res.json({
      status: 'success',
      message: 'Product deleted',
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get featured products
 */
exports.getFeatured = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 8

    const cacheKey = `products:featured:${limit}`
    const cached = await cacheGet(cacheKey)
    if (cached) {
      return res.json({
        status: 'success',
        fromCache: true,
        data: { products: cached },
      })
    }

    const products = await Product.find({ isFeatured: true, isActive: true })
      .limit(limit)
      .lean()

    await cacheSet(cacheKey, products, 300)

    res.json({
      status: 'success',
      data: { products },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Search products
 */
exports.searchProducts = async (req, res, next) => {
  try {
    const { q } = req.query

    if (!q) {
      return res.status(400).json({
        status: 'error',
        message: 'Search query is required',
      })
    }

    const products = await Product.find({
      isActive: true,
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { tags: { $in: [new RegExp(q, 'i')] } },
      ],
    })
      .limit(20)
      .lean()

    res.json({
      status: 'success',
      data: { products },
    })
  } catch (err) {
    next(err)
  }
}
