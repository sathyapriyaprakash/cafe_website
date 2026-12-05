const mongoose = require('mongoose');

const FoodItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Drinks', 'Starters', 'Snacks', 'Desserts'],
    },
    subCategory: {
      type: String,
      enum: ['Ice Cream', 'Indian Desserts', 'Cafe Desserts', 'Special Cafe Desserts', null],
      default: null,
    },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    isAvailable: { type: Boolean, default: true },
    isSpecial: { type: Boolean, default: false },
    tags: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('FoodItem', FoodItemSchema);

