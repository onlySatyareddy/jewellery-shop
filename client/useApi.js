import { useState, useEffect, useRef, useCallback } from 'react'
import { productAPI, orderAPI, userAPI } from './api'

// ════════════════════════════════════════════════════
// useProducts — fetch + filter product list
// ════════════════════════════════════════════════════
export function useProducts(initialParams = {}) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)

  const fetchProducts = useCallback(async (params = {}) => {
    setLoading(true)
    setError(null)
    try {
      const data = await productAPI.list({ ...initialParams, ...params, page })
      setProducts(data.data.products)
      setTotal(data.total)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [page]) // eslint-disable-line

  useEffect(() => {
    fetchProducts()
  }, [page])

  return { products, loading, error, total, page, setPage, refetch: fetchProducts }
}

// ════════════════════════════════════════════════════
// useProduct — single product detail
// ════════════════════════════════════════════════════
export function useProduct(id) {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!id) return
    setLoading(true)
    productAPI.get(id)
      .then((data) => setProduct(data.data.product))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  return { product, loading, error }
}

// ════════════════════════════════════════════════════
// useOrder — single order with polling fallback
// ════════════════════════════════════════════════════
export function useOrder(id, { poll = false, pollInterval = 30000 } = {}) {
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const intervalRef = useRef(null)

  const fetchOrder = useCallback(async () => {
    if (!id) return
    try {
      const data = await orderAPI.get(id)
      setOrder(data.data.order)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchOrder()
    if (poll) {
      intervalRef.current = setInterval(fetchOrder, pollInterval)
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [fetchOrder, poll, pollInterval])

  return { order, loading, error, refetch: fetchOrder }
}

// ════════════════════════════════════════════════════
// useMyOrders — user's order history
// ════════════════════════════════════════════════════
export function useMyOrders(params = {}) {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    orderAPI.myOrders(params)
      .then((data) => setOrders(data.data.orders))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, []) // eslint-disable-line

  return { orders, loading, error }
}

// ════════════════════════════════════════════════════
// useUserDashboard
// ════════════════════════════════════════════════════
export function useUserDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    userAPI.dashboard()
      .then((res) => setData(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  return { data, loading }
}

// ════════════════════════════════════════════════════
// useDebounce — debounce any value
// ════════════════════════════════════════════════════
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

// ════════════════════════════════════════════════════
// useIntersection — IntersectionObserver wrapper
// ════════════════════════════════════════════════════
export function useIntersection(options = {}) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          // Once visible, no need to keep observing
          if (ref.current) observer.unobserve(ref.current)
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px', ...options }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, []) // eslint-disable-line

  return { ref, isVisible }
}

// ════════════════════════════════════════════════════
// useScrollProgress — page scroll percentage
// ════════════════════════════════════════════════════
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement
      const pct = (scrollTop / (scrollHeight - clientHeight)) * 100
      setProgress(Math.min(100, Math.max(0, pct)))
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return progress
}

// ════════════════════════════════════════════════════
// useLocalStorage — typed localStorage hook
// ════════════════════════════════════════════════════
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : initialValue
    } catch {
      return initialValue
    }
  })

  const set = useCallback(
    (newValue) => {
      try {
        const val = newValue instanceof Function ? newValue(value) : newValue
        setValue(val)
        localStorage.setItem(key, JSON.stringify(val))
      } catch (err) {
        console.error('useLocalStorage error:', err)
      }
    },
    [key, value]
  )

  const remove = useCallback(() => {
    localStorage.removeItem(key)
    setValue(initialValue)
  }, [key, initialValue])

  return [value, set, remove]
}

// ════════════════════════════════════════════════════
// useMediaQuery — responsive breakpoint detection
// ════════════════════════════════════════════════════
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const handler = (e) => setMatches(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])

  return matches
}

// ════════════════════════════════════════════════════
// usePriceCalculator — jewellery price computation
// ════════════════════════════════════════════════════
export function usePriceCalculator({ basePrice, makingCharge, materialAdd = 0, stoneAdd = 0, engravingAdd = 0 }) {
  const totalPrice = basePrice + makingCharge + materialAdd + stoneAdd + engravingAdd
  const advanceAmount = Math.round(totalPrice * 0.5)
  const balanceAmount = totalPrice - advanceAmount

  const gstAmount = Math.round(totalPrice * 0.03) // 3% GST on jewellery
  const totalWithGst = totalPrice + gstAmount

  return {
    totalPrice,
    advanceAmount,
    balanceAmount,
    gstAmount,
    totalWithGst,
    breakdown: {
      base: basePrice,
      making: makingCharge,
      material: materialAdd,
      stone: stoneAdd,
      engraving: engravingAdd,
    },
  }
}

// ════════════════════════════════════════════════════
// useGoldRate — fetch live gold rate (mock)
// ════════════════════════════════════════════════════
export function useGoldRate() {
  const [rate, setRate] = useState({ per10g: 62450, per1g: 6245, change: '+0.8%', up: true })
  const [loading, setLoading] = useState(false)

  // In production: fetch from MCX API or goldapi.io
  useEffect(() => {
    // Simulate live rate update every 5 minutes
    const interval = setInterval(() => {
      const variation = (Math.random() - 0.5) * 200
      setRate((prev) => ({
        per10g: Math.round(prev.per10g + variation),
        per1g: Math.round((prev.per10g + variation) / 10),
        change: `${variation >= 0 ? '+' : ''}${(variation / prev.per10g * 100).toFixed(2)}%`,
        up: variation >= 0,
      }))
    }, 5 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  return { rate, loading }
}
