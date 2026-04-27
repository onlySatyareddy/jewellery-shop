import { Suspense, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, ContactShadows, PresentationControls } from '@react-three/drei'
import { X, RotateCcw, ZoomIn, ZoomOut, Sun } from 'lucide-react'
import ProductJewel from '@/components/3d/ProductJewel'

const ENVS = ['studio', 'sunset', 'dawn', 'city', 'forest']

export default function ModelViewerModal({ isOpen, onClose, metalColor, gemColor, productName }) {
  const [env, setEnv] = useState('studio')
  const [autoRotate, setAutoRotate] = useState(true)
  const [zoom, setZoom] = useState(4)

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center"
        onClick={onClose}
      >
        {/* Backdrop */}
        <div className="absolute inset-0 bg-onyx-900/95 backdrop-blur-sm" />

        {/* Modal */}
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-3xl h-[80vh] mx-4"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 py-4">
            <div>
              <p className="text-[9px] tracking-[3px] uppercase text-gold-400/50">3D Viewer</p>
              <p className="text-ivory/70 text-sm font-display font-light">{productName}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 border border-gold-400/15 text-ivory/40 hover:text-ivory hover:border-gold-400/40 transition-all"
            >
              <X size={15} />
            </button>
          </div>

          {/* Canvas */}
          <div className="w-full h-full border border-gold-400/10">
            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-gold-400/30 text-[10px] tracking-[3px] uppercase animate-pulse">
                  Loading Model
                </span>
              </div>
            }>
              <Canvas
                camera={{ position: [0, 0, zoom], fov: 40 }}
                gl={{ antialias: true, alpha: true }}
              >
                <ambientLight intensity={0.4} />
                <directionalLight position={[5, 8, 5]} intensity={2.5} color="#FFF5E0" />
                <directionalLight position={[-3, -2, -3]} intensity={0.8} color="#FFE4A0" />
                <pointLight position={[0, 0, 3]} intensity={1.5} />

                <PresentationControls
                  global
                  speed={1.5}
                  zoom={1.2}
                  rotation={[0, 0, 0]}
                  polar={[-Math.PI / 4, Math.PI / 4]}
                  azimuth={[-Math.PI / 2, Math.PI / 2]}
                >
                  <ProductJewel
                    metalColor={metalColor || '#C9A84C'}
                    gemColor={gemColor || '#F0F0FF'}
                    lighting={env}
                  />
                </PresentationControls>

                <OrbitControls
                  autoRotate={autoRotate}
                  autoRotateSpeed={1}
                  enablePan={false}
                  minDistance={2}
                  maxDistance={9}
                  enableDamping
                  dampingFactor={0.05}
                />

                <ContactShadows
                  position={[0, -1.8, 0]}
                  opacity={0.25}
                  scale={5}
                  blur={2.5}
                  color="#C9A84C"
                />

                <Environment preset={env} />
              </Canvas>
            </Suspense>
          </div>

          {/* Controls bar */}
          <div className="absolute bottom-0 left-0 right-0 px-6 py-4 flex items-center justify-between">
            {/* Environment switcher */}
            <div className="flex items-center gap-2">
              <Sun size={12} className="text-gold-400/40" />
              <div className="flex gap-1">
                {ENVS.map((e) => (
                  <button
                    key={e}
                    onClick={() => setEnv(e)}
                    className={`px-2.5 py-1 text-[8px] tracking-[1.5px] uppercase border transition-all ${
                      env === e
                        ? 'border-gold-400/50 bg-gold-400/10 text-gold-400'
                        : 'border-gold-400/10 text-ivory/25 hover:text-ivory/50'
                    }`}
                  >
                    {e}
                  </button>
                ))}
              </div>
            </div>

            {/* Zoom + rotate */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoom((z) => Math.min(z + 0.8, 8))}
                className="p-1.5 border border-gold-400/10 text-ivory/30 hover:text-ivory/60 transition-colors"
              >
                <ZoomOut size={12} />
              </button>
              <button
                onClick={() => setZoom((z) => Math.max(z - 0.8, 1.5))}
                className="p-1.5 border border-gold-400/10 text-ivory/30 hover:text-ivory/60 transition-colors"
              >
                <ZoomIn size={12} />
              </button>
              <button
                onClick={() => setAutoRotate((r) => !r)}
                className={`p-1.5 border transition-all ${
                  autoRotate
                    ? 'border-gold-400/40 text-gold-400'
                    : 'border-gold-400/10 text-ivory/25'
                }`}
              >
                <RotateCcw size={12} />
              </button>
            </div>
          </div>

          {/* Corner accents */}
          {['top-0 left-0 border-t border-l', 'top-0 right-0 border-t border-r',
            'bottom-0 left-0 border-b border-l', 'bottom-0 right-0 border-b border-r'].map((cls, i) => (
            <div key={i} className={`absolute w-6 h-6 border-gold-400/40 z-20 ${cls}`} />
          ))}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
