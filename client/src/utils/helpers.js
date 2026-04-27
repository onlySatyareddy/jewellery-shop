// ════════════════════════════════════════════════════
// HELPER UTILITIES
// ════════════════════════════════════════════════════

/**
 * Generate unique ID
 */
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Deep clone object
 */
export const deepClone = (obj) => {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime())
  if (Array.isArray(obj)) return obj.map(deepClone)
  if (typeof obj === 'object') {
    const cloned = {}
    Object.keys(obj).forEach((key) => {
      cloned[key] = deepClone(obj[key])
    })
    return cloned
  }
  return obj
}

/**
 * Debounce function
 */
export const debounce = (func, wait) => {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

/**
 * Throttle function
 */
export const throttle = (func, limit) => {
  let inThrottle
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

/**
 * Check if object is empty
 */
export const isEmpty = (obj) => {
  if (obj === null || obj === undefined) return true
  if (Array.isArray(obj)) return obj.length === 0
  if (typeof obj === 'object') return Object.keys(obj).length === 0
  return !obj
}

/**
 * Get nested object value safely
 */
export const get = (obj, path, defaultValue = undefined) => {
  const keys = path.split('.')
  let result = obj
  for (const key of keys) {
    result = result?.[key]
    if (result === undefined) return defaultValue
  }
  return result
}

/**
 * Set nested object value
 */
export const set = (obj, path, value) => {
  const keys = path.split('.')
  let current = obj
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i]
    if (!(key in current)) {
      current[key] = {}
    }
    current = current[key]
  }
  current[keys[keys.length - 1]] = value
  return obj
}

/**
 * Remove duplicates from array
 */
export const unique = (arr, key) => {
  if (key) {
    const seen = new Set()
    return arr.filter((item) => {
      const val = item[key]
      if (seen.has(val)) return false
      seen.add(val)
      return true
    })
  }
  return [...new Set(arr)]
}

/**
 * Group array by key
 */
export const groupBy = (arr, key) => {
  return arr.reduce((result, item) => {
    const group = item[key]
    result[group] = result[group] || []
    result[group].push(item)
    return result
  }, {})
}

/**
 * Sort array by key
 */
export const sortBy = (arr, key, direction = 'asc') => {
  return [...arr].sort((a, b) => {
    const aVal = a[key]
    const bVal = b[key]
    if (aVal < bVal) return direction === 'asc' ? -1 : 1
    if (aVal > bVal) return direction === 'asc' ? 1 : -1
    return 0
  })
}

/**
 * Calculate reading time
 */
export const readingTime = (text, wordsPerMinute = 200) => {
  const words = text.trim().split(/\s+/).length
  return Math.ceil(words / wordsPerMinute)
}

/**
 * Scroll to element smoothly
 */
export const scrollToElement = (elementId, offset = 0) => {
  const element = document.getElementById(elementId)
  if (element) {
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}

/**
 * Copy to clipboard
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.style.position = 'fixed'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    try {
      document.execCommand('copy')
      return true
    } catch {
      return false
    } finally {
      document.body.removeChild(textarea)
    }
  }
}

/**
 * Download file from URL
 */
export const downloadFile = (url, filename) => {
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.target = '_blank'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Parse query params from URL
 */
export const parseQueryParams = (search = window.location.search) => {
  const params = new URLSearchParams(search)
  const result = {}
  for (const [key, value] of params) {
    result[key] = value
  }
  return result
}

/**
 * Build query string from object
 */
export const buildQueryString = (params) => {
  const searchParams = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, value)
    }
  })
  return searchParams.toString()
}

/**
 * Calculate jewellery price
 */
export const calculateJewelleryPrice = ({
  goldRatePerGram,
  weight,
  purity = 0.916, // 22K default
  makingChargePercent = 15,
  wastagePercent = 3,
  stonePrice = 0,
}) => {
  // Gold cost
  const goldCost = goldRatePerGram * weight * purity
  
  // Wastage
  const wastage = goldCost * (wastagePercent / 100)
  
  // Making charges
  const makingCharges = (goldCost + wastage) * (makingChargePercent / 100)
  
  // Total before stone
  const subtotal = goldCost + wastage + makingCharges
  
  // Add stone price
  const total = subtotal + stonePrice
  
  return {
    goldCost: Math.round(goldCost),
    wastage: Math.round(wastage),
    makingCharges: Math.round(makingCharges),
    subtotal: Math.round(subtotal),
    stonePrice,
    total: Math.round(total),
  }
}
