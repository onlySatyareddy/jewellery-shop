import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Clock, AlertCircle, Hammer, Package, ChevronDown, ChevronUp } from 'lucide-react'
import { useAuthStore } from '@/context/cartStore'
import { useWorkerTasks } from './useSocket'
import toast from 'react-hot-toast'

const STAGES = ['Wax Casting', 'Metal Casting', 'Filing & Finishing', 'Stone Setting', 'Polishing', 'Quality Check', 'Packaging']

const PRIORITY_STYLES = {
  Urgent: 'text-red-400 bg-red-400/10 border-red-400/20',
  High:   'text-amber-400 bg-amber-400/10 border-amber-400/20',
  Normal: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Low:    'text-ivory/30 bg-ivory/5 border-ivory/10',
}

const STATUS_STYLES = {
  Pending:     'text-ivory/40 bg-ivory/5 border-ivory/10',
  'In Progress': 'text-gold-400 bg-gold-400/10 border-gold-400/20',
  Completed:   'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  Blocked:     'text-red-400 bg-red-400/10 border-red-400/20',
}

// Mock tasks — replace with API call useMyTasks()
const MOCK_TASKS = [
  {
    _id: 't1',
    orderId: { orderNumber: 'SJ-2848', customization: { material: { label: '18k Rose Gold' }, stone: { label: 'Diamond' }, size: '7' } },
    stage: 'Metal Casting',
    priority: 'High',
    status: 'In Progress',
    deadline: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Use casting grain batch #RG-2024-04. Customer requested slightly thicker shank (2.8mm).',
    workerNotes: 'Wax model cast. Moving to investment now.',
  },
  {
    _id: 't2',
    orderId: { orderNumber: 'SJ-2846', customization: { material: { label: '18k Yellow Gold' }, stone: { label: 'Diamond Pavé' } } },
    stage: 'Filing & Finishing',
    priority: 'Normal',
    status: 'Pending',
    deadline: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'Standard crescent pendant. Polish to mirror finish on front face.',
    workerNotes: '',
  },
  {
    _id: 't3',
    orderId: { orderNumber: 'SJ-2840', customization: { material: { label: '18k White Gold' }, stone: { label: 'Diamond' }, size: '6' } },
    stage: 'Stone Setting',
    priority: 'Urgent',
    status: 'Blocked',
    deadline: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    notes: 'URGENT — customer wedding on May 3rd. Stone inventory: check if 0.5ct VS1 available in vault.',
    workerNotes: 'Waiting for stone — spoke to Kavya ji.',
  },
]

function TaskCard({ task, onUpdate }) {
  const [expanded, setExpanded] = useState(task.status === 'In Progress')
  const [notes, setNotes] = useState(task.workerNotes || '')
  const [updating, setUpdating] = useState(false)
  const deadlineDate = new Date(task.deadline)
  const isOverdue = deadlineDate < new Date() && task.status !== 'Completed'
  const daysLeft = Math.ceil((deadlineDate - new Date()) / (1000 * 60 * 60 * 24))

  const handleStatusChange = async (newStatus) => {
    setUpdating(true)
    await new Promise((r) => setTimeout(r, 600)) // Optimistic UI
    onUpdate(task._id, newStatus, notes)
    toast.success(`Task marked as ${newStatus}`, {
      style: { background: '#1A1410', color: '#EDE6D8', border: '1px solid rgba(201,168,76,0.3)', fontFamily: 'Jost' },
    })
    setUpdating(false)
  }

  return (
    <motion.div
      layout
      className={`border transition-all ${
        task.status === 'Blocked' ? 'border-red-400/20' :
        task.status === 'Completed' ? 'border-emerald-400/10 opacity-60' :
        task.status === 'In Progress' ? 'border-gold-400/25' :
        'border-gold-400/10'
      } bg-onyx-900/40`}
    >
      {/* Header */}
      <div
        className="flex items-start gap-4 p-5 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="text-gold-400/60 text-[10px] font-mono">{task.orderId.orderNumber}</span>
            <span className={`text-[9px] px-2 py-0.5 border tracking-[1px] uppercase ${PRIORITY_STYLES[task.priority]}`}>
              {task.priority}
            </span>
            <span className={`text-[9px] px-2 py-0.5 border tracking-[1px] uppercase ${STATUS_STYLES[task.status]}`}>
              {task.status}
            </span>
          </div>
          <h3 className="text-ivory/80 font-medium text-sm">{task.stage}</h3>
          <div className="flex items-center gap-4 mt-1.5 flex-wrap">
            <span className="text-ivory/30 text-[10px]">
              {task.orderId.customization?.material?.label}
              {task.orderId.customization?.stone ? ` · ${task.orderId.customization.stone.label}` : ''}
              {task.orderId.customization?.size ? ` · Size ${task.orderId.customization.size}` : ''}
            </span>
          </div>
        </div>

        <div className="text-right flex-shrink-0">
          <div className={`text-[10px] ${isOverdue ? 'text-red-400' : daysLeft <= 2 ? 'text-amber-400' : 'text-ivory/30'}`}>
            {isOverdue ? `${Math.abs(daysLeft)}d overdue` : daysLeft === 0 ? 'Due today' : `${daysLeft}d left`}
          </div>
          <div className="text-ivory/20 text-[9px] mt-0.5">
            {deadlineDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </div>
          <div className="mt-2">
            {expanded ? <ChevronUp size={13} className="text-ivory/25 ml-auto" /> : <ChevronDown size={13} className="text-ivory/25 ml-auto" />}
          </div>
        </div>
      </div>

      {/* Expanded content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-gold-400/8"
          >
            <div className="p-5 space-y-4">
              {/* Admin notes */}
              {task.notes && (
                <div>
                  <p className="text-[9px] tracking-[2px] uppercase text-ivory/25 mb-1.5">Admin Notes</p>
                  <p className="text-ivory/45 text-sm leading-relaxed border-l-2 border-gold-400/20 pl-3">
                    {task.notes}
                  </p>
                </div>
              )}

              {/* Worker notes input */}
              <div>
                <label className="block text-[9px] tracking-[2px] uppercase text-ivory/25 mb-1.5">
                  Your Progress Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add your progress notes here..."
                  className="input-luxury resize-none text-sm"
                />
              </div>

              {/* Action buttons */}
              {task.status !== 'Completed' && (
                <div className="flex items-center gap-3 flex-wrap">
                  {task.status === 'Pending' && (
                    <button
                      onClick={() => handleStatusChange('In Progress')}
                      disabled={updating}
                      className="btn-gold py-2.5 px-5 text-xs disabled:opacity-60"
                    >
                      {updating ? (
                        <div className="w-3 h-3 border-2 border-onyx-800/40 border-t-onyx-800 rounded-full animate-spin" />
                      ) : (
                        <span>Start Work</span>
                      )}
                    </button>
                  )}

                  {task.status === 'In Progress' && (
                    <button
                      onClick={() => handleStatusChange('Completed')}
                      disabled={updating}
                      className="btn-gold py-2.5 px-5 text-xs disabled:opacity-60"
                    >
                      {updating ? (
                        <div className="w-3 h-3 border-2 border-onyx-800/40 border-t-onyx-800 rounded-full animate-spin" />
                      ) : (
                        <>
                          <CheckCircle2 size={12} />
                          <span>Mark Complete</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    onClick={() => handleStatusChange(task.status === 'Blocked' ? 'In Progress' : 'Blocked')}
                    className={`btn-outline py-2.5 px-4 text-xs ${task.status === 'Blocked' ? 'text-emerald-400 border-emerald-400/40' : 'text-red-400 border-red-400/20'}`}
                  >
                    {task.status === 'Blocked' ? 'Unblock' : 'Report Block'}
                  </button>
                </div>
              )}

              {task.status === 'Completed' && (
                <div className="flex items-center gap-2 text-emerald-400 text-xs">
                  <CheckCircle2 size={14} />
                  <span>Stage completed</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function WorkshopPanel() {
  const [tasks, setTasks] = useState(MOCK_TASKS)
  const [filter, setFilter] = useState('all')
  const user = useAuthStore((s) => s.user)

  const { updateTask } = useWorkerTasks({
    onTaskAssigned: (data) => {
      toast(`New task assigned: ${data.stage} for order ${data.orderNumber}`, {
        icon: '🔨',
        style: { background: '#1A1410', color: '#EDE6D8', border: '1px solid rgba(201,168,76,0.3)', fontFamily: 'Jost' },
        duration: 5000,
      })
    },
  })

  const handleUpdate = useCallback((taskId, newStatus, workerNotes) => {
    setTasks((prev) =>
      prev.map((t) => t._id === taskId ? { ...t, status: newStatus, workerNotes } : t)
    )
    updateTask(taskId, newStatus, workerNotes)
  }, [updateTask])

  const filtered = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter)

  const counts = {
    pending: tasks.filter((t) => t.status === 'Pending').length,
    inProgress: tasks.filter((t) => t.status === 'In Progress').length,
    blocked: tasks.filter((t) => t.status === 'Blocked').length,
    completed: tasks.filter((t) => t.status === 'Completed').length,
  }

  return (
    <div className="min-h-screen bg-onyx-800 pt-28 pb-24">
      <div className="max-w-3xl mx-auto px-8">
        {/* Header */}
        <div className="mb-8">
          <p className="text-[9px] tracking-[3px] uppercase text-gold-400/50 mb-2">Artisan Panel</p>
          <h1 className="font-display font-light text-ivory text-3xl">
            My Tasks, <em className="text-gold-400">{user?.name?.split(' ')[0] || 'Artisan'}</em>
          </h1>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3 mb-8">
          {[
            { label: 'Pending', count: counts.pending, icon: Clock, color: 'text-ivory/40' },
            { label: 'In Progress', count: counts.inProgress, icon: Hammer, color: 'text-gold-400' },
            { label: 'Blocked', count: counts.blocked, icon: AlertCircle, color: 'text-red-400' },
            { label: 'Completed', count: counts.completed, icon: CheckCircle2, color: 'text-emerald-400' },
          ].map(({ label, count, icon: Icon, color }) => (
            <div key={label} className="bg-onyx-900/50 border border-gold-400/8 p-4 text-center">
              <Icon size={16} className={`mx-auto mb-2 ${color}`} strokeWidth={1.5} />
              <div className={`font-display text-xl ${color}`}>{count}</div>
              <div className="text-ivory/20 text-[9px] tracking-[1px] uppercase mt-0.5">{label}</div>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-0 border-b border-gold-400/10 mb-6">
          {['all', 'Pending', 'In Progress', 'Blocked', 'Completed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-3 text-[9px] tracking-[2px] uppercase border-b-2 transition-all ${
                filter === f
                  ? 'border-gold-400 text-gold-400'
                  : 'border-transparent text-ivory/25 hover:text-ivory/50'
              }`}
            >
              {f === 'all' ? 'All' : f}
            </button>
          ))}
        </div>

        {/* Task list */}
        <div className="space-y-3">
          <AnimatePresence>
            {filtered.length > 0 ? filtered.map((task) => (
              <TaskCard key={task._id} task={task} onUpdate={handleUpdate} />
            )) : (
              <div className="text-center py-16">
                <Package className="mx-auto text-gold-400/20 mb-3" size={32} strokeWidth={1} />
                <p className="text-ivory/30 text-sm">No tasks in this category.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
