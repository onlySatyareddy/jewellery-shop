import { useState, Suspense } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows } from '@react-three/drei'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, RotateCcw, Download } from 'lucide-react'
import ProductJewel from '@/components/3d/ProductJewel'
import { useCartStore } from '@/context/cartStore'
import toast from 'react-hot-toast'

const METALS = [
  { id: 'yellow-gold', label: 'Yellow Gold', purity: '18k', color: '#C9A84C', priceAdd: 0 },
  { id: 'rose-gold', label: 'Rose Gold', purity: '18k', color: '#E8A090', priceAdd: 2000 },
  { id: 'white-gold', label: 'White Gold', purity: '18k', color: '#D4D4D4', priceAdd: 3500 },
  { id: 'platinum', label: 'Platinum', purity: '950', color: '#E8E8EC', priceAdd: 12000 },
]

const STONES = [
  { id: 'diamond', label: 'Diamond', carat: '0.50ct', color: '#F0F0FF', clarity: 'VS1', priceAdd: 0 },
  { id: 'ruby', label: 'Ruby', carat: '0.60ct', color: '#CC2020', clarity: 'AA', priceAdd: -5000 },
  { id: 'sapphire', label: 'Sapphire', carat: '0.60ct', color: '#1A35A0', clarity: 'AA', priceAdd: -3000 },
  { id: 'emerald', label: 'Emerald', carat: '0.55ct', color: '#1A7040', clarity: 'A', priceAdd: -2000 },
  { id: 'pearl', label: 'Pearl', carat: '7mm', color: '#F5F0E8', clarity: 'AAA', priceAdd: -8000 },
  { id: 'topaz', label: 'Blue Topaz', carat: '0.65ct', color: '#4488CC', clarity: 'AA', priceAdd: -10000 },
]

const SHAPES = [
  { id: 'round', label: 'Round Solitaire', icon: '⬤' },
  { id: 'oval', label: 'Oval Cut', icon: '⬬' },
  { id: 'princess', label: 'Princess Cut', icon: '⬛' },
  { id: 'cushion', label: 'Cushion Cut', icon: '⬜' },
]

const ENGRAVINGS = [
  { id: 'none', label: 'No Engraving', priceAdd: 0 },
  { id: 'roman', label: 'Roman Numerals', priceAdd: 1500 },
  { id: 'name', label: 'Custom Name', priceAdd: 2000 },
  { id: 'infinity', label: 'Infinity Symbol', priceAdd: 1000 },
]

const BASE_PRICE = 48500
const MAKING_CHARGE = 8500
const STEPS = ['Metal', 'Stone', 'Shape', 'Engraving', 'Review']

export default function CustomizationStudio() {
  const { id } = useParams()
  const addToCart = useCartStore((s) => s.addItem)

  const [step, setStep] = useState(0)
  const [metal, setMetal] = useState(METALS[0])
  const [stone, setStone] = useState(STONES[0])
  const [shape, setShape] = useState(SHAPES[0])
  const [engraving, setEngraving] = useState(ENGRAVINGS[0])
  const [engravingText, setEngravingText] = useState('')
  const [size, setSize] = useState('7')
  const [autoRotate, setAutoRotate] = useState(true)

  const totalPrice = BASE_PRICE + metal.priceAdd + stone.priceAdd + engraving.priceAdd + MAKING_CHARGE
  const advanceAmount = Math.round(totalPrice * 0.5)

  const handleAddToCart = () => {
    addToCart({
      productId: 'custom-' + Date.now(),
      name: `Custom ${shape.label} Ring`,
      material: metal.id,
      stone: stone.id,
      size,
      engraving: engraving.id,
      engravingText,
      price: totalPrice,
      advance: advanceAmount,
    })
    toast.success('Custom design added to cart!', {
      style: { background: '#1A1410', color: '#EDE6D8', border: '1px solid rgba(201,168,76,0.3)', fontFamily: 'Jost' },
    })
  }

  const stepContent = [
    // Step 0: Metal
    <div key="metal" className="space-y-4">
      <h2 className="font-display font-light text-ivory text-2xl">Choose Your Metal</h2>
      <p className="text-ivory/35 text-sm">The foundation of your piece. Each metal carries its own character and warmth.</p>
      <div className="grid grid-cols-2 gap-3 mt-6">
        {METALS.map((m) => (
          <button
            key={m.id}
            onClick={() => setMetal(m)}
            className={`p-4 border text-left transition-all ${
              metal.id === m.id
                ? 'border-gold-400/60 bg-gold-400/8'
                : 'border-gold-400/10 hover:border-gold-400/25'
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full border-2 border-white/10 shadow-inner" style={{ background: m.color }} />
              <div>
                <div className="text-ivory/80 text-sm font-medium">{m.label}</div>
                <div className="text-ivory/30 text-[10px]">{m.purity} purity</div>
              </div>
            </div>
            <div className="text-gold-400/70 text-xs">
              {m.priceAdd === 0 ? 'Base price' : `+₹${m.priceAdd.toLocaleString()}`}
            </div>
          </button>
        ))}
      </div>
    </div>,

    // Step 1: Stone
    <div key="stone" className="space-y-4">
      <h2 className="font-display font-light text-ivory text-2xl">Centre Stone</h2>
      <p className="text-ivory/35 text-sm">Your gemstone tells your story. Each is hand-selected and certified.</p>
      <div className="grid grid-cols-2 gap-3 mt-6">
        {STONES.map((s) => (
          <button
            key={s.id}
            onClick={() => setStone(s)}
            className={`p-4 border text-left transition-all ${
              stone.id === s.id ? 'border-gold-400/60 bg-gold-400/8' : 'border-gold-400/10 hover:border-gold-400/25'
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-6 h-6 border border-white/20" style={{ background: s.color, clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }} />
              <div className="text-ivory/80 text-sm font-medium">{s.label}</div>
            </div>
            <div className="text-ivory/25 text-[10px]">{s.carat} · Clarity {s.clarity}</div>
            <div className="text-gold-400/70 text-xs mt-1">
              {s.priceAdd === 0 ? 'Included' : s.priceAdd > 0 ? `+₹${s.priceAdd.toLocaleString()}` : `-₹${Math.abs(s.priceAdd).toLocaleString()}`}
            </div>
          </button>
        ))}
      </div>
    </div>,

    // Step 2: Shape
    <div key="shape" className="space-y-4">
      <h2 className="font-display font-light text-ivory text-2xl">Ring Profile</h2>
      <p className="text-ivory/35 text-sm">The silhouette defines the soul of your ring.</p>
      <div className="grid grid-cols-2 gap-3 mt-6">
        {SHAPES.map((sh) => (
          <button
            key={sh.id}
            onClick={() => setShape(sh)}
            className={`p-5 border text-center transition-all ${
              shape.id === sh.id ? 'border-gold-400/60 bg-gold-400/8' : 'border-gold-400/10 hover:border-gold-400/25'
            }`}
          >
            <div className="text-3xl mb-2 text-gold-400/60">{sh.icon}</div>
            <div className="text-ivory/70 text-sm">{sh.label}</div>
          </button>
        ))}
      </div>

      <div className="mt-6">
        <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-3">Ring Size</label>
        <div className="flex flex-wrap gap-2">
          {['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9'].map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`w-12 h-10 border text-xs transition-all ${
                size === s ? 'border-gold-400/60 bg-gold-400/10 text-gold-400' : 'border-gold-400/10 text-ivory/40 hover:border-gold-400/25'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>,

    // Step 3: Engraving
    <div key="engraving" className="space-y-4">
      <h2 className="font-display font-light text-ivory text-2xl">Inner Engraving</h2>
      <p className="text-ivory/35 text-sm">A secret message etched inside your ring — visible only to you.</p>
      <div className="grid grid-cols-2 gap-3 mt-6">
        {ENGRAVINGS.map((e) => (
          <button
            key={e.id}
            onClick={() => setEngraving(e)}
            className={`p-4 border text-left transition-all ${
              engraving.id === e.id ? 'border-gold-400/60 bg-gold-400/8' : 'border-gold-400/10 hover:border-gold-400/25'
            }`}
          >
            <div className="text-ivory/80 text-sm mb-1">{e.label}</div>
            <div className="text-gold-400/60 text-[10px]">
              {e.priceAdd === 0 ? 'No charge' : `+₹${e.priceAdd.toLocaleString()}`}
            </div>
          </button>
        ))}
      </div>

      {engraving.id !== 'none' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
          className="mt-4"
        >
          <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">
            {engraving.id === 'name' ? 'Enter Name (max 12 chars)' : 'Custom Text (max 20 chars)'}
          </label>
          <input
            type="text"
            value={engravingText}
            onChange={(e) => setEngravingText(e.target.value.slice(0, engraving.id === 'name' ? 12 : 20))}
            placeholder={engraving.id === 'name' ? 'Priya & Arjun' : 'Forever & Always'}
            className="input-luxury"
          />
          <div className="text-ivory/20 text-[9px] mt-1 text-right">
            {engravingText.length}/{engraving.id === 'name' ? 12 : 20}
          </div>
        </motion.div>
      )}
    </div>,

    // Step 4: Review
    <div key="review" className="space-y-5">
      <h2 className="font-display font-light text-ivory text-2xl">Your Custom Design</h2>
      <p className="text-ivory/35 text-sm">Review every detail before placing your order.</p>

      <div className="border border-gold-400/15 divide-y divide-gold-400/8 mt-6">
        {[
          { label: 'Metal', value: `${metal.label} (${metal.purity})` },
          { label: 'Centre Stone', value: `${stone.label} ${stone.carat} · Clarity ${stone.clarity}` },
          { label: 'Ring Profile', value: shape.label },
          { label: 'Ring Size', value: size },
          { label: 'Engraving', value: engraving.id === 'none' ? 'None' : `${engraving.label}${engravingText ? ` — "${engravingText}"` : ''}` },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between px-4 py-3">
            <span className="text-ivory/35 text-[10px] tracking-[2px] uppercase">{row.label}</span>
            <span className="text-ivory/70 text-sm">{row.value}</span>
          </div>
        ))}
      </div>

      <div className="border border-gold-400/15 p-5 space-y-2 text-sm">
        {[
          { label: 'Base Price', val: `₹${BASE_PRICE.toLocaleString()}` },
          metal.priceAdd !== 0 && { label: 'Metal Upgrade', val: `+₹${metal.priceAdd.toLocaleString()}` },
          stone.priceAdd !== 0 && { label: 'Stone Adjustment', val: `${stone.priceAdd > 0 ? '+' : ''}₹${stone.priceAdd.toLocaleString()}` },
          engraving.priceAdd > 0 && { label: 'Engraving', val: `+₹${engraving.priceAdd.toLocaleString()}` },
          { label: 'Making Charge', val: `₹${MAKING_CHARGE.toLocaleString()}` },
        ].filter(Boolean).map((row) => (
          <div key={row.label} className="flex justify-between">
            <span className="text-ivory/40">{row.label}</span>
            <span className="text-ivory/60">{row.val}</span>
          </div>
        ))}
        <div className="border-t border-gold-400/10 pt-3 flex justify-between">
          <span className="text-ivory font-medium">Total</span>
          <span className="font-display text-gold-400 text-xl">₹{totalPrice.toLocaleString()}</span>
        </div>
        <div className="bg-gold-400/5 border border-gold-400/10 p-3 flex justify-between items-center mt-2">
          <span className="text-ivory/50 text-xs">Advance (50%)</span>
          <span className="font-display text-gold-400/80 text-lg">₹{advanceAmount.toLocaleString()}</span>
        </div>
      </div>

      <button onClick={handleAddToCart} className="btn-gold w-full justify-center py-4">
        <span>Add to Cart · ₹{advanceAmount.toLocaleString()} Advance</span>
        <ArrowRight size={14} />
      </button>
      <Link to="/cart" className="block">
        <button className="btn-outline w-full justify-center py-3 text-xs">
          Go to Cart & Checkout
        </button>
      </Link>
    </div>,
  ]

  return (
    <div className="min-h-screen bg-onyx-800 pt-20 flex flex-col lg:flex-row">
      {/* ── 3D Viewer ──────────────────────────────── */}
      <div className="lg:flex-1 h-[50vh] lg:h-screen lg:sticky lg:top-0 relative bg-onyx-900/60">
        {/* Corner accents */}
        <div className="absolute top-6 left-6 w-8 h-8 border-t border-l border-gold-400/30 z-10" />
        <div className="absolute top-6 right-6 w-8 h-8 border-t border-r border-gold-400/30 z-10" />
        <div className="absolute bottom-6 left-6 w-8 h-8 border-b border-l border-gold-400/30 z-10" />
        <div className="absolute bottom-6 right-6 w-8 h-8 border-b border-r border-gold-400/30 z-10" />

        {/* Studio label */}
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-10">
          <span className="text-[9px] tracking-[4px] uppercase text-gold-400/40">3D Studio</span>
        </div>

        <Suspense fallback={
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-gold-400/30 text-[10px] tracking-[3px] uppercase animate-pulse">Loading Studio</div>
          </div>
        }>
          <Canvas camera={{ position: [0, 0, 4.5], fov: 40 }} gl={{ antialias: true, alpha: true }}>
            <ProductJewel metalColor={metal.color} gemColor={stone.color} />
            <OrbitControls
              autoRotate={autoRotate}
              autoRotateSpeed={1.2}
              enablePan={false}
              minDistance={2.5}
              maxDistance={8}
              enableDamping
              dampingFactor={0.06}
            />
            <ContactShadows position={[0, -1.8, 0]} opacity={0.25} scale={5} blur={2} color="#C9A84C" />
          </Canvas>
        </Suspense>

        {/* Rotate toggle */}
        <button
          onClick={() => setAutoRotate(!autoRotate)}
          className={`absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 border text-[9px] tracking-[2px] uppercase transition-all ${
            autoRotate ? 'border-gold-400/40 text-gold-400' : 'border-gold-400/10 text-ivory/25'
          }`}
        >
          <RotateCcw size={10} />
          Auto Rotate
        </button>

        {/* Live price overlay */}
        <div className="absolute bottom-16 right-6 glass px-4 py-3 text-right">
          <div className="text-[9px] tracking-[2px] uppercase text-ivory/25">Current Total</div>
          <div className="font-display text-gold-400 text-xl">₹{totalPrice.toLocaleString()}</div>
          <div className="text-ivory/20 text-[9px]">Advance: ₹{advanceAmount.toLocaleString()}</div>
        </div>
      </div>

      {/* ── Studio Panel ────────────────────────────── */}
      <div className="w-full lg:w-[440px] bg-onyx-800 flex flex-col">
        {/* Step bar */}
        <div className="border-b border-gold-400/10 px-8 py-4">
          <div className="flex items-center gap-0">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center flex-1">
                <button
                  onClick={() => i < step + 1 && setStep(i)}
                  className={`text-[9px] tracking-[1.5px] uppercase transition-colors ${
                    i === step ? 'text-gold-400' : i < step ? 'text-ivory/35' : 'text-ivory/15'
                  }`}
                >
                  {s}
                </button>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-px mx-2 transition-all ${i < step ? 'bg-gold-400/40' : 'bg-gold-400/10'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="flex-1 overflow-y-auto px-8 py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
            >
              {stepContent[step]}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        {step < 4 && (
          <div className="border-t border-gold-400/10 px-8 py-5 flex gap-3">
            {step > 0 && (
              <button onClick={() => setStep(step - 1)} className="btn-outline py-3 px-6">
                <ArrowLeft size={13} />
              </button>
            )}
            <button
              onClick={() => setStep(step + 1)}
              className="btn-gold flex-1 justify-center py-3"
            >
              <span>
                {step === STEPS.length - 2 ? 'Review Design' : `Next: ${STEPS[step + 1]}`}
              </span>
              <ArrowRight size={13} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
