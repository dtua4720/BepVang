const express  = require('express');
const router   = express.Router();
const multer   = require('multer');
const path     = require('path');
const { register, login, getMe, updateProfile } = require('../controllers/auth.controller');
const { authenticate } = require('../middlewares/auth.middleware');

// Cấu hình upload avatar
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename:    (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `avatar_${Date.now()}${ext}`);
  },
});
const upload = multer({ storage });

router.post('/register',        register);
router.post('/login',           login);
router.get('/me',               authenticate, getMe);
router.put('/update-profile',   authenticate, upload.single('avatar'), updateProfile);

module.exports = router;