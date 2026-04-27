# Shayam Jewellery — 3D Immersive E-Commerce Platform

A fully working, scalable, real-time jewellery platform with 3D customization, Razorpay payment system, and admin + artisan workflow.

[![React](https://img.shields.io/badge/React-18-blue)](https://react.dev/)
[![Three.js](https://img.shields.io/badge/Three.js-Latest-black)](https://threejs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7+-success)](https://mongodb.com/)
[![Socket.io](https://img.shields.io/badge/Socket.io-4+-white)](https://socket.io/)

---

## Tech Stack

### Frontend
- **React 18** (Vite) — Modern UI framework
- **React Three Fiber + Drei** — 3D rendering and components
- **GSAP (ScrollTrigger)** — Advanced animations
- **Framer Motion** — React animations
- **Tailwind CSS** — Utility-first styling
- **Axios** — HTTP client
- **Zustand** — State management
- **TanStack Query** — Data fetching

### Backend
- **Node.js + Express** — API server
- **MongoDB + Mongoose** — Database
- **Redis** — Caching layer (optional)
- **Socket.io** — Real-time communication
- **JWT** — Authentication

### Payments
- **Razorpay** — 50% advance + 50% final payment

---

## Project Structure

```
root/
├── client/                    # React Frontend
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/      # Reusable components
│   │   │   ├── 3d/         # 3D components (R3F)
│   │   │   └── ui/         # UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API services
│   │   ├── utils/          # Utilities
│   │   └── context/        # React contexts
│   ├── package.json
│   └── vite.config.js
│
├── backend/                   # Node.js Backend
│   ├── controllers/         # Business logic
│   ├── models/              # Mongoose models
│   ├── routes/              # API routes
│   ├── middleware/          # Express middleware
│   ├── services/            # External services
│   ├── sockets/             # Socket.io handlers
│   ├── config/              # Configuration
│   ├── utils/               # Utilities
│   └── server.js            # Entry point
│
├── .env.example             # Environment template
├── docker-compose.yml       # Docker setup
└── README.md                # This file
```

---

## Core Features

### 1. Landing Page (3D Cinematic)
- Fullscreen 3D jewellery showcase
- GSAP scroll animations:
  - Gold origin
  - Design creation
  - Crafting process
  - Luxury reveal

### 2. Collection Page
- Product grid with filters
- Filter by price, material, category
- Hover → 3D preview

### 3. Product Detail Page
- Interactive 3D viewer:
  - Rotate, zoom, lighting change
- Dynamic price calculator
- वजन + material based pricing

### 4. Customization Studio
- Real-time 3D editing
- Change: material, stone, engraving
- Live price updates

### 5. Auth System
- JWT-based authentication
- Register / Login
- Protected routes

### 6. Order System
- Create order with customization
- Status tracking:
  - Placed → Design Confirmed → Manufacturing → QC → Shipped → Delivered

### 7. Real-Time System (Socket.io)
- Live order status updates
- Admin → User notifications
- Worker task assignments

### 8. Payment System
- Razorpay integration
- 50% advance + 50% final
- Payment verification

### 9. Admin Panel
- Add products (upload .glb/.gltf)
- Manage orders
- Assign artisans
- Analytics dashboard

### 10. Artisan Panel
- View assigned tasks
- Update production status
- Material logs

---

## API Endpoints

### Auth
```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
POST /api/auth/refresh
```

### Products
```
GET    /api/products
GET    /api/products/:id
POST   /api/products        # admin only
PUT    /api/products/:id     # admin only
DELETE /api/products/:id     # admin only
```

### Orders
```
POST   /api/orders/create
GET    /api/orders/my
GET    /api/orders/:id
PUT    /api/orders/:id/status
POST   /api/orders/:id/cancel
```

### Payments
```
POST /api/payments/create-order
POST /api/payments/verify
```

### Admin
```
GET /api/admin/dashboard
GET /api/admin/orders
PUT /api/admin/orders/:id/assign
GET /api/admin/workers
GET /api/admin/analytics
```

---

## Environment Variables

Create `.env` file in root:

```env
# Server
NODE_ENV=development
PORT=5000

# Database
MONGODB_URI=mongodb://localhost:27017/shayam-jewellery

# Redis (optional)
REDIS_HOST=localhost
REDIS_PORT=6379

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key

# Frontend
FRONTEND_URL=http://localhost:5173

# Razorpay
RAZORPAY_KEY_ID=rzp_test_your_key
RAZORPAY_KEY_SECRET=your_secret_key

# Email (optional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

Create `.env` file in `client/`:

```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## Installation & Setup

### Prerequisites
- Node.js 18+
- MongoDB 7+
- Redis (optional)

### 1. Clone & Install

```bash
# Install root dependencies
npm install

# Install client dependencies
cd client && npm install
cd ..
```

### 2. Configure Environment

```bash
cp .env.example .env
# Edit .env with your credentials
```

### 3. Start Development

```bash
# Start both client and server
npm run dev

# Or start individually
npm run server  # Backend only
npm run client  # Frontend only
```

### 4. Seed Database (Optional)

```bash
npm run seed
```

---

## Docker Setup

```bash
# Start all services
docker-compose up -d

# Start with production profile
docker-compose --profile production up -d
```

Services:
- MongoDB on port 27017
- Redis on port 6379
- Backend on port 5000
- Frontend on port 5173

---

## 3D Requirements

- Uses **React Three Fiber** for rendering
- **GLTFLoader** for model loading
- Environment HDRI for realistic reflections
- PBR materials (metalness, roughness)
- Lighting: Ambient, Directional, Spot
- Optimizations:
  - Lazy loading with Suspense
  - Draco compression support
  - LOD (Level of Detail)

---

## Performance Features

- Code splitting with dynamic imports
- Lazy loading for 3D models
- Image optimization (WebP)
- Redis caching for API responses
- Socket.io for real-time updates
- Rate limiting on API endpoints
- MongoDB indexing

---

## Security

- Helmet.js for security headers
- CORS configuration
- Rate limiting
- JWT authentication
- MongoDB injection protection (mongo-sanitize)
- Password hashing with bcrypt
- Input validation

---

## Scripts

```bash
# Development
npm run dev           # Start both client and server
npm run server        # Start backend only
npm run client        # Start frontend only

# Production
npm run build         # Build frontend
npm run start         # Start production server

# Utilities
npm run seed          # Seed database
npm run lint          # Run ESLint
npm run format        # Format with Prettier
```

---

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing`)
5. Open a Pull Request

---

## License

MIT License — see LICENSE file for details

---

## Support

For support, email support@shayamjewellery.com or join our Slack channel.

---

**Handcrafted with love in Jaipur** 🪷
