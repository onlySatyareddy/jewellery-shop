import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  CheckCircle2, Clock, Package, Truck, Star,
  MessageSquare, Phone, ChevronRight
} from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'

const ORDER_STAGES = [
  {
    key: 'placed',
    label: 'Order Placed',
    sub: 'We have received your order and advance payment.',
    icon: CheckCircle2,
  },
  {
    key: 'confirmed',
    label: 'Design Confirmed',
    sub: 'Our team has reviewed and approved your customisation.',
    icon: Star,
  },
  {
    key: 'manufacturing',
    label: 'Manufacturing',
    sub: 'Your piece is being handcrafted by our artisans in Jaipur.',
    icon: Package,
  },
  {
    key: 'quality',
    label: 'Quality Check',
    sub: 'Final inspection: weight, finish, stone setting verified.',
    icon: CheckCircle2,
  },
  {
    key: 'shipping',
    label: 'Ready to Ship',
    sub: 'Packaged in your velvet box. Awaiting final payment.',
    icon: Truck,
  },
  {
    key: 'delivered',
    label: 'Delivered',
    sub: 'Enjoy your piece. Welcome to the Shayam family.',
    icon: Star,
  },
]

// Mock order data — replace with API call using useParams orderId
const MOCK_ORDER = {
  id: 'SJ-2848',
  item: 'Empress Solitaire Ring',
  material: '18k Rose Gold',
  stone: 'Diamond 0.5ct',
  size: '7',
  totalPrice: 54500,
  advancePaid: 27250,
  balanceDue: 27250,
  placedAt: 'April 23, 2026',
  estimatedCompletion: 'May 10, 2026',
  artisan: 'Ramesh Kumar',
  currentStage: 'manufacturing',
  timeline: [
    { stage: 'placed', date: 'Apr 23, 2026', time: '11:32 AM', note: 'Order confirmed. Advance of ₹27,250 received.' },
    { stage: 'confirmed', date: 'Apr 23, 2026', time: '4:15 PM', note: 'Design reviewed by team. Customisation approved.' },
    { stage: 'manufacturing', date: 'Apr 24, 2026', time: '9:00 AM', note: 'Artisan Ramesh Kumar assigned. Wax casting started.' },
  ],
}

function StageIcon({ Icon, status }) {
  return (
    <div className={`w-10 h-10 flex items-center justify-center border-2 flex-shrink-0 transition-all ${
      status === 'done'
        ? 'border-gold-400 bg-gold-400/15 text-gold-400'
        : status === 'active'
        ? 'border-gold-400 bg-gold-400/10 text-gold-400 shadow-[0_0_12px_rgba(201,168,76,0.3)]'
        : 'border-ivory/10 bg-onyx-800 text-ivory/15'
    }`}>
      <Icon size={16} strokeWidth={1.5} />
    </div>
  )
}

export default function OrderTrackingPage() {
  const { orderId } = useParams()
  const order = MOCK_ORDER // In production: fetch from API with orderId
  const [liveUpdate, setLiveUpdate] = useState(null)

  // Simulate a real-time Socket.io update
  useEffect(() => {
    const timer = setTimeout(() => {
      setLiveUpdate('🔨 Artisan Ramesh has completed wax casting. Moving to metal casting stage.')
    }, 4000)
    return () => clearTimeout(timer)
  }, [])

  const currentIndex = ORDER_STAGES.findIndex((s) => s.key === order.currentStage)

  const getStatus = (index) => {
    if (index < currentIndex) return 'done'
    if (index === currentIndex) return 'active'
    return 'pending'
  }

  const progressPct = Math.round(((currentIndex + 0.5) / ORDER_STAGES.length) * 100)

  return (
    <div className="min-h-screen bg-onyx-800 pt-28 pb-24">
      <div className="max-w-screen-xl mx-auto px-8 lg:px-16">
        {/* Header */}
        <div className="flex items-start justify-between flex-wrap gap-4 mb-10">
          <div>
            <SectionLabel>Live Tracking</SectionLabel>
            <h1 className="font-display font-light text-ivory mt-3"
              style={{ fontSize: 'clamp(24px, 3vw, 40px)' }}>
              Order #{order.id}
            </h1>
            <p className="text-ivory/30 text-sm mt-1">Placed on {order.placedAt}</p>
          </div>
          <div className="flex items-center gap-3">
            <a href="tel:+919876543210">
              <button className="btn-outline py-2.5 px-5 text-xs">
                <Phone size={13} />
                <span>Call Us</span>
              </button>
            </a>
            <button className="btn-gold py-2.5 px-5 text-xs">
              <MessageSquare size={13} />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Live notification */}
        {liveUpdate && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 border border-gold-400/30 bg-gold-400/5 flex items-center gap-3"
          >
            <div className="w-2 h-2 bg-gold-400 rounded-full animate-pulse flex-shrink-0" />
            <p className="text-gold-400/80 text-sm font-light">{liveUpdate}</p>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-[1fr_340px] gap-10 items-start">
          {/* ── Left: Timeline ─────────────────────── */}
          <div>
            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] tracking-[2px] uppercase text-ivory/30">Overall Progress</span>
                <span className="text-gold-400 text-sm font-display">{progressPct}%</span>
              </div>
              <div className="h-0.5 bg-onyx-700 w-full relative overflow-hidden">
                <motion.div
                  className="absolute left-0 top-0 h-full bg-gradient-to-r from-gold-600 to-gold-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>

            {/* Stage list */}
            <div className="relative">
              {/* Vertical connector line */}
              <div className="absolute left-5 top-10 bottom-10 w-px bg-gold-400/10" />
              <motion.div
                className="absolute left-5 top-10 w-px bg-gradient-to-b from-gold-400 to-gold-600"
                initial={{ height: 0 }}
                animate={{ height: `${progressPct}%` }}
                transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              />

              <div className="space-y-0">
                {ORDER_STAGES.map((stage, i) => {
                  const status = getStatus(i)
                  const timelineEntry = order.timeline.find((t) => t.stage === stage.key)
                  const Icon = stage.icon

                  return (
                    <motion.div
                      key={stage.key}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className={`flex gap-5 pb-8 relative ${status === 'pending' ? 'opacity-35' : ''}`}
                    >
                      <StageIcon Icon={Icon} status={status} />

                      <div className="flex-1 pt-1.5 pb-2">
                        <div className="flex items-center justify-between flex-wrap gap-2">
                          <div>
                            <h3 className={`font-body font-medium text-sm ${
                              status === 'active' ? 'text-gold-400' : status === 'done' ? 'text-ivory/80' : 'text-ivory/25'
                            }`}>
                              {stage.label}
                              {status === 'active' && (
                                <span className="ml-2 text-[8px] tracking-[2px] uppercase bg-gold-400/15 text-gold-400 border border-gold-400/25 px-2 py-0.5 align-middle">
                                  In Progress
                                </span>
                              )}
                            </h3>
                            <p className={`text-xs mt-0.5 ${status !== 'pending' ? 'text-ivory/35' : 'text-ivory/15'}`}>
                              {stage.sub}
                            </p>
                          </div>
                          {timelineEntry && (
                            <div className="text-right flex-shrink-0">
                              <div className="text-ivory/40 text-[10px]">{timelineEntry.date}</div>
                              <div className="text-ivory/20 text-[9px]">{timelineEntry.time}</div>
                            </div>
                          )}
                        </div>

                        {timelineEntry?.note && (
                          <div className="mt-3 p-3 bg-gold-400/4 border border-gold-400/10 text-ivory/40 text-xs leading-relaxed">
                            {timelineEntry.note}
                          </div>
                        )}

                        {/* Manufacturing detail — artisan card */}
                        {stage.key === 'manufacturing' && status === 'active' && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="mt-4 flex items-center gap-4 p-4 border border-gold-400/15 bg-onyx-900/40"
                          >
                            <div className="w-10 h-10 bg-gold-400/15 border border-gold-400/25 flex items-center justify-center text-gold-400 font-display">
                              R
                            </div>
                            <div>
                              <div className="text-ivory/70 text-sm font-medium">{order.artisan}</div>
                              <div className="text-ivory/30 text-[10px] tracking-[1px] uppercase">Senior Artisan · 18 yrs experience</div>
                            </div>
                            <div className="ml-auto text-right">
                              <div className="text-[9px] tracking-[1px] uppercase text-ivory/20">Est. Completion</div>
                              <div className="text-gold-400/70 text-xs mt-0.5">{order.estimatedCompletion}</div>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* ── Right: Order Details ────────────────── */}
          <div className="space-y-4">
            {/* Item summary */}
            <div className="border border-gold-400/15 bg-onyx-900/50 p-6">
              <div className="text-[10px] tracking-[2px] uppercase text-ivory/30 mb-4">Your Piece</div>

              <div className="flex gap-4 mb-5">
                <div className="w-16 h-16 bg-onyx-700/60 border border-gold-400/10 flex-shrink-0 flex items-center justify-center">
                  <div className="w-6 h-6 border border-gold-400/30 rotate-45" />
                </div>
                <div>
                  <h3 className="font-display font-light text-ivory text-lg leading-tight">{order.item}</h3>
                  <div className="space-y-1 mt-2">
                    {[
                      { label: 'Metal', val: order.material },
                      { label: 'Stone', val: order.stone },
                      { label: 'Size', val: order.size },
                    ].map((r) => (
                      <div key={r.label} className="flex gap-2 text-[10px]">
                        <span className="text-ivory/25 uppercase tracking-[1px] w-10">{r.label}</span>
                        <span className="text-ivory/55">{r.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-gold-400/10 pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-ivory/40">Total Price</span>
                  <span className="font-display text-ivory">₹{order.totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ivory/40">Advance Paid</span>
                  <span className="text-emerald-400">₹{order.advancePaid.toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t border-gold-400/8 pt-2">
                  <span className="text-ivory/40">Balance Due</span>
                  <span className="text-gold-400 font-medium">₹{order.balanceDue.toLocaleString()}</span>
                </div>
              </div>

              <p className="text-ivory/20 text-[9px] mt-4 leading-relaxed">
                Balance will be collected when your piece passes quality check and is ready to ship.
              </p>
            </div>

            {/* Estimated delivery */}
            <div className="border border-gold-400/10 bg-onyx-900/40 p-5">
              <div className="flex items-center gap-3">
                <Clock className="text-gold-400/40" size={20} strokeWidth={1.5} />
                <div>
                  <div className="text-[10px] tracking-[2px] uppercase text-ivory/25">Estimated Completion</div>
                  <div className="text-ivory/80 text-sm mt-0.5 font-medium">{order.estimatedCompletion}</div>
                </div>
              </div>
            </div>

            {/* Share / certificate */}
            <div className="border border-gold-400/10 p-5 space-y-3">
              <div className="text-[10px] tracking-[2px] uppercase text-ivory/25 mb-1">Documents</div>
              {[
                'Order Confirmation PDF',
                'Advance Payment Receipt',
              ].map((doc) => (
                <button key={doc} className="w-full flex items-center justify-between text-ivory/50 hover:text-gold-400 text-sm transition-colors group">
                  <span>{doc}</span>
                  <ChevronRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>

            {/* Support */}
            <div className="border border-gold-400/10 p-5">
              <div className="text-[10px] tracking-[2px] uppercase text-ivory/25 mb-3">Need Help?</div>
              <div className="space-y-3">
                <a href="tel:+919876543210" className="flex items-center gap-3 text-ivory/50 hover:text-ivory/80 transition-colors text-sm">
                  <Phone size={13} strokeWidth={1.5} />
                  <span>+91 98765 43210</span>
                </a>
                <a href="https://wa.me/919876543210" className="flex items-center gap-3 text-ivory/50 hover:text-ivory/80 transition-colors text-sm">
                  <MessageSquare size={13} strokeWidth={1.5} />
                  <span>WhatsApp Support</span>
                </a>
              </div>
            </div>

            <Link to="/collection">
              <button className="btn-outline w-full justify-center text-xs py-3 mt-2">
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
