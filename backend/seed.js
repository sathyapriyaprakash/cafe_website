const mongoose = require('mongoose');
const dotenv = require('dotenv');
const MenuItem = require('./models/MenuItem');
const dns = require('dns');
dns.setServers(['8.8.8.8']);

dotenv.config();

const mockMenu = [
  // Drinks
  { name: 'Filter Coffee', category: 'Drinks', price: 40, description: 'Authentic South Indian filter coffee.', image: 'https://images.unsplash.com/photo-1551829026-66f8acab61ca?auto=format&fit=crop&w=600&q=80', isTodaySpecial: true },
  { name: 'Masala Chai', category: 'Drinks', price: 30, description: 'Spiced Indian tea brewed with milk.', image: 'https://images.unsplash.com/photo-1576092762791-dd9e2220abd0?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  { name: 'Rose Milk', category: 'Drinks', price: 60, description: 'Refreshing cold milk flavored with rose syrup.', image: 'https://images.unsplash.com/photo-1550461716-ba3b2a5eb23b?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  
  // Starters
  { name: 'Paneer Tikka', category: 'Starters', price: 180, description: 'Marinated cottage cheese cooked in tandoor.', image: 'https://images.unsplash.com/photo-1599487405615-5f50a4175ac2?auto=format&fit=crop&w=600&q=80', isTodaySpecial: true },
  { name: 'Gobi Manchurian', category: 'Starters', price: 150, description: 'Indo-Chinese style crispy cauliflower.', image: 'https://images.unsplash.com/photo-1626779816223-9520cb2ce7fe?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  { name: 'Peri Peri Fries', category: 'Starters', price: 120, description: 'Crispy fries tossed in spicy peri peri mix.', image: 'https://images.unsplash.com/photo-1573080496219-bb080e7552aa?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  
  // Snacks
  { name: 'Samosa', category: 'Snacks', price: 20, description: 'Crispy pastry filled with spiced potatoes.', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  { name: 'Veg Puff', category: 'Snacks', price: 25, description: 'Flaky pastry filled with mixed vegetables.', image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?auto=format&fit=crop&w=600&q=80', isTodaySpecial: true },
  { name: 'Cheese Sandwich', category: 'Snacks', price: 80, description: 'Toasted sandwich with melted cheese and herbs.', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  
  // Desserts
  { name: 'Gulab Jamun', category: 'Desserts', price: 60, description: 'Soft milk solids floating in sweet syrup.', image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false },
  { name: 'Chocolate Brownie', category: 'Desserts', price: 120, description: 'Warm fudgy brownie.', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80', isTodaySpecial: true },
  { name: 'Ice Cream', category: 'Desserts', price: 90, description: 'Classic vanilla ice cream with chocolate sauce.', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80', isTodaySpecial: false }
];

const seedDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/saancafe');
    console.log(`Connected to MongoDB for seeding: ${conn.connection.host}`);

    const existingCount = await MenuItem.countDocuments();
    if (existingCount > 0) {
      console.log('🌱 Database already contains menu items. Skipping seeding.');
    } else {
      await MenuItem.insertMany(mockMenu);
      console.log('✅ Default MenuItems added successfully!');
    }
    
    await mongoose.connection.close();
    process.exit();
  } catch (error) {
    console.error(`❌ Seeding Error: ${error.message}`);
    process.exit(1);
  }
};

seedDB();
