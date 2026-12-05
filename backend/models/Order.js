const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false }, // Guest orders allowed
  customerDetails: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    pincode: { type: String, required: true }
  },
  orderItems: [
    {
      name: { type: String, required: true },
      qty: { type: Number, required: true },
      price: { type: Number, required: true },
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'MenuItem',
        required: true,
      },
    }
  ],
  paymentMethod: { type: String, required: true },
  paymentDetails: {
    upiApp: { type: String },
    upiId: { type: String }
  },
  itemsPrice: { type: Number, required: true, default: 0.0 },
  totalPrice: { type: Number, required: true, default: 0.0 },
  status: { type: String, required: true, default: 'Order Received', enum: ['Order Received', 'Preparing Food', 'Out for Delivery', 'Delivered'] }
}, { 
  timestamps: true,
  bufferCommands: false // Disable buffering for this specific schema
});

module.exports = mongoose.model('Order', orderSchema);
