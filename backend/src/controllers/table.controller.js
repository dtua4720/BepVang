const pool               = require('../config/db');
const { success, error } = require('../utils/response');

// Lấy tất cả bàn
const getAllTables = async (req, res) => {
  try {
    const { status } = req.query;
    let query  = 'SELECT * FROM restaurant_tables WHERE 1=1';
    const params = [];

    if (status) { query += ' AND status = ?'; params.push(status); }
    query += ' ORDER BY table_number ASC';

    const [rows] = await pool.query(query, params);
    return success(res, rows);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Thêm bàn (Admin)
const createTable = async (req, res) => {
  try {
    const { table_number, capacity, description } = req.body;
    if (!table_number || !capacity) {
      return error(res, 'Vui lòng điền đầy đủ thông tin', 400);
    }
    const [result] = await pool.query(
      'INSERT INTO restaurant_tables (table_number, capacity, description) VALUES (?, ?, ?)',
      [table_number, capacity, description || null]
    );
    return success(res, { id: result.insertId }, 'Thêm bàn thành công', 201);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Cập nhật bàn (Admin/Staff)
const updateTable = async (req, res) => {
  try {
    const { id } = req.params;
    const { table_number, capacity, status, description } = req.body;

    const fields = [];
    const values = [];
    if (table_number) { fields.push('table_number = ?'); values.push(table_number); }
    if (capacity)     { fields.push('capacity = ?');     values.push(capacity); }
    if (status)       { fields.push('status = ?');       values.push(status); }
    if (description)  { fields.push('description = ?');  values.push(description); }

    if (fields.length === 0) return error(res, 'Không có gì để cập nhật', 400);
    values.push(id);

    await pool.query(`UPDATE restaurant_tables SET ${fields.join(', ')} WHERE id = ?`, values);
    return success(res, null, 'Cập nhật bàn thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Xóa bàn (Admin)
const deleteTable = async (req, res) => {
  try {
    await pool.query('DELETE FROM restaurant_tables WHERE id = ?', [req.params.id]);
    return success(res, null, 'Xóa bàn thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

module.exports = { getAllTables, createTable, updateTable, deleteTable };