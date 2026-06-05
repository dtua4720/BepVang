const pool               = require('../config/db');
const { success, error } = require('../utils/response');

const slugify = (text) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Lấy tất cả bài viết đã đăng (Public)
const getPublishedPosts = async (req, res) => {
  try {
    const { category_id, search, page = 1, limit = 9 } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT p.id, p.title, p.slug, p.thumbnail,
             p.status, p.created_at,
             u.full_name as author_name,
             c.name as category_name
      FROM posts p
      LEFT JOIN users u ON p.author_id = u.id
      LEFT JOIN post_categories c ON p.category_id = c.id
      WHERE p.status = 'published'
    `;
    const params = [];

    if (category_id) { query += ' AND p.category_id = ?'; params.push(category_id); }
    if (search)      { query += ' AND p.title LIKE ?';    params.push(`%${search}%`); }

    const countQuery = `
      SELECT COUNT(*) as total
      FROM posts p
      LEFT JOIN users u ON p.author_id = u.id
      LEFT JOIN post_categories c ON p.category_id = c.id
      WHERE p.status = 'published'
      ${category_id ? 'AND p.category_id = ?' : ''}
      ${search ? 'AND p.title LIKE ?' : ''}
    `;
    const [countRows] = await pool.query(countQuery, params);
    const total = countRows[0].total;

    query += ' ORDER BY p.created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));

    const [rows] = await pool.query(query, params);
    return success(res, {
      posts: rows,
      pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) }
    });
  } catch (err) {
    console.error('getPublishedPosts error:', err);
    return error(res, 'Lỗi server', 500);
  }
};

// Chi tiết bài viết (Public)
const getPostBySlug = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.*, u.full_name as author_name, c.name as category_name
       FROM posts p
       LEFT JOIN users u ON p.author_id = u.id
       LEFT JOIN post_categories c ON p.category_id = c.id
       WHERE p.slug = ? AND p.status = 'published'`,
      [req.params.slug]
    );
    if (rows.length === 0) return error(res, 'Không tìm thấy bài viết', 404);
    return success(res, rows[0]);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Lấy tất cả bài viết (Admin)
const getAllPosts = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT p.id, p.title, p.slug, p.thumbnail, p.status, p.created_at,
              u.full_name as author_name, c.name as category_name
       FROM posts p
       LEFT JOIN users u ON p.author_id = u.id
       LEFT JOIN post_categories c ON p.category_id = c.id
       ORDER BY p.created_at DESC`
    );
    return success(res, rows);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Thêm bài viết
const createPost = async (req, res) => {
  try {
    const { category_id, title, content, status } = req.body;
    if (!title) return error(res, 'Tiêu đề không được trống', 400);

    const slug      = slugify(title) + '-' + Date.now();
    const thumbnail = req.file ? `/uploads/${req.file.filename}` : null;

    const [result] = await pool.query(
      `INSERT INTO posts (category_id, author_id, title, slug, content, thumbnail, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [category_id || null, req.user.id, title, slug, content || null,
       thumbnail, status || 'draft']
    );
    return success(res, { id: result.insertId, slug }, 'Tạo bài viết thành công', 201);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Cập nhật bài viết
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { category_id, title, content, status } = req.body;
    const thumbnail = req.file ? `/uploads/${req.file.filename}` : null;

    const fields = [];
    const values = [];
    if (category_id) { fields.push('category_id = ?'); values.push(category_id); }
    if (title)       { fields.push('title = ?');       values.push(title); }
    if (content)     { fields.push('content = ?');     values.push(content); }
    if (status)      { fields.push('status = ?');      values.push(status); }
    if (thumbnail)   { fields.push('thumbnail = ?');   values.push(thumbnail); }

    if (fields.length === 0) return error(res, 'Không có gì để cập nhật', 400);
    values.push(id);

    await pool.query(`UPDATE posts SET ${fields.join(', ')} WHERE id = ?`, values);
    return success(res, null, 'Cập nhật bài viết thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Xóa bài viết
const deletePost = async (req, res) => {
  try {
    await pool.query('DELETE FROM posts WHERE id = ?', [req.params.id]);
    return success(res, null, 'Xóa bài viết thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Danh mục bài viết
const getPostCategories = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM post_categories ORDER BY id ASC');
    return success(res, rows);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

const createPostCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return error(res, 'Tên danh mục không được trống', 400);
    const slug = slugify(name);
    const [result] = await pool.query(
      'INSERT INTO post_categories (name, slug) VALUES (?, ?)', [name, slug]
    );
    return success(res, { id: result.insertId }, 'Thêm danh mục thành công', 201);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

module.exports = {
  getPublishedPosts, getPostBySlug, getAllPosts,
  createPost, updatePost, deletePost,
  getPostCategories, createPostCategory,
};