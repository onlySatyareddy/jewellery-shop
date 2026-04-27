import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Trash2, Plus, Minus, ArrowRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react'
import { useCartStore } from '@/context/cartStore'
import SectionLabel from '@/components/ui/SectionLabel'
import toast from 'react-hot-toast'

const MATERIAL_LABELS = {
  'yellow-gold': '18k Yellow Gold',
  'rose-gold': '18k Rose Gold',
  'white-gold': '18k White Gold',
  platinum: 'Platinum 950',
}

const STONE_LABELS = {
  diamond: 'Diamond',
  ruby: 'Ruby',
  sapphire: 'Sapphire',
  emerald: 'Emerald',
}

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart } = useCartStore()
  const [step, setStep] = useState('cart') // cart | address | payment
  const [address, setAddress] = useState({
    name: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '',
  })
  const [processing, setProcessing] = useState(false)
  const navigate = useNavigate()

  const subtotal = items.reduce((s, i) => s + i.price * (i.qty || 1), 0)
  const advanceTotal = items.reduce((s, i) => s + i.advance * (i.qty || 1), 0)
  const balanceTotal = subtotal - advanceTotal

  const handlePlaceOrder = async () => {
    setProcessing(true)
    // Simulate Razorpay flow
    await new Promise((r) => setTimeout(r, 1800))
    toast.success('Order placed! Advance payment received.', {
      style: { background: '#1A1410', color: '#EDE6D8', border: '1px solid rgba(201,168,76,0.3)', fontFamily: 'Jost' },
      duration: 4000,
    })
    clearCart()
    navigate('/track/SJ-2848')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-luxury-black pt-36 flex flex-col items-center justify-center gap-10">
        {/* Gold glow effect */}
        <div className="absolute w-[400px] h-[400px] bg-gold-400/5 rounded-full blur-[100px]" />
        
        <div className="font-display text-gold-400/30 text-9xl relative z-10">◈</div>
        <div className="text-center relative z-10">
          <h2 className="font-display font-medium text-white text-4xl mb-4">Your cart is empty</h2>
          <p className="text-white/50 text-body-lg max-w-md">Add pieces from our collection to begin your order.</p>
        </div>
        <Link to="/collection" className="relative z-10">
          <button className="btn-gold">
            <span>Explore Collection</span>
            <ArrowRight size={18} />
          </button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-luxury-black pt-32 pb-28">
      <div className="max-w-screen-xl mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="mb-12">
          <SectionLabel>Your Selection</SectionLabel>
          <h1 className="font-display font-medium text-white mt-5 text-section-mobile lg:text-subsection">
            Order Summary
          </h1>
        </div>

        {/* Step Indicator - Luxury Style */}
        <div className="flex items-center gap-0 mb-14">
          {[
            { key: 'cart', label: 'Cart' },
            { key: 'address', label: 'Address' },
            { key: 'payment', label: 'Payment' },
          ].map((s, i, arr) => (
            <div key={s.key} className="flex items-center">
              <div className={`flex items-center gap-3 text-label font-medium tracking-wider uppercase ${step === s.key ? 'text-gold-300' : 'text-white/30'}`}>
                <div className={`w-8 h-8 flex items-center justify-center border rounded-lg text-body ${
                  step === s.key
                    ? 'border-gold-400 bg-gold-400/20 text-gold-300 shadow-gold'
                    : ['address', 'payment'].includes(s.key) && ['payment'].includes(step) && s.key === 'address'
                    ? 'border-gold-400/50 text-gold-300/50'
                    : 'border-gold-400/20 text-white/30'
                }`}>
                  {i + 1}
                </div>
                <span>{s.label}</span>
              </div>
              {i < arr.length - 1 && (
                <div className="w-20 h-px bg-gold-400/20 mx-4" />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
          {/* ── Left: Step Content ─────────────────── */}
          <AnimatePresence mode="wait">
            {step === 'cart' && (
              <motion.div
                key="cart"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                {items.map((item) => (
                  <div key={item.cartId} className="flex gap-6 p-6 border border-gold-400/15 bg-luxury-surface/30 backdrop-blur-sm rounded-xl hover:border-gold-400/30 transition-all card-luxury">
                    {/* Thumbnail */}
                    <div className="w-24 h-24 bg-luxury-dark/50 border border-gold-400/20 rounded-lg flex-shrink-0 flex items-center justify-center">
                      <div className="w-10 h-10 border-2 border-gold-400/30 rotate-45 rounded-lg" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-medium text-white text-xl leading-tight">{item.name}</h3>
                      <div className="flex flex-wrap gap-3 mt-3">
                        <span className="text-caption font-medium tracking-wider uppercase text-white/50 border border-gold-400/20 px-3 py-1 rounded-full bg-gold-400/5">
                          {MATERIAL_LABELS[item.material] || item.material}
                        </span>
                        <span className="text-caption font-medium tracking-wider uppercase text-white/50 border border-gold-400/20 px-3 py-1 rounded-full bg-gold-400/5">
                          {STONE_LABELS[item.stone] || item.stone}
                        </span>
                        {item.size && (
                          <span className="text-caption font-medium tracking-wider uppercase text-white/50 border border-gold-400/20 px-3 py-1 rounded-full bg-gold-400/5">
                            Size {item.size}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-5 mt-5">
                        {/* Quantity */}
                        <div className="flex items-center border border-gold-400/20 rounded-lg overflow-hidden bg-luxury-dark/30">
                          <button
                            onClick={() => updateQty(item.cartId, (item.qty || 1) - 1)}
                            className="w-10 h-10 flex items-center justify-center text-white/50 hover:text-white hover:bg-gold-400/20 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-10 text-center text-white font-medium text-body">{item.qty || 1}</span>
                          <button
                            onClick={() => updateQty(item.cartId, (item.qty || 1) + 1)}
                            className="w-10 h-10 flex items-center justify-center text-white/50 hover:text-white hover:bg-gold-400/20 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.cartId)}
                          className="text-white/30 hover:text-red-400 transition-colors p-2 hover:bg-red-400/10 rounded-lg"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>

                    {/* Price */}
                    <div className="text-right flex-shrink-0">
                      <div className="font-display text-white text-xl font-medium">₹{(item.price * (item.qty || 1)).toLocaleString()}</div>
                      <div className="text-gold-300/70 text-label tracking-wider mt-2">
                        Advance: ₹{(item.advance * (item.qty || 1)).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  onClick={() => setStep('address')}
                  className="btn-gold w-full justify-center py-4 mt-6"
                >
                  <span>Continue to Address</span>
                  <ArrowRight size={14} />
                </button>
              </motion.div>
            )}

            {step === 'address' && (
              <motion.div
                key="address"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
                className="space-y-5"
              >
                <h2 className="font-display font-medium text-white text-2xl mb-8">Delivery Address</h2>

                <div className="grid grid-cols-2 gap-5">
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-label font-medium tracking-wider uppercase text-white/60 mb-3">Full Name</label>
                    <input
                      type="text"
                      value={address.name}
                      onChange={(e) => setAddress({ ...address, name: e.target.value })}
                      placeholder="Priya Sharma"
                      className="input-luxury"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <label className="block text-label font-medium tracking-wider uppercase text-white/60 mb-3">Phone Number</label>
                    <input
                      type="tel"
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="input-luxury"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-label font-medium tracking-wider uppercase text-white/60 mb-3">Address Line 1</label>
                    <input
                      type="text"
                      value={address.line1}
                      onChange={(e) => setAddress({ ...address, line1: e.target.value })}
                      placeholder="House / Flat No., Building Name"
                      className="input-luxury"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-label font-medium tracking-wider uppercase text-white/60 mb-3">Address Line 2 (Optional)</label>
                    <input
                      type="text"
                      value={address.line2}
                      onChange={(e) => setAddress({ ...address, line2: e.target.value })}
                      placeholder="Street, Area, Landmark"
                      className="input-luxury"
                    />
                  </div>
                  <div>
                    <label className="block text-label font-medium tracking-wider uppercase text-white/60 mb-3">City</label>
                    <input
                      type="text"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                      placeholder="Mumbai"
                      className="input-luxury"
                    />
                  </div>
                  <div>
                    <label className="block text-label font-medium tracking-wider uppercase text-white/60 mb-3">State</label>
                    <select
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                      className="input-luxury bg-onyx-800"
                    >
                      <option value="">Select State</option>
                      {['Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'Rajasthan', 'West Bengal', 'Telangana', 'Uttar Pradesh', 'Punjab'].map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Pincode</label>
                    <input
                      type="text"
                      value={address.pincode}
                      onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                      placeholder="400001"
                      maxLength={6}
                      className="input-luxury"
                    />
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button onClick={() => setStep('cart')} className="btn-outline px-8">
                    Back
                  </button>
                  <button
                    onClick={() => setStep('payment')}
                    disabled={!address.name || !address.phone || !address.line1 || !address.city || !address.pincode}
                    className="btn-gold flex-1 justify-center py-4 disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <span>Continue to Payment</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'payment' && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="font-display font-light text-ivory text-xl mb-6">Payment</h2>

                {/* Address confirmation */}
                <div className="p-4 border border-gold-400/10 bg-onyx-900/40 mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] tracking-[2px] uppercase text-ivory/30">Delivering To</span>
                    <button onClick={() => setStep('address')} className="text-gold-400/60 hover:text-gold-400 text-[10px] tracking-[1px] uppercase transition-colors">
                      Edit
                    </button>
                  </div>
                  <p className="text-ivory/70 text-sm">{address.name} · {address.phone}</p>
                  <p className="text-ivory/40 text-xs mt-1">{address.line1}, {address.line2} {address.city}, {address.state} — {address.pincode}</p>
                </div>

                {/* Payment breakdown */}
                <div className="border border-gold-400/15 p-6 mb-6">
                  <h3 className="font-display font-light text-ivory mb-4">50% Advance Payment</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-ivory/40">Order Total</span>
                      <span className="text-ivory/70">₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-ivory/40">Pay Now (50%)</span>
                      <span className="text-gold-400 font-medium">₹{advanceTotal.toLocaleString()}</span>
                    </div>
                    <div className="border-t border-gold-400/10 pt-3 flex justify-between">
                      <span className="text-ivory/30 text-xs">Balance (after production)</span>
                      <span className="text-ivory/40 text-xs">₹{balanceTotal.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Pay methods */}
                <div className="space-y-3 mb-8">
                  {[
                    { id: 'razorpay', label: 'Razorpay', sub: 'UPI, Cards, Net Banking, Wallets', icon: '⚡' },
                    { id: 'card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, Amex', icon: '💳' },
                    { id: 'upi', label: 'UPI Direct', sub: 'GPay, PhonePe, BHIM', icon: '📱' },
                  ].map((method, i) => (
                    <label key={method.id} className="flex items-center gap-4 p-4 border border-gold-400/10 cursor-pointer hover:border-gold-400/25 transition-colors has-[:checked]:border-gold-400/50 has-[:checked]:bg-gold-400/5">
                      <input type="radio" name="payment" defaultChecked={i === 0} className="accent-gold-400" />
                      <span className="text-xl">{method.icon}</span>
                      <div>
                        <div className="text-ivory/80 text-sm font-medium">{method.label}</div>
                        <div className="text-ivory/30 text-xs">{method.sub}</div>
                      </div>
                    </label>
                  ))}
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setStep('address')} className="btn-outline px-8">Back</button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={processing}
                    className="btn-gold flex-1 justify-center py-4 disabled:opacity-60"
                  >
                    {processing ? (
                      <span className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-onyx-800/40 border-t-onyx-800 rounded-full animate-spin" />
                        Processing...
                      </span>
                    ) : (
                      <span>Pay ₹{advanceTotal.toLocaleString()} Advance</span>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Right: Order Summary Sidebar ──────── */}
          <div className="sticky top-28">
            <div className="border border-gold-400/15 bg-onyx-900/50 p-6">
              <h3 className="font-display font-light text-ivory text-lg mb-5">Price Details</h3>

              <div className="space-y-3 text-sm">
                {items.map((item) => (
                  <div key={item.cartId} className="flex justify-between">
                    <span className="text-ivory/40 truncate max-w-[160px]">
                      {item.name} {(item.qty || 1) > 1 ? `×${item.qty}` : ''}
                    </span>
                    <span className="text-ivory/60 flex-shrink-0">₹{(item.price * (item.qty || 1)).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gold-400/10 mt-4 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-ivory/40">Subtotal</span>
                  <span className="text-ivory/70">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-ivory/40">Shipping</span>
                  <span className="text-emerald-400 text-xs">Free (Insured)</span>
                </div>
                <div className="flex justify-between text-sm font-medium pt-2 border-t border-gold-400/8">
                  <span className="text-ivory/80">Total</span>
                  <span className="font-display text-ivory text-lg">₹{subtotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="mt-5 p-4 bg-gold-400/5 border border-gold-400/15">
                <div className="text-[9px] tracking-[2px] uppercase text-ivory/30 mb-1">Pay Today</div>
                <div className="font-display text-gold-400 text-2xl">₹{advanceTotal.toLocaleString()}</div>
                <div className="text-ivory/20 text-[10px] mt-1">50% advance · Balance after completion</div>
              </div>

              <div className="mt-6 space-y-3">
                {[
                  { icon: ShieldCheck, text: 'SSL encrypted & secure' },
                  { icon: Truck, text: 'Free insured delivery' },
                  { icon: RefreshCw, text: '30-day return policy' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3 text-ivory/30">
                    <Icon size={13} strokeWidth={1.5} />
                    <span className="text-[10px] tracking-[1px]">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-ivory/15 text-[9px] text-center mt-4 leading-relaxed px-2">
              By placing your order you agree to our Terms of Service and Privacy Policy. Your payment is secured by Razorpay.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
