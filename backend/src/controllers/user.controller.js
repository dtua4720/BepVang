const pool               = require('../config/db');
const bcrypt             = require('bcryptjs');
const { success, error } = require('../utils/response');

// Lấy tất cả user (Admin)
const getAllUsers = async (req, res) => {
  try {
    const { search, role_id, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query  = `
      SELECT u.id, u.full_name, u.email, u.phone,
             u.avatar, u.is_active, u.role_id,
             r.name as role_name, u.created_at
      FROM users u
      LEFT JOIN roles r ON u.role_id = r.id
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      query += ' AND (u.full_name LIKE ? OR u.email LIKE ? OR u.phone LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (role_id) { query += ' AND u.role_id = ?'; params.push(role_id); }

    const [countRows] = await pool.query(
      query.replace(
        'SELECT u.id, u.full_name, u.email, u.phone, u.avatar, u.is_active, u.role_id, r.name as role_name, u.created_at',
        'SELECT COUNT(*) as total'
      ), params
    );
    const total = countRows[0].total;

    query += ' ORDER BY u.created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));

    const [rows] = await pool.query(query, params);
    return success(res, {
      users: rows,
      pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) }
    });
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Lấy 1 user
const getUserById = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT u.id, u.full_name, u.email, u.phone, u.avatar,
              u.is_active, u.role_id, r.name as role_name, u.created_at
       FROM users u LEFT JOIN roles r ON u.role_id = r.id
       WHERE u.id = ?`,
      [req.params.id]
    );
    if (rows.length === 0) return error(res, 'Không tìm thấy tài khoản', 404);
    return success(res, rows[0]);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Cập nhật user (Admin)
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { full_name, email, phone, role_id, is_active } = req.body;

    const fields = [];
    const values = [];
    if (full_name)           { fields.push('full_name = ?'); values.push(full_name); }
    if (email)               { fields.push('email = ?');     values.push(email); }
    if (phone)               { fields.push('phone = ?');     values.push(phone); }
    if (role_id)             { fields.push('role_id = ?');   values.push(role_id); }
    if (is_active !== undefined) { fields.push('is_active = ?'); values.push(is_active); }

    if (fields.length === 0) return error(res, 'Không có gì để cập nhật', 400);
    values.push(id);

    await pool.query(`UPDATE users SET ${fields.join(', ')} WHERE id = ?`, values);
    return success(res, null, 'Cập nhật tài khoản thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Khóa / Mở khóa tài khoản (Admin)
const toggleUserStatus = async (req, res) => {
  try {
    const [users] = await pool.query('SELECT is_active FROM users WHERE id = ?', [req.params.id]);
    if (users.length === 0) return error(res, 'Không tìm thấy tài khoản', 404);

    const newStatus = users[0].is_active ? 0 : 1;
    await pool.query('UPDATE users SET is_active = ? WHERE id = ?', [newStatus, req.params.id]);
    return success(res, { is_active: newStatus },
      newStatus ? 'Mở khóa tài khoản thành công' : 'Khóa tài khoản thành công'
    );
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Đổi mật khẩu
const changePassword = async (req, res) => {
  try {
    const { old_password, new_password } = req.body;
    if (!old_password || !new_password) {
      return error(res, 'Vui lòng điền đầy đủ thông tin', 400);
    }

    const [users] = await pool.query('SELECT * FROM users WHERE id = ?', [req.user.id]);
    const isMatch = await bcrypt.compare(old_password, users[0].password);
    if (!isMatch) return error(res, 'Mật khẩu cũ không đúng', 400);

    const hashed = await bcrypt.hash(new_password, 10);
    await pool.query('UPDATE users SET password = ? WHERE id = ?', [hashed, req.user.id]);
    return success(res, null, 'Đổi mật khẩu thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Lấy tất cả roles (Admin)
const getAllRoles = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM roles');
    return success(res, rows);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

module.exports = { getAllUsers, getUserById, updateUser, toggleUserStatus, changePassword, getAllRoles };