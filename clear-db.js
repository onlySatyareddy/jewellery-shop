const mongoose = require('mongoose');

async function clearDatabase() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/shayam-jewellery');
    console.log('🔗 Connected to MongoDB');
    
    const db = mongoose.connection.db;
    
    console.log('\n🧹 Clearing all collections...');
    
    await db.collection('users').deleteMany({});
    console.log('  ✓ Users cleared');
    
    await db.collection('products').deleteMany({});
    console.log('  ✓ Products cleared');
    
    await db.collection('orders').deleteMany({});
    console.log('  ✓ Orders cleared');
    
    await db.collection('customdesigns').deleteMany({});
    console.log('  ✓ Custom Designs cleared');
    
    await db.collection('productiontasks').deleteMany({});
    console.log('  ✓ Production Tasks cleared');
    
    await db.collection('payments').deleteMany({});
    console.log('  ✓ Payments cleared');
    
    console.log('\n✅ Database cleared successfully!');
    console.log('All seed data has been removed.\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

clearDatabase();
