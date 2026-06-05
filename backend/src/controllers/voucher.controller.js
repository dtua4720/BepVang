const pool               = require('../config/db');
const { success, error } = require('../utils/response');

// Lấy tất cả voucher (Admin)
const getAllVouchers = async (req, res) => {
  try {
    const { search, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query  = 'SELECT * FROM vouchers WHERE 1=1';
    const params = [];

    if (search) {
      query += ' AND code LIKE ?';
      params.push(`%${search}%`);
    }

    const [countRows] = await pool.query(
      query.replace('SELECT *', 'SELECT COUNT(*) as total'), params
    );
    const total = countRows[0].total;

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));

    const [rows] = await pool.query(query, params);
    return success(res, {
      vouchers: rows,
      pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) }
    });
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Kiểm tra voucher (Khách hàng)
const checkVoucher = async (req, res) => {
  try {
    const { code, order_value } = req.body;
    if (!code) return error(res, 'Vui lòng nhập mã giảm giá', 400);

    const [vouchers] = await pool.query(
      `SELECT * FROM vouchers
       WHERE code = ? AND is_active = 1
       AND (expires_at IS NULL OR expires_at > NOW())
       AND (max_uses IS NULL OR used_count < max_uses)`,
      [code]
    );

    if (vouchers.length === 0) {
      return error(res, 'Mã giảm giá không hợp lệ hoặc đã hết hạn', 400);
    }

    const voucher = vouchers[0];

    if (order_value && order_value < voucher.min_order_value) {
      return error(res, `Đơn hàng tối thiểu ${Number(voucher.min_order_value).toLocaleString()}đ`, 400);
    }

    // Tính số tiền được giảm
    let discountAmount = 0;
    if (voucher.discount_type === 'percent') {
      discountAmount = Math.round((order_value || 0) * voucher.discount_value / 100);
    } else {
      discountAmount = voucher.discount_value;
    }

    return success(res, {
      voucher_id:      voucher.id,
      code:            voucher.code,
      discount_type:   voucher.discount_type,
      discount_value:  voucher.discount_value,
      discount_amount: discountAmount,
    }, 'Mã giảm giá hợp lệ');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Thêm voucher (Admin)
const createVoucher = async (req, res) => {
  try {
    const { code, discount_type, discount_value, min_order_value, max_uses, start_date, expires_at } = req.body;

    if (!code || !discount_type || !discount_value) {
      return error(res, 'Vui lòng điền đầy đủ thông tin', 400);
    }

    const [existing] = await pool.query('SELECT id FROM vouchers WHERE code = ?', [code]);
    if (existing.length > 0) return error(res, 'Mã voucher đã tồn tại', 400);

    const [result] = await pool.query(
      `INSERT INTO vouchers
       (code, discount_type, discount_value, min_order_value, max_uses, start_date, expires_at)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [code, discount_type, discount_value, min_order_value || 0,
       max_uses || null, start_date || null, expires_at || null]
    );
    return success(res, { id: result.insertId }, 'Thêm voucher thành công', 201);
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// Cập nhật voucher (Admin)
const updateVoucher = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      code, discount_type, discount_value,
      min_order_value, max_uses, start_date, expires_at, is_active
    } = req.body;

    // Fix: update trực tiếp thay vì dùng dynamic fields
    await pool.query(
      `UPDATE vouchers SET
        code = COALESCE(?, code),
        discount_type = COALESCE(?, discount_type),
        discount_value = COALESCE(?, discount_value),
        min_order_value = COALESCE(?, min_order_value),
        max_uses = ?,
        start_date = ?,
        expires_at = ?,
        is_active = COALESCE(?, is_active)
       WHERE id = ?`,
      [
        code || null,
        discount_type || null,
        discount_value || null,
        min_order_value !== undefined ? min_order_value : null,
        max_uses || null,
        start_date || null,
        expires_at || null,
        is_active !== undefined ? is_active : null,
        id
      ]
    );
    return success(res, null, 'Cập nhật voucher thành công');
  } catch (err) {
    console.error('updateVoucher error:', err);
    return error(res, 'Lỗi server', 500);
  }
};

// Xóa voucher (Admin)
const deleteVoucher = async (req, res) => {
  try {
    await pool.query('DELETE FROM vouchers WHERE id = ?', [req.params.id]);
    return success(res, null, 'Xóa voucher thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

module.exports = { getAllVouchers, checkVoucher, createVoucher, updateVoucher, deleteVoucher };