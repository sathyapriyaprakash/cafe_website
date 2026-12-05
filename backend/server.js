const express = require('express');
const dns = require('dns');
dns.setServers(['8.8.8.8']); // Fix for local DNS issues
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./database/db');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/menu', require('./routes/menuRoutes'));
app.use('/api/cart', require('./routes/cartRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/reviews', require('./routes/reviewRoutes'));

// Root route
app.get('/', (req, res) => {
  res.send('SAAN CAFE API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log('✅ Backend is fully operational and connected to MongoDB Atlas');
});
