# 🌱 Shayam Jewellery - Seed Data Documentation

## Overview

This directory contains comprehensive, production-ready seed data for the Shayam Jewellery e-commerce platform. All data is designed to create a realistic luxury jewellery shopping experience.

## 📁 Files

| File | Description | Records |
|------|-------------|---------|
| `products.seed.js` | Jewellery products inventory | 50 items |
| `users.seed.js` | User accounts (Admin, Workers, Customers) | 11 users |
| `orders.seed.js` | Customer orders with tracking | 20 orders |
| `customDesign.seed.js` | Bespoke design requests | 10 requests |
| `seed.js` | Main seeder script | - |

---

## 💎 Products (50 Items)

### Category Distribution

| Category | Count | Price Range |
|----------|-------|-------------|
| **Rings** | 10 | ₹12,500 - ₹75,000 |
| **Earrings** | 10 | ₹12,000 - ₹75,000 |
| **Necklaces** | 10 | ₹25,000 - ₹220,000 |
| **Bangles** | 10 | ₹18,000 - ₹95,000 |
| **Anklets** | 5 | ₹18,000 - ₹55,000 |
| **Bridal Sets** | 5 | ₹195,000 - ₹485,000 |

### Featured Products

**Top Tier (₹1,00,000+)**
- Royal Kundan Bridal Set - ₹1,85,000
- Polki Rani Haar - ₹2,20,000
- Temple Lakshmi Haar - ₹1,45,000
- Complete Kundan Bridal Collection - ₹4,85,000
- Polki Diamond Bridal Ensemble - ₹6,20,000

**Trending Items**
- Royal Kundan Solitaire Ring
- Emerald Lotus Cocktail Ring
- Chand Bali Moon Earrings
- Diamond Tennis Bracelet
- Infinity Diamond Band

### 3D Model Distribution

15-20 products have 3D models assigned:
- `/models/ring.glb` - 5 ring products
- `/models/necklace.glb` - 4 necklace products
- `/models/earring.glb` - 4 earring products
- `/models/bangle.glb` - 3 bangle products
- `/models/bridal-set.glb` - 2 bridal set products

---

## 👥 Users (11 Accounts)

### Roles

| Role | Count | Description |
|------|-------|-------------|
| **Admin** | 1 | Full system access |
| **Worker** | 2 | Manufacturing & Design |
| **Customer** | 8 | Registered customers |

### Admin Account
- **Email:** `admin@shayamjewellery.com`
- **Password:** `Shayam@123`
- **Name:** Amit Sharma
- **Location:** Jaipur, Rajasthan

### Worker Accounts
1. **Rajesh Kumar** (rajesh.kumar@shayamjewellery.com)
   - Department: Manufacturing
   - Role: Master Craftsman
   
2. **Priya Patel** (priya.patel@shayamjewellery.com)
   - Department: Design
   - Role: Jewellery Designer

### Customer Accounts

| Customer | Email | City | State |
|----------|-------|------|-------|
| Vikram Singh | vikram.singh@gmail.com | Gurgaon | Haryana |
| Neha Gupta | neha.gupta@yahoo.com | Mumbai | Maharashtra |
| Arjun Reddy | arjun.reddy@outlook.com | Hyderabad | Telangana |
| Kavita Sharma | kavita.sharma@gmail.com | Jaipur | Rajasthan |
| Rahul Verma | rahul.verma@gmail.com | Bangalore | Karnataka |
| Ananya Iyer | ananya.iyer@gmail.com | Chennai | Tamil Nadu |
| Sanjay Kapoor | sanjay.kapoor@hotmail.com | New Delhi | Delhi |
| Meera Patel | meera.patel@gmail.com | Ahmedabad | Gujarat |

**All passwords:** `Shayam@123`

---

## 📦 Orders (20 Records)

### Status Distribution

| Status | Count | Description |
|--------|-------|-------------|
| **Delivered** | 5 | Completed orders |
| **Quality Check** | 3 | Under final inspection |
| **Manufacturing** | 4 | In production |
| **Design Confirmed** | 4 | Approved, awaiting production |
| **Order Placed** | 4 | New orders |

### Order Value Summary

- **Total Revenue:** ₹5,419,901
- **Average Order Value:** ₹2,70,995
- **Highest Order:** ₹6,10,400 (Kundan Bridal Collection)
- **Lowest Order:** ₹31,610 (Rose Gold Bands)

### Sample Order Numbers
- SJ-2024-0001 through SJ-2024-0020

---

## 🎨 Custom Design Requests (10 Requests)

### Status Breakdown

| Status | Count | Description |
|--------|-------|-------------|
| **Pending** | 4 | New requests awaiting review |
| **Under Review** | 3 | Designer consultation phase |
| **Designing** | 2 | Active design in progress |
| **Quotation Sent** | 1 | Quote sent, awaiting approval |

### Request Categories

1. **CD-2024-0001** - Custom Family Crest Signet Ring (₹75,000)
2. **CD-2024-0002** - Convert Vintage Brooch to Pendant (₹45,000)
3. **CD-2024-0003** - Traditional Telugu Vanki Armlet (₹1,25,000)
4. **CD-2024-0004** - Meenakari Maang Tikka (₹35,000) - *Approved for production*
5. **CD-2024-0005** - Modern Abstract Cufflinks (₹55,000)
6. **CD-2024-0006** - Bharatanatyam Dance Jewellery Set (₹95,000)
7. **CD-2024-0007** - 3-Generation Family Set (₹7,00,000) - *Approved for production*
8. **CD-2024-0008** - Old Gold Redesign (₹28,000)
9. **CD-2024-0009** - Astrological Sapphire Pendant (₹85,000)
10. **CD-2024-0010** - New Mother Bracelet (₹42,000)

---

## 🚀 Usage

### Running the Seeder

```bash
# Navigate to server directory
cd server

# Install dependencies (if not already installed)
npm install

# Run the seeder
node seeds/seed.js

# Or add to package.json scripts:
# "seed": "node seeds/seed.js"
npm run seed
```

### What the Seeder Does

1. **Connects** to MongoDB (uses `MONGODB_URI` from .env)
2. **Clears** existing data from all collections
3. **Hashes** all user passwords with bcrypt
4. **Creates** users and generates ID mappings
5. **Inserts** products with realistic data
6. **Maps** orders to actual user and product IDs
7. **Creates** custom design requests with proper references
8. **Generates** a summary report

### Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/shayam-jewellery
# or
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shayam-jewellery
```

---

## 📊 Data Quality Standards

### Realistic Naming
- **Traditional:** Kundan, Polki, Jadau, Meenakari, Temple
- **Regional:** Telugu Vanki, Rajasthani, Hyderabadi
- **Stones:** Ceylon Sapphire, Colombian Emerald, Burmese Ruby
- **Styles:** Chand Bali, Rani Haar, Jhumka

### Price Accuracy
- Based on 2024 Indian gold prices (₹6,000-6,500/g for 22k)
- Making charges: 15-25% of gold value
- Gemstone pricing realistic for quality grades
- Bridal sets: ₹1,50,000 - ₹6,20,000

### Image URLs
All Cloudinary-style URLs:
```
https://res.cloudinary.com/shayam/jewellery/[category]/[product-name]-[view].jpg
```

### Materials Used
- **Gold:** 18k, 22k (Yellow, White, Rose)
- **Gemstones:** Diamond, Ruby, Emerald, Sapphire, Pearl
- **Techniques:** Kundan, Polki, Jadau, Meenakari, Temple, Filigree

---

## 🔄 Seeding Process Flow

```
seed.js
    │
    ├──→ Clear Database
    │
    ├──→ Seed Users (11)
    │       └── Hash passwords
    │
    ├──→ Seed Products (50)
    │       └── Create ID mappings
    │
    ├──→ Seed Orders (20)
    │       └── Map to User & Product IDs
    │
    ├──→ Seed Custom Designs (10)
    │       └── Map to User IDs
    │
    └──→ Generate Summary Report
```

---

## 📝 Notes

- All dates are realistic (2023-2024)
- Order numbers follow sequential pattern
- User IDs are mapped for consistent references
- Passwords are hashed using bcrypt (10 salt rounds)
- 3D models assigned strategically (not all products)
- Cloudinary URLs are realistic format (replace with actual URLs)

---

## 🎯 Production Readiness

✅ Realistic product names and descriptions  
✅ Accurate pricing for Indian luxury market  
✅ Proper category distribution  
✅ Status workflow for orders (5 stages)  
✅ Custom design workflow (4 stages)  
✅ User roles with appropriate permissions  
✅ Image URLs ready for Cloudinary integration  
✅ 3D model references for key products  
✅ Geographic diversity in customer base  
✅ Varied order statuses for testing  

---

## 📞 Support

For questions or updates to seed data, contact the development team.

**Last Updated:** April 2024  
**Version:** 1.0.0
