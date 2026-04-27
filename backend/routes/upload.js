const express = require('express')
const multer = require('multer')
const path = require('path')
const { logger } = require('../utils/logger')

const router = express.Router()

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.fieldname === 'model') {
      cb(null, 'uploads/models')
    } else {
      cb(null, 'uploads/images')
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    const ext = path.extname(file.originalname)
    cb(null, file.fieldname + '-' + uniqueSuffix + ext)
  },
})

// File filter
const fileFilter = (req, file, cb) => {
  if (file.fieldname === 'model') {
    // Accept only .glb and .gltf files
    if (
      file.mimetype === 'model/gltf-binary' ||
      file.mimetype === 'model/gltf+json' ||
      path.extname(file.originalname).match(/\.(glb|gltf)$/)
    ) {
      cb(null, true)
    } else {
      cb(new Error('Only .glb and .gltf files are allowed for 3D models'), false)
    }
  } else {
    // Accept images
    if (file.mimetype.startsWith('image/')) {
      cb(null, true)
    } else {
      cb(new Error('Only image files are allowed'), false)
    }
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB for models, 5MB for images
  },
})

// ── Upload 3D model ────────────────────────────────
router.post(
  '/model',
  upload.single('model'),
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          status: 'error',
          message: 'No file uploaded',
        })
      }

      const fileUrl = `/uploads/models/${req.file.filename}`

      logger.info(`3D model uploaded: ${req.file.filename}`)

      res.json({
        status: 'success',
        data: {
          filename: req.file.filename,
          originalName: req.file.originalname,
          size: req.file.size,
          url: fileUrl,
        },
      })
    } catch (err) {
      next(err)
    }
  }
)

// ── Upload images ───────────────────────────────────
router.post(
  '/images',
  upload.array('images', 10),
  async (req, res, next) => {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({
          status: 'error',
          message: 'No files uploaded',
        })
      }

      const files = req.files.map((file) => ({
        filename: file.filename,
        originalName: file.originalname,
        size: file.size,
        url: `/uploads/images/${file.filename}`,
      }))

      logger.info(`Images uploaded: ${files.length} files`)

      res.json({
        status: 'success',
        data: { files },
      })
    } catch (err) {
      next(err)
    }
  }
)

// ── Delete uploaded file ───────────────────────────
router.delete('/:filename', async (req, res, next) => {
  try {
    const fs = require('fs').promises
    const filename = req.params.filename

    // Determine file type from extension
    const ext = path.extname(filename).toLowerCase()
    const isModel = ext === '.glb' || ext === '.gltf'
    const filePath = path.join(
      __dirname,
      '..',
      'uploads',
      isModel ? 'models' : 'images',
      filename
    )

    await fs.unlink(filePath)

    logger.info(`File deleted: ${filename}`)

    res.json({
      status: 'success',
      message: 'File deleted successfully',
    })
  } catch (err) {
    if (err.code === 'ENOENT') {
      return res.status(404).json({
        status: 'error',
        message: 'File not found',
      })
    }
    next(err)
  }
})

module.exports = router
