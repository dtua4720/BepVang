const express  = require('express');
const router   = express.Router();
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const {
  createOrder, getAllOrders, getMyOrders, getOrderDetail,
  updateOrderStatus, payDeposit, cancelOrder, getDashboardStats,requestChangeItems, getRevenueStats
} = require('../controllers/order.controller');
const { validateCreateOrder } = require('../middlewares/validate.middleware');

// Dashboard
router.get('/dashboard',         authenticate, authorize(1, 2), getDashboardStats);
router.get('/revenue-stats', authenticate, authorize(1, 2), getRevenueStats);

// Khách hàng
router.post('/',                 authenticate, validateCreateOrder, createOrder);
router.get('/my-orders',         authenticate, getMyOrders);
router.patch('/:id/pay-deposit', authenticate, payDeposit);
router.patch('/:id/cancel',      authenticate, cancelOrder);

// Admin & Staff
router.get('/',                  authenticate, authorize(1, 2), getAllOrders);
router.get('/:id',               authenticate, getOrderDetail);
router.patch('/:id/status',      authenticate, authorize(1, 2), updateOrderStatus);
router.patch('/:id/change-items', authenticate, validateCreateOrder, requestChangeItems);
module.exports = router;