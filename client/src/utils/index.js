// ════════════════════════════════════════════════════
// UTILITIES INDEX
// ════════════════════════════════════════════════════

// Formatters
export {
  formatPrice,
  formatDate,
  formatRelativeTime,
  formatWeight,
  formatOrderNumber,
  formatPhone,
  truncateText,
  capitalize,
  formatCategory,
} from './formatters'

// Constants
export {
  ORDER_STATUSES,
  CATEGORIES,
  MATERIALS,
  STONES,
  RING_SIZES,
  PRODUCTION_STAGES,
  PRIORITIES,
  PAYMENT_TYPES,
  API_ENDPOINTS,
  ROUTES,
  STORAGE_KEYS,
} from './constants'

// Helpers
export {
  generateId,
  deepClone,
  debounce,
  throttle,
  isEmpty,
  get,
  set,
  unique,
  groupBy,
  sortBy,
  readingTime,
  scrollToElement,
  copyToClipboard,
  downloadFile,
  parseQueryParams,
  buildQueryString,
  calculateJewelleryPrice,
} from './helpers'
