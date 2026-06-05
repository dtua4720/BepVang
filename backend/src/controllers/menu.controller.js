const pool               = require('../config/db');
const { success, error } = require('../utils/response');

// ============================
// DANH MỤC
// ============================

// Lấy tất cả danh mục
const getCategories = async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM menu_categories WHERE is_active = 1 ORDER BY id ASC'
    );
    return success(res, rows);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Thêm danh mục
const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return error(res, 'Tên danh mục không được trống', 400);

    const image = req.file ? `/uploads/${req.file.filename}` : null;
    const [result] = await pool.query(
      'INSERT INTO menu_categories (name, image) VALUES (?, ?)',
      [name, image]
    );
    return success(res, { id: result.insertId, name, image }, 'Thêm danh mục thành công', 201);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Cập nhật danh mục
const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, is_active } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const fields = [];
    const values = [];
    if (name)      { fields.push('name = ?');      values.push(name); }
    if (image)     { fields.push('image = ?');     values.push(image); }
    if (is_active !== undefined) { fields.push('is_active = ?'); values.push(is_active); }

    if (fields.length === 0) return error(res, 'Không có gì để cập nhật', 400);
    values.push(id);

    await pool.query(`UPDATE menu_categories SET ${fields.join(', ')} WHERE id = ?`, values);
    return success(res, null, 'Cập nhật danh mục thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Xóa danh mục
const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('UPDATE menu_categories SET is_active = 0 WHERE id = ?', [id]);
    return success(res, null, 'Xóa danh mục thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// ============================
// MÓN ĂN
// ============================

// Lấy tất cả món ăn (có filter, search, phân trang)
const getMenuItems = async (req, res) => {
  try {
    const { category_id, search, page = 1, limit = 10, deleted } = req.query;
    const offset = (page - 1) * limit;

    let query  = `
      SELECT m.*, c.name as category_name
      FROM menu_items m
      LEFT JOIN menu_categories c ON m.category_id = c.id
      WHERE 1=1
    `;
    const params = [];

    // Filter soft delete
    if (deleted === 'true') {
      query += ' AND m.deleted_at IS NOT NULL';
    } else {
      query += ' AND m.deleted_at IS NULL';
    }

    if (category_id) { query += ' AND m.category_id = ?'; params.push(category_id); }
    if (search)      { query += ' AND m.name LIKE ?';     params.push(`%${search}%`); }

    // Đếm tổng
    const [countRows] = await pool.query(
      query.replace('SELECT m.*, c.name as category_name', 'SELECT COUNT(*) as total'),
      params
    );
    const total = countRows[0].total;

    // Lấy data có phân trang
    query += ' ORDER BY m.created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));

    const [rows] = await pool.query(query, params);

    return success(res, {
      items: rows,
      pagination: {
        total,
        page:       Number(page),
        limit:      Number(limit),
        totalPages: Math.ceil(total / limit),
      }
    });
  } catch (err) {
    console.error(err);
    return error(res, 'Lỗi server', 500);
  }
};

// Lấy 1 món ăn
const getMenuItem = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT m.*, c.name as category_name
       FROM menu_items m
       LEFT JOIN menu_categories c ON m.category_id = c.id
       WHERE m.id = ? AND m.deleted_at IS NULL`,
      [req.params.id]
    );
    if (rows.length === 0) return error(res, 'Không tìm thấy món ăn', 404);
    return success(res, rows[0]);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Thêm món ăn
const createMenuItem = async (req, res) => {
  try {
    const { category_id, name, description, price, original_price } = req.body;
    if (!category_id || !name || !price) {
      return error(res, 'Vui lòng điền đầy đủ thông tin', 400);
    }
    // Fix: kiểm tra req.file trước
    const image = req.file ? `/uploads/${req.file.filename}` : null;
    console.log('Upload file:', req.file); // debug

    const [result] = await pool.query(
      `INSERT INTO menu_items
       (category_id, name, description, price, original_price, image)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [category_id, name, description||null, price, original_price||null, image]
    );
    return success(res, { id: result.insertId }, 'Thêm món ăn thành công', 201);
  } catch (err) {
    console.error('createMenuItem error:', err);
    return error(res, 'Lỗi server', 500);
  }
};

// Cập nhật món ăn
const updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { category_id, name, description, price, original_price, is_available } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    const fields = [];
    const values = [];
    if (category_id)  { fields.push('category_id = ?');  values.push(category_id); }
    if (name)         { fields.push('name = ?');          values.push(name); }
    if (description)  { fields.push('description = ?');   values.push(description); }
    if (price)        { fields.push('price = ?');         values.push(price); }
    if (original_price !== undefined) { fields.push('original_price = ?'); values.push(original_price); }
    if (is_available !== undefined)   { fields.push('is_available = ?');   values.push(is_available); }
    if (image)        { fields.push('image = ?');         values.push(image); }

    if (fields.length === 0) return error(res, 'Không có gì để cập nhật', 400);
    values.push(id);

    await pool.query(`UPDATE menu_items SET ${fields.join(', ')} WHERE id = ?`, values);
    return success(res, null, 'Cập nhật món ăn thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Xóa mềm món ăn
const softDeleteMenuItem = async (req, res) => {
  try {
    await pool.query(
      'UPDATE menu_items SET deleted_at = NOW() WHERE id = ?',
      [req.params.id]
    );
    return success(res, null, 'Đã chuyển món ăn vào thùng rác');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Khôi phục món ăn
const restoreMenuItem = async (req, res) => {
  try {
    await pool.query(
      'UPDATE menu_items SET deleted_at = NULL WHERE id = ?',
      [req.params.id]
    );
    return success(res, null, 'Khôi phục món ăn thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Xóa vĩnh viễn
const forceDeleteMenuItem = async (req, res) => {
  try {
    await pool.query('DELETE FROM menu_items WHERE id = ?', [req.params.id]);
    return success(res, null, 'Xóa vĩnh viễn thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

module.exports = {
  getCategories, createCategory, updateCategory, deleteCategory,
  getMenuItems, getMenuItem, createMenuItem, updateMenuItem,
  softDeleteMenuItem, restoreMenuItem, forceDeleteMenuItem,
};