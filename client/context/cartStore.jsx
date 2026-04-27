import { createContext, useContext, useState, useCallback } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ════════════════════════════════════════════════════
// AUTH STORE (Zustand)
// ════════════════════════════════════════════════════
export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      refreshToken: null,
      isAuthenticated: false,

      login: (user, token, refreshToken) => {
        set({ user, token, refreshToken, isAuthenticated: true })
      },

      logout: () => {
        set({ user: null, token: null, refreshToken: null, isAuthenticated: false })
      },

      updateUser: (updates) => {
        set({ user: { ...get().user, ...updates } })
      },
    }),
    {
      name: 'shayam-auth',
    }
  )
)

// ════════════════════════════════════════════════════
// CART STORE (Zustand)
// ════════════════════════════════════════════════════
export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const cartId = `${item.productId}-${item.material}-${item.stone}-${item.size || 'none'}-${Date.now()}`
        set((state) => ({
          items: [...state.items, { ...item, cartId, qty: 1 }],
        }))
      },

      removeItem: (cartId) => {
        set((state) => ({
          items: state.items.filter((i) => i.cartId !== cartId),
        }))
      },

      updateQty: (cartId, qty) => {
        if (qty < 1) {
          get().removeItem(cartId)
          return
        }
        set((state) => ({
          items: state.items.map((i) => (i.cartId === cartId ? { ...i, qty } : i)),
        }))
      },

      clearCart: () => set({ items: [] }),

      getTotals: () => {
        const items = get().items
        const subtotal = items.reduce((s, i) => s + i.price * (i.qty || 1), 0)
        const advanceTotal = items.reduce((s, i) => s + i.advance * (i.qty || 1), 0)
        const balanceTotal = subtotal - advanceTotal
        return { subtotal, advanceTotal, balanceTotal, count: items.length }
      },
    }),
    {
      name: 'shayam-cart',
    }
  )
)

// ════════════════════════════════════════════════════
// CART CONTEXT (React Context for Provider)
// ════════════════════════════════════════════════════
const CartContext = createContext(null)

export const CartStoreProvider = ({ children }) => {
  const [isHydrated, setIsHydrated] = useState(false)

  // Handle hydration mismatch
  useState(() => {
    setIsHydrated(true)
  })

  if (!isHydrated) {
    return <>{children}</>
  }

  return (
    <CartContext.Provider value={{}}>
      {children}
    </CartContext.Provider>
  )
}

export const useCartContext = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCartContext must be used within CartStoreProvider')
  }
  return context
}
