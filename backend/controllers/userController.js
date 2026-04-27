const { User, Order } = require('../models')

// ════════════════════════════════════════════════════
// USER CONTROLLERS
// ════════════════════════════════════════════════════

/**
 * Get user dashboard
 */
exports.getDashboard = async (req, res, next) => {
  try {
    const userId = req.userId

    const [user, orders, orderStats] = await Promise.all([
      User.findById(userId).select('-password'),
      Order.find({ userId })
        .populate('productId', 'name thumbnail')
        .sort({ createdAt: -1 })
        .limit(5),
      Order.aggregate([
        { $match: { userId: require('mongoose').Types.ObjectId(userId) } },
        {
          $group: {
            _id: null,
            totalOrders: { $sum: 1 },
            totalSpent: { $sum: '$totalPrice' },
          },
        },
      ]),
    ])

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      })
    }

    res.json({
      status: 'success',
      data: {
        user,
        recentOrders: orders,
        stats: {
          totalOrders: orderStats[0]?.totalOrders || 0,
          totalSpent: orderStats[0]?.totalSpent || 0,
        },
      },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Update profile
 */
exports.updateProfile = async (req, res, next) => {
  try {
    const allowedUpdates = ['name', 'phone', 'avatar']
    const updates = {}

    allowedUpdates.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field]
      }
    })

    const user = await User.findByIdAndUpdate(
      req.userId,
      updates,
      { new: true, runValidators: true }
    ).select('-password')

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      })
    }

    res.json({
      status: 'success',
      data: { user },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Add address
 */
exports.addAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      })
    }

    // If this is the first address or marked as default, unset other defaults
    if (req.body.isDefault) {
      user.addresses.forEach((addr) => {
        addr.isDefault = false
      })
    }

    user.addresses.push(req.body)
    await user.save()

    res.json({
      status: 'success',
      data: { addresses: user.addresses },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Delete address
 */
exports.deleteAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      })
    }

    user.addresses = user.addresses.filter(
      (addr) => addr._id.toString() !== req.params.id
    )
    await user.save()

    res.json({
      status: 'success',
      data: { addresses: user.addresses },
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Toggle wishlist
 */
exports.toggleWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      })
    }

    const productId = req.params.productId
    const index = user.wishlist.indexOf(productId)

    if (index === -1) {
      user.wishlist.push(productId)
    } else {
      user.wishlist.splice(index, 1)
    }

    await user.save()

    res.json({
      status: 'success',
      data: { wishlist: user.wishlist },
      action: index === -1 ? 'added' : 'removed',
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Get wishlist with populated products
 */
exports.getWishlist = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId)
      .populate('wishlist', 'name thumbnail basePrice category')

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found',
      })
    }

    res.json({
      status: 'success',
      data: { wishlist: user.wishlist },
    })
  } catch (err) {
    next(err)
  }
}
