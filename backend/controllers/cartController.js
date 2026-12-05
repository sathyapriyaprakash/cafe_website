const CartItem = require('../models/CartItem');

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Public
const addToCart = async (req, res) => {
  const { user, sessionID, menuItem, name, price, qty, image } = req.body;

  try {
    // Check if item already exists in cart for this user/session
    let query = { menuItem };
    if (user) query.user = user;
    else if (sessionID) query.sessionID = sessionID;
    else return res.status(400).json({ message: 'Must provide user or sessionID' });

    let existingItem = await CartItem.findOne(query);

    if (existingItem) {
      existingItem.qty += Number(qty);
      const updatedItem = await existingItem.save();
      return res.status(200).json(updatedItem);
    }

    const cartItem = new CartItem({
      user: user || null,
      sessionID: sessionID || null,
      menuItem,
      name,
      price,
      qty,
      image
    });

    const createdItem = await cartItem.save();
    res.status(201).json(createdItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user/session cart items
// @route   GET /api/cart
// @access  Public
const getCartItems = async (req, res) => {
  const { user, sessionID } = req.query;

  try {
    let query = {};
    if (user) query.user = user;
    else if (sessionID) query.sessionID = sessionID;
    else return res.status(400).json({ message: 'Must provide user or sessionID' });

    const items = await CartItem.find(query);
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Public
const removeFromCart = async (req, res) => {
  try {
    const item = await CartItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ message: 'Cart item not found' });
    }
    await item.deleteOne();
    res.status(200).json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Clear user/session cart
// @route   DELETE /api/cart/clear
// @access  Public
const clearCart = async (req, res) => {
  const { user, sessionID } = req.query;

  try {
    let query = {};
    if (user) query.user = user;
    else if (sessionID) query.sessionID = sessionID;
    else return res.status(400).json({ message: 'Must provide user or sessionID' });

    await CartItem.deleteMany(query);
    res.status(200).json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addToCart, getCartItems, removeFromCart, clearCart };
