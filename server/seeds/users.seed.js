/**
 * SHAYAM JEWELLERY - Users Seed Data
 * 11 Users: 1 Admin, 2 Workers, 8 Customers
 */

const bcrypt = require('bcryptjs');

// Helper to generate hashed password
const hashPassword = async (password) => {
  return await bcrypt.hash(password, 10);
};

// Raw passwords for seeding (will be hashed during import)
const RAW_PASSWORD = 'Shayam@123';

const users = [
  // ============================================
  // ADMIN (1)
  // ============================================
  {
    name: "Amit Sharma",
    email: "admin@shayamjewellery.com",
    password: RAW_PASSWORD, // Will be hashed during seed
    role: "admin",
    phone: "9876543210",
    addresses: [{
      label: "Home",
      name: "Amit Sharma",
      phone: "9876543210",
      line1: "12 Johari Bazaar",
      line2: "Near Hawa Mahal",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302003",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    createdAt: new Date("2023-01-01")
  },

  // ============================================
  // WORKERS (2)
  // ============================================
  {
    name: "Rajesh Kumar",
    email: "rajesh.kumar@shayamjewellery.com",
    password: RAW_PASSWORD,
    role: "worker",
    phone: "9876543211",
    addresses: [{
      label: "Home",
      name: "Rajesh Kumar",
      phone: "9876543211",
      line1: "45 Bapu Bazaar",
      line2: "Near City Palace",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302003",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    department: "Manufacturing",
    designation: "Master Craftsman",
    createdAt: new Date("2023-02-15")
  },
  {
    name: "Priya Patel",
    email: "priya.patel@shayamjewellery.com",
    password: RAW_PASSWORD,
    role: "worker",
    phone: "9876543212",
    addresses: [{
      label: "Home",
      name: "Priya Patel",
      phone: "9876543212",
      line1: "78 MI Road",
      line2: "Near Rajmandir Cinema",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302001",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    department: "Design",
    designation: "Jewellery Designer",
    createdAt: new Date("2023-03-10")
  },

  // ============================================
  // CUSTOMERS (8)
  // ============================================
  {
    name: "Vikram Singh",
    email: "vikram.singh@gmail.com",
    password: RAW_PASSWORD,
    role: "user",
    phone: "9876543213",
    addresses: [{
      label: "Home",
      name: "Vikram Singh",
      phone: "9876543213",
      line1: "23 Sector 15",
      line2: "Golf Course Road",
      city: "Gurgaon",
      state: "Haryana",
      pincode: "122001",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    createdAt: new Date("2023-06-20")
  },
  {
    name: "Neha Gupta",
    email: "neha.gupta@yahoo.com",
    password: RAW_PASSWORD,
    role: "user",
    phone: "9876543214",
    addresses: [{
      label: "Home",
      name: "Neha Gupta",
      phone: "9876543214",
      line1: "56 Andheri West",
      line2: "Near Lokhandwala Circle",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400053",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    createdAt: new Date("2023-07-15")
  },
  {
    name: "Arjun Reddy",
    email: "arjun.reddy@outlook.com",
    password: RAW_PASSWORD,
    role: "user",
    phone: "9876543215",
    addresses: [{
      label: "Home",
      name: "Arjun Reddy",
      phone: "9876543215",
      line1: "89 Jubilee Hills",
      line2: "Road No. 10",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500033",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    createdAt: new Date("2023-08-05")
  },
  {
    name: "Kavita Sharma",
    email: "kavita.sharma@gmail.com",
    password: RAW_PASSWORD,
    role: "user",
    phone: "9876543216",
    addresses: [{
      label: "Home",
      name: "Kavita Sharma",
      phone: "9876543216",
      line1: "34 Malviya Nagar",
      line2: "Near Durgapura",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302017",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    createdAt: new Date("2023-09-12")
  },
  {
    name: "Rahul Verma",
    email: "rahul.verma@gmail.com",
    password: RAW_PASSWORD,
    role: "user",
    phone: "9876543217",
    addresses: [{
      label: "Home",
      name: "Rahul Verma",
      phone: "9876543217",
      line1: "67 Koramangala",
      line2: "4th Block",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560034",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    createdAt: new Date("2023-10-08")
  },
  {
    name: "Ananya Iyer",
    email: "ananya.iyer@gmail.com",
    password: RAW_PASSWORD,
    role: "user",
    phone: "9876543218",
    addresses: [{
      label: "Home",
      name: "Ananya Iyer",
      phone: "9876543218",
      line1: "12 T Nagar",
      line2: "Near Pondy Bazaar",
      city: "Chennai",
      state: "Tamil Nadu",
      pincode: "600017",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    createdAt: new Date("2023-11-22")
  },
  {
    name: "Sanjay Kapoor",
    email: "sanjay.kapoor@hotmail.com",
    password: RAW_PASSWORD,
    role: "user",
    phone: "9876543219",
    addresses: [{
      label: "Home",
      name: "Sanjay Kapoor",
      phone: "9876543219",
      line1: "91 Vasant Kunj",
      line2: "Sector C",
      city: "New Delhi",
      state: "Delhi",
      pincode: "110070",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    createdAt: new Date("2023-12-10")
  },
  {
    name: "Meera Patel",
    email: "meera.patel@gmail.com",
    password: RAW_PASSWORD,
    role: "user",
    phone: "9876543220",
    addresses: [{
      label: "Home",
      name: "Meera Patel",
      phone: "9876543220",
      line1: "45 Navrangpura",
      line2: "Near CG Road",
      city: "Ahmedabad",
      state: "Gujarat",
      pincode: "380009",
      isDefault: true
    }],
    isActive: true,
    emailVerified: true,
    createdAt: new Date("2024-01-15")
  }
];

// Export both the raw data and hash helper
module.exports = {
  users,
  hashPassword,
  RAW_PASSWORD
};
