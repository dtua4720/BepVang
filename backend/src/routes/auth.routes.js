const express    = require('express');
const router     = express.Router();
const { upload } = require('../config/cloudinary');       // Dùng Cloudinary thay local disk
const { register, login, getMe, updateProfile } = require('../controllers/auth.controller');
const { authenticate }                          = require('../middlewares/auth.middleware');
const { validateRegister, validateLogin }       = require('../middlewares/validate.middleware');

router.post('/register',      validateRegister, register);
router.post('/login',         validateLogin,    login);
router.get('/me',             authenticate,     getMe);
router.put('/update-profile', authenticate, upload.single('avatar'), updateProfile);

module.exports = router;
