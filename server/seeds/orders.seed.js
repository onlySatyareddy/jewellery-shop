/**
 * SHAYAM JEWELLERY - Orders Seed Data
 * 20 Realistic Orders with Various Statuses
 */

const orders = [
  // ============================================
  // DELIVERED ORDERS (5)
  // ============================================
  {
    orderNumber: "SJ-2024-0001",
    userId: "customer_vikram",
    items: [
      {
        productId: "Royal Kundan Solitaire Ring",
        name: "Royal Kundan Solitaire Ring",
        category: "ring",
        quantity: 1,
        basePrice: 48500,
        makingCharges: 8500,
        goldWeight: "12g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow",
          ringSize: "US 7"
        },
        finalPrice: 57000
      }
    ],
    subtotal: 57000,
    tax: 5130,
    shipping: 0,
    total: 62130,
    status: "Delivered",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-01-05"), note: "Order received" },
      { status: "Design Confirmed", date: new Date("2024-01-06"), note: "Ring size confirmed" },
      { status: "Manufacturing", date: new Date("2024-01-08"), note: "Crafting started" },
      { status: "Quality Check", date: new Date("2024-01-18"), note: "Passed QC" },
      { status: "Delivered", date: new Date("2024-01-20"), note: "Delivered to customer" }
    ],
    shippingAddress: {
      name: "Vikram Singh",
      street: "23 Sector 15",
      city: "Gurgaon",
      state: "Haryana",
      zipCode: "122001",
      country: "India",
      phone: "+91 98765 43213"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-01-22"),
    deliveredAt: new Date("2024-01-20"),
    notes: "Gift for anniversary",
    createdAt: new Date("2024-01-05")
  },
  {
    orderNumber: "SJ-2024-0002",
    userId: "customer_neha",
    items: [
      {
        productId: "Chand Bali Moon Earrings",
        name: "Chand Bali Moon Earrings",
        category: "earring",
        quantity: 1,
        basePrice: 55000,
        makingCharges: 9500,
        goldWeight: "28g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow"
        },
        finalPrice: 64500
      },
      {
        productId: "Luna Pearl Strand",
        name: "Luna Pearl Strand",
        category: "necklace",
        quantity: 1,
        basePrice: 65000,
        makingCharges: 10000,
        goldWeight: "25g",
        purity: "18k",
        customizations: {},
        finalPrice: 75000
      }
    ],
    subtotal: 139500,
    tax: 12555,
    shipping: 0,
    total: 152055,
    status: "Delivered",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-01-10"), note: "Order received" },
      { status: "Design Confirmed", date: new Date("2024-01-11"), note: "Design finalized" },
      { status: "Manufacturing", date: new Date("2024-01-13"), note: "Production started" },
      { status: "Quality Check", date: new Date("2024-01-28"), note: "QC passed" },
      { status: "Delivered", date: new Date("2024-01-30"), note: "Delivered successfully" }
    ],
    shippingAddress: {
      name: "Neha Gupta",
      street: "56 Andheri West",
      city: "Mumbai",
      state: "Maharashtra",
      zipCode: "400053",
      country: "India",
      phone: "+91 98765 43214"
    },
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-02-01"),
    deliveredAt: new Date("2024-01-30"),
    notes: "Bridal trousseau",
    createdAt: new Date("2024-01-10")
  },
  {
    orderNumber: "SJ-2024-0003",
    userId: "customer_arjun",
    items: [
      {
        productId: "Diamond Tennis Bracelet",
        name: "Diamond Tennis Bracelet",
        category: "bangle",
        quantity: 1,
        basePrice: 72000,
        makingCharges: 11500,
        goldWeight: "15g",
        purity: "18k",
        customizations: {
          goldColor: "White"
        },
        finalPrice: 83500
      }
    ],
    subtotal: 83500,
    tax: 7515,
    shipping: 0,
    total: 91015,
    status: "Delivered",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-01-15"), note: "Order placed" },
      { status: "Design Confirmed", date: new Date("2024-01-16"), note: "Design approved" },
      { status: "Manufacturing", date: new Date("2024-01-18"), note: "Manufacturing started" },
      { status: "Quality Check", date: new Date("2024-01-30"), note: "Quality verified" },
      { status: "Delivered", date: new Date("2024-02-01"), note: "Delivered" }
    ],
    shippingAddress: {
      name: "Arjun Reddy",
      street: "89 Jubilee Hills",
      city: "Hyderabad",
      state: "Telangana",
      zipCode: "500033",
      country: "India",
      phone: "+91 98765 43215"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-02-03"),
    deliveredAt: new Date("2024-02-01"),
    notes: "Mother's birthday gift",
    createdAt: new Date("2024-01-15")
  },
  {
    orderNumber: "SJ-2024-0004",
    userId: "customer_kavita",
    items: [
      {
        productId: "Meenakari Choker",
        name: "Meenakari Choker",
        category: "necklace",
        quantity: 1,
        basePrice: 52000,
        makingCharges: 8500,
        goldWeight: "45g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow",
          enamelColor: "Peacock Blue"
        },
        finalPrice: 60500
      },
      {
        productId: "Meenakari Floral Ring",
        name: "Meenakari Floral Ring",
        category: "ring",
        quantity: 1,
        basePrice: 16500,
        makingCharges: 3200,
        goldWeight: "11g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow",
          enamelColor: "Peacock Blue",
          ringSize: "US 6"
        },
        finalPrice: 19700
      }
    ],
    subtotal: 80200,
    tax: 7218,
    shipping: 0,
    total: 87418,
    status: "Delivered",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-01-20"), note: "Order received" },
      { status: "Design Confirmed", date: new Date("2024-01-21"), note: "Meenakari colors confirmed" },
      { status: "Manufacturing", date: new Date("2024-01-23"), note: "Artisan work started" },
      { status: "Quality Check", date: new Date("2024-02-05"), note: "Passed quality check" },
      { status: "Delivered", date: new Date("2024-02-08"), note: "Delivered to Jaipur address" }
    ],
    shippingAddress: {
      name: "Kavita Sharma",
      street: "34 Malviya Nagar",
      city: "Jaipur",
      state: "Rajasthan",
      zipCode: "302017",
      country: "India",
      phone: "+91 98765 43216"
    },
    paymentMethod: "Net Banking",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-02-10"),
    deliveredAt: new Date("2024-02-08"),
    notes: "Matching set for Teej festival",
    createdAt: new Date("2024-01-20")
  },
  {
    orderNumber: "SJ-2024-0005",
    userId: "customer_rahul",
    items: [
      {
        productId: "Rose Gold Minimalist Band",
        name: "Rose Gold Minimalist Band",
        category: "ring",
        quantity: 2,
        basePrice: 12500,
        makingCharges: 2000,
        goldWeight: "4g",
        purity: "18k",
        customizations: {
          goldColor: "Rose",
          ringSize: "US 8"
        },
        finalPrice: 29000
      }
    ],
    subtotal: 29000,
    tax: 2610,
    shipping: 0,
    total: 31610,
    status: "Delivered",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-01-25"), note: "Order placed" },
      { status: "Design Confirmed", date: new Date("2024-01-26"), note: "Ring sizes confirmed" },
      { status: "Manufacturing", date: new Date("2024-01-28"), note: "Production began" },
      { status: "Quality Check", date: new Date("2024-02-08"), note: "QC completed" },
      { status: "Delivered", date: new Date("2024-02-10"), note: "Delivered" }
    ],
    shippingAddress: {
      name: "Rahul Verma",
      street: "67 Koramangala",
      city: "Bangalore",
      state: "Karnataka",
      zipCode: "560034",
      country: "India",
      phone: "+91 98765 43217"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-02-12"),
    deliveredAt: new Date("2024-02-10"),
    notes: "Couple rings - engagement",
    createdAt: new Date("2024-01-25")
  },

  // ============================================
  // QUALITY CHECK (3)
  // ============================================
  {
    orderNumber: "SJ-2024-0006",
    userId: "customer_ananya",
    items: [
      {
        productId: "Temple Lakshmi Haar",
        name: "Temple Lakshmi Haar",
        category: "necklace",
        quantity: 1,
        basePrice: 145000,
        makingCharges: 22000,
        goldWeight: "120g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow",
          antiqueFinish: true
        },
        finalPrice: 167000
      }
    ],
    subtotal: 167000,
    tax: 15030,
    shipping: 0,
    total: 182030,
    status: "Quality Check",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-02-05"), note: "Order received" },
      { status: "Design Confirmed", date: new Date("2024-02-06"), note: "Design approved" },
      { status: "Manufacturing", date: new Date("2024-02-08"), note: "Crafting in progress" },
      { status: "Quality Check", date: new Date("2024-02-25"), note: "Under final QC" }
    ],
    shippingAddress: {
      name: "Ananya Iyer",
      street: "12 T Nagar",
      city: "Chennai",
      state: "Tamil Nadu",
      zipCode: "600017",
      country: "India",
      phone: "+91 98765 43218"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-03-05"),
    deliveredAt: null,
    notes: "For daughter's wedding",
    createdAt: new Date("2024-02-05")
  },
  {
    orderNumber: "SJ-2024-0007",
    userId: "customer_sanjay",
    items: [
      {
        productId: "Polki Rani Haar",
        name: "Polki Rani Haar",
        category: "necklace",
        quantity: 1,
        basePrice: 220000,
        makingCharges: 35000,
        goldWeight: "95g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow"
        },
        finalPrice: 255000
      },
      {
        productId: "Polki Jadau Danglers",
        name: "Polki Jadau Danglers",
        category: "earring",
        quantity: 1,
        basePrice: 75000,
        makingCharges: 12500,
        goldWeight: "26g",
        purity: "22k",
        customizations: {},
        finalPrice: 87500
      }
    ],
    subtotal: 342500,
    tax: 30825,
    shipping: 0,
    total: 373325,
    status: "Quality Check",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-02-10"), note: "High value order" },
      { status: "Design Confirmed", date: new Date("2024-02-11"), note: "Designs finalized" },
      { status: "Manufacturing", date: new Date("2024-02-13"), note: "Expert craftsmen assigned" },
      { status: "Quality Check", date: new Date("2024-03-01"), note: "Rigorous QC in progress" }
    ],
    shippingAddress: {
      name: "Sanjay Kapoor",
      street: "91 Vasant Kunj",
      city: "New Delhi",
      state: "Delhi",
      zipCode: "110070",
      country: "India",
      phone: "+91 98765 43219"
    },
    paymentMethod: "Bank Transfer",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-03-10"),
    deliveredAt: null,
    notes: "Wedding anniversary gift for wife",
    createdAt: new Date("2024-02-10")
  },
  {
    orderNumber: "SJ-2024-0008",
    userId: "customer_meera",
    items: [
      {
        productId: "Kundan Bridal Bangles Set",
        name: "Kundan Bridal Bangles Set",
        category: "bangle",
        quantity: 1,
        basePrice: 85000,
        makingCharges: 14000,
        goldWeight: "55g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow",
          bangleSize: "2-6"
        },
        finalPrice: 99000
      }
    ],
    subtotal: 99000,
    tax: 8910,
    shipping: 0,
    total: 107910,
    status: "Quality Check",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-02-15"), note: "Order received" },
      { status: "Design Confirmed", date: new Date("2024-02-16"), note: "Size confirmed" },
      { status: "Manufacturing", date: new Date("2024-02-18"), note: "Crafting bangles" },
      { status: "Quality Check", date: new Date("2024-03-05"), note: "Final inspection" }
    ],
    shippingAddress: {
      name: "Meera Patel",
      street: "45 Navrangpura",
      city: "Ahmedabad",
      state: "Gujarat",
      zipCode: "380009",
      country: "India",
      phone: "+91 98765 43220"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-03-15"),
    deliveredAt: null,
    notes: "For sister's wedding",
    createdAt: new Date("2024-02-15")
  },

  // ============================================
  // MANUFACTURING (4)
  // ============================================
  {
    orderNumber: "SJ-2024-0009",
    userId: "customer_vikram",
    items: [
      {
        productId: "Complete Kundan Bridal Collection",
        name: "Complete Kundan Bridal Collection",
        category: "bridal-set",
        quantity: 1,
        basePrice: 485000,
        makingCharges: 75000,
        goldWeight: "285g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow"
        },
        finalPrice: 560000
      }
    ],
    subtotal: 560000,
    tax: 50400,
    shipping: 0,
    total: 610400,
    status: "Manufacturing",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-02-20"), note: "Premium order received" },
      { status: "Design Confirmed", date: new Date("2024-02-22"), note: "All designs approved" },
      { status: "Manufacturing", date: new Date("2024-02-25"), note: "Master craftsmen assigned" }
    ],
    shippingAddress: {
      name: "Vikram Singh",
      street: "23 Sector 15",
      city: "Gurgaon",
      state: "Haryana",
      zipCode: "122001",
      country: "India",
      phone: "+91 98765 43213"
    },
    paymentMethod: "Bank Transfer",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-04-15"),
    deliveredAt: null,
    notes: "For sister's wedding - complete bridal set",
    createdAt: new Date("2024-02-20")
  },
  {
    orderNumber: "SJ-2024-0010",
    userId: "customer_neha",
    items: [
      {
        productId: "Emerald Lotus Cocktail Ring",
        name: "Emerald Lotus Cocktail Ring",
        category: "ring",
        quantity: 1,
        basePrice: 32000,
        makingCharges: 5500,
        goldWeight: "8.5g",
        purity: "18k",
        customizations: {
          goldColor: "White",
          ringSize: "US 6.5"
        },
        finalPrice: 37500
      },
      {
        productId: "Sapphire Chandelier Earrings",
        name: "Sapphire Chandelier Earrings",
        category: "earring",
        quantity: 1,
        basePrice: 68000,
        makingCharges: 11000,
        goldWeight: "18g",
        purity: "18k",
        customizations: {
          goldColor: "White"
        },
        finalPrice: 79000
      }
    ],
    subtotal: 116500,
    tax: 10485,
    shipping: 0,
    total: 126985,
    status: "Manufacturing",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-02-25"), note: "Order received" },
      { status: "Design Confirmed", date: new Date("2024-02-26"), note: "White gold confirmed" },
      { status: "Manufacturing", date: new Date("2024-02-28"), note: "Stone sourcing in progress" }
    ],
    shippingAddress: {
      name: "Neha Gupta",
      street: "56 Andheri West",
      city: "Mumbai",
      state: "Maharashtra",
      zipCode: "400053",
      country: "India",
      phone: "+91 98765 43214"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-03-25"),
    deliveredAt: null,
    notes: "Matching set for reception",
    createdAt: new Date("2024-02-25")
  },
  {
    orderNumber: "SJ-2024-0011",
    userId: "customer_arjun",
    items: [
      {
        productId: "Temple Gold Kara",
        name: "Temple Gold Kara",
        category: "bangle",
        quantity: 1,
        basePrice: 95000,
        makingCharges: 15000,
        goldWeight: "75g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow",
          antiqueFinish: true
        },
        finalPrice: 110000
      }
    ],
    subtotal: 110000,
    tax: 9900,
    shipping: 0,
    total: 119900,
    status: "Manufacturing",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-03-01"), note: "Order received" },
      { status: "Design Confirmed", date: new Date("2024-03-02"), note: "Temple design selected" },
      { status: "Manufacturing", date: new Date("2024-03-04"), note: "Nakshi work started" }
    ],
    shippingAddress: {
      name: "Arjun Reddy",
      street: "89 Jubilee Hills",
      city: "Hyderabad",
      state: "Telangana",
      zipCode: "500033",
      country: "India",
      phone: "+91 98765 43215"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-03-30"),
    deliveredAt: null,
    notes: "Traditional kara for mother",
    createdAt: new Date("2024-03-01")
  },
  {
    orderNumber: "SJ-2024-0012",
    userId: "customer_kavita",
    items: [
      {
        productId: "Polki Diamond Bridal Ensemble",
        name: "Polki Diamond Bridal Ensemble",
        category: "bridal-set",
        quantity: 1,
        basePrice: 620000,
        makingCharges: 95000,
        goldWeight: "195g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow"
        },
        finalPrice: 715000
      }
    ],
    subtotal: 715000,
    tax: 64350,
    shipping: 0,
    total: 779350,
    status: "Manufacturing",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-03-05"), note: "Premium bridal order" },
      { status: "Design Confirmed", date: new Date("2024-03-07"), note: "All pieces approved" },
      { status: "Manufacturing", date: new Date("2024-03-10"), note: "Jadau experts assigned" }
    ],
    shippingAddress: {
      name: "Kavita Sharma",
      street: "34 Malviya Nagar",
      city: "Jaipur",
      state: "Rajasthan",
      zipCode: "302017",
      country: "India",
      phone: "+91 98765 43216"
    },
    paymentMethod: "Bank Transfer",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-05-10"),
    deliveredAt: null,
    notes: "Own wedding - royal Polki set",
    createdAt: new Date("2024-03-05")
  },

  // ============================================
  // DESIGN CONFIRMED (4)
  // ============================================
  {
    orderNumber: "SJ-2024-0013",
    userId: "customer_rahul",
    items: [
      {
        productId: "Sapphire Halo Cluster Ring",
        name: "Sapphire Halo Cluster Ring",
        category: "ring",
        quantity: 1,
        basePrice: 38000,
        makingCharges: 6000,
        goldWeight: "9g",
        purity: "18k",
        customizations: {
          goldColor: "White",
          ringSize: "US 7.5",
          sapphireOrigin: "Ceylon"
        },
        finalPrice: 44000
      }
    ],
    subtotal: 44000,
    tax: 3960,
    shipping: 0,
    total: 47960,
    status: "Design Confirmed",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-03-10"), note: "Order placed" },
      { status: "Design Confirmed", date: new Date("2024-03-12"), note: "Sapphire selection confirmed" }
    ],
    shippingAddress: {
      name: "Rahul Verma",
      street: "67 Koramangala",
      city: "Bangalore",
      state: "Karnataka",
      zipCode: "560034",
      country: "India",
      phone: "+91 98765 43217"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-04-05"),
    deliveredAt: null,
    notes: "Engagement ring",
    createdAt: new Date("2024-03-10")
  },
  {
    orderNumber: "SJ-2024-0014",
    userId: "customer_ananya",
    items: [
      {
        productId: "Kundan Bridal Anklet",
        name: "Kundan Bridal Anklet",
        category: "anklet",
        quantity: 1,
        basePrice: 45000,
        makingCharges: 7200,
        goldWeight: "28g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow",
          ankletLength: "10 inches"
        },
        finalPrice: 52200
      },
      {
        productId: "Pearl Tassel Danglers",
        name: "Pearl Tassel Danglers",
        category: "earring",
        quantity: 1,
        basePrice: 28000,
        makingCharges: 4500,
        goldWeight: "12g",
        purity: "18k",
        customizations: {
          goldColor: "Yellow"
        },
        finalPrice: 32500
      }
    ],
    subtotal: 84700,
    tax: 7623,
    shipping: 0,
    total: 92323,
    status: "Design Confirmed",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-03-15"), note: "Order received" },
      { status: "Design Confirmed", date: new Date("2024-03-17"), note: "Measurements confirmed" }
    ],
    shippingAddress: {
      name: "Ananya Iyer",
      street: "12 T Nagar",
      city: "Chennai",
      state: "Tamil Nadu",
      zipCode: "600017",
      country: "India",
      phone: "+91 98765 43218"
    },
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-04-10"),
    deliveredAt: null,
    notes: "Bharatanatyam performance set",
    createdAt: new Date("2024-03-15")
  },
  {
    orderNumber: "SJ-2024-0015",
    userId: "customer_sanjay",
    items: [
      {
        productId: "Diamond Trinity Promise Ring",
        name: "Diamond Trinity Promise Ring",
        category: "ring",
        quantity: 1,
        basePrice: 28000,
        makingCharges: 4500,
        goldWeight: "5.5g",
        purity: "18k",
        customizations: {
          goldColor: "Rose",
          ringSize: "US 6",
          diamondClarity: "VS1"
        },
        finalPrice: 32500
      }
    ],
    subtotal: 32500,
    tax: 2925,
    shipping: 0,
    total: 35425,
    status: "Design Confirmed",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-03-20"), note: "Order placed" },
      { status: "Design Confirmed", date: new Date("2024-03-21"), note: "Diamond specs confirmed" }
    ],
    shippingAddress: {
      name: "Sanjay Kapoor",
      street: "91 Vasant Kunj",
      city: "New Delhi",
      state: "Delhi",
      zipCode: "110070",
      country: "India",
      phone: "+91 98765 43219"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-04-15"),
    deliveredAt: null,
    notes: "Anniversary gift",
    createdAt: new Date("2024-03-20")
  },
  {
    orderNumber: "SJ-2024-0016",
    userId: "customer_meera",
    items: [
      {
        productId: "Ruby Stud Royal",
        name: "Ruby Stud Royal",
        category: "earring",
        quantity: 1,
        basePrice: 29000,
        makingCharges: 4800,
        goldWeight: "6g",
        purity: "22k",
        customizations: {
          goldColor: "Yellow"
        },
        finalPrice: 33800
      },
      {
        productId: "Ruby Pendant Layered Set",
        name: "Ruby Pendant Layered Set",
        category: "necklace",
        quantity: 1,
        basePrice: 48000,
        makingCharges: 7500,
        goldWeight: "22g",
        purity: "18k",
        customizations: {
          goldColor: "Yellow"
        },
        finalPrice: 55500
      }
    ],
    subtotal: 89300,
    tax: 8037,
    shipping: 0,
    total: 97337,
    status: "Design Confirmed",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-03-25"), note: "Order received" },
      { status: "Design Confirmed", date: new Date("2024-03-27"), note: "Ruby quality confirmed" }
    ],
    shippingAddress: {
      name: "Meera Patel",
      street: "45 Navrangpura",
      city: "Ahmedabad",
      state: "Gujarat",
      zipCode: "380009",
      country: "India",
      phone: "+91 98765 43220"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-04-20"),
    deliveredAt: null,
    notes: "Matching ruby set for Diwali",
    createdAt: new Date("2024-03-25")
  },

  // ============================================
  // ORDER PLACED (4)
  // ============================================
  {
    orderNumber: "SJ-2024-0017",
    userId: "customer_vikram",
    items: [
      {
        productId: "Jadau Peacock Ring",
        name: "Jadau Peacock Ring",
        category: "ring",
        quantity: 1,
        basePrice: 42000,
        makingCharges: 7500,
        goldWeight: "18g",
        purity: "22k",
        customizations: {},
        finalPrice: 49500
      },
      {
        productId: "Jhumka Temple Earrings",
        name: "Jhumka Temple Earrings",
        category: "earring",
        quantity: 1,
        basePrice: 42000,
        makingCharges: 7200,
        goldWeight: "22g",
        purity: "22k",
        customizations: {},
        finalPrice: 49200
      }
    ],
    subtotal: 98700,
    tax: 8883,
    shipping: 0,
    total: 107583,
    status: "Order Placed",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-03-28"), note: "New order received" }
    ],
    shippingAddress: {
      name: "Vikram Singh",
      street: "23 Sector 15",
      city: "Gurgaon",
      state: "Haryana",
      zipCode: "122001",
      country: "India",
      phone: "+91 98765 43213"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-04-25"),
    deliveredAt: null,
    notes: "Matching set for family function",
    createdAt: new Date("2024-03-28")
  },
  {
    orderNumber: "SJ-2024-0018",
    userId: "customer_neha",
    items: [
      {
        productId: "Emerald Collar Statement",
        name: "Emerald Collar Statement",
        category: "necklace",
        quantity: 1,
        basePrice: 125000,
        makingCharges: 20000,
        goldWeight: "35g",
        purity: "18k",
        customizations: {},
        finalPrice: 145000
      }
    ],
    subtotal: 145000,
    tax: 13050,
    shipping: 0,
    total: 158050,
    status: "Order Placed",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-03-30"), note: "Premium order" }
    ],
    shippingAddress: {
      name: "Neha Gupta",
      street: "56 Andheri West",
      city: "Mumbai",
      state: "Maharashtra",
      zipCode: "400053",
      country: "India",
      phone: "+91 98765 43214"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-04-30"),
    deliveredAt: null,
    notes: "Red carpet event piece",
    createdAt: new Date("2024-03-30")
  },
  {
    orderNumber: "SJ-2024-0019",
    userId: "customer_arjun",
    items: [
      {
        productId: "Temple Jewellery Bridal Set",
        name: "Temple Jewellery Bridal Set",
        category: "bridal-set",
        quantity: 1,
        basePrice: 365000,
        makingCharges: 55000,
        goldWeight: "220g",
        purity: "22k",
        customizations: {
          antiqueFinish: true
        },
        finalPrice: 420000
      }
    ],
    subtotal: 420000,
    tax: 37800,
    shipping: 0,
    total: 457800,
    status: "Order Placed",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-04-01"), note: "Temple set order" }
    ],
    shippingAddress: {
      name: "Arjun Reddy",
      street: "89 Jubilee Hills",
      city: "Hyderabad",
      state: "Telangana",
      zipCode: "500033",
      country: "India",
      phone: "+91 98765 43215"
    },
    paymentMethod: "Bank Transfer",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-05-15"),
    deliveredAt: null,
    notes: "For cousin's traditional wedding",
    createdAt: new Date("2024-04-01")
  },
  {
    orderNumber: "SJ-2024-0020",
    userId: "customer_kavita",
    items: [
      {
        productId: "Diamond Tennis Necklace",
        name: "Diamond Tennis Necklace",
        category: "necklace",
        quantity: 1,
        basePrice: 95000,
        makingCharges: 15000,
        goldWeight: "18g",
        purity: "18k",
        customizations: {
          goldColor: "White"
        },
        finalPrice: 110000
      },
      {
        productId: "Rose Gold Diamond Bangle",
        name: "Rose Gold Diamond Bangle",
        category: "bangle",
        quantity: 1,
        basePrice: 52000,
        makingCharges: 8500,
        goldWeight: "16g",
        purity: "18k",
        customizations: {},
        finalPrice: 60500
      }
    ],
    subtotal: 170500,
    tax: 15345,
    shipping: 0,
    total: 185845,
    status: "Order Placed",
    statusHistory: [
      { status: "Order Placed", date: new Date("2024-04-03"), note: "Diamond set order" }
    ],
    shippingAddress: {
      name: "Kavita Sharma",
      street: "34 Malviya Nagar",
      city: "Jaipur",
      state: "Rajasthan",
      zipCode: "302017",
      country: "India",
      phone: "+91 98765 43216"
    },
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    expectedDelivery: new Date("2024-04-28"),
    deliveredAt: null,
    notes: "Diamond collection addition",
    createdAt: new Date("2024-04-03")
  }
];

module.exports = orders;
