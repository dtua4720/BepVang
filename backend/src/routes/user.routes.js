const express  = require('express');
const router   = express.Router();
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const {
  getAllUsers, getUserById, updateUser,
  toggleUserStatus, changePassword, getAllRoles
} = require('../controllers/user.controller');

router.get('/roles',          authenticate, authorize(1), getAllRoles);
router.get('/',               authenticate, authorize(1), getAllUsers);
router.get('/:id',            authenticate, authorize(1), getUserById);
router.put('/:id',            authenticate, authorize(1), updateUser);
router.patch('/:id/toggle',   authenticate, authorize(1), toggleUserStatus);
router.patch('/change-password', authenticate, changePassword);

module.exports = router;