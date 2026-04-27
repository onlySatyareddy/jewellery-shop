import { useEffect, useRef, useCallback } from 'react'
import { io } from 'socket.io-client'
import { useAuthStore } from '../context/cartStore'

let globalSocket = null

// ── Singleton socket connection ───────────────────────
const getSocket = (token) => {
  if (!globalSocket || !globalSocket.connected) {
    globalSocket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000', {
      auth: { token },
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      timeout: 10000,
    })
  }
  return globalSocket
}

// ════════════════════════════════════════════════════
// useSocket — general connection hook
// ════════════════════════════════════════════════════
export function useSocket() {
  const token = useAuthStore((s) => s.token)
  const socketRef = useRef(null)

  useEffect(() => {
    socketRef.current = getSocket(token)

    socketRef.current.on('connect', () => {
      console.log('Socket connected:', socketRef.current.id)
    })

    socketRef.current.on('connect_error', (err) => {
      console.warn('Socket connection error:', err.message)
    })

    socketRef.current.on('disconnect', (reason) => {
      console.log('Socket disconnected:', reason)
    })

    return () => {
      // Don't disconnect on unmount — keep singleton alive
    }
  }, [token])

  const emit = useCallback((event, data) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit(event, data)
    }
  }, [])

  const on = useCallback((event, handler) => {
    socketRef.current?.on(event, handler)
    return () => socketRef.current?.off(event, handler)
  }, [])

  const off = useCallback((event, handler) => {
    socketRef.current?.off(event, handler)
  }, [])

  return { socket: socketRef.current, emit, on, off }
}

// ════════════════════════════════════════════════════
// useOrderTracking — subscribe to live order updates
// ════════════════════════════════════════════════════
export function useOrderTracking(orderId, { onStatusUpdate, onPaymentConfirmed, onProductionUpdate } = {}) {
  const { emit, on, off } = useSocket()

  useEffect(() => {
    if (!orderId) return

    // Join order room
    emit('order:track', { orderId })

    // Register handlers
    const handleStatus = (data) => {
      console.log('Order status update:', data)
      onStatusUpdate?.(data)
    }

    const handlePayment = (data) => {
      console.log('Payment confirmed:', data)
      onPaymentConfirmed?.(data)
    }

    const handleProduction = (data) => {
      console.log('Production update:', data)
      onProductionUpdate?.(data)
    }

    const cleanStatus = on('order:status-update', handleStatus)
    const cleanPayment = on('payment:confirmed', handlePayment)
    const cleanProduction = on('production:update', handleProduction)

    return () => {
      emit('order:untrack', { orderId })
      cleanStatus?.()
      cleanPayment?.()
      cleanProduction?.()
    }
  }, [orderId, emit, on, onStatusUpdate, onPaymentConfirmed, onProductionUpdate])
}

// ════════════════════════════════════════════════════
// useAdminNotifications — admin dashboard real-time feed
// ════════════════════════════════════════════════════
export function useAdminNotifications({ onNewOrder, onPayment, onTaskUpdate } = {}) {
  const { on } = useSocket()
  const user = useAuthStore((s) => s.user)

  useEffect(() => {
    if (user?.role !== 'admin') return

    const cleanOrder = on('order:updated', (data) => {
      console.log('Admin: order updated', data)
      onNewOrder?.(data)
    })

    const cleanPayment = on('payment:received', (data) => {
      console.log('Admin: payment received', data)
      onPayment?.(data)
    })

    const cleanTask = on('task:updated', (data) => {
      console.log('Admin: task updated', data)
      onTaskUpdate?.(data)
    })

    return () => {
      cleanOrder?.()
      cleanPayment?.()
      cleanTask?.()
    }
  }, [user, on, onNewOrder, onPayment, onTaskUpdate])
}

// ════════════════════════════════════════════════════
// useWorkerTasks — worker panel real-time updates
// ════════════════════════════════════════════════════
export function useWorkerTasks({ onTaskAssigned } = {}) {
  const { on, emit } = useSocket()
  const user = useAuthStore((s) => s.user)

  useEffect(() => {
    if (user?.role !== 'worker') return

    const clean = on('task:assigned', (data) => {
      console.log('Worker: new task assigned', data)
      onTaskAssigned?.(data)
    })

    return () => clean?.()
  }, [user, on, onTaskAssigned])

  const updateTask = useCallback(
    (taskId, status, workerNotes) => {
      emit('task:update', { taskId, status, workerNotes })
    },
    [emit]
  )

  return { updateTask }
}

export default useSocket
