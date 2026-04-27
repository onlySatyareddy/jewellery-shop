# Shayam Jewellary — Deep 3D Immersive E-Commerce Platform

> Production-grade luxury jewellery platform with 3D viewer, real-time order tracking, customization studio, and split payment system.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite, React Three Fiber, Framer Motion, GSAP, Tailwind CSS, Lenis |
| 3D Engine | Three.js, Drei, PBR materials, MeshTransmissionMaterial |
| State | Zustand (cart, auth, wishlist) |
| Backend | Node.js + Express.js |
| Database | MongoDB (Mongoose) |
| Cache | Redis |
| Auth | JWT (access + refresh tokens) |
| Real-time | Socket.io |
| Payments | Razorpay (50% advance + 50% balance) |
| DevOps | Docker, Docker Compose, Nginx |

---

## Project Structure

```
shayam-jewellary/           # React frontend
├── src/
│   ├── components/
│   │   ├── 3d/             # Three.js components (HeroJewel, ProductJewel, FloatingRing)
│   │   ├── layout/         # Navbar, Footer
│   │   └── ui/             # CustomCursor, ProductCard, StatCounter, SectionLabel...
│   ├── pages/
│   │   ├── LandingPage.jsx        # Cinematic 3D scroll hero
│   │   ├── CollectionPage.jsx     # Filter + product grid
│   │   ├── ProductDetailPage.jsx  # 3D viewer + material switcher
│   │   ├── CustomizationStudio.jsx # Step-by-step 3D editor
│   │   ├── CartPage.jsx           # 3-step checkout
│   │   ├── OrderTrackingPage.jsx  # Live production timeline
│   │   ├── auth/                  # Login, Register
│   │   ├── user/                  # UserDashboard
│   │   └── admin/                 # AdminDashboard + sub-panels
│   ├── context/
│   │   └── cartStore.js    # Cart, Auth, Wishlist (Zustand)
│   └── styles/
│       └── globals.css     # Design tokens, cursor, animations

shayam-jewellary-backend/   # Node.js API
├── src/
│   ├── models/index.js     # User, Product, Order, ProductionTask, Payment
│   ├── routes/
│   │   ├── auth.js         # Register, login, me, update-password
│   │   ├── products.js     # CRUD + Redis cache
│   │   ├── orders.js       # Create, track, status update
│   │   ├── payments.js     # Razorpay order create + verify + webhook
│   │   ├── admin.js        # Dashboard, analytics, assign tasks
│   │   ├── users.js        # Profile, addresses, wishlist
│   │   └── upload.js       # .glb/.gltf + image upload
│   ├── middleware/auth.js   # JWT protect + restrictTo
│   ├── config/redis.js      # Redis client + cache helpers
│   └── utils/
│       ├── socketHandlers.js  # Socket.io real-time events
│       └── logger.js          # Winston logger
```

---

## Quick Start (Local Development)

### Prerequisites
- Node.js 20+
- MongoDB (local or Atlas)
- Redis (local or Upstash)

### 1. Clone & setup frontend
```bash
cd shayam-jewellary
npm install
cp .env.example .env
# Fill in VITE_API_URL, VITE_RAZORPAY_KEY_ID
npm run dev
```

### 2. Setup backend
```bash
cd shayam-jewellary-backend
npm install
cp .env.example .env
# Fill in MONGODB_URI, JWT_SECRET, RAZORPAY keys, etc.
mkdir -p uploads/models uploads/images logs
npm run dev
```

### 3. Or use Docker Compose (recommended)
```bash
# Start MongoDB + Redis + Backend + Frontend
docker compose up -d

# View logs
docker compose logs -f backend

# Stop
docker compose down
```

Frontend: http://localhost:5173  
Backend API: http://localhost:5000  
Admin panel: http://localhost:5173/admin

---

## Key Features Implemented

### Frontend
- ✅ Cinematic landing page with GSAP ScrollTrigger story sections
- ✅ Custom gold cursor with ring follower
- ✅ Film grain overlay + smooth Lenis scroll
- ✅ 3D hero scene: floating ring + gem + necklace with particle field
- ✅ Product detail: interactive 3D viewer with OrbitControls
- ✅ Material/stone switcher with live 3D color update
- ✅ Live price calculator (base + material + stone + making)
- ✅ 50% advance payment display in cart
- ✅ 3-step checkout: cart → address → payment
- ✅ Customization studio: 5-step flow with 3D preview
- ✅ Live order tracking with animated timeline + Socket.io updates
- ✅ Admin dashboard: stats, revenue chart, orders, products, workshop
- ✅ Admin design upload with drag-and-drop 3D model support
- ✅ User dashboard: orders, wishlist, payment history, settings
- ✅ Reveal animations via IntersectionObserver
- ✅ Full mobile responsive layout

### Backend
- ✅ JWT authentication with refresh tokens
- ✅ Role-based access: user / admin / worker
- ✅ Full order lifecycle with timeline log
- ✅ Razorpay payment integration (create + verify + webhook)
- ✅ 50% advance + 50% balance split payment logic
- ✅ Socket.io real-time order status broadcast
- ✅ Production task assignment + worker notifications
- ✅ Admin analytics: revenue by day, orders by status, top customers
- ✅ Redis caching layer (graceful fallback if unavailable)
- ✅ Multer file upload: .glb/.gltf 3D models + images
- ✅ Rate limiting: 200/15min global, 10/15min auth
- ✅ MongoDB sanitization + HPP protection
- ✅ Gzip compression + security headers via Helmet
- ✅ Winston structured logging with file rotation
- ✅ Graceful shutdown on SIGTERM

### DevOps
- ✅ Dockerfile (multi-stage, non-root user)
- ✅ Docker Compose (Mongo + Redis + Backend + Frontend + Nginx)
- ✅ Nginx config: SSL, WebSocket proxy, rate limiting, gzip, cache headers
- ✅ Static asset caching (1yr for JS/CSS, 30d for 3D models)

---

## API Endpoints Reference

### Auth
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /api/auth/register | ❌ | Register new user |
| POST | /api/auth/login | ❌ | Login, returns JWT |
| GET | /api/auth/me | ✅ | Get current user |
| PUT | /api/auth/update-password | ✅ | Change password |

### Products
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | /api/products | ❌ | List with filters |
| GET | /api/products/:id | ❌ | Product detail |
| POST | /api/products | Admin | Create product |
| PUT | /api/products/:id | Admin | Update product |
| DELETE | /api/products/:id | Admin | Soft delete |

### Orders
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /api/orders/create | ✅ | Place order |
| GET | /api/orders/my | ✅ | My orders |
| GET | /api/orders/:id | ✅ | Order detail |
| PUT | /api/orders/:id/status | Admin/Worker | Update status |
| POST | /api/orders/:id/cancel | ✅ | Cancel order |

### Payments
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | /api/payments/create-order | ✅ | Create Razorpay order |
| POST | /api/payments/verify | ✅ | Verify payment signature |
| POST | /api/payments/webhook | ❌ | Razorpay webhook |

### Admin
| Method | Path | Auth | Description |
|--------|------|------|-------------|
| GET | /api/admin/dashboard | Admin | KPIs + recent orders |
| GET | /api/admin/orders | Admin | All orders + filters |
| PUT | /api/admin/orders/:id/assign | Admin | Assign to artisan |
| GET | /api/admin/analytics | Admin | Revenue + conversion |
| GET | /api/admin/workers | Admin | Worker list + task count |
| GET | /api/admin/tasks | Admin | Production tasks |
| GET | /api/admin/customers | Admin | Customer management |

---

## Socket.io Events

| Event | Direction | Description |
|-------|-----------|-------------|
| `order:track` | Client → Server | Join order room |
| `order:status-update` | Server → Client | Live status change |
| `payment:confirmed` | Server → Client | Payment verified |
| `task:assigned` | Server → Worker | New task notification |
| `task:update` | Worker → Server | Update task progress |
| `production:update` | Server → Client | Stage completion |

---

## Production Deployment (DigitalOcean / AWS)

```bash
# 1. Build frontend
cd shayam-jewellary
npm run build
# Output in dist/ — serve with Nginx

# 2. Deploy with Docker Compose (production profile)
docker compose --profile production up -d

# 3. SSL with Let's Encrypt
certbot certonly --nginx -d shayamjewellary.com -d www.shayamjewellary.com

# 4. Environment
# Set all .env values in your cloud provider's secrets manager
# Never hardcode keys
```

---

## Next Steps (Remaining to Implement)

- [ ] Email notifications (Nodemailer) — order confirmation, status updates
- [ ] SMS via Twilio/MSG91 — OTP + order updates
- [ ] AR Virtual Try-On — WebXR API integration
- [ ] AI design suggestions — GPT-4o integration
- [ ] WhatsApp Business API — order updates via WA
- [ ] Product reviews + ratings system
- [ ] Referral program
- [ ] SEO meta tags + sitemap (Next.js upgrade for SSR)
- [ ] Analytics events (GA4 + Mixpanel)
- [ ] Automated backup cron jobs

---

*Built with ♥ for the Shayam Jewellary atelier — Jaipur, Rajasthan*
