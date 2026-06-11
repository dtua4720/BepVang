const express  = require('express');
const router   = express.Router();
const passport = require('../config/passport');
const {
  googleCallback, sendOTP, verifyOTP, resetPasswordWithOTP,
} = require('../controllers/oauth.controller');

// Google OAuth
router.get('/google',
  passport.authenticate('google', {
    scope:   ['profile', 'email'],
    session: false,
  })
);

router.get('/google/callback',
  passport.authenticate('google', {
    session:         false,
    failureRedirect: `${process.env.FRONTEND_URL}/login?error=google_failed`,
  }),
  (req, res, next) => {
    req.googleUser = req.user;
    next();
  },
  googleCallback
);

// Email OTP / Quên mật khẩu
router.post('/send-otp',       sendOTP);
router.post('/verify-otp',     verifyOTP);
router.post('/reset-password', resetPasswordWithOTP);

module.exports = router;
