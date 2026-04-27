import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function GoldRateTicker() {
  const [rate, setRate] = useState({ per10g: 62450, change: '+0.42%', up: true })
  const [flash, setFlash] = useState(false)

  // Simulate live MCX gold rate updates
  useEffect(() => {
    const interval = setInterval(() => {
      const delta = (Math.random() - 0.48) * 150
      setRate((prev) => {
        const newRate = Math.round(prev.per10g + delta)
        const pct = ((delta / prev.per10g) * 100).toFixed(2)
        return {
          per10g: newRate,
          change: `${delta >= 0 ? '+' : ''}${pct}%`,
          up: delta >= 0,
        }
      })
      setFlash(true)
      setTimeout(() => setFlash(false), 600)
    }, 8000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex items-center gap-2 text-[9px] tracking-[1px] uppercase">
      <span className="text-ivory/20">Gold MCX</span>
      <AnimatePresence mode="wait">
        <motion.span
          key={rate.per10g}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={{ duration: 0.2 }}
          className={`font-mono font-medium transition-colors ${flash ? 'text-gold-400' : 'text-ivory/50'}`}
        >
          ₹{rate.per10g.toLocaleString('en-IN')}/10g
        </motion.span>
      </AnimatePresence>
      <span className={`flex items-center gap-0.5 ${rate.up ? 'text-emerald-400' : 'text-red-400'}`}>
        {rate.up ? <TrendingUp size={9} /> : <TrendingDown size={9} />}
        {rate.change}
      </span>
    </div>
  )
}
