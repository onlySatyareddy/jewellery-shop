// ════════════════════════════════════════════════════
// CONSTANTS
// ════════════════════════════════════════════════════

// Order statuses
export const ORDER_STATUSES = [
  { value: 'Order Placed', label: 'Order Placed', color: 'bg-blue-500' },
  { value: 'Design Confirmed', label: 'Design Confirmed', color: 'bg-purple-500' },
  { value: 'Manufacturing', label: 'Manufacturing', color: 'bg-yellow-500' },
  { value: 'Quality Check', label: 'Quality Check', color: 'bg-orange-500' },
  { value: 'Ready to Ship', label: 'Ready to Ship', color: 'bg-pink-500' },
  { value: 'Delivered', label: 'Delivered', color: 'bg-green-500' },
  { value: 'Cancelled', label: 'Cancelled', color: 'bg-red-500' },
]

// Product categories
export const CATEGORIES = [
  { value: 'Ring', label: 'Rings', icon: 'Circle' },
  { value: 'Necklace', label: 'Necklaces', icon: 'Link' },
  { value: 'Bracelet', label: 'Bracelets', icon: 'CircleDot' },
  { value: 'Earrings', label: 'Earrings', icon: 'Zap' },
  { value: 'Anklet', label: 'Anklets', icon: 'Footprints' },
  { value: 'Set', label: 'Jewellery Sets', icon: 'Layers' },
  { value: 'Pendant', label: 'Pendants', icon: 'Gem' },
]

// Materials
export const MATERIALS = [
  { id: '18k-yellow', label: '18K Yellow Gold', color: '#C9A84C', purity: '75%', priceAdd: 0 },
  { id: '22k-yellow', label: '22K Yellow Gold', color: '#D4AF37', purity: '91.6%', priceAdd: 15000 },
  { id: '18k-rose', label: '18K Rose Gold', color: '#B76E79', purity: '75%', priceAdd: 5000 },
  { id: '18k-white', label: '18K White Gold', color: '#E8E8E8', purity: '75%', priceAdd: 8000 },
  { id: 'platinum', label: 'Platinum', color: '#E5E4E2', purity: '95%', priceAdd: 25000 },
]

// Stones
export const STONES = [
  { id: 'none', label: 'No Stone', carat: '0', clarity: '-', priceAdd: 0 },
  { id: 'diamond-vs', label: 'Diamond VS', carat: '0.5', clarity: 'VS1', priceAdd: 50000 },
  { id: 'diamond-si', label: 'Diamond SI', carat: '0.5', clarity: 'SI1', priceAdd: 35000 },
  { id: 'ruby', label: 'Ruby (Manik)', carat: '1.0', clarity: 'AAA', priceAdd: 25000 },
  { id: 'emerald', label: 'Emerald (Panna)', carat: '1.0', clarity: 'AAA', priceAdd: 20000 },
  { id: 'sapphire', label: 'Blue Sapphire (Neelam)', carat: '1.0', clarity: 'AAA', priceAdd: 22000 },
  { id: 'pearl', label: 'Pearl (Moti)', carat: '5.0', clarity: 'AAA', priceAdd: 15000 },
  { id: 'coral', label: 'Red Coral (Moonga)', carat: '5.0', clarity: 'AAA', priceAdd: 8000 },
]

// Ring sizes (Indian standard)
export const RING_SIZES = [
  '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16',
]

// Production stages
export const PRODUCTION_STAGES = [
  { value: 'Wax Casting', label: 'Wax Casting', order: 1 },
  { value: 'Metal Casting', label: 'Metal Casting', order: 2 },
  { value: 'Filing & Finishing', label: 'Filing & Finishing', order: 3 },
  { value: 'Stone Setting', label: 'Stone Setting', order: 4 },
  { value: 'Polishing', label: 'Polishing', order: 5 },
  { value: 'Quality Check', label: 'Quality Check', order: 6 },
  { value: 'Packaging', label: 'Packaging', order: 7 },
]

// Priority levels
export const PRIORITIES = [
  { value: 'Low', label: 'Low', color: 'bg-gray-400' },
  { value: 'Normal', label: 'Normal', color: 'bg-blue-400' },
  { value: 'High', label: 'High', color: 'bg-orange-400' },
  { value: 'Urgent', label: 'Urgent', color: 'bg-red-400' },
]

// Payment types
export const PAYMENT_TYPES = [
  { value: 'advance', label: 'Advance (50%)', percentage: 50 },
  { value: 'balance', label: 'Balance (50%)', percentage: 50 },
]

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    ME: '/auth/me',
    REFRESH: '/auth/refresh',
  },
  PRODUCTS: {
    LIST: '/products',
    GET: (id) => `/products/${id}`,
    CREATE: '/products',
    UPDATE: (id) => `/products/${id}`,
    DELETE: (id) => `/products/${id}`,
  },
  ORDERS: {
    CREATE: '/orders/create',
    MY: '/orders/my',
    GET: (id) => `/orders/${id}`,
    STATUS: (id) => `/orders/${id}/status`,
    CANCEL: (id) => `/orders/${id}/cancel`,
  },
  PAYMENTS: {
    CREATE_ORDER: '/payments/create-order',
    VERIFY: '/payments/verify',
  },
}

// App routes
export const ROUTES = {
  HOME: '/',
  COLLECTION: '/collection',
  PRODUCT: (id) => `/product/${id}`,
  STUDIO: (id) => `/studio/${id}`,
  STUDIO_NEW: '/studio/new',
  CART: '/cart',
  TRACK: (id) => `/track/${id}`,
  LOGIN: '/login',
  ADMIN: '/admin',
  WORKSHOP: '/workshop',
}

// Local storage keys
export const STORAGE_KEYS = {
  AUTH: 'shayam-auth',
  CART: 'shayam-cart',
  THEME: 'shayam-theme',
}
