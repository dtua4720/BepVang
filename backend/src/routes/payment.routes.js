const express  = require('express');
const router   = express.Router();
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const {
  createMoMoPayment,
  momoIPN,
  checkPaymentResult,
  createMoMoFinalPayment,
  momoFinalIPN,
  checkFinalPaymentResult,
  confirmCashPayment,
} = require('../controllers/payment.controller');

// Thanh toán cọc 30%
router.post('/momo',             authenticate, createMoMoPayment);
router.post('/momo-ipn',         momoIPN);
router.get('/momo-result',       checkPaymentResult);

// Thanh toán còn lại 70%
router.post('/momo-final',       authenticate, createMoMoFinalPayment);
router.post('/momo-final-ipn',   momoFinalIPN);
router.get('/momo-final-result', checkFinalPaymentResult);

// Admin xác nhận thanh toán tại quán
router.post('/cash-confirm',     authenticate, authorize(1, 2), confirmCashPayment);

module.exports = router;