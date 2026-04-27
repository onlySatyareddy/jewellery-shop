import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag, User, Gem } from 'lucide-react'
import { useCartStore } from '@/context/cartStore'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()
  const { items } = useCartStore()

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  // Track scroll for styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/collection', label: 'Collection' },
    { path: '/studio/new', label: 'Studio' },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-luxury-black/90 backdrop-blur-xl border-b border-gold-400/20 shadow-luxury'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <Gem size={28} className="text-gold-400 transition-transform duration-300 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gold-400/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl tracking-[0.15em] text-white font-semibold">
                  SHAYAM
                </span>
                <span className="text-caption text-gold-300/60 tracking-[0.3em] uppercase">
                  Jewellery
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-10">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative text-label font-medium tracking-wider uppercase transition-all duration-300 ${
                    isActive(link.path)
                      ? 'text-gold-300'
                      : 'text-white/60 hover:text-gold-200'
                  }`}
                >
                  {link.label}
                  {isActive(link.path) && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gold-400 to-transparent"
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-5">
              {/* Cart */}
              <Link to="/cart" className="relative p-3 text-white/70 hover:text-gold-300 transition-colors group">
                <ShoppingBag size={24} />
                {items.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-6 h-6 bg-gradient-to-r from-gold-400 to-gold-300 text-luxury-black text-xs font-bold flex items-center justify-center rounded-full shadow-gold group-hover:scale-110 transition-transform">
                    {items.length}
                  </span>
                )}
              </Link>

              {/* Account */}
              <Link to="/login" className="hidden md:flex items-center gap-2 p-3 text-white/70 hover:text-gold-300 transition-colors">
                <User size={24} />
              </Link>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2 text-ivory/60 hover:text-ivory transition-colors"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-luxury-black/98 backdrop-blur-2xl"
              onClick={() => setIsOpen(false)}
            />

            {/* Gold glow effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />

            {/* Menu Content */}
            <div className="relative flex flex-col items-center justify-center h-full gap-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                >
                  <Link
                    to={link.path}
                    className={`text-3xl font-display tracking-widest uppercase transition-colors ${
                      isActive(link.path) 
                        ? 'text-gold-300 text-shadow-gold' 
                        : 'text-white/80 hover:text-gold-200'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-8 mt-12 pt-8 border-t border-gold-400/20"
              >
                <Link
                  to="/cart"
                  className="flex items-center gap-3 text-white/60 hover:text-gold-300 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <ShoppingBag size={24} />
                  <span className="text-body font-medium">Cart ({items.length})</span>
                </Link>
                <Link
                  to="/login"
                  className="flex items-center gap-3 text-white/60 hover:text-gold-300 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  <User size={24} />
                  <span className="text-body font-medium">Account</span>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
