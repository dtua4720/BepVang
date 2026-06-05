const pool               = require('../config/db');
const { success, error } = require('../utils/response');

// Gửi đánh giá (Khách hàng)
const createReview = async (req, res) => {
  try {
    const { order_id, rating, comment } = req.body;
    if (!rating) return error(res, 'Vui lòng chọn số sao', 400);

    // Kiểm tra đơn hàng có thuộc về user không
    if (order_id) {
      const [orders] = await pool.query(
        "SELECT id FROM orders WHERE id = ? AND user_id = ? AND status = 'completed'",
        [order_id, req.user.id]
      );
      if (orders.length === 0) {
        return error(res, 'Bạn chỉ có thể đánh giá đơn hàng đã hoàn thành', 400);
      }
    }

    const [result] = await pool.query(
      'INSERT INTO reviews (user_id, order_id, rating, comment) VALUES (?, ?, ?, ?)',
      [req.user.id, order_id || null, rating, comment || null]
    );
    return success(res, { id: result.insertId }, 'Gửi đánh giá thành công', 201);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Lấy tất cả đánh giá đã duyệt (Public)
const getApprovedReviews = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT r.*, u.full_name, u.avatar
       FROM reviews r
       LEFT JOIN users u ON r.user_id = u.id
       WHERE r.status = 'approved'
       ORDER BY r.created_at DESC`
    );
    return success(res, rows);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Lấy tất cả đánh giá (Admin)
const getAllReviews = async (req, res) => {
  try {
    const { status } = req.query;
    let query  = `
      SELECT r.*, u.full_name, u.avatar
      FROM reviews r LEFT JOIN users u ON r.user_id = u.id
      WHERE 1=1
    `;
    const params = [];
    if (status) { query += ' AND r.status = ?'; params.push(status); }
    query += ' ORDER BY r.created_at DESC';

    const [rows] = await pool.query(query, params);
    return success(res, rows);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Duyệt / Từ chối đánh giá (Admin)
const updateReviewStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['approved', 'rejected'].includes(status)) {
      return error(res, 'Trạng thái không hợp lệ', 400);
    }
    await pool.query('UPDATE reviews SET status = ? WHERE id = ?', [status, req.params.id]);
    return success(res, null, 'Cập nhật đánh giá thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Xóa đánh giá (Admin)
const deleteReview = async (req, res) => {
  try {
    await pool.query('DELETE FROM reviews WHERE id = ?', [req.params.id]);
    return success(res, null, 'Xóa đánh giá thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

module.exports = { createReview, getApprovedReviews, getAllReviews, updateReviewStatus, deleteReview };