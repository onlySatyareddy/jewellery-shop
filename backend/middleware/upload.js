const multer = require('multer')
const path = require('path')

// ════════════════════════════════════════════════════
// FILE UPLOAD CONFIGURATION
// ════════════════════════════════════════════════════

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'model') {
      cb(null, 'uploads/models')
    } else if (file.fieldname === 'images') {
      cb(null, 'uploads/images')
    } else {
      cb(null, 'uploads/')
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    const ext = path.extname(file.originalname)
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`)
  },
})

// File filter
const fileFilter = (req, file, cb) => {
  // 3D Models
  if (file.fieldname === 'model') {
    const allowedTypes = ['.glb', '.gltf']
    const ext = path.extname(file.originalname).toLowerCase()

    if (allowedTypes.includes(ext)) {
      cb(null, true)
    } else {
      cb(new Error('Only .glb and .gltf files are allowed for 3D models'), false)
    }
    return
  }

  // Images
  if (file.fieldname === 'images' || file.fieldname === 'image') {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('Only JPG, PNG, WebP, and GIF images are allowed'), false)
    }
    return
  }

  // Default: reject
  cb(new Error('Unexpected field name'), false)
}

// Size limits
const limits = {
  fileSize: 50 * 1024 * 1024, // 50MB max for models
}

// Create multer instance
const upload = multer({
  storage,
  fileFilter,
  limits,
})

// Middleware for single model upload
const uploadModel = upload.single('model')

// Middleware for multiple image uploads
const uploadImages = upload.array('images', 10)

// Middleware for mixed uploads
const uploadMixed = upload.fields([
  { name: 'model', maxCount: 1 },
  { name: 'images', maxCount: 10 },
])

// Error handling wrapper
const handleUploadError = (uploadMiddleware) => {
  return (req, res, next) => {
    uploadMiddleware(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        // Multer-specific error
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({
            status: 'error',
            message: 'File too large. Maximum size is 50MB.',
          })
        }
        if (err.code === 'LIMIT_UNEXPECTED_FILE') {
          return res.status(400).json({
            status: 'error',
            message: 'Unexpected field name in upload.',
          })
        }
        return res.status(400).json({
          status: 'error',
          message: err.message,
        })
      }

      if (err) {
        // Other errors
        return res.status(400).json({
          status: 'error',
          message: err.message,
        })
      }

      next()
    })
  }
}

module.exports = {
  upload,
  uploadModel,
  uploadImages,
  uploadMixed,
  handleUploadError,
}
