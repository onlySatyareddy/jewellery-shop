import { useCallback } from 'react'
import { useCartStore } from '../context/cartStore'
import toast from 'react-hot-toast'

// ════════════════════════════════════════════════════
// CART HOOK
// ════════════════════════════════════════════════════

export const useCart = () => {
  const cartStore = useCartStore()
  const { items, addItem, removeItem, updateQty, clearCart, getTotals } = cartStore

  /**
   * Add product to cart
   */
  const addToCart = useCallback((product, options = {}) => {
    const {
      material = null,
      stone = null,
      size = null,
      engraving = null,
      engravingText = '',
      price = product.basePrice + product.makingCharge,
    } = options

    const cartItem = {
      productId: product._id,
      name: product.name,
      thumbnail: product.thumbnail,
      material,
      stone,
      size,
      engraving,
      engravingText,
      price,
      advance: Math.round(price * 0.5),
    }

    addItem(cartItem)
    toast.success('Added to cart')
  }, [addItem])

  /**
   * Remove item from cart
   */
  const removeFromCart = useCallback((cartId) => {
    removeItem(cartId)
    toast.success('Removed from cart')
  }, [removeItem])

  /**
   * Update item quantity
   */
  const updateQuantity = useCallback((cartId, qty) => {
    updateQty(cartId, qty)
  }, [updateQty])

  /**
   * Clear entire cart
   */
  const emptyCart = useCallback(() => {
    clearCart()
    toast.success('Cart cleared')
  }, [clearCart])

  /**
   * Get cart summary
   */
  const cartSummary = getTotals()

  /**
   * Check if cart is empty
   */
  const isEmpty = items.length === 0

  /**
   * Get item count
   */
  const itemCount = items.length

  return {
    // State
    items,
    isEmpty,
    itemCount,
    
    // Computed
    ...cartSummary,
    
    // Actions
    addToCart,
    removeFromCart,
    updateQuantity,
    emptyCart,
  }
}
