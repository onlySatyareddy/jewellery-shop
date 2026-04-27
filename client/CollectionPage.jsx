import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useQuery } from '@tanstack/react-query'
import { Filter, Grid3X3, LayoutList, ChevronDown, ArrowRight, Search } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import ProductCard from '@/components/ui/ProductCard'
import { productAPI } from '@services/api'

// ── Fetch products from API ─────────────────────────
const fetchProducts = async () => {
  const response = await productAPI.list({ limit: 100 })
  // Transform API response to match ProductCard expected format
  return response.data.products.map(p => ({
    id: p._id,
    name: p.name,
    category: p.category,
    material: p.specifications?.find(s => s.label === 'Material')?.value || 'Gold',
    price: p.basePrice + p.makingCharge,
    image: p.thumbnail || p.images?.[0] || '/images/placeholder.jpg',
    tag: p.isFeatured ? 'Featured' : null,
    isNew: new Date(p.createdAt) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
  }))
}

const CATEGORIES = ['All', 'Ring', 'Necklace', 'Bracelet', 'Earrings', 'Anklet', 'Pendant']
const MATERIALS = ['All Materials', 'Gold', 'Silver', 'Platinum', 'Diamond']
const SORT_OPTIONS = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Newest First', value: 'newest' },
]

export default function CollectionPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedMaterial, setSelectedMaterial] = useState('All Materials')
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState('grid') // grid | list
  const [searchQuery, setSearchQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const [filteredProducts, setFilteredProducts] = useState([])

  // Fetch products from API
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  })

  // Filter and sort products
  useEffect(() => {
    if (!products) return
    let result = [...products]

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter((p) => p.category === selectedCategory)
    }

    // Material filter
    if (selectedMaterial !== 'All Materials') {
      result = result.filter((p) =>
        p.material.toLowerCase().includes(selectedMaterial.toLowerCase())
      )
    }

    // Search filter
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Sort
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      default:
        // Featured - keep original order
        break
    }

    setFilteredProducts(result)
  }, [selectedCategory, selectedMaterial, sortBy, searchQuery, products])

  return (
    <div className="min-h-screen bg-luxury-black pt-32 pb-28">
      {/* Gold ambient glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gold-400/3 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-screen-xl mx-auto px-8 lg:px-16 relative z-10">
        {/* Header */}
        <div className="mb-14">
          <SectionLabel>The Collection</SectionLabel>
          <h1 className="font-display font-medium text-white mt-6 text-section-mobile lg:text-section">
            All Pieces
          </h1>
          <p className="text-white/50 text-body-lg mt-4 max-w-xl">
            Explore our complete collection of handcrafted jewellery. Each piece can be customised 
            with your choice of metal, stone, and engraving.
          </p>
        </div>

        {/* Search & Controls - Luxury Style */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name or category..."
              className="w-full bg-luxury-surface/50 backdrop-blur-sm border border-gold-400/20 text-white text-body-lg pl-12 pr-4 py-4 rounded-lg focus:outline-none focus:border-gold-400/50 focus:ring-2 focus:ring-gold-400/20 placeholder:text-white/30 transition-all"
            />
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3 border rounded-lg text-label font-medium tracking-wider uppercase transition-all ${
                showFilters
                  ? 'border-gold-400/50 text-gold-300 bg-gold-400/10 shadow-gold'
                  : 'border-gold-400/20 text-white/60 hover:text-white hover:border-gold-400/40'
              }`}
            >
              <Filter size={16} />
              Filters
            </button>

            {/* Sort Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-2 px-5 py-3 border border-gold-400/20 text-white/60 text-label font-medium tracking-wider uppercase rounded-lg hover:text-white hover:border-gold-400/40 transition-all bg-luxury-surface/30">
                {SORT_OPTIONS.find((o) => o.value === sortBy)?.label}
                <ChevronDown size={16} />
              </button>
              <div className="absolute top-full right-0 mt-3 w-52 bg-luxury-surface/90 backdrop-blur-xl border border-gold-400/20 rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20 shadow-luxury">
                {SORT_OPTIONS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortBy(option.value)}
                    className={`w-full text-left px-5 py-3 text-body transition-colors ${
                      sortBy === option.value
                        ? 'text-gold-300 bg-gold-400/10 first:rounded-t-lg last:rounded-b-lg'
                        : 'text-white/60 hover:text-white hover:bg-white/5 first:rounded-t-lg last:rounded-b-lg'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* View Mode */}
            <div className="flex border border-gold-400/20 rounded-lg overflow-hidden bg-luxury-surface/30">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-gold-400/15 text-gold-300'
                    : 'text-white/40 hover:text-white/60'
                }`}
              >
                <Grid3X3 size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 transition-colors ${
                  viewMode === 'list'
                    ? 'bg-gold-400/15 text-gold-300'
                    : 'text-white/40 hover:text-white/60'
                }`}
              >
                <LayoutList size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Filters Panel - Luxury Style */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border border-gold-400/20 bg-luxury-surface/40 backdrop-blur-sm rounded-xl p-8 mb-10"
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Categories */}
              <div>
                <label className="text-label font-medium tracking-wider uppercase text-white/60 mb-4 block">
                  Category
                </label>
                <div className="flex flex-wrap gap-3">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 text-body font-medium border rounded-lg transition-all ${
                        selectedCategory === cat
                          ? 'border-gold-400/60 text-gold-300 bg-gold-400/10 shadow-gold'
                          : 'border-gold-400/20 text-white/50 hover:border-gold-400/40 hover:text-white/70'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Materials */}
              <div>
                <label className="text-label font-medium tracking-wider uppercase text-white/60 mb-4 block">
                  Material
                </label>
                <div className="flex flex-wrap gap-3">
                  {MATERIALS.map((mat) => (
                    <button
                      key={mat}
                      onClick={() => setSelectedMaterial(mat)}
                      className={`px-4 py-2 text-body font-medium border rounded-lg transition-all ${
                        selectedMaterial === mat
                          ? 'border-gold-400/60 text-gold-300 bg-gold-400/10 shadow-gold'
                          : 'border-gold-400/20 text-white/50 hover:border-gold-400/40 hover:text-white/70'
                      }`}
                    >
                      {mat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Results Count - Luxury */}
        <div className="text-white/40 text-body font-medium mb-8">
          Showing <span className="text-gold-300">{filteredProducts.length}</span> of <span className="text-gold-300">{products?.length || 0}</span> pieces
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-24">
            <div className="w-12 h-12 border-2 border-gold-400/30 border-t-gold-400 rounded-full animate-spin mx-auto mb-6" />
            <p className="text-white/50 text-body">Loading collection...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-24">
            <div className="font-display text-red-400/50 text-6xl mb-6">!</div>
            <p className="text-white/50 text-subsection font-display">Failed to load products</p>
            <p className="text-white/30 text-body mt-3">{error.message}</p>
          </div>
        )}

        {/* Products Grid/List - Luxury Spacing */}
        {!isLoading && !error && filteredProducts.length > 0 ? (
          <div
            className={
              viewMode === 'grid'
                ? 'grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8'
                : 'space-y-6'
            }
          >
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                {viewMode === 'grid' ? (
                  <ProductCard product={product} />
                ) : (
                  <ListProductCard product={product} />
                )}
              </motion.div>
            ))}
          </div>
        ) : !isLoading && !error && (
          <div className="text-center py-24">
            <div className="font-display text-gold-400/30 text-8xl mb-6">◈</div>
            <p className="text-white/50 text-subsection font-display">No pieces found</p>
            <p className="text-white/30 text-body mt-3">
              Try adjusting your filters or search query
            </p>
            <button
              onClick={() => {
                setSelectedCategory('All')
                setSelectedMaterial('All Materials')
                setSearchQuery('')
              }}
              className="btn-outline mt-8"
            >
              <span>Clear Filters</span>
              <ArrowRight size={14} />
            </button>
          </div>
        )}

        {/* Custom Design CTA - Luxury */}
        <div className="mt-24 border-t border-gold-400/20 pt-20 text-center relative">
          {/* Gold glow behind CTA */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] bg-gold-400/5 rounded-full blur-[100px]" />
          
          <div className="relative z-10">
            <SectionLabel center>Unique Vision?</SectionLabel>
            <h3 className="font-display font-medium text-white mt-6 mb-8 text-section-mobile lg:text-subsection">
              Create Your <em className="text-gradient-gold not-italic">Bespoke</em> Piece
            </h3>
            <p className="text-white/50 text-body-lg max-w-lg mx-auto mb-10">
              Our designers will work with you to bring your dream jewellery to life.
              From concept to creation, crafted just for you.
            </p>
            <Link to="/studio/new">
              <button className="btn-gold">
                <span>Start Designing</span>
                <ArrowRight size={18} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

// List view card component - Luxury Style
function ListProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>
      <div className="flex gap-6 p-6 border border-gold-400/15 bg-luxury-surface/30 backdrop-blur-sm rounded-xl hover:border-gold-400/30 transition-all card-luxury">
        {/* Image */}
        <div className="w-36 h-36 bg-luxury-dark/50 border border-gold-400/20 rounded-lg flex-shrink-0 flex items-center justify-center">
          <div className="w-12 h-12 border-2 border-gold-400/30 rotate-45 rounded-lg" />
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="text-label font-medium tracking-wider uppercase text-gold-300/70 mb-2">
            {product.category}
          </div>
          <h3 className="font-display font-medium text-white text-2xl mb-3 group-hover:text-gold-200 transition-colors">
            {product.name}
          </h3>
          <p className="text-white/50 text-body mb-4">{product.material}</p>
          <div className="flex items-center gap-4">
            <span className="text-gold-300 font-display text-xl font-semibold">
              ₹{product.price.toLocaleString()}
            </span>
            {product.tag && (
              <span className="text-caption font-medium tracking-wider uppercase bg-gold-400/10 text-gold-300 border border-gold-400/30 px-3 py-1 rounded-full">
                {product.tag}
              </span>
            )}
          </div>
        </div>

        {/* Arrow */}
        <div className="flex items-center">
          <div className="w-12 h-12 rounded-full border border-gold-400/20 flex items-center justify-center group-hover:bg-gold-400/10 group-hover:border-gold-400/40 transition-all">
            <ArrowRight size={24} className="text-white/40 group-hover:text-gold-300 transition-colors" />
          </div>
        </div>
      </div>
    </Link>
  )
}
