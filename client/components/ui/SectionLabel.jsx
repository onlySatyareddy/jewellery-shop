import React from 'react'

export default function SectionLabel({ children, center = false }) {
  return (
    <div className={`flex items-center gap-4 ${center ? 'justify-center' : ''}`}>
      <div className="w-8 h-px bg-gradient-to-r from-transparent to-gold-400/50" />
      <span className="text-label font-medium text-gold-300/80 tracking-widest uppercase">
        {children}
      </span>
      <div className="w-8 h-px bg-gradient-to-l from-transparent to-gold-400/50" />
    </div>
  )
}
