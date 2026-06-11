const express  = require('express');
const router   = express.Router();
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const {
  getAllVouchers, checkVoucher, createVoucher, updateVoucher, deleteVoucher
} = require('../controllers/voucher.controller');
const { validateVoucher } = require('../middlewares/validate.middleware');

router.post('/check',    authenticate, checkVoucher);
router.get('/',          authenticate, authorize(1, 2), getAllVouchers);
router.post('/',         authenticate, authorize(1), validateVoucher, createVoucher);
router.put('/:id',       authenticate, authorize(1),    updateVoucher);
router.delete('/:id',    authenticate, authorize(1),    deleteVoucher);

module.exports = router;