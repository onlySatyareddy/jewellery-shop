/**
 * SHAYAM JEWELLERY - Database Seeder
 * Seeds all collections: Users, Products, Orders, Custom Designs
 * 
 * Usage: node seeds/seed.js
 * Or: npm run seed (if added to package.json)
 */

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

// Load environment variables
process.env.NODE_ENV = process.env.NODE_ENV || 'development';
dotenv.config();

// Import seed data
const productsData = require('./products.seed.js');
const { users: usersData, hashPassword } = require('./users.seed.js');
const ordersData = require('./orders.seed.js');
const customDesignsData = require('./customDesign.seed.js');

// Import models (adjust paths based on your project structure)
let User, Product, Order, CustomDesign;

try {
  // Try backend/models first (actual location)
  const models = require('../../backend/models');
  User = models.User;
  Product = models.Product;
  Order = models.Order;
  // CustomDesign may not exist in backend models yet, create placeholder if needed
  CustomDesign = models.CustomDesign || mongoose.model('CustomDesign', new mongoose.Schema({
    requestId: String, userId: String, userName: String, userEmail: String,
    title: String, description: String, status: String, createdAt: Date
  }));
  console.log('✅ Loaded models from backend/models');
} catch (error) {
  console.log('⚠️  Models not found in backend/models. Make sure to update model paths.');
  console.log('Error:', error.message);
  console.log('Creating placeholder functions for seeding...');
  
  // Placeholder models for demonstration
  User = mongoose.model('User', new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    role: String,
    phone: String,
    address: Object,
    isActive: Boolean,
    emailVerified: Boolean,
    department: String,
    designation: String,
    createdAt: Date
  }));

  Product = mongoose.model('Product', new mongoose.Schema({
    name: String,
    category: String,
    type: String,
    basePrice: Number,
    materials: [String],
    weight: String,
    makingCharges: Number,
    description: String,
    images: [String],
    thumbnail: String,
    model3DUrl: String,
    isTrending: Boolean,
    isFeatured: Boolean,
    stock: Number
  }));

  Order = mongoose.model('Order', new mongoose.Schema({
    orderNumber: String,
    userId: String,
    items: Array,
    subtotal: Number,
    tax: Number,
    shipping: Number,
    total: Number,
    status: String,
    statusHistory: Array,
    shippingAddress: Object,
    paymentMethod: String,
    paymentStatus: String,
    expectedDelivery: Date,
    deliveredAt: Date,
    notes: String,
    createdAt: Date
  }));

  CustomDesign = mongoose.model('CustomDesign', new mongoose.Schema({
    requestId: String,
    userId: String,
    userName: String,
    userEmail: String,
    userPhone: String,
    title: String,
    description: String,
    referenceImages: [String],
    inspirationLinks: [String],
    preferredMaterials: [String],
    budget: Number,
    category: String,
    occasion: String,
    timeline: String,
    status: String,
    statusHistory: Array,
    assignedDesigner: String,
    assignedWorker: String,
    designerNotes: String,
    quotations: Array,
    finalDesign: Object,
    createdAt: Date,
    updatedAt: Date
  }));
}

// Connect to MongoDB
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/shayam-jewellery';
    
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB Connected');
    return true;
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    return false;
  }
};

// Clear existing data
const clearDatabase = async () => {
  try {
    console.log('\n🧹 Clearing existing data...');
    
    await User.deleteMany({});
    console.log('  ✓ Users cleared');
    
    await Product.deleteMany({});
    console.log('  ✓ Products cleared');
    
    await Order.deleteMany({});
    console.log('  ✓ Orders cleared');
    
    await CustomDesign.deleteMany({});
    console.log('  ✓ Custom Designs cleared');
    
    console.log('✅ Database cleared successfully\n');
    return true;
  } catch (error) {
    console.error('❌ Error clearing database:', error.message);
    return false;
  }
};

// Seed Users
const seedUsers = async () => {
  try {
    console.log('👥 Seeding Users...');
    
    const hashedUsers = await Promise.all(
      usersData.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10)
      }))
    );
    
    const users = await User.insertMany(hashedUsers);
    console.log(`  ✓ ${users.length} users created`);
    
    // Create user ID mapping for orders
    const userIdMap = {};
    users.forEach(user => {
      const originalEmail = usersData.find(u => u.email === user.email);
      if (originalEmail) {
        userIdMap[originalEmail.role === 'customer' ? `customer_${user.name.toLowerCase().split(' ')[0]}` : user.email] = user._id.toString();
      }
    });
    
    return { users, userIdMap };
  } catch (error) {
    console.error('❌ Error seeding users:', error.message);
    throw error;
  }
};

// Helper to generate slug from name
const generateSlug = (name) => {
  return name.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

// Seed Products
const seedProducts = async () => {
  try {
    console.log('💎 Seeding Products...');
    
    // Add slugs to products
    const productsWithSlugs = productsData.map(product => ({
      ...product,
      slug: generateSlug(product.name)
    }));
    
    const products = await Product.insertMany(productsWithSlugs);
    console.log(`  ✓ ${products.length} products created`);
    
    // Create product name to ID mapping
    const productIdMap = {};
    products.forEach(product => {
      productIdMap[product.name] = product._id.toString();
    });
    
    return { products, productIdMap };
  } catch (error) {
    console.error('❌ Error seeding products:', error.message);
    throw error;
  }
};

// Seed Orders
const seedOrders = async (userIdMap, productIdMap) => {
  try {
    console.log('📦 Seeding Orders...');
    
    // Map order data to actual user and product IDs
    const mappedOrders = ordersData.map(order => ({
      ...order,
      userId: userIdMap[order.userId] || order.userId,
      items: order.items.map(item => ({
        ...item,
        productId: productIdMap[item.productId] || item.productId
      }))
    }));
    
    const orders = await Order.insertMany(mappedOrders);
    console.log(`  ✓ ${orders.length} orders created`);
    
    return orders;
  } catch (error) {
    console.error('❌ Error seeding orders:', error.message);
    throw error;
  }
};

// Seed Custom Designs
const seedCustomDesigns = async (userIdMap) => {
  try {
    console.log('🎨 Seeding Custom Design Requests...');
    
    // Map custom design data to actual user IDs
    const mappedDesigns = customDesignsData.map(design => ({
      ...design,
      userId: userIdMap[design.userId] || design.userId
    }));
    
    const designs = await CustomDesign.insertMany(mappedDesigns);
    console.log(`  ✓ ${designs.length} custom designs created`);
    
    return designs;
  } catch (error) {
    console.error('❌ Error seeding custom designs:', error.message);
    throw error;
  }
};

// Generate summary report
const generateSummary = (users, products, orders, designs) => {
  console.log('\n' + '='.repeat(60));
  console.log('📊 SEEDING SUMMARY');
  console.log('='.repeat(60));
  
  // Users breakdown
  const admins = users.filter(u => u.role === 'admin').length;
  const workers = users.filter(u => u.role === 'worker').length;
  const customers = users.filter(u => u.role === 'customer').length;
  
  console.log(`\n👥 USERS: ${users.length} total`);
  console.log(`   • Admin: ${admins}`);
  console.log(`   • Workers: ${workers}`);
  console.log(`   • Customers: ${customers}`);
  
  // Products breakdown
  const categories = {};
  products.forEach(p => {
    categories[p.category] = (categories[p.category] || 0) + 1;
  });
  
  console.log(`\n💎 PRODUCTS: ${products.length} total`);
  Object.entries(categories).forEach(([cat, count]) => {
    console.log(`   • ${cat}: ${count}`);
  });
  
  // Orders breakdown
  const orderStatuses = {};
  orders.forEach(o => {
    orderStatuses[o.status] = (orderStatuses[o.status] || 0) + 1;
  });
  
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  
  console.log(`\n📦 ORDERS: ${orders.length} total`);
  console.log(`   Revenue: ₹${totalRevenue.toLocaleString()}`);
  Object.entries(orderStatuses).forEach(([status, count]) => {
    console.log(`   • ${status}: ${count}`);
  });
  
  // Custom Designs breakdown
  const designStatuses = {};
  designs.forEach(d => {
    designStatuses[d.status] = (designStatuses[d.status] || 0) + 1;
  });
  
  console.log(`\n🎨 CUSTOM DESIGNS: ${designs.length} total`);
  Object.entries(designStatuses).forEach(([status, count]) => {
    console.log(`   • ${status}: ${count}`);
  });
  
  // 3D Models count
  const with3D = products.filter(p => p.model3DUrl).length;
  console.log(`\n🎮 3D MODELS: ${with3D} products have 3D models`);
  
  console.log('\n' + '='.repeat(60));
  console.log('✅ SEEDING COMPLETED SUCCESSFULLY!');
  console.log('='.repeat(60));
  
  // Sample login credentials
  console.log('\n📋 SAMPLE LOGIN CREDENTIALS:');
  console.log('   Admin: admin@shayamjewellery.com / Shayam@123');
  console.log('   Worker: rajesh.kumar@shayamjewellery.com / Shayam@123');
  console.log('   Customer: vikram.singh@gmail.com / Shayam@123');
  console.log('\n');
};

// Main seeding function
const seedDatabase = async () => {
  try {
    console.log('\n' + '='.repeat(60));
    console.log('🌱 SHAYAM JEWELLERY - DATABASE SEEDER');
    console.log('='.repeat(60) + '\n');
    
    // Connect to database
    const connected = await connectDB();
    if (!connected) {
      console.error('❌ Failed to connect to database. Exiting...');
      process.exit(1);
    }
    
    // Clear existing data
    const cleared = await clearDatabase();
    if (!cleared) {
      console.error('❌ Failed to clear database. Exiting...');
      process.exit(1);
    }
    
    // Seed in order (users first, then products, then orders)
    const { users, userIdMap } = await seedUsers();
    const { products, productIdMap } = await seedProducts();
    const orders = await seedOrders(userIdMap, productIdMap);
    const designs = await seedCustomDesigns(userIdMap);
    
    // Generate summary
    generateSummary(users, products, orders, designs);
    
    // Close connection
    await mongoose.connection.close();
    console.log('👋 Database connection closed\n');
    
    process.exit(0);
  } catch (error) {
    console.error('\n❌ SEEDING FAILED:');
    console.error(error.message);
    console.error('\nStack trace:', error.stack);
    
    // Close connection on error
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
    
    process.exit(1);
  }
};

// Run if called directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
