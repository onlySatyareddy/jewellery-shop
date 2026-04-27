// ════════════════════════════════════════════════════
// REQUEST VALIDATION MIDDLEWARE
// ════════════════════════════════════════════════════

/**
 * Validate request body against schema
 */
const validateBody = (schema) => {
  return (req, res, next) => {
    const errors = []

    for (const [field, rules] of Object.entries(schema)) {
      const value = req.body[field]

      // Required check
      if (rules.required && (value === undefined || value === null || value === '')) {
        errors.push({ field, message: `${field} is required` })
        continue
      }

      // Skip further checks if value is not required and not present
      if (!value && !rules.required) {
        continue
      }

      // Type check
      if (rules.type) {
        const actualType = Array.isArray(value) ? 'array' : typeof value
        if (actualType !== rules.type) {
          errors.push({ field, message: `${field} must be of type ${rules.type}` })
        }
      }

      // Min length
      if (rules.minLength && String(value).length < rules.minLength) {
        errors.push({ field, message: `${field} must be at least ${rules.minLength} characters` })
      }

      // Max length
      if (rules.maxLength && String(value).length > rules.maxLength) {
        errors.push({ field, message: `${field} must be at most ${rules.maxLength} characters` })
      }

      // Min value
      if (rules.min !== undefined && Number(value) < rules.min) {
        errors.push({ field, message: `${field} must be at least ${rules.min}` })
      }

      // Max value
      if (rules.max !== undefined && Number(value) > rules.max) {
        errors.push({ field, message: `${field} must be at most ${rules.max}` })
      }

      // Pattern/Regex
      if (rules.pattern && !rules.pattern.test(value)) {
        errors.push({ field, message: rules.patternMessage || `${field} format is invalid` })
      }

      // Enum
      if (rules.enum && !rules.enum.includes(value)) {
        errors.push({ field, message: `${field} must be one of: ${rules.enum.join(', ')}` })
      }
    }

    if (errors.length > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors,
      })
    }

    next()
  }
}

/**
 * Sanitize request body - remove unwanted fields
 */
const sanitizeBody = (allowedFields) => {
  return (req, res, next) => {
    if (req.body && typeof req.body === 'object') {
      const sanitized = {}
      allowedFields.forEach((field) => {
        if (req.body[field] !== undefined) {
          sanitized[field] = req.body[field]
        }
      })
      req.body = sanitized
    }
    next()
  }
}

// ════════════════════════════════════════════════════
// COMMON VALIDATION SCHEMAS
// ════════════════════════════════════════════════════

const authSchemas = {
  register: {
    name: { required: true, type: 'string', minLength: 2, maxLength: 80 },
    email: { required: true, type: 'string', pattern: /^\S+@\S+\.\S+$/, patternMessage: 'Please provide a valid email' },
    phone: { required: false, type: 'string', pattern: /^[6-9]\d{9}$/, patternMessage: 'Please provide a valid Indian phone number' },
    password: { required: true, type: 'string', minLength: 8 },
  },
  login: {
    email: { required: true, type: 'string' },
    password: { required: true, type: 'string' },
  },
}

const orderSchemas = {
  create: {
    productId: { required: true, type: 'string' },
    customization: { required: false, type: 'object' },
    deliveryAddress: { required: true, type: 'object' },
  },
  updateStatus: {
    status: { required: true, type: 'string', enum: ['Order Placed', 'Design Confirmed', 'Manufacturing', 'Quality Check', 'Ready to Ship', 'Delivered', 'Cancelled'] },
    note: { required: false, type: 'string' },
  },
}

const productSchemas = {
  create: {
    name: { required: true, type: 'string', minLength: 2 },
    category: { required: true, type: 'string' },
    description: { required: true, type: 'string' },
    basePrice: { required: true, type: 'number', min: 0 },
    makingCharge: { required: true, type: 'number', min: 0 },
    weight: { required: true, type: 'number', min: 0 },
  },
}

module.exports = {
  validateBody,
  sanitizeBody,
  authSchemas,
  orderSchemas,
  productSchemas,
}
