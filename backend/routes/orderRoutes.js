const express = require('express');
const router = express.Router();
const { addOrderItems, getOrderById, updateOrderStatus, getOrders } = require('../controllers/orderController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(addOrderItems).get(getOrders); // Allow guest orders
router.route('/:id').get(getOrderById);
router.route('/:id/status').put(updateOrderStatus);

module.exports = router;
