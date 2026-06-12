const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');
const User = require('../models/User');

dotenv.config({ path: require('path').join(__dirname, '../.env') });

const products = [
  { name: 'Wireless Noise-Cancelling Headphones', description: 'Premium audio experience with 30hr battery, active noise cancellation, and Bluetooth 5.0. Perfect for work and travel.', price: 2999, originalPrice: 4999, category: 'Electronics', brand: 'SoundMax', images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'], stock: 50, featured: true, tags: ['headphones', 'wireless', 'audio'] },
  { name: 'Men\'s Running Shoes', description: 'Lightweight breathable mesh upper with responsive cushioning. Ideal for daily runs and gym workouts.', price: 1499, originalPrice: 2499, category: 'Sports', brand: 'SpeedRun', images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'], stock: 100, featured: true, tags: ['shoes', 'running', 'sports'] },
  { name: 'Mechanical Keyboard RGB', description: 'Full-size mechanical keyboard with Cherry MX Blue switches, per-key RGB lighting and aluminum frame.', price: 3499, originalPrice: 4999, category: 'Electronics', brand: 'TypeMaster', images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400'], stock: 30, featured: true, tags: ['keyboard', 'gaming', 'mechanical'] },
  { name: 'Oversized Graphic Tee', description: 'Premium cotton oversized t-shirt with minimalist graphic print. Available in 5 colors.', price: 599, originalPrice: 999, category: 'Clothing', brand: 'UrbanThreads', images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'], stock: 200, featured: false, tags: ['tshirt', 'casual', 'fashion'] },
  { name: 'Smart Watch Pro', description: 'Fitness tracking, heart rate monitor, sleep tracking, 7-day battery, AMOLED display, water resistant IP68.', price: 4999, originalPrice: 7999, category: 'Electronics', brand: 'FitPro', images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'], stock: 40, featured: true, tags: ['smartwatch', 'fitness', 'wearable'] },
  { name: 'Yoga Mat Premium', description: 'Non-slip, eco-friendly TPE yoga mat with alignment lines, 6mm thick, includes carry strap.', price: 799, originalPrice: 1299, category: 'Sports', brand: 'ZenFit', images: ['https://images.unsplash.com/photo-1601925228186-d800d6dc0cfe?w=400'], stock: 80, featured: false, tags: ['yoga', 'fitness', 'mat'] },
  { name: 'Clean Code — Robert C. Martin', description: 'A handbook of agile software craftsmanship. Essential reading for every developer who wants to write professional, maintainable code.', price: 699, originalPrice: 999, category: 'Books', brand: 'Prentice Hall', images: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400'], stock: 60, featured: false, tags: ['programming', 'book', 'coding'] },
  { name: 'Ceramic Coffee Mug Set', description: 'Set of 4 handcrafted ceramic mugs in earthy tones, microwave and dishwasher safe, 350ml each.', price: 999, originalPrice: 1499, category: 'Home', brand: 'ClayWorks', images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400'], stock: 120, featured: false, tags: ['mug', 'kitchen', 'ceramic'] },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    await Product.deleteMany();
    await User.deleteMany();
    await Product.insertMany(products);
    const admin = await User.create({ name: 'Admin User', email: 'admin@demo.com', password: 'admin123', role: 'admin' });
    const user = await User.create({ name: 'Demo User', email: 'user@demo.com', password: 'user123' });
    console.log('✅ Database seeded!');
    console.log('Admin: admin@demo.com / admin123');
    console.log('User:  user@demo.com  / user123');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
};

seedDB();