// ════════════════════════════════════════════════════
// CUSTOM HOOKS INDEX
// ════════════════════════════════════════════════════

// Data fetching hooks
export { useProducts, useProduct, useOrder, useMyOrders, useUserDashboard } from './useApi'
export { useDebounce, useIntersection, useScrollProgress, useLocalStorage, useMediaQuery } from './useApi'
export { usePriceCalculator, useGoldRate } from './useApi'

// Socket hooks
export { useSocket, useOrderTracking, useAdminNotifications, useWorkerTasks } from './useSocket'

// Auth hook
export { useAuth } from './useAuth'

// Cart hook
export { useCart } from './useCart'
