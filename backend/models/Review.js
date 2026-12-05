const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  reviewMessage: { type: String, required: true },
  avatar: { type: String, default: 'https://ui-avatars.com/api/?name=User&background=random' }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);
