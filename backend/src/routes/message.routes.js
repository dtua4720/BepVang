const express  = require('express');
const router   = express.Router();
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { sendMessage, getMyMessages, getAllMessages, markAsRead } = require('../controllers/message.controller');

router.post('/',                        authenticate, sendMessage);
router.get('/my',                       authenticate, getMyMessages);
router.get('/',                         authenticate, authorize(1, 2), getAllMessages);
router.patch('/read/:userId',           authenticate, markAsRead);

module.exports = router;