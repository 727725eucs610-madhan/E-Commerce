const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Product = require('./models/Product');
const Order = require('./models/Order');

dotenv.config();
mongoose.connect(process.env.MONGO_URI);

const users = [
  { name: 'Admin User', email: 'admin@example.com', password: 'admin123', role: 'admin' },
  { name: 'John Doe', email: 'john@example.com', password: 'user123', role: 'user' },
];

const products = [
  { name: 'iPhone 15 Pro', description: 'Latest Apple smartphone with A17 Pro chip', price: 999, image: 'https://via.placeholder.com/300x300?text=iPhone+15+Pro', category: 'Electronics', brand: 'Apple', countInStock: 10 },
  { name: 'Samsung Galaxy S24', description: 'Flagship Android phone with AI features', price: 799, image: 'https://via.placeholder.com/300x300?text=Galaxy+S24', category: 'Electronics', brand: 'Samsung', countInStock: 15 },
  { name: 'Sony WH-1000XM5', description: 'Industry-leading noise canceling headphones', price: 349, image: 'https://via.placeholder.com/300x300?text=Sony+Headphones', category: 'Electronics', brand: 'Sony', countInStock: 20 },
  { name: 'Nike Air Max 270', description: 'Comfortable running shoes with Air cushioning', price: 150, image: 'https://via.placeholder.com/300x300?text=Nike+Air+Max', category: 'Footwear', brand: 'Nike', countInStock: 30 },
  { name: 'Levi\'s 501 Jeans', description: 'Classic straight fit denim jeans', price: 69, image: 'https://via.placeholder.com/300x300?text=Levis+Jeans', category: 'Clothing', brand: 'Levi\'s', countInStock: 25 },
  { name: 'MacBook Air M2', description: 'Thin and light laptop with M2 chip', price: 1099, image: 'https://via.placeholder.com/300x300?text=MacBook+Air', category: 'Electronics', brand: 'Apple', countInStock: 8 },
  { name: 'Instant Pot Duo', description: '7-in-1 electric pressure cooker', price: 89, image: 'https://via.placeholder.com/300x300?text=Instant+Pot', category: 'Kitchen', brand: 'Instant Pot', countInStock: 12 },
  { name: 'Yoga Mat Premium', description: 'Non-slip exercise yoga mat 6mm thick', price: 35, image: 'https://via.placeholder.com/300x300?text=Yoga+Mat', category: 'Sports', brand: 'Gaiam', countInStock: 40 },
];

const seedData = async () => {
  await Order.deleteMany();
  await Product.deleteMany();
  await User.deleteMany();

  const createdUsers = await User.insertMany(users);
  console.log(`${createdUsers.length} users seeded`);

  await Product.insertMany(products);
  console.log(`${products.length} products seeded`);

  console.log('Data seeded successfully!');
  console.log('Admin: admin@example.com / admin123');
  console.log('User:  john@example.com / user123');
  process.exit();
};

seedData().catch((err) => { console.error(err); process.exit(1); });
