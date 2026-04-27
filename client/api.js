import axios from 'axios'

// ── Base instance ─────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

// ── Request interceptor: attach JWT ───────────────────
api.interceptors.request.use(
  (config) => {
    const auth = JSON.parse(localStorage.getItem('shayam-auth') || '{}')
    const token = auth?.state?.token
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// ── Response interceptor: handle 401 globally ─────────
api.interceptors.response.use(
  (response) => response.data,
  async (error) => {
    const original = error.config

    // Auto-refresh on 401 (token expired)
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true
      try {
        const auth = JSON.parse(localStorage.getItem('shayam-auth') || '{}')
        const refreshToken = auth?.state?.refreshToken
        if (refreshToken) {
          const { data } = await axios.post(
            `${import.meta.env.VITE_API_URL}/auth/refresh`,
            { refreshToken }
          )
          // Update stored token
          const stored = JSON.parse(localStorage.getItem('shayam-auth') || '{}')
          stored.state.token = data.token
          localStorage.setItem('shayam-auth', JSON.stringify(stored))

          original.headers.Authorization = `Bearer ${data.token}`
          return api(original)
        }
      } catch {
        // Refresh failed — clear auth and redirect
        localStorage.removeItem('shayam-auth')
        window.location.href = '/login'
      }
    }

    const message = error.response?.data?.message || error.message || 'Something went wrong'
    return Promise.reject(new Error(message))
  }
)

// ════════════════════════════════════════════════════
// AUTH
// ════════════════════════════════════════════════════
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
  updatePassword: (data) => api.put('/auth/update-password', data),
}

// ════════════════════════════════════════════════════
// PRODUCTS
// ════════════════════════════════════════════════════
export const productAPI = {
  list: (params) => api.get('/products', { params }),
  get: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  delete: (id) => api.delete(`/products/${id}`),
  featured: () => api.get('/products', { params: { featured: true, limit: 8 } }),
  search: (query) => api.get('/products', { params: { search: query } }),
}

// ════════════════════════════════════════════════════
// ORDERS
// ════════════════════════════════════════════════════
export const orderAPI = {
  create: (data) => api.post('/orders/create', data),
  myOrders: (params) => api.get('/orders/my', { params }),
  get: (id) => api.get(`/orders/${id}`),
  updateStatus: (id, data) => api.put(`/orders/${id}/status`, data),
  cancel: (id, reason) => api.post(`/orders/${id}/cancel`, { reason }),
}

// ════════════════════════════════════════════════════
// PAYMENTS
// ════════════════════════════════════════════════════
export const paymentAPI = {
  createOrder: (data) => api.post('/payments/create-order', data),
  verify: (data) => api.post('/payments/verify', data),
}

// ── Razorpay checkout helper ──────────────────────────
export const openRazorpay = ({ razorpayOrderId, amount, currency, key, paymentId, onSuccess, onError }) => {
  return new Promise((resolve, reject) => {
    if (!window.Razorpay) {
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => initRazorpay()
      script.onerror = () => reject(new Error('Failed to load Razorpay SDK'))
      document.body.appendChild(script)
    } else {
      initRazorpay()
    }

    function initRazorpay() {
      const rzp = new window.Razorpay({
        key,
        amount,
        currency,
        order_id: razorpayOrderId,
        name: 'Shayam Jewellary',
        description: 'Handcrafted Jewellery',
        image: '/logo.png',
        theme: { color: '#C9A84C' },
        handler: async (response) => {
          try {
            const result = await paymentAPI.verify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              paymentId,
            })
            onSuccess?.(result)
            resolve(result)
          } catch (err) {
            onError?.(err)
            reject(err)
          }
        },
        modal: {
          ondismiss: () => reject(new Error('Payment cancelled by user')),
        },
        prefill: {
          name: '',
          email: '',
          contact: '',
        },
      })
      rzp.open()
    }
  })
}

// ════════════════════════════════════════════════════
// USERS
// ════════════════════════════════════════════════════
export const userAPI = {
  dashboard: () => api.get('/users/dashboard'),
  updateProfile: (data) => api.put('/users/profile', data),
  addAddress: (data) => api.post('/users/addresses', data),
  deleteAddress: (id) => api.delete(`/users/addresses/${id}`),
  toggleWishlist: (productId) => api.post(`/users/wishlist/${productId}`),
}

// ════════════════════════════════════════════════════
// ADMIN
// ════════════════════════════════════════════════════
export const adminAPI = {
  dashboard: () => api.get('/admin/dashboard'),
  orders: (params) => api.get('/admin/orders', { params }),
  assignOrder: (id, data) => api.put(`/admin/orders/${id}/assign`, data),
  analytics: (params) => api.get('/admin/analytics', { params }),
  workers: () => api.get('/admin/workers'),
  tasks: (params) => api.get('/admin/tasks', { params }),
  customers: (params) => api.get('/admin/customers', { params }),
  toggleCustomer: (id) => api.put(`/admin/customers/${id}/toggle`),
}

// ════════════════════════════════════════════════════
// UPLOAD
// ════════════════════════════════════════════════════
export const uploadAPI = {
  model: (file) => {
    const form = new FormData()
    form.append('model', file)
    return api.post('/upload/model', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (e) => {
        const pct = Math.round((e.loaded * 100) / e.total)
        return pct
      },
    })
  },
  images: (files) => {
    const form = new FormData()
    files.forEach((f) => form.append('images', f))
    return api.post('/upload/images', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  },
}

export default api
