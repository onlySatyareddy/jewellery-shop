import { useState } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Package, ShoppingBag, Users, BarChart3,
  CreditCard, Settings, Bell, ChevronRight, TrendingUp,
  TrendingDown, AlertCircle, CheckCircle2, Clock, Hammer,
  Upload, Eye, Edit2, Trash2, Plus
} from 'lucide-react'

// ── Mock Data ─────────────────────────────────────────
const STATS = [
  { label: 'Revenue Today', value: '₹4,82,500', change: '+12.4%', up: true },
  { label: 'Active Orders', value: '23', change: '+3 new', up: true },
  { label: 'Pending Approvals', value: '7', change: '-2 resolved', up: false },
  { label: 'In Production', value: '14', change: 'On track', up: true },
]

const RECENT_ORDERS = [
  { id: '#SJ-2847', customer: 'Priya Sharma', item: 'Empress Ring — Rose Gold', amount: 54500, advance: 27250, status: 'Manufacturing', date: '2 hrs ago' },
  { id: '#SJ-2846', customer: 'Arjun Mehta', item: 'Luna Necklace — Yellow Gold', amount: 92000, advance: 46000, status: 'Design Confirmed', date: '4 hrs ago' },
  { id: '#SJ-2845', customer: 'Kavita Reddy', item: 'Custom Bracelet — Platinum', amount: 178000, advance: 89000, status: 'Quality Check', date: '6 hrs ago' },
  { id: '#SJ-2844', customer: 'Rohan Gupta', item: 'Celestial Earrings — Diamond', amount: 68000, advance: 34000, status: 'Ready to Ship', date: '1 day ago' },
  { id: '#SJ-2843', customer: 'Meera Iyer', item: 'Royal Choker — Ruby', amount: 145000, advance: 72500, status: 'Delivered', date: '2 days ago' },
]

const PRODUCTS = [
  { id: 1, name: 'Empress Ring', category: 'Ring', materials: 'Gold/Rose/White/Platinum', price: 48500, stock: 'Made to Order', active: true },
  { id: 2, name: 'Luna Necklace', category: 'Necklace', materials: 'Gold & Diamond', price: 92000, stock: 'Made to Order', active: true },
  { id: 3, name: 'Celestial Bracelet', category: 'Bracelet', materials: 'Silver', price: 32000, stock: 'Made to Order', active: true },
  { id: 4, name: 'Royal Choker', category: 'Necklace', materials: 'Gold & Ruby', price: 145000, stock: 'Made to Order', active: false },
]

const STATUS_COLORS = {
  'Order Placed': 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  'Design Confirmed': 'text-violet-400 bg-violet-400/10 border-violet-400/20',
  'Manufacturing': 'text-amber-400 bg-amber-400/10 border-amber-400/20',
  'Quality Check': 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  'Ready to Ship': 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  'Delivered': 'text-green-400 bg-green-400/10 border-green-400/20',
}

const NAV_ITEMS = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/orders', label: 'Orders', icon: ShoppingBag, badge: 23 },
  { path: '/admin/products', label: 'Products', icon: Package },
  { path: '/admin/upload', label: 'Upload Design', icon: Upload },
  { path: '/admin/workshop', label: 'Workshop', icon: Hammer },
  { path: '/admin/customers', label: 'Customers', icon: Users },
  { path: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/admin/payments', label: 'Payments', icon: CreditCard },
  { path: '/admin/settings', label: 'Settings', icon: Settings },
]

// ── Sidebar ───────────────────────────────────────────
function AdminSidebar() {
  const location = useLocation()

  return (
    <aside className="w-64 bg-onyx-900 border-r border-gold-400/10 flex flex-col fixed top-0 bottom-0 left-0 z-30">
      {/* Logo */}
      <div className="p-6 border-b border-gold-400/10">
        <div className="font-display font-light text-ivory text-lg tracking-[0.3em]">SHAYAM</div>
        <div className="text-[9px] tracking-[3px] uppercase text-gold-400/60 mt-1">Admin Panel</div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = location.pathname === item.path ||
            (item.path !== '/admin' && location.pathname.startsWith(item.path))

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center justify-between px-3 py-2.5 text-[11px] tracking-[1.5px] uppercase transition-all ${
                active
                  ? 'bg-gold-400/10 text-gold-400 border-l-2 border-gold-400 pl-2.5'
                  : 'text-ivory/40 hover:text-ivory/70 hover:bg-ivory/5 border-l-2 border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={14} strokeWidth={1.5} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="bg-gold-400 text-onyx-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom */}
      <div className="p-4 border-t border-gold-400/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gold-400/20 border border-gold-400/30 flex items-center justify-center text-gold-400 text-xs font-medium">
            A
          </div>
          <div>
            <div className="text-ivory/80 text-xs font-medium">Admin</div>
            <div className="text-ivory/30 text-[10px]">admin@shayam.com</div>
          </div>
        </div>
      </div>
    </aside>
  )
}

// ── Dashboard Home ────────────────────────────────────
function DashboardHome() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-light text-ivory text-3xl">Good Morning</h1>
          <p className="text-ivory/30 text-sm mt-1">Here's what's happening at your atelier today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 border border-gold-400/15 text-ivory/40 hover:text-ivory/70 transition-colors">
            <Bell size={16} strokeWidth={1.5} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-gold-400 rounded-full" />
          </button>
          <Link to="/admin/upload" className="btn-gold text-xs py-2 px-4">
            <Plus size={12} />
            <span>New Product</span>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="bg-onyx-900/60 border border-gold-400/10 p-5"
          >
            <div className="text-ivory/30 text-[10px] tracking-[2px] uppercase mb-3">{stat.label}</div>
            <div className="font-display font-light text-ivory text-2xl">{stat.value}</div>
            <div className={`flex items-center gap-1 mt-2 text-[10px] ${stat.up ? 'text-emerald-400' : 'text-amber-400'}`}>
              {stat.up ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
              {stat.change}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Revenue Chart placeholder */}
      <div className="bg-onyx-900/60 border border-gold-400/10 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-light text-ivory text-lg">Revenue Overview</h2>
          <div className="flex gap-2">
            {['7D', '30D', '90D'].map((p) => (
              <button key={p} className={`px-3 py-1 text-[10px] tracking-[1px] uppercase border transition-colors ${
                p === '30D' ? 'border-gold-400/50 text-gold-400' : 'border-gold-400/10 text-ivory/30 hover:text-ivory/60'
              }`}>{p}</button>
            ))}
          </div>
        </div>

        {/* Simple bar chart */}
        <div className="flex items-end gap-2 h-32">
          {[65, 82, 45, 91, 78, 63, 88, 95, 72, 85, 60, 90, 75, 88, 95, 70, 82, 68, 79, 88, 94, 73, 86, 91, 67, 83, 76, 89, 93, 80].map((h, i) => (
            <div
              key={i}
              className="flex-1 bg-gold-400/20 hover:bg-gold-400/40 transition-colors relative group"
              style={{ height: `${h}%` }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[8px] text-gold-400 opacity-0 group-hover:opacity-100 whitespace-nowrap">
                ₹{(h * 5200).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-[9px] text-ivory/20">
          <span>1 Apr</span>
          <span>10 Apr</span>
          <span>20 Apr</span>
          <span>Today</span>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-onyx-900/60 border border-gold-400/10">
        <div className="flex items-center justify-between p-5 border-b border-gold-400/10">
          <h2 className="font-display font-light text-ivory text-lg">Recent Orders</h2>
          <Link to="/admin/orders" className="text-gold-400/60 hover:text-gold-400 text-[10px] tracking-[2px] uppercase transition-colors flex items-center gap-1">
            View All <ChevronRight size={10} />
          </Link>
        </div>

        <div className="divide-y divide-gold-400/5">
          {RECENT_ORDERS.map((order) => (
            <div key={order.id} className="flex items-center gap-4 p-4 hover:bg-ivory/2 transition-colors">
              <div className="text-[10px] text-gold-400/60 font-mono w-20 flex-shrink-0">{order.id}</div>
              <div className="flex-1 min-w-0">
                <div className="text-ivory/80 text-sm truncate">{order.customer}</div>
                <div className="text-ivory/30 text-xs truncate">{order.item}</div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-ivory/70 text-sm">₹{order.amount.toLocaleString()}</div>
                <div className="text-gold-400/50 text-[10px]">Adv: ₹{order.advance.toLocaleString()}</div>
              </div>
              <div className="flex-shrink-0">
                <span className={`status-badge border text-[9px] px-2 py-1 ${STATUS_COLORS[order.status] || 'text-ivory/40 bg-ivory/5 border-ivory/10'}`}>
                  {order.status}
                </span>
              </div>
              <div className="text-ivory/20 text-[10px] w-16 text-right flex-shrink-0">{order.date}</div>
              <button className="text-ivory/20 hover:text-ivory/60 transition-colors flex-shrink-0">
                <Eye size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Products Quick View */}
      <div className="bg-onyx-900/60 border border-gold-400/10">
        <div className="flex items-center justify-between p-5 border-b border-gold-400/10">
          <h2 className="font-display font-light text-ivory text-lg">Product Catalogue</h2>
          <Link to="/admin/upload" className="btn-gold text-[10px] py-1.5 px-3">
            <Plus size={11} />
            <span>Add Product</span>
          </Link>
        </div>
        <div className="divide-y divide-gold-400/5">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="flex items-center gap-4 p-4 hover:bg-ivory/2 transition-colors">
              <div className="w-10 h-10 bg-gold-400/10 border border-gold-400/15 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-ivory/80 text-sm">{p.name}</div>
                <div className="text-ivory/30 text-xs">{p.category} · {p.materials}</div>
              </div>
              <div className="text-ivory/60 text-sm font-display">₹{p.price.toLocaleString()}</div>
              <div>
                <span className={`text-[9px] px-2 py-0.5 border ${p.active ? 'text-emerald-400 border-emerald-400/20 bg-emerald-400/5' : 'text-ivory/30 border-ivory/10 bg-ivory/5'}`}>
                  {p.active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-ivory/20 hover:text-gold-400 transition-colors"><Edit2 size={13} /></button>
                <button className="text-ivory/20 hover:text-red-400 transition-colors"><Trash2 size={13} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Upload Design Page ────────────────────────────────
function UploadDesign() {
  const [dragging, setDragging] = useState(false)

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="font-display font-light text-ivory text-3xl">Upload New Design</h1>
        <p className="text-ivory/30 text-sm mt-2">Add a new jewellery design to the catalogue with 3D model.</p>
      </div>

      {/* 3D Model Upload */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => { e.preventDefault(); setDragging(false) }}
        className={`border-2 border-dashed p-12 text-center transition-all ${
          dragging ? 'border-gold-400/60 bg-gold-400/5' : 'border-gold-400/20 hover:border-gold-400/40'
        }`}
      >
        <Upload className="mx-auto text-gold-400/40 mb-4" size={32} strokeWidth={1} />
        <div className="text-ivory/60 text-sm mb-1">Drag & drop your 3D model here</div>
        <div className="text-ivory/20 text-xs mb-4">Supported: .glb, .gltf — max 50MB</div>
        <button className="btn-outline text-xs py-2 px-6">Browse Files</button>
      </div>

      {/* Product Details Form */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Product Name</label>
            <input type="text" placeholder="e.g. Empress Ring" className="input-luxury" />
          </div>
          <div>
            <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Category</label>
            <select className="input-luxury bg-onyx-800">
              <option value="">Select category</option>
              <option>Ring</option>
              <option>Necklace</option>
              <option>Bracelet</option>
              <option>Earrings</option>
              <option>Anklet</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Base Price (₹)</label>
            <input type="number" placeholder="48500" className="input-luxury" />
          </div>
          <div>
            <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Making Charge (₹)</label>
            <input type="number" placeholder="8500" className="input-luxury" />
          </div>
          <div>
            <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Weight (g)</label>
            <input type="number" placeholder="4.2" className="input-luxury" />
          </div>
        </div>

        <div>
          <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Description</label>
          <textarea rows={3} placeholder="Describe the design, craftsmanship, and materials..." className="input-luxury resize-none" />
        </div>

        <div>
          <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-3">Available Materials</label>
          <div className="flex flex-wrap gap-2">
            {['Yellow Gold', 'Rose Gold', 'White Gold', 'Platinum', 'Silver'].map((m) => (
              <label key={m} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-gold-400" />
                <span className="text-ivory/60 text-xs">{m}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-3">Available Stones</label>
          <div className="flex flex-wrap gap-2">
            {['Diamond', 'Ruby', 'Sapphire', 'Emerald', 'Pearl', 'Topaz'].map((s) => (
              <label key={s} className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="accent-gold-400" />
                <span className="text-ivory/60 text-xs">{s}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" id="active" className="accent-gold-400" defaultChecked />
          <label htmlFor="active" className="text-ivory/60 text-sm cursor-pointer">
            Activate immediately on publish
          </label>
        </div>
      </div>

      <div className="flex gap-4 pt-4 border-t border-gold-400/15">
        <button className="btn-gold flex-1 justify-center">
          <span>Publish Design</span>
        </button>
        <button className="btn-outline px-8">
          <span>Save Draft</span>
        </button>
      </div>
    </div>
  )
}

// ── Workshop Panel ─────────────────────────────────────
function WorkshopPanel() {
  const tasks = [
    { order: '#SJ-2847', item: 'Empress Ring — Rose Gold', artisan: 'Ramesh Kumar', stage: 'Wax Casting', deadline: 'Apr 28', priority: 'High' },
    { order: '#SJ-2846', item: 'Luna Necklace', artisan: 'Sunita Devi', stage: 'Chain Fabrication', deadline: 'Apr 30', priority: 'Normal' },
    { order: '#SJ-2845', item: 'Custom Bracelet', artisan: 'Mohan Lal', stage: 'Stone Setting', deadline: 'May 2', priority: 'High' },
    { order: '#SJ-2840', item: 'Diamond Earrings', artisan: 'Priya Bai', stage: 'Polishing', deadline: 'Apr 26', priority: 'Urgent' },
  ]

  const priorityColors = {
    Urgent: 'text-red-400 bg-red-400/10 border-red-400/20',
    High: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    Normal: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
  }

  return (
    <div className="space-y-8">
      <h1 className="font-display font-light text-ivory text-3xl">Workshop Tasks</h1>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Active Tasks', value: '14', icon: Hammer },
          { label: 'Due Today', value: '3', icon: Clock },
          { label: 'Completed This Week', value: '28', icon: CheckCircle2 },
        ].map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-onyx-900/60 border border-gold-400/10 p-5 flex items-center gap-4">
              <Icon className="text-gold-400/40" size={24} strokeWidth={1} />
              <div>
                <div className="font-display text-ivory text-2xl">{s.value}</div>
                <div className="text-ivory/30 text-[10px] tracking-[1px] uppercase">{s.label}</div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-onyx-900/60 border border-gold-400/10">
        <div className="p-5 border-b border-gold-400/10 flex items-center justify-between">
          <h2 className="font-display font-light text-ivory text-lg">Active Production Tasks</h2>
          <button className="btn-gold text-[10px] py-1.5 px-3"><Plus size={11} /><span>Assign Task</span></button>
        </div>
        <div className="divide-y divide-gold-400/5">
          {tasks.map((task) => (
            <div key={task.order} className="p-5 flex items-center gap-4 hover:bg-ivory/2 transition-colors">
              <div>
                <div className="text-gold-400/60 text-[10px] font-mono">{task.order}</div>
                <div className="text-ivory/80 text-sm mt-0.5">{task.item}</div>
              </div>
              <div className="flex-1 text-center">
                <div className="text-ivory/30 text-[9px] uppercase tracking-[1px]">Artisan</div>
                <div className="text-ivory/60 text-xs mt-0.5">{task.artisan}</div>
              </div>
              <div className="text-center">
                <div className="text-ivory/30 text-[9px] uppercase tracking-[1px]">Stage</div>
                <div className="text-ivory/70 text-xs mt-0.5">{task.stage}</div>
              </div>
              <div className="text-center">
                <div className="text-ivory/30 text-[9px] uppercase tracking-[1px]">Deadline</div>
                <div className="text-ivory/70 text-xs mt-0.5">{task.deadline}</div>
              </div>
              <span className={`text-[9px] px-2 py-0.5 border ${priorityColors[task.priority]}`}>
                {task.priority}
              </span>
              <button className="text-ivory/20 hover:text-gold-400 transition-colors">
                <Edit2 size={13} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Orders Management ───────────────────────────────
function OrdersManagement() {
  const orders = RECENT_ORDERS

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-light text-ivory text-3xl">Orders</h1>
          <p className="text-ivory/30 text-sm mt-1">Manage all customer orders and their status.</p>
        </div>
        <div className="flex gap-3">
          <input type="text" placeholder="Search orders..." className="input-luxury w-64 text-xs" />
          <button className="btn-outline text-xs py-2 px-4">Filter</button>
        </div>
      </div>

      <div className="bg-onyx-900/60 border border-gold-400/10">
        <div className="grid grid-cols-7 gap-4 p-4 border-b border-gold-400/10 text-[10px] tracking-[2px] uppercase text-ivory/40">
          <div>Order #</div>
          <div>Customer</div>
          <div>Item</div>
          <div>Amount</div>
          <div>Advance</div>
          <div>Status</div>
          <div>Date</div>
        </div>
        <div className="divide-y divide-gold-400/5">
          {orders.map((order) => (
            <div key={order.id} className="grid grid-cols-7 gap-4 p-4 items-center hover:bg-ivory/2 transition-colors">
              <div className="text-gold-400/60 text-xs font-mono">{order.id}</div>
              <div className="text-ivory/80 text-sm">{order.customer}</div>
              <div className="text-ivory/30 text-xs truncate">{order.item}</div>
              <div className="text-ivory/60 text-sm">₹{order.amount.toLocaleString()}</div>
              <div className="text-gold-400/50 text-xs">₹{order.advance.toLocaleString()}</div>
              <div>
                <span className={`status-badge border text-[9px] px-2 py-1 ${STATUS_COLORS[order.status]}`}>
                  {order.status}
                </span>
              </div>
              <div className="text-ivory/20 text-xs">{order.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Products Management ──────────────────────────────
function ProductsManagement() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-light text-ivory text-3xl">Products</h1>
          <p className="text-ivory/30 text-sm mt-1">Manage jewellery catalogue and inventory.</p>
        </div>
        <Link to="/admin/upload" className="btn-gold text-xs py-2 px-4">
          <Plus size={14} />
          <span>Add Product</span>
        </Link>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {['Ring', 'Necklace', 'Bracelet', 'Earrings'].map((cat) => (
          <div key={cat} className="bg-onyx-900/60 border border-gold-400/10 p-4 text-center">
            <div className="text-gold-400/40 text-xs tracking-[2px] uppercase mb-2">{cat}</div>
            <div className="font-display text-ivory text-2xl">{Math.floor(Math.random() * 20 + 5)}</div>
            <div className="text-ivory/30 text-[10px]">products</div>
          </div>
        ))}
      </div>

      <div className="bg-onyx-900/60 border border-gold-400/10">
        <div className="p-5 border-b border-gold-400/10 flex items-center justify-between">
          <h2 className="font-display font-light text-ivory text-lg">All Products</h2>
          <div className="flex gap-2">
            <button className="text-ivory/40 hover:text-ivory/70 text-xs px-3 py-1 border border-gold-400/20">Active</button>
            <button className="text-ivory/40 hover:text-ivory/70 text-xs px-3 py-1 border border-gold-400/20">Inactive</button>
          </div>
        </div>
        <div className="divide-y divide-gold-400/5">
          {PRODUCTS.map((p) => (
            <div key={p.id} className="flex items-center gap-4 p-4 hover:bg-ivory/2 transition-colors">
              <div className="w-12 h-12 bg-gold-400/10 border border-gold-400/15 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-ivory/80 text-sm">{p.name}</div>
                <div className="text-ivory/30 text-xs">{p.category} · {p.materials}</div>
              </div>
              <div className="text-ivory/60 text-sm font-display w-24">₹{p.price.toLocaleString()}</div>
              <div className="w-20">
                <span className={`text-[9px] px-2 py-0.5 border ${p.active ? 'text-emerald-400 border-emerald-400/20 bg-emerald-400/5' : 'text-ivory/30 border-ivory/10 bg-ivory/5'}`}>
                  {p.active ? 'Active' : 'Inactive'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button className="text-ivory/20 hover:text-gold-400 transition-colors p-1"><Eye size={14} /></button>
                <button className="text-ivory/20 hover:text-gold-400 transition-colors p-1"><Edit2 size={14} /></button>
                <button className="text-ivory/20 hover:text-red-400 transition-colors p-1"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Customers Management ──────────────────────────────
function CustomersManagement() {
  const customers = [
    { id: 1, name: 'Priya Sharma', email: 'priya@example.com', phone: '+919876543210', orders: 3, totalSpent: 142500, lastActive: '2 hrs ago' },
    { id: 2, name: 'Arjun Mehta', email: 'arjun@example.com', phone: '+919876543211', orders: 1, totalSpent: 92000, lastActive: '1 day ago' },
    { id: 3, name: 'Kavita Reddy', email: 'kavita@example.com', phone: '+919876543212', orders: 5, totalSpent: 325000, lastActive: '3 days ago' },
    { id: 4, name: 'Rohan Gupta', email: 'rohan@example.com', phone: '+919876543213', orders: 2, totalSpent: 78000, lastActive: '1 week ago' },
  ]

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-light text-ivory text-3xl">Customers</h1>
          <p className="text-ivory/30 text-sm mt-1">View and manage customer accounts.</p>
        </div>
        <input type="text" placeholder="Search customers..." className="input-luxury w-64 text-xs" />
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Total Customers', value: '156', icon: Users },
          { label: 'Active Today', value: '12', icon: Clock },
          { label: 'New This Month', value: '8', icon: TrendingUp },
          { label: 'Total Revenue', value: '₹24.5L', icon: CreditCard },
        ].map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-onyx-900/60 border border-gold-400/10 p-5 flex items-center gap-4">
              <Icon className="text-gold-400/40" size={24} strokeWidth={1} />
              <div>
                <div className="font-display text-ivory text-2xl">{s.value}</div>
                <div className="text-ivory/30 text-[10px] tracking-[1px] uppercase">{s.label}</div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-onyx-900/60 border border-gold-400/10">
        <div className="grid grid-cols-6 gap-4 p-4 border-b border-gold-400/10 text-[10px] tracking-[2px] uppercase text-ivory/40">
          <div>Name</div>
          <div>Contact</div>
          <div>Orders</div>
          <div>Total Spent</div>
          <div>Last Active</div>
          <div>Actions</div>
        </div>
        <div className="divide-y divide-gold-400/5">
          {customers.map((c) => (
            <div key={c.id} className="grid grid-cols-6 gap-4 p-4 items-center hover:bg-ivory/2 transition-colors">
              <div>
                <div className="text-ivory/80 text-sm">{c.name}</div>
                <div className="text-ivory/30 text-xs">{c.email}</div>
              </div>
              <div className="text-ivory/50 text-xs">{c.phone}</div>
              <div className="text-ivory/60 text-sm">{c.orders}</div>
              <div className="text-gold-400/60 text-sm">₹{c.totalSpent.toLocaleString()}</div>
              <div className="text-ivory/30 text-xs">{c.lastActive}</div>
              <div className="flex gap-2">
                <button className="text-ivory/20 hover:text-gold-400 text-xs">View</button>
                <button className="text-ivory/20 hover:text-red-400 text-xs">Block</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Analytics Page ────────────────────────────────────
function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display font-light text-ivory text-3xl">Analytics</h1>
        <p className="text-ivory/30 text-sm mt-1">Business performance and insights.</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Revenue (MTD)', value: '₹12.8L', change: '+18%' },
          { label: 'Orders (MTD)', value: '47', change: '+12%' },
          { label: 'Avg Order Value', value: '₹27,200', change: '+5%' },
          { label: 'Conversion Rate', value: '4.2%', change: '-0.8%' },
        ].map((s) => (
          <div key={s.label} className="bg-onyx-900/60 border border-gold-400/10 p-5">
            <div className="text-ivory/30 text-[10px] tracking-[2px] uppercase mb-3">{s.label}</div>
            <div className="font-display text-ivory text-2xl">{s.value}</div>
            <div className={`text-[10px] mt-2 ${s.change.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
              {s.change} from last month
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-onyx-900/60 border border-gold-400/10 p-6">
          <h3 className="font-display font-light text-ivory text-lg mb-6">Revenue Trend</h3>
          <div className="flex items-end gap-1 h-40">
            {[45, 52, 48, 61, 55, 67, 72, 68, 75, 82, 78, 85].map((h, i) => (
              <div key={i} className="flex-1 bg-gold-400/30 hover:bg-gold-400/50 transition-colors" style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] text-ivory/20">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
          </div>
        </div>

        <div className="bg-onyx-900/60 border border-gold-400/10 p-6">
          <h3 className="font-display font-light text-ivory text-lg mb-6">Orders by Category</h3>
          <div className="space-y-4">
            {[
              { cat: 'Rings', pct: 35, color: 'bg-gold-400' },
              { cat: 'Necklaces', pct: 28, color: 'bg-amber-400' },
              { cat: 'Bracelets', pct: 20, color: 'bg-orange-400' },
              { cat: 'Earrings', pct: 17, color: 'bg-red-400' },
            ].map((item) => (
              <div key={item.cat}>
                <div className="flex justify-between text-xs text-ivory/60 mb-1">
                  <span>{item.cat}</span>
                  <span>{item.pct}%</span>
                </div>
                <div className="h-2 bg-ivory/10">
                  <div className={`h-full ${item.color}`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Payments Page ────────────────────────────────────
function PaymentsPage() {
  const payments = [
    { id: 'pay_001', order: '#SJ-2847', customer: 'Priya Sharma', type: 'Advance', amount: 27250, method: 'Razorpay', status: 'Completed', date: 'Apr 25, 2024' },
    { id: 'pay_002', order: '#SJ-2846', customer: 'Arjun Mehta', type: 'Advance', amount: 46000, method: 'Razorpay', status: 'Completed', date: 'Apr 24, 2024' },
    { id: 'pay_003', order: '#SJ-2845', customer: 'Kavita Reddy', type: 'Balance', amount: 89000, method: 'Razorpay', status: 'Pending', date: 'Apr 26, 2024' },
  ]

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-light text-ivory text-3xl">Payments</h1>
          <p className="text-ivory/30 text-sm mt-1">Track all payment transactions.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Received', value: '₹18.2L', icon: CheckCircle2 },
          { label: 'Pending Balance', value: '₹4.5L', icon: Clock },
          { label: 'Refunded', value: '₹12,000', icon: TrendingDown },
        ].map((s) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="bg-onyx-900/60 border border-gold-400/10 p-5 flex items-center gap-4">
              <Icon className="text-gold-400/40" size={24} strokeWidth={1} />
              <div>
                <div className="font-display text-ivory text-2xl">{s.value}</div>
                <div className="text-ivory/30 text-[10px] tracking-[1px] uppercase">{s.label}</div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="bg-onyx-900/60 border border-gold-400/10">
        <div className="grid grid-cols-7 gap-4 p-4 border-b border-gold-400/10 text-[10px] tracking-[2px] uppercase text-ivory/40">
          <div>Payment ID</div>
          <div>Order</div>
          <div>Customer</div>
          <div>Type</div>
          <div>Amount</div>
          <div>Status</div>
          <div>Date</div>
        </div>
        <div className="divide-y divide-gold-400/5">
          {payments.map((p) => (
            <div key={p.id} className="grid grid-cols-7 gap-4 p-4 items-center hover:bg-ivory/2 transition-colors">
              <div className="text-gold-400/60 text-xs font-mono">{p.id}</div>
              <div className="text-ivory/60 text-xs">{p.order}</div>
              <div className="text-ivory/80 text-sm">{p.customer}</div>
              <div className="text-ivory/40 text-xs">{p.type}</div>
              <div className="text-ivory/60 text-sm">₹{p.amount.toLocaleString()}</div>
              <div>
                <span className={`text-[9px] px-2 py-0.5 border ${p.status === 'Completed' ? 'text-emerald-400 border-emerald-400/20 bg-emerald-400/5' : 'text-amber-400 border-amber-400/20 bg-amber-400/5'}`}>
                  {p.status}
                </span>
              </div>
              <div className="text-ivory/20 text-xs">{p.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Settings Page ────────────────────────────────────
function SettingsPage() {
  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="font-display font-light text-ivory text-3xl">Settings</h1>
        <p className="text-ivory/30 text-sm mt-1">Configure your atelier preferences.</p>
      </div>

      <div className="space-y-6">
        <div className="bg-onyx-900/60 border border-gold-400/10 p-6">
          <h3 className="font-display font-light text-ivory text-lg mb-4">General Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Atelier Name</label>
              <input type="text" defaultValue="Shayam Jewellary" className="input-luxury w-full" />
            </div>
            <div>
              <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Contact Email</label>
              <input type="email" defaultValue="admin@shayamjewellary.com" className="input-luxury w-full" />
            </div>
            <div>
              <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Phone</label>
              <input type="text" defaultValue="+91 98765 43210" className="input-luxury w-full" />
            </div>
          </div>
        </div>

        <div className="bg-onyx-900/60 border border-gold-400/10 p-6">
          <h3 className="font-display font-light text-ivory text-lg mb-4">Business Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">Making Charge (%)</label>
              <input type="number" defaultValue="15" className="input-luxury w-32" />
            </div>
            <div>
              <label className="block text-[10px] tracking-[2px] uppercase text-ivory/30 mb-2">GST Number</label>
              <input type="text" defaultValue="27AABCU9603R1ZX" className="input-luxury w-full" />
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button className="btn-gold flex-1 justify-center">
            <CheckCircle2 size={14} />
            <span>Save Changes</span>
          </button>
          <button className="btn-outline px-8">Reset</button>
        </div>
      </div>
    </div>
  )
}

// ── Main Admin Dashboard ──────────────────────────────
export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-onyx-800 flex">
      <AdminSidebar />

      <main className="flex-1 ml-64 p-8 pt-8">
        <Routes>
          <Route index element={<DashboardHome />} />
          <Route path="orders" element={<OrdersManagement />} />
          <Route path="products" element={<ProductsManagement />} />
          <Route path="upload" element={<UploadDesign />} />
          <Route path="workshop" element={<WorkshopPanel />} />
          <Route path="customers" element={<CustomersManagement />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="payments" element={<PaymentsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Routes>
      </main>
    </div>
  )
}
