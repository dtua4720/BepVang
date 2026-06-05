const bcrypt  = require('bcryptjs');
const pool    = require('../config/db');
const { generateToken }    = require('../utils/jwt');
const { success, error }   = require('../utils/response');

// Tạo mã đơn hàng tự động
const generateOrderCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'BV';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

// ============================
// ĐĂNG KÝ
// ============================
const register = async (req, res) => {
  try {
    const { full_name, email, phone, password } = req.body;

    // Validate
    if (!full_name || !password || (!email && !phone)) {
      return error(res, 'Vui lòng điền đầy đủ thông tin', 400);
    }

    // Kiểm tra email/phone đã tồn tại chưa
    const [existing] = await pool.query(
      'SELECT id FROM users WHERE email = ? OR phone = ?',
      [email || null, phone || null]
    );
    if (existing.length > 0) {
      return error(res, 'Email hoặc số điện thoại đã được sử dụng', 400);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Tạo user mới (role_id = 3 = customer)
    const [result] = await pool.query(
      'INSERT INTO users (role_id, full_name, email, phone, password) VALUES (3, ?, ?, ?, ?)',
      [full_name, email || null, phone || null, hashedPassword]
    );

    // Tạo token
    const token = generateToken({
      id:      result.insertId,
      email:   email || null,
      phone:   phone || null,
      role_id: 3,
    });

    return success(res, {
      token,
      user: {
        id:        result.insertId,
        full_name,
        email:     email || null,
        phone:     phone || null,
        role_id:   3,
      }
    }, 'Đăng ký thành công', 201);

  } catch (err) {
    console.error('Register error:', err);
    return error(res, 'Lỗi server', 500);
  }
};

// ============================
// ĐĂNG NHẬP
// ============================
const login = async (req, res) => {
  try {
    const { email, phone, password } = req.body;

    if (!password || (!email && !phone)) {
      return error(res, 'Vui lòng điền đầy đủ thông tin', 400);
    }

    // Tìm user
    const [users] = await pool.query(
      'SELECT * FROM users WHERE email = ? OR phone = ?',
      [email || null, phone || null]
    );

    if (users.length === 0) {
      return error(res, 'Tài khoản không tồn tại', 404);
    }

    const user = users[0];

    // Kiểm tra tài khoản bị khóa
    if (!user.is_active) {
      return error(res, 'Tài khoản đã bị khóa', 403);
    }

    // Kiểm tra password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return error(res, 'Mật khẩu không đúng', 401);
    }

    // Tạo token
    const token = generateToken({
      id:      user.id,
      email:   user.email,
      phone:   user.phone,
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
    }, 'Đăng nhập thành công');

  } catch (err) {
    console.error('Login error:', err);
    return error(res, 'Lỗi server', 500);
  }
};

// ============================
// LẤY THÔNG TIN BẢN THÂN
// ============================
const getMe = async (req, res) => {
  try {
    const [users] = await pool.query(
      'SELECT id, full_name, email, phone, avatar, role_id, created_at FROM users WHERE id = ?',
      [req.user.id]
    );

    if (users.length === 0) return error(res, 'Không tìm thấy user', 404);

    return success(res, users[0]);
  } catch (err) {
    console.error('GetMe error:', err);
    return error(res, 'Lỗi server', 500);
  }
};

// ============================
// CẬP NHẬT THÔNG TIN
// ============================
const updateProfile = async (req, res) => {
  try {
    const { full_name, phone } = req.body;
    const avatar = req.file ? `/uploads/${req.file.filename}` : null;

    const fields = [];
    const values = [];

    if (full_name) { fields.push('full_name = ?'); values.push(full_name); }
    if (phone)     { fields.push('phone = ?');     values.push(phone); }
    if (avatar)    { fields.push('avatar = ?');    values.push(avatar); }

    if (fields.length === 0) return error(res, 'Không có gì để cập nhật', 400);

    values.push(req.user.id);
    await pool.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);

    return success(res, null, 'Cập nhật thông tin thành công');
  } catch (err) {
    console.error('UpdateProfile error:', err);
    return error(res, 'Lỗi server', 500);
  }
};

module.exports = { register, login, getMe, updateProfile, generateOrderCode };