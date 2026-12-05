const mongoose = require('mongoose');

const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/saancafe';

async function connectDB() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');
    return true;
  } catch (err) {
    console.warn('⚠️ MongoDB not running:', err.message);
    console.warn('   Start MongoDB or set MONGO_URI. API will return errors until connected.');
    return false;
  }
}

module.exports = {
  connectDB,
};

