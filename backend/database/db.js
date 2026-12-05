const mongoose = require('mongoose');
const dns = require('dns');

// Force Google DNS for all resolutions in this process
dns.setServers(['8.8.8.8', '8.8.4.4']);

// Global Mongoose settings to prevent buffering issues
mongoose.set('debug', true);
mongoose.set('bufferCommands', false);

const connectDB = async () => {
  console.log('📡 Connecting to MongoDB Atlas...');
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 45000,
      family: 4,
      retryWrites: true,
      w: 'majority'
    });
    
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    
    // Safety check for readyState
    if(mongoose.connection.readyState !== 1) {
       console.warn('⚠️ Warning: Mongoose connected but readyState is', mongoose.connection.readyState);
    }

  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
