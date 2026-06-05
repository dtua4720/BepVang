const pool               = require('../config/db');
const { generateToken }  = require('../utils/jwt');
const { success, error } = require('../utils/response');
const { sendOTPEmail }   = require('../utils/mailer');
const bcrypt             = require('bcryptjs');
const { totp }           = require('otplib');

// Cấu hình OTP
//totp.options = { step: 300, digits: 6 }; // OTP 6 số, hiệu lực 5 phút

// ================================
// GOOGLE OAUTH
// ================================

// Xử lý sau khi Google callback
const googleCallback = async (req, res) => {
  try {
    const { email, name, googleId, avatar } = req.googleUser;

    // Tìm hoặc tạo user
    let [users] = await pool.query(
      'SELECT * FROM users WHERE email = ?', [email]
    );

    let user;
    if (users.length === 0) {
      // Tạo mới
      const [result] = await pool.query(
        `INSERT INTO users (role_id, full_name, email, password, avatar)
         VALUES (3, ?, ?, ?, ?)`,
        [name, email, bcrypt.hashSync(googleId, 10), avatar || null]
      );
      const [newUsers] = await pool.query(
        'SELECT * FROM users WHERE id = ?', [result.insertId]
      );
      user = newUsers[0];
    } else {
      user = users[0];
      // Cập nhật avatar nếu chưa có
      if (!user.avatar && avatar) {
        await pool.query(
          'UPDATE users SET avatar = ? WHERE id = ?', [avatar, user.id]
        );
        user.avatar = avatar;
      }
    }

    if (!user.is_active) {
      return res.redirect(
        `${process.env.FRONTEND_URL}/login?error=account_locked`
      );
    }

    const token = generateToken({
      id:      user.id,
      email:   user.email,
      role_id: user.role_id,
    });

    // Redirect về frontend kèm token
    return res.redirect(
      `${process.env.FRONTEND_URL}/auth/google-success?token=${token}&user=${
        encodeURIComponent(JSON.stringify({
          id:        user.id,
          full_name: user.full_name,
          email:     user.email,
          avatar:    user.avatar,
          role_id:   user.role_id,
        }))
      }`
    );
  } catch (err) {
    console.error('googleCallback error:', err);
    return res.redirect(`${process.env.FRONTEND_URL}/login?error=server_error`);
  }
};

// ================================
// EMAIL OTP
// ================================

// Gửi OTP
const sendOTP = async (req, res) => {
  try {
    const { email, type = 'login' } = req.body;

    if (!email) return error(res, 'Vui lòng nhập email', 400);

    // Kiểm tra email tồn tại (với login/reset)
    if (type === 'login' || type === 'reset_password') {
      const [users] = await pool.query(
        'SELECT id FROM users WHERE email = ?', [email]
      );
      if (users.length === 0) {
        return error(res, 'Email chưa được đăng ký trong hệ thống', 404);
      }
    }

    // Xóa OTP cũ chưa dùng
    await pool.query(
      'DELETE FROM otp_codes WHERE email = ? AND type = ? AND is_used = 0',
      [email, type]
    );

    // Tạo OTP 6 số ngẫu nhiên
    const otp        = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt  = new Date(Date.now() + 5 * 60 * 1000); // 5 phút

    await pool.query(
      'INSERT INTO otp_codes (email, otp, type, expires_at) VALUES (?, ?, ?, ?)',
      [email, otp, type, expiresAt]
    );

    // Gửi email
    await sendOTPEmail(email, otp, type);

    return success(res, null, 'Mã OTP đã được gửi đến email của bạn!');
  } catch (err) {
    console.error('sendOTP error:', err);
    return error(res, 'Lỗi gửi OTP', 500);
  }
};

// Xác thực OTP & đăng nhập
const verifyOTP = async (req, res) => {
  try {
    const { email, otp, type = 'login' } = req.body;

    if (!email || !otp) {
      return error(res, 'Vui lòng nhập đầy đủ thông tin', 400);
    }

    // Tìm OTP hợp lệ
    const [otpRecords] = await pool.query(
      `SELECT * FROM otp_codes
       WHERE email = ? AND otp = ? AND type = ?
       AND is_used = 0 AND expires_at > NOW()
       ORDER BY created_at DESC LIMIT 1`,
      [email, otp, type]
    );

    if (otpRecords.length === 0) {
      return error(res, 'Mã OTP không đúng hoặc đã hết hạn', 400);
    }

    // Đánh dấu OTP đã dùng
    await pool.query(
      'UPDATE otp_codes SET is_used = 1 WHERE id = ?',
      [otpRecords[0].id]
    );

    // Lấy thông tin user
    const [users] = await pool.query(
      'SELECT * FROM users WHERE email = ?', [email]
    );

    if (users.length === 0) {
      return error(res, 'Không tìm thấy tài khoản', 404);
    }

    const user = users[0];

    if (!user.is_active) {
      return error(res, 'Tài khoản đã bị khóa', 403);
    }

    const token = generateToken({
      id:      user.id,
      email:   user.email,
      role_id: user.role_id,
    });

    return success(res, {
      token,
      user: {
        id:        user.id,
        full_name: user.full_name,
        email:     user.email,
        phone:     user.phone,
        avatar:    user.avatar,
        role_id:   user.role_id,
      }
    }, 'Đăng nhập thành công!');
  } catch (err) {
    console.error('verifyOTP error:', err);
    return error(res, 'Lỗi xác thực OTP', 500);
  }
};

// Đặt lại mật khẩu bằng OTP
const resetPasswordWithOTP = async (req, res) => {
  try {
    const { email, otp, new_password } = req.body;

    if (!email || !otp || !new_password) {
      return error(res, 'Vui lòng điền đầy đủ thông tin', 400);
    }

    if (new_password.length < 6) {
      return error(res, 'Mật khẩu phải ít nhất 6 ký tự', 400);
    }

    // Xác thực OTP
    const [otpRecords] = await pool.query(
      `SELECT * FROM otp_codes
       WHERE email = ? AND otp = ? AND type = 'reset_password'
       AND is_used = 0 AND expires_at > NOW()
       ORDER BY created_at DESC LIMIT 1`,
      [email, otp]
    );

    if (otpRecords.length === 0) {
      return error(res, 'Mã OTP không đúng hoặc đã hết hạn', 400);
    }

    // Đánh dấu OTP đã dùng
    await pool.query(
      'UPDATE otp_codes SET is_used = 1 WHERE id = ?',
      [otpRecords[0].id]
    );

    // Cập nhật mật khẩu
    const hashed = await bcrypt.hash(new_password, 10);
    await pool.query(
      'UPDATE users SET password = ? WHERE email = ?',
      [hashed, email]
    );

    return success(res, null, 'Đặt lại mật khẩu thành công!');
  } catch (err) {
    console.error('resetPasswordWithOTP error:', err);
    return error(res, 'Lỗi đặt lại mật khẩu', 500);
  }
};

module.exports = {
  googleCallback,
  sendOTP,
  verifyOTP,
  resetPasswordWithOTP,
};