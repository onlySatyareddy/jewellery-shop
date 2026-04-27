/**
 * Backend Seed Script
 * Seeds simplified product data into MongoDB
 * 
 * Usage: node seed.js
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { Product } = require('./models');
const { productsSeed } = require('../server/seeds/productsData');

// Load environment variables
dotenv.config();

const seedDB = async () => {
  try {
    // Connect to MongoDB
    const mongoURI = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://localhost:27017/shayam-jewellery';
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect(mongoURI);
    console.log('✅ MongoDB Connected');

    // Clear existing products
    console.log('🧹 Clearing existing products...');
    await Product.deleteMany({});
    console.log('✅ Products cleared');

    // Transform seed data to match Product model
    const categoryMap = {
      'Rings': 'Ring',
      'Necklaces': 'Necklace',
      'Bracelets': 'Bracelet',
      'Earrings': 'Earrings',
      'Pendants': 'Pendant',
    };

    const generateSlug = (name) => {
      return name
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '-')
        .trim();
    };

    const transformedProducts = productsSeed.map(product => ({
      name: product.name,
      slug: generateSlug(product.name),
      category: categoryMap[product.category] || product.category,
      description: product.description,
      shortDescription: product.description.substring(0, 160),
      basePrice: product.price,
      makingCharge: Math.round(product.price * 0.15), // 15% making charge
      weight: 10, // Default weight
      images: [product.image],
      thumbnail: product.image,
      tags: [product.category, product.material],
      isFeatured: product.isFeatured,
      isActive: true,
      isCustomizable: true,
      specifications: [
        { label: 'Material', value: product.material },
        { label: 'Category', value: product.category },
      ],
    }));

    // Insert seed data
    console.log('💎 Inserting products...');
    await Product.insertMany(transformedProducts);
    console.log(`✅ ${transformedProducts.length} products inserted`);

    // Log summary
    console.log('\n📊 SEED SUMMARY');
    console.log('='.repeat(40));
    const categories = {};
    productsSeed.forEach(p => {
      categories[p.category] = (categories[p.category] || 0) + 1;
    });
    Object.entries(categories).forEach(([cat, count]) => {
      console.log(`  • ${cat}: ${count}`);
    });
    console.log(`\n  Featured: ${productsSeed.filter(p => p.isFeatured).length}`);
    console.log('='.repeat(40));
    console.log('✅ Seed completed successfully!\n');

    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    console.error(err.stack);
    process.exit(1);
  }
};

// Run seed
seedDB();
