const express = require('express');
const router = express.Router();
const { getMenuItems, getMenuItemById, createMenuItem, updateMenuItem } = require('../controllers/menuController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getMenuItems).post(protect, admin, createMenuItem);
router.route('/:id').get(getMenuItemById).put(protect, admin, updateMenuItem);

module.exports = router;
