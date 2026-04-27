import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { CartStoreProvider } from './context/cartStore'

// Components
import Navbar from './components/ui/Navbar'

// Pages
import LandingPage from './LandingPage'
import ProductDetailPage from './ProductDetailPage'
import CartPage from './CartPage'
import CustomizationStudio from './CustomizationStudio'
import OrderTrackingPage from './OrderTrackingPage'
import AdminDashboard from './AdminDashboard'
import WorkshopPanel from './WorkshopPanel'
import GoldRateTicker from './GoldRateTicker'

// Lazy loaded pages
const CollectionPage = lazy(() => import('./CollectionPage'))
const LoginPage = lazy(() => import('./LoginPage'))

// Loading fallback
const PageLoader = () => (
  <div className="min-h-screen bg-onyx-800 flex items-center justify-center">
    <div className="text-gold-400/30 text-[10px] tracking-[3px] uppercase animate-pulse">
      Loading...
    </div>
  </div>
)

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartStoreProvider>
        <Router>
          <div className="min-h-screen bg-onyx-800">
            <GoldRateTicker />
            <Navbar />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/collection" element={<CollectionPage />} />
                <Route path="/product/:id" element={<ProductDetailPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/studio/:id" element={<CustomizationStudio />} />
                <Route path="/studio/new" element={<CustomizationStudio />} />
                <Route path="/track/:orderId" element={<OrderTrackingPage />} />
                <Route path="/login" element={<LoginPage />} />

                {/* Admin Routes */}
                <Route path="/admin/*" element={<AdminDashboard />} />

                {/* Worker Routes */}
                <Route path="/workshop" element={<WorkshopPanel />} />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </div>
        </Router>
      </CartStoreProvider>
    </QueryClientProvider>
  )
}

export default App
