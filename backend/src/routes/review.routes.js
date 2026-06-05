const express  = require('express');
const router   = express.Router();
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const {
  createReview, getApprovedReviews, getAllReviews,
  updateReviewStatus, deleteReview
} = require('../controllers/review.controller');

router.get('/approved',      getApprovedReviews);
router.post('/',             authenticate, createReview);
router.get('/',              authenticate, authorize(1, 2), getAllReviews);
router.patch('/:id/status',  authenticate, authorize(1, 2), updateReviewStatus);
router.delete('/:id',        authenticate, authorize(1),    deleteReview);

module.exports = router;