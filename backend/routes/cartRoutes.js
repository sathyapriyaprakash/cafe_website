const express = require('express');
const router = express.Router();
const { addToCart, getCartItems, removeFromCart, clearCart } = require('../controllers/cartController');

router.route('/')
  .post(addToCart)
  .get(getCartItems);

router.route('/clear')
  .delete(clearCart);

router.route('/:id')
  .delete(removeFromCart);

module.exports = router;
