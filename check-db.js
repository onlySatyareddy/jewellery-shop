const mongoose = require('mongoose');

async function checkDatabase() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/shayam-jewellery');
    console.log('Connected to MongoDB');
    
    const db = mongoose.connection.db;
    
    // Check products
    const productCount = await db.collection('products').countDocuments();
    console.log(`Products: ${productCount}`);
    
    // Check users  
    const userCount = await db.collection('users').countDocuments();
    console.log(`Users: ${userCount}`);
    
    // Check active products
    const activeProducts = await db.collection('products').countDocuments({ isActive: true });
    console.log(`Active Products: ${activeProducts}`);
    
    // Show one product if exists
    if (productCount > 0) {
      const product = await db.collection('products').findOne();
      console.log('\nSample product:', JSON.stringify(product, null, 2));
    }
    
    // If no products or none active, show message
    if (productCount === 0) {
      console.log('\n❌ No products found! Run: node server/seeds/seed.js');
    } else if (activeProducts === 0) {
      console.log('\n⚠️  Products exist but none are active!');
      console.log('Run this in MongoDB shell to fix:');
      console.log('db.products.updateMany({}, { $set: { isActive: true } })');
    } else {
      console.log('\n✅ Database has data and products are active!');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkDatabase();
