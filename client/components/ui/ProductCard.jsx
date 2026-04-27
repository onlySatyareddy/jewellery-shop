import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="group"
      >
        {/* Image Container */}
        <div className="relative aspect-[3/4] bg-luxury-dark/50 border border-gold-400/20 rounded-xl overflow-hidden mb-5 card-luxury">
          {/* Product Image */}
          <img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'flex';
            }}
          />
          {/* Placeholder Fallback */}
          <div className="absolute inset-0 items-center justify-center bg-luxury-surface/30" style={{ display: 'none' }}>
            <div className="w-20 h-20 border-2 border-gold-400/30 rotate-45 rounded-lg" />
          </div>

          {/* Tag */}
          {product.tag && (
            <div className="absolute top-4 left-4">
              <span className="text-caption font-semibold tracking-wider uppercase bg-gold-400/20 text-gold-300 border border-gold-400/40 px-3 py-1.5 rounded-full backdrop-blur-sm">
                {product.tag}
              </span>
            </div>
          )}

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Gold glow on hover */}
          <div className="absolute inset-0 bg-gold-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Arrow Icon */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
            <div className="w-12 h-12 bg-gradient-to-br from-gold-400 to-gold-500 rounded-full flex items-center justify-center shadow-gold group-hover:shadow-gold-lg transition-shadow">
              <ArrowUpRight size={20} className="text-luxury-black" />
            </div>
          </div>
        </div>

        {/* Info */}
        <div className="space-y-2">
          <div className="text-label font-medium text-gold-300/70 tracking-wider uppercase">
            {product.category}
          </div>
          <h3 className="font-display text-xl text-white font-medium group-hover:text-gold-200 transition-colors duration-300">
            {product.name}
          </h3>
          <div className="flex items-center justify-between pt-2">
            <span className="text-body-lg font-semibold text-gold-300">
              ₹{product.price.toLocaleString()}
            </span>
            <span className="text-caption text-white/40">{product.material}</span>
          </div>
        </div>
      </motion.div>
    </Link>
  )
}
