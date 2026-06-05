const pool               = require('../config/db');
const { success, error } = require('../utils/response');

// Gửi tin nhắn
const sendMessage = async (req, res) => {
  try {
    const { content, receiver_id } = req.body;
    if (!content) return error(res, 'Nội dung không được trống', 400);

    const [result] = await pool.query(
      'INSERT INTO messages (sender_id, receiver_id, content) VALUES (?, ?, ?)',
      [req.user.id, receiver_id || null, content]
    );
    return success(res, { id: result.insertId }, 'Gửi tin nhắn thành công', 201);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Lấy tin nhắn của mình (Khách hàng)
const getMyMessages = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT m.*, 
              s.full_name as sender_name, s.avatar as sender_avatar,
              r.full_name as receiver_name
       FROM messages m
       LEFT JOIN users s ON m.sender_id = s.id
       LEFT JOIN users r ON m.receiver_id = r.id
       WHERE m.sender_id = ? OR m.receiver_id = ?
       ORDER BY m.created_at ASC`,
      [req.user.id, req.user.id]
    );
    return success(res, rows);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Lấy tất cả tin nhắn (Admin/Staff)
const getAllMessages = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT m.*,
              s.full_name as sender_name, s.avatar as sender_avatar,
              r.full_name as receiver_name
       FROM messages m
       LEFT JOIN users s ON m.sender_id = s.id
       LEFT JOIN users r ON m.receiver_id = r.id
       ORDER BY m.created_at DESC`
    );
    return success(res, rows);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Đánh dấu đã đọc
const markAsRead = async (req, res) => {
  try {
    await pool.query(
      'UPDATE messages SET is_read = 1 WHERE receiver_id = ? AND sender_id = ?',
      [req.user.id, req.params.userId]
    );
    return success(res, null, 'Đã đánh dấu đã đọc');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

module.exports = { sendMessage, getMyMessages, getAllMessages, markAsRead };