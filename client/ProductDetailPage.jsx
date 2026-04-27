import { useState, useRef, Suspense } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Html } from '@react-three/drei'
import { ShoppingBag, Heart, Share2, ChevronRight, RotateCcw, ZoomIn, Sun } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import ProductJewel from '@/components/3d/ProductJewel'
import { useCartStore } from '@/context/cartStore'
import toast from 'react-hot-toast'

// ── Mock product data (replace with API call) ─────────
const PRODUCT = {
  id: '1',
  name: 'Empress Solitaire Ring',
  category: 'Ring',
  description:
    'A timeless solitaire design featuring a hand-selected brilliant-cut diamond, set in an 18k gold band with a six-prong cathedral setting. Each ring is crafted individually by our master artisans in Jaipur.',
  basePrice: 48500,
  materials: [
    { id: 'yellow-gold', label: '18k Yellow Gold', price: 0, color: '#C9A84C' },
    { id: 'rose-gold', label: '18k Rose Gold', price: 2000, color: '#E8A090' },
    { id: 'white-gold', label: '18k White Gold', price: 3500, color: '#D4D4D4' },
    { id: 'platinum', label: 'Platinum 950', price: 12000, color: '#E8E8E8' },
  ],
  stones: [
    { id: 'diamond', label: 'Diamond', carat: '0.5ct', price: 0, color: '#F0F0FF' },
    { id: 'ruby', label: 'Ruby', carat: '0.6ct', price: -5000, color: '#CC2020' },
    { id: 'sapphire', label: 'Sapphire', carat: '0.6ct', price: -3000, color: '#1A35A0' },
    { id: 'emerald', label: 'Emerald', carat: '0.55ct', price: -2000, color: '#1A7040' },
  ],
  sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9'],
  weight: 4.2,
  makingCharge: 8500,
  specs: [
    { label: 'Metal Purity', value: '18k (75%)' },
    { label: 'Setting Type', value: 'Prong / Cathedral' },
    { label: 'Ring Width', value: '2.5mm' },
    { label: 'Certification', value: 'BIS Hallmark + GIA' },
    { label: 'Warranty', value: 'Lifetime Maintenance' },
    { label: 'Making Time', value: '12–18 Working Days' },
  ],
  images: ['/images/ring-detail-1.jpg', '/images/ring-detail-2.jpg', '/images/ring-detail-3.jpg'],
}


export default function ProductDetailPage() {
  const { id } = useParams()
  const addToCart = useCartStore((s) => s.addItem)

  const [selectedMaterial, setSelectedMaterial] = useState(PRODUCT.materials[0])
  const [selectedStone, setSelectedStone] = useState(PRODUCT.stones[0])
  const [selectedSize, setSelectedSize] = useState('7')
  const [tab, setTab] = useState('details')
  const [wishlisted, setWishlisted] = useState(false)
  const [autoRotate, setAutoRotate] = useState(true)

  const totalPrice =
    PRODUCT.basePrice + selectedMaterial.price + selectedStone.price + PRODUCT.makingCharge
  const advanceAmount = Math.round(totalPrice * 0.5)

  const handleAddToCart = () => {
    addToCart({
      productId: PRODUCT.id,
      name: PRODUCT.name,
      material: selectedMaterial.id,
      stone: selectedStone.id,
      size: selectedSize,
      price: totalPrice,
      advance: advanceAmount,
    })
    toast.success('Added to cart — ₹' + advanceAmount.toLocaleString() + ' advance', {
      style: {
        background: '#1A1410',
        color: '#EDE6D8',
        border: '1px solid rgba(201,168,76,0.3)',
        fontFamily: 'Jost',
      },
    })
  }

  return (
    <div className="min-h-screen bg-onyx-800 pt-24">
      {/* Breadcrumb */}
      <div className="max-w-screen-xl mx-auto px-8 py-4">
        <div className="flex items-center gap-2 text-[10px] tracking-[2px] uppercase text-ivory/30">
          <Link to="/" className="hover:text-gold-400 transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link to="/collection" className="hover:text-gold-400 transition-colors">Collection</Link>
          <ChevronRight size={10} />
          <span className="text-gold-400/60">{PRODUCT.name}</span>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-8 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* ══ 3D VIEWER ══════════════════════════════ */}
          <div className="sticky top-24">
            {/* Canvas */}
            <div className="relative aspect-square bg-onyx-900/60 border border-gold-400/10 overflow-hidden">
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-gold-400/40 z-10" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-gold-400/40 z-10" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-gold-400/40 z-10" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-gold-400/40 z-10" />

              <Suspense fallback={
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-gold-400/30 text-[10px] tracking-[3px] uppercase animate-pulse">
                    Loading 3D Model
                  </div>
                </div>
              }>
                <Canvas
                  camera={{ position: [0, 0, 4], fov: 40 }}
                  gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
                >
                  <ProductJewel
                    metalColor={selectedMaterial.color}
                    gemColor={selectedStone.color}
                  />
                  <OrbitControls
                    autoRotate={autoRotate}
                    autoRotateSpeed={1.5}
                    enablePan={false}
                    minDistance={2.5}
                    maxDistance={7}
                    enableDamping
                    dampingFactor={0.05}
                  />
                  <ContactShadows
                    position={[0, -1.8, 0]}
                    opacity={0.3}
                    scale={4}
                    blur={2}
                    color="#C9A84C"
                  />
                </Canvas>
              </Suspense>

              {/* 3D Viewer Controls */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-end z-10">
                <button
                  onClick={() => setAutoRotate(!autoRotate)}
                  className={`p-2 border transition-all ${
                    autoRotate
                      ? 'border-gold-400/40 text-gold-400'
                      : 'border-gold-400/10 text-ivory/30'
                  }`}
                  title="Auto Rotate"
                >
                  <RotateCcw size={13} />
                </button>
              </div>

              {/* Hint */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 text-[9px] text-ivory/20 tracking-[2px] uppercase">
                Drag to rotate · Scroll to zoom
              </div>
            </div>

            {/* Material Color Dots */}
            <div className="flex items-center gap-3 mt-4">
              <span className="text-ivory/30 text-[9px] tracking-[2px] uppercase">Material</span>
              <div className="flex gap-2">
                {PRODUCT.materials.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedMaterial(m)}
                    title={m.label}
                    className={`w-6 h-6 rounded-full border-2 transition-all ${
                      selectedMaterial.id === m.id
                        ? 'border-gold-400 scale-110'
                        : 'border-transparent hover:border-gold-400/40'
                    }`}
                    style={{ background: m.color }}
                  />
                ))}
              </div>
              <span className="text-ivory/50 text-xs ml-1">{selectedMaterial.label}</span>
            </div>
          </div>

          {/* ══ PRODUCT INFO ════════════════════════════ */}
          <div className="pt-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <SectionLabel>{PRODUCT.category} · {selectedMaterial.label}</SectionLabel>

              <div className="flex items-start justify-between mt-4">
                <h1
                  className="font-display font-light text-ivory"
                  style={{ fontSize: 'clamp(28px, 3vw, 42px)', lineHeight: 1.1 }}
                >
                  {PRODUCT.name}
                </h1>
                <div className="flex items-center gap-3 mt-2">
                  <button
                    onClick={() => setWishlisted(!wishlisted)}
                    className={`p-2 border transition-all ${
                      wishlisted ? 'border-gold-400/60 text-gold-400' : 'border-gold-400/15 text-ivory/30 hover:text-ivory/60'
                    }`}
                  >
                    <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} />
                  </button>
                  <button className="p-2 border border-gold-400/15 text-ivory/30 hover:text-ivory/60 transition-colors">
                    <Share2 size={15} />
                  </button>
                </div>
              </div>

              <div className="ornament mt-5 mb-6 max-w-xs">
                <div className="ornament-line" />
                <div className="ornament-diamond" />
                <div className="ornament-line" />
              </div>

              <p className="font-body font-light text-ivory/50 text-sm leading-relaxed">
                {PRODUCT.description}
              </p>

              {/* ── Stone Selection ───────────────────── */}
              <div className="mt-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] tracking-[3px] uppercase text-ivory/40">
                    Centre Stone
                  </span>
                  <span className="text-gold-400 text-xs">{selectedStone.label} · {selectedStone.carat}</span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {PRODUCT.stones.map((stone) => (
                    <button
                      key={stone.id}
                      onClick={() => setSelectedStone(stone)}
                      className={`py-3 px-2 border text-center transition-all ${
                        selectedStone.id === stone.id
                          ? 'border-gold-400/60 bg-gold-400/10'
                          : 'border-gold-400/10 hover:border-gold-400/30'
                      }`}
                    >
                      <div
                        className="w-5 h-5 rounded-full mx-auto mb-1.5 border border-white/10"
                        style={{ background: stone.color }}
                      />
                      <div className="text-[9px] tracking-[1px] text-ivory/60 uppercase">{stone.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* ── Ring Size ─────────────────────────── */}
              <div className="mt-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] tracking-[3px] uppercase text-ivory/40">Ring Size</span>
                  <button className="text-[10px] tracking-[2px] uppercase text-gold-400/60 hover:text-gold-400 transition-colors">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {PRODUCT.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-10 border text-xs transition-all ${
                        selectedSize === size
                          ? 'border-gold-400/60 bg-gold-400/10 text-gold-400'
                          : 'border-gold-400/10 text-ivory/40 hover:border-gold-400/30 hover:text-ivory/70'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* ── Price Breakdown ───────────────────── */}
              <div className="mt-8 p-5 border border-gold-400/15 bg-onyx-900/40">
                <div className="space-y-2 mb-4">
                  {[
                    { label: 'Gold Price', value: PRODUCT.basePrice },
                    { label: 'Material Upgrade', value: selectedMaterial.price, show: selectedMaterial.price !== 0 },
                    { label: 'Stone Adjustment', value: selectedStone.price, show: selectedStone.price !== 0 },
                    { label: 'Making Charge', value: PRODUCT.makingCharge },
                  ].filter(r => r.show !== false).map((row) => (
                    <div key={row.label} className="flex justify-between items-center">
                      <span className="text-ivory/40 text-xs">{row.label}</span>
                      <span className="text-ivory/60 text-xs">
                        {row.value >= 0 ? '+' : ''}₹{Math.abs(row.value).toLocaleString()}
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-gold-400/15 pt-3 flex justify-between items-center">
                    <span className="text-ivory/80 text-sm font-medium">Total</span>
                    <span className="font-display text-gold-400 text-xl">
                      ₹{totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>

                <div className="bg-gold-400/5 border border-gold-400/15 p-3 flex justify-between items-center">
                  <div>
                    <div className="text-[9px] tracking-[2px] uppercase text-ivory/30">Pay Now (50% Advance)</div>
                    <div className="font-display text-gold-400/80 text-lg mt-0.5">
                      ₹{advanceAmount.toLocaleString()}
                    </div>
                  </div>
                  <div className="text-[9px] text-ivory/20 text-right max-w-[120px]">
                    Balance after<br />production complete
                  </div>
                </div>
              </div>

              {/* ── CTA Buttons ───────────────────────── */}
              <div className="flex flex-col gap-3 mt-6">
                <button
                  onClick={handleAddToCart}
                  className="btn-gold w-full justify-center py-4"
                >
                  <ShoppingBag size={15} />
                  <span>Add to Cart · ₹{advanceAmount.toLocaleString()} Advance</span>
                </button>
                <Link to={`/studio/${PRODUCT.id}`} className="block">
                  <button className="btn-outline w-full justify-center py-4">
                    <span>Customize This Design</span>
                    <ChevronRight size={14} />
                  </button>
                </Link>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gold-400/10">
                {[
                  { icon: '🏛️', label: 'BIS Hallmarked' },
                  { icon: '🔁', label: '30-Day Returns' },
                  { icon: '🛡️', label: 'Lifetime Warranty' },
                ].map((b) => (
                  <div key={b.label} className="text-center">
                    <div className="text-xl mb-1">{b.icon}</div>
                    <div className="text-[9px] tracking-[1px] uppercase text-ivory/30">{b.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* ── TABS ─────────────────────────────────── */}
            <div className="mt-12 border-t border-gold-400/15">
              <div className="flex">
                {['details', 'specs', 'care'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    className={`flex-1 py-4 text-[10px] tracking-[3px] uppercase border-b-2 transition-all ${
                      tab === t
                        ? 'border-gold-400 text-gold-400'
                        : 'border-transparent text-ivory/30 hover:text-ivory/60'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="py-6"
                >
                  {tab === 'details' && (
                    <div className="space-y-4 text-sm text-ivory/50 font-light leading-relaxed">
                      <p>The Empress Solitaire Ring is born from a single vision: the perfection of simplicity. Our cathedral setting elevates the centre stone with graceful arches of gold, allowing maximum light to dance through every facet.</p>
                      <p>Each ring is cast using the lost-wax method, a technique unchanged for 5,000 years, then hand-finished by our senior artisans over two days before stone setting begins.</p>
                      <p>Weight is approximately {PRODUCT.weight}g, varying slightly based on size. Your piece arrives with a GIA stone certificate, BIS hallmark certificate, and a leather-bound provenance card.</p>
                    </div>
                  )}

                  {tab === 'specs' && (
                    <div className="space-y-3">
                      {PRODUCT.specs.map((spec) => (
                        <div key={spec.label} className="flex justify-between items-center py-2 border-b border-gold-400/8">
                          <span className="text-ivory/40 text-xs">{spec.label}</span>
                          <span className="text-ivory/70 text-xs font-medium">{spec.value}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {tab === 'care' && (
                    <div className="space-y-4 text-sm text-ivory/50 font-light leading-relaxed">
                      <p>Store your ring individually in the provided velvet pouch to prevent surface scratches from other pieces.</p>
                      <p>Clean with a soft-bristle brush, warm water, and mild dish soap monthly. Avoid ultrasonic cleaners for gemstones other than diamonds.</p>
                      <p>Bring in for our complimentary professional polish once a year. Our lifetime maintenance pledge covers prong tightening and rhodium re-plating for white gold at no charge.</p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
