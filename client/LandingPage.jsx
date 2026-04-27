import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useQuery } from '@tanstack/react-query'
import { ArrowRight, Play } from 'lucide-react'
import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'

import HeroJewel from '@/components/3d/HeroJewel'
import SectionLabel from '@/components/ui/SectionLabel'
import ProductCard from '@/components/ui/ProductCard'
import StatCounter from '@/components/ui/StatCounter'
import { productAPI } from '@services/api'

gsap.registerPlugin(ScrollTrigger)

// ── Fetch featured products from API ─────────────────────────
const fetchFeaturedProducts = async () => {
  const response = await productAPI.featured()
  // Transform API response to match ProductCard expected format
  return response.data.products.map(p => ({
    id: p._id,
    name: p.name,
    category: p.category,
    material: p.specifications?.find(s => s.label === 'Material')?.value || 'Gold',
    price: p.basePrice + p.makingCharge,
    image: p.thumbnail || p.images?.[0] || '/images/placeholder.jpg',
    tag: p.isFeatured ? 'Featured' : null,
  }))
}

const STORY_SECTIONS = [
  {
    num: '01',
    title: 'Origin of Gold',
    subtitle: 'From Earth\'s Core',
    body: 'Each piece begins with ethically sourced gold, traced from mine to masterpiece. We partner with certified suppliers committed to responsible extraction and fair trade practices.',
    accent: 'Mine → Refinery → Atelier',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800&q=80',
  },
  {
    num: '02',
    title: 'The Design',
    subtitle: 'Where Art Breathes',
    body: 'Our master designers merge centuries-old Rajasthani craftsmanship with contemporary forms. Every curve, every setting, every proportion is deliberated for weeks before a single gram of gold is touched.',
    accent: 'Concept → Wax Model → 3D Render',
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800&q=80',
  },
  {
    num: '03',
    title: 'Hand-Crafted',
    subtitle: 'By Artisan Hands',
    body: 'Forty-seven individual steps. Three quality checkpoints. One piece of jewellery that will outlast generations. Our artisans average 22 years of dedicated craft in our Jaipur atelier.',
    accent: 'Casting → Setting → Polishing',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
  },
  {
    num: '04',
    title: 'Yours, Forever',
    subtitle: 'The Luxury Reveal',
    body: 'Delivered in a hand-stitched velvet box, accompanied by a certificate of authenticity and a lifetime maintenance pledge. Not just jewellery — an heirloom.',
    accent: 'Certified → Insured → Delivered',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
  },
]

export default function LandingPage() {
  const containerRef = useRef(null)
  const storyRef = useRef(null)
  const { scrollYProgress } = useScroll()

  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95])

  // ── Fetch featured products ────────────────────────
  const { data: featuredProducts, isLoading: featuredLoading } = useQuery({
    queryKey: ['featured-products'],
    queryFn: fetchFeaturedProducts,
  })

  // ── GSAP Scroll Story ──────────────────────────────
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Story panels pin
      const panels = gsap.utils.toArray('.story-panel')

      panels.forEach((panel, i) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: panel,
            start: 'top 70%',
            end: 'bottom 30%',
            toggleActions: 'play none none reverse',
          },
        })

        tl.fromTo(
          panel.querySelector('.story-num'),
          { opacity: 0, x: -40 },
          { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }
        )
          .fromTo(
            panel.querySelector('.story-title'),
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
            '-=0.5'
          )
          .fromTo(
            panel.querySelector('.story-body'),
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
            '-=0.5'
          )
          .fromTo(
            panel.querySelector('.story-accent'),
            { opacity: 0, x: 20 },
            { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' },
            '-=0.4'
          )
      })

      // Horizontal scrolling product strip
      const strip = document.querySelector('.products-strip')
      if (strip) {
        gsap.to(strip, {
          x: () => -(strip.scrollWidth - strip.parentElement.offsetWidth) + 'px',
          ease: 'none',
          scrollTrigger: {
            trigger: '.products-section',
            start: 'top top',
            end: () => '+=' + strip.scrollWidth,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
          },
        })
      }
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-luxury-black">
      {/* ══════════════════════════════════════════════ */}
      {/* HERO SECTION - LUXURY DESIGN                   */}
      {/* ══════════════════════════════════════════════ */}
      <motion.section
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        {/* Luxury Background with Gradient & Glow */}
        <div className="absolute inset-0 bg-luxury-gradient" />
        <div className="absolute inset-0 bg-gold-radial" />
        <div className="absolute inset-0 bg-luxury-mesh" />
        
        {/* Gold ambient glow */}
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-gold-400/3 rounded-full blur-[100px]" />

        {/* 3D Canvas — Right Side */}
        <div className="absolute right-0 top-0 bottom-0 w-full lg:w-3/5 opacity-90">
          <Suspense fallback={null}>
            <Canvas
              camera={{ position: [0, 0, 5], fov: 45 }}
              gl={{ antialias: true, alpha: true }}
              style={{ background: 'transparent' }}
            >
              <HeroJewel />
            </Canvas>
          </Suspense>
        </div>

        {/* Hero Content — Left */}
        <div className="relative z-10 max-w-screen-xl mx-auto px-8 lg:px-16 w-full pt-32">
          <div className="max-w-xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <SectionLabel>Handcrafted in Jaipur · Est. 1987</SectionLabel>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-medium text-white mt-8 mb-4 text-hero-mobile lg:text-hero leading-tight"
            >
              Where Gold
              <br />
              <em className="text-gradient-shimmer not-italic">Tells Stories</em>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="ornament my-8 max-w-xs"
            >
              <div className="ornament-line" />
              <div className="ornament-diamond" />
              <div className="ornament-line" />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="font-body font-light text-white/60 text-body-lg leading-relaxed max-w-md"
            >
              Explore our collection in immersive 3D. Customize your dream piece, 
              watch it come to life, and wear a story only you can tell.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-wrap items-center gap-4 mt-12"
            >
              <Link to="/collection">
                <button className="btn-gold">
                  <span>Explore Collection</span>
                  <ArrowRight size={18} />
                </button>
              </Link>
              <Link to="/studio/new">
                <button className="btn-outline">
                  <Play size={16} fill="currentColor" />
                  <span>Design Yours</span>
                </button>
              </Link>
            </motion.div>

            {/* Quick stats - Luxury Style */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.5 }}
              className="flex items-center gap-10 mt-20"
            >
              {[
                { val: '2400+', label: 'Designs' },
                { val: '36yr', label: 'Atelier' },
                { val: '50K+', label: 'Families' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-display font-light text-gold-300 text-3xl">{s.val}</div>
                  <div className="text-white/40 text-label tracking-wider uppercase mt-2">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator - Improved */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <span className="text-white/40 text-label tracking-widest uppercase">Scroll</span>
          <div className="w-px h-20 bg-gradient-to-b from-gold-400/60 to-transparent" />
        </motion.div>
      </motion.section>

      {/* ══════════════════════════════════════════════ */}
      {/* MARQUEE STRIP - LUXURY                         */}
      {/* ══════════════════════════════════════════════ */}
      <div className="border-y border-gold-400/20 py-5 overflow-hidden bg-luxury-dark/30">
        <div className="flex gap-16 animate-[marquee_25s_linear_infinite] whitespace-nowrap">
          {Array(3).fill(null).map((_, i) => (
            <div key={i} className="flex items-center gap-16 flex-shrink-0">
              {['Gold Rings', 'Diamond Necklaces', 'Custom Designs', 'Bridal Sets', 'Silver Anklets', 'Gem Bracelets', 'Royal Kundan', 'Temple Jewellery'].map((t) => (
                <span key={t} className="flex items-center gap-6">
                  <span className="text-gold-300/70 text-label tracking-widest uppercase">{t}</span>
                  <span className="w-2 h-2 bg-gold-400/50 rotate-45 inline-block" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════════ */}
      {/* CINEMATIC STORY SECTIONS - LUXURY             */}
      {/* ══════════════════════════════════════════════ */}
      <section ref={storyRef} className="section-padding bg-luxury-gradient relative">
        {/* Gold ambient glow */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-gold-400/3 rounded-full blur-[150px] -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-gold-400/2 rounded-full blur-[120px]" />
        
        <div className="max-w-screen-xl mx-auto px-8 lg:px-16 relative z-10">
          <div className="text-center mb-24 reveal">
            <SectionLabel center>The Shayam Process</SectionLabel>
            <h2 className="font-display font-medium text-white mt-8 text-section-mobile lg:text-section">
              From Earth to <em className="text-gradient-gold">Eternity</em>
            </h2>
          </div>

          <div className="space-y-32">
            {STORY_SECTIONS.map((s, i) => (
              <div
                key={s.num}
                className={`story-panel grid lg:grid-cols-2 gap-16 items-center ${
                  i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                {/* Visual side */}
                <div className="relative aspect-square max-w-lg mx-auto lg:mx-0 w-full">
                  <div className="absolute inset-0 border border-gold-400/20 rotate-3 rounded-lg" />
                  <div className="absolute inset-4 bg-luxury-surface/50 glass rounded-lg overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover rounded-lg"
                      loading="lazy"
                    />
                  </div>
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-gold-400/60 rounded-tl-lg" />
                  <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-gold-400/60 rounded-tr-lg" />
                  <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-gold-400/60 rounded-bl-lg" />
                  <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-gold-400/60 rounded-br-lg" />
                </div>

                {/* Text side */}
                <div className={i % 2 === 1 ? 'lg:pr-8' : 'lg:pl-8'}>
                  <div className="story-num font-display font-light text-gold-400/10 text-[140px] leading-none -mb-10 opacity-0">
                    {s.num}
                  </div>
                  <h3 className="story-title font-display font-medium text-white opacity-0 text-subsection lg:text-section-mobile">
                    {s.title}
                    <br />
                    <em className="text-gold-300/80 text-[0.6em] not-italic">{s.subtitle}</em>
                  </h3>
                  <p className="story-body font-body font-light text-white/60 text-body-lg leading-relaxed mt-6 max-w-md opacity-0">
                    {s.body}
                  </p>
                  <div className="story-accent mt-10 opacity-0">
                    <div className="ornament max-w-xs">
                      <div className="ornament-line" />
                      <div className="ornament-diamond" />
                      <div className="ornament-line" />
                    </div>
                    <p className="text-gold-300/70 text-label tracking-widest uppercase mt-5">
                      {s.accent}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* FEATURED COLLECTION - LUXURY                  */}
      {/* ══════════════════════════════════════════════ */}
      <section className="section-padding border-t border-gold-400/20 bg-luxury-black relative">
        {/* Subtle gold glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold-400/3 rounded-full blur-[120px]" />
        
        <div className="max-w-screen-xl mx-auto px-8 lg:px-16 relative z-10">
          <div className="flex items-end justify-between mb-16 reveal">
            <div>
              <SectionLabel>Curated For You</SectionLabel>
              <h2 className="font-display font-medium text-white mt-6 text-section-mobile lg:text-section">
                The Edit
              </h2>
            </div>
            <Link to="/collection" className="btn-outline hidden lg:inline-flex">
              <span>View All</span>
              <ArrowRight size={18} />
            </Link>
          </div>

          {/* Loading State */}
          {featuredLoading && (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-2 border-gold-400/30 border-t-gold-400 rounded-full animate-spin mx-auto" />
            </div>
          )}

          {/* Featured Products Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {featuredProducts?.map((product, i) => (
              <motion.div
                key={product.id}
                className="reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16 lg:hidden">
            <Link to="/collection" className="btn-outline">
              <span>View All</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* STATS SECTION - LUXURY                        */}
      {/* ══════════════════════════════════════════════ */}
      <section className="section-padding border-t border-gold-400/20 bg-luxury-dark/50 relative">
        {/* Radial glow from center */}
        <div className="absolute inset-0 bg-gold-radial opacity-50" />
        
        <div className="max-w-screen-xl mx-auto px-8 lg:px-16 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {[
              { value: 2400, suffix: '+', label: 'Unique Designs' },
              { value: 36, suffix: 'yrs', label: 'Atelier Heritage' },
              { value: 50, suffix: 'K+', label: 'Happy Families' },
              { value: 47, suffix: '', label: 'Steps Per Piece' },
            ].map((stat, i) => (
              <StatCounter key={stat.label} {...stat} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* CUSTOMIZATION CTA                              */}
      {/* ══════════════════════════════════════════════ */}
      <section className="section-py relative overflow-hidden border-t border-gold-400/10">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-luxury-mesh opacity-60" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold-400/5 blur-3xl rounded-full" />
        </div>

        <div className="relative max-w-screen-xl mx-auto px-8 lg:px-16 text-center reveal">
          <SectionLabel center>Design Your Legacy</SectionLabel>

          <h2 className="font-display font-light text-ivory mt-6 mb-6"
            style={{ fontSize: 'clamp(32px, 4.5vw, 64px)', lineHeight: 1.1 }}
          >
            Your Vision.
            <br />
            <em className="text-gold-shimmer">Our Craft.</em>
          </h2>

          <p className="font-body font-light text-ivory/40 max-w-md mx-auto text-sm leading-relaxed mb-10">
            Open our 3D Customization Studio. Choose your stone, set your engraving, 
            adjust every detail — and watch your dream piece take form in real time.
          </p>

          <Link to="/studio/new">
            <button className="btn-gold text-sm">
              <span>Enter Studio</span>
              <ArrowRight size={14} />
            </button>
          </Link>

          <div className="mt-12 flex items-center justify-center gap-8 text-ivory/20 text-[10px] tracking-[3px] uppercase">
            <span>3D Real-time Preview</span>
            <span className="w-1 h-1 bg-gold-400/30 rotate-45 inline-block" />
            <span>50% Advance Only</span>
            <span className="w-1 h-1 bg-gold-400/30 rotate-45 inline-block" />
            <span>Live Production Track</span>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════ */}
      {/* TESTIMONIALS                                   */}
      {/* ══════════════════════════════════════════════ */}
      <section className="section-py border-t border-gold-400/10">
        <div className="max-w-screen-xl mx-auto px-8 lg:px-16">
          <div className="text-center mb-16 reveal">
            <SectionLabel center>Worn & Cherished</SectionLabel>
            <h2 className="font-display font-light text-ivory mt-4"
              style={{ fontSize: 'clamp(24px, 3vw, 40px)' }}>
              Stories from Our Family
            </h2>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {[
              {
                quote: 'I designed my wife\'s engagement ring through the studio. Watching it being crafted, step by step, was the most romantic experience of our relationship.',
                name: 'Arjun Mehta',
                city: 'Mumbai',
                piece: 'Custom Diamond Ring',
              },
              {
                quote: 'The 3D viewer is extraordinary. I could rotate my necklace, change the gold tone, zoom into the clasp — before ordering. Zero surprises. All magic.',
                name: 'Priya Sharma',
                city: 'Delhi',
                piece: 'Luna Necklace',
              },
              {
                quote: 'Three generations of our family now wear Shayam pieces. The craftsmanship hasn\'t wavered in 20 years of ordering. That\'s real luxury.',
                name: 'Kavita Reddy',
                city: 'Hyderabad',
                piece: 'Bridal Set',
              },
            ].map((t, i) => (
              <div key={i} className={`reveal reveal-delay-${i + 1}`}>
                <div className="glass p-8 h-full flex flex-col">
                  <div className="text-gold-400 text-4xl font-display leading-none mb-4 opacity-40">"</div>
                  <p className="font-body font-light text-ivory/60 text-sm leading-relaxed flex-1">
                    {t.quote}
                  </p>
                  <div className="mt-8 pt-6 border-t border-gold-400/10">
                    <div className="font-body font-medium text-ivory text-sm">{t.name}</div>
                    <div className="text-ivory/30 text-[10px] tracking-[2px] uppercase mt-1">
                      {t.city} · {t.piece}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Marquee style for tailwind */}
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.33%); }
        }
      `}</style>
    </div>
  )
}
