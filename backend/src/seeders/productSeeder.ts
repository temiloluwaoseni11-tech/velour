import mongoose from 'mongoose';
import Product from '../models/Product';
import connectDB from '../config/database';
import dotenv from 'dotenv';

dotenv.config();

const sampleProducts = [
  {
    name: 'Velour Maxi Dress',
    description: 'Elegant floor-length dress made from premium velour fabric. Perfect for special occasions with its luxurious feel and flattering silhouette.',
    price: 189.99,
    originalPrice: 249.99,
    category: 'dresses',
    subcategory: 'maxi',
    brand: 'Velour Bloom',
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Burgundy', 'Navy'],
    material: 'Velour',
    careInstructions: 'Dry clean only',
    inStock: true,
    stockQuantity: 25,
    featured: true,
    rating: 4.8,
    numReviews: 24,
    tags: ['elegant', 'maxi', 'velour', 'special occasion']
  },
  {
    name: 'Silk Blouse',
    description: 'Delicate silk blouse with a modern cut and subtle sheen. Versatile piece that can be dressed up or down for any occasion.',
    price: 89.99,
    category: 'tops',
    subcategory: 'blouses',
    brand: 'Velour Bloom',
    images: [
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['White', 'Cream', 'Light Blue'],
    material: '100% Silk',
    careInstructions: 'Hand wash cold, hang dry',
    inStock: true,
    stockQuantity: 30,
    featured: true,
    rating: 4.6,
    numReviews: 18,
    tags: ['silk', 'blouse', 'versatile', 'modern']
  },
  {
    name: 'Leather Ankle Boots',
    description: 'Classic leather ankle boots with a comfortable block heel. Timeless design that pairs perfectly with dresses, jeans, or skirts.',
    price: 159.99,
    originalPrice: 199.99,
    category: 'shoes',
    brand: 'Velour Bloom',
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500'
    ],
    sizes: ['6', '7', '8', '9', '10'],
    colors: ['Black', 'Brown', 'Tan'],
    material: 'Genuine Leather',
    careInstructions: 'Polish regularly, store in dust bags',
    inStock: true,
    stockQuantity: 20,
    featured: false,
    rating: 4.7,
    numReviews: 31,
    tags: ['leather', 'boots', 'ankle', 'classic']
  },
  {
    name: 'Cashmere Sweater',
    description: 'Ultra-soft cashmere sweater with a relaxed fit. Luxurious warmth and comfort in a versatile neutral color.',
    price: 129.99,
    category: 'tops',
    subcategory: 'sweaters',
    brand: 'Velour Bloom',
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Gray', 'Beige', 'Black'],
    material: '100% Cashmere',
    careInstructions: 'Hand wash cold, lay flat to dry',
    inStock: true,
    stockQuantity: 15,
    featured: true,
    rating: 4.9,
    numReviews: 12,
    tags: ['cashmere', 'sweater', 'luxury', 'warm']
  },
  {
    name: 'Tailored Trousers',
    description: 'Professional tailored trousers with a perfect fit. Made from high-quality wool blend for all-day comfort and style.',
    price: 119.99,
    category: 'bottoms',
    subcategory: 'trousers',
    brand: 'Velour Bloom',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Black', 'Navy', 'Gray'],
    material: 'Wool Blend',
    careInstructions: 'Dry clean recommended',
    inStock: true,
    stockQuantity: 22,
    featured: false,
    rating: 4.5,
    numReviews: 16,
    tags: ['trousers', 'tailored', 'professional', 'wool']
  },
  {
    name: 'Statement Earrings',
    description: 'Bold statement earrings crafted from sterling silver with crystal accents. Perfect for adding sparkle to any outfit.',
    price: 45.99,
    category: 'accessories',
    subcategory: 'jewelry',
    brand: 'Velour Bloom',
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500'
    ],
    sizes: ['One Size'],
    colors: ['Silver', 'Gold'],
    material: 'Sterling Silver',
    careInstructions: 'Store in jewelry box, avoid moisture',
    inStock: true,
    stockQuantity: 40,
    featured: false,
    rating: 4.4,
    numReviews: 8,
    tags: ['earrings', 'statement', 'silver', 'crystal']
  }
];

const importData = async () => {
  try {
    await connectDB();

    // Clear existing products
    await Product.deleteMany();

    // Insert sample products
    await Product.insertMany(sampleProducts);

    console.log('✅ Sample products imported successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error importing sample products:', error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await connectDB();

    // Clear all products
    await Product.deleteMany();

    console.log('✅ Sample products destroyed!');
    process.exit();
  } catch (error) {
    console.error('❌ Error destroying sample products:', error);
    process.exit(1);
  }
};

// Run based on command line arguments
if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}