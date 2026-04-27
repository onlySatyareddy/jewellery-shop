// ════════════════════════════════════════════════════
// FORMATTER UTILITIES
// ════════════════════════════════════════════════════

/**
 * Format price in Indian Rupees
 */
export const formatPrice = (price, options = {}) => {
  const { showSymbol = true, decimals = 0 } = options
  
  if (price === null || price === undefined) return '—'
  
  const formatted = Number(price).toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
  
  return showSymbol ? `₹${formatted}` : formatted
}

/**
 * Format date to readable string
 */
export const formatDate = (date, options = {}) => {
  const { 
    format = 'medium', // short, medium, long, full
    includeTime = false 
  } = options
  
  if (!date) return '—'
  
  const d = new Date(date)
  
  const formats = {
    short: { dateStyle: 'short' },
    medium: { dateStyle: 'medium' },
    long: { dateStyle: 'long' },
    full: { dateStyle: 'full' },
  }
  
  const opts = {
    ...formats[format],
    ...(includeTime && { timeStyle: 'short' }),
  }
  
  return d.toLocaleDateString('en-IN', opts)
}

/**
 * Format relative time (e.g., "2 hours ago")
 */
export const formatRelativeTime = (date) => {
  if (!date) return '—'
  
  const d = new Date(date)
  const now = new Date()
  const diff = now - d
  
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  
  if (days > 30) return formatDate(date, { format: 'medium' })
  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
  return 'Just now'
}

/**
 * Format weight (grams)
 */
export const formatWeight = (weight, unit = 'g') => {
  if (!weight) return '—'
  return `${weight}${unit}`
}

/**
 * Format order number
 */
export const formatOrderNumber = (number) => {
  if (!number) return '—'
  return number.toUpperCase()
}

/**
 * Format phone number (Indian)
 */
export const formatPhone = (phone) => {
  if (!phone) return '—'
  if (phone.length === 10) {
    return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`
  }
  return phone
}

/**
 * Truncate text
 */
export const truncateText = (text, maxLength = 100, suffix = '...') => {
  if (!text || text.length <= maxLength) return text
  return text.slice(0, maxLength).trim() + suffix
}

/**
 * Capitalize first letter
 */
export const capitalize = (str) => {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

/**
 * Format category name
 */
export const formatCategory = (category) => {
  if (!category) return ''
  return category.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
}
