const pool               = require('../config/db');
const { success, error } = require('../utils/response');

// Tạo mã đơn hàng tự động BVxxxxxxxx
const generateOrderCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let code = 'BV';
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

// Tính tiền cọc (33% tổng đơn)
const calcDeposit = (total) => Math.round(total * 0.33);

// ============================
// TẠO ĐƠN ĐẶT BÀN
// ============================
const createOrder = async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const {
      booking_date, booking_time, guest_count,
      note, payment_method, voucher_code,
      items // [{ menu_item_id, quantity }]
    } = req.body;

    const user_id = req.user.id;

    // Validate
    if (!booking_date || !booking_time || !guest_count || !items || items.length === 0) {
      return error(res, 'Vui lòng điền đầy đủ thông tin', 400);
    }

    // Kiểm tra voucher nếu có
    let voucher_id    = null;
    let discountAmount = 0;

    if (voucher_code) {
      const [vouchers] = await conn.query(
        `SELECT * FROM vouchers
         WHERE code = ? AND is_active = 1
         AND (expires_at IS NULL OR expires_at > NOW())
         AND (max_uses IS NULL OR used_count < max_uses)`,
        [voucher_code]
      );
      if (vouchers.length === 0) {
        await conn.rollback();
        return error(res, 'Mã giảm giá không hợp lệ hoặc đã hết hạn', 400);
      }
      voucher_id = vouchers[0].id;
    }

    // Tính tiền các món
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const [menuItems] = await conn.query(
        'SELECT * FROM menu_items WHERE id = ? AND is_available = 1 AND deleted_at IS NULL',
        [item.menu_item_id]
      );
      if (menuItems.length === 0) {
        await conn.rollback();
        return error(res, `Món ăn ID ${item.menu_item_id} không tồn tại`, 400);
      }
      const menuItem = menuItems[0];
      const itemTotal = menuItem.price * item.quantity;
      subtotal += itemTotal;
      orderItems.push({
        menu_item_id: item.menu_item_id,
        quantity:     item.quantity,
        price:        menuItem.price,
      });
    }

    // Kiểm tra min_order_value của voucher
    if (voucher_id) {
      const [vouchers] = await conn.query('SELECT * FROM vouchers WHERE id = ?', [voucher_id]);
      const voucher = vouchers[0];

      if (subtotal < voucher.min_order_value) {
        await conn.rollback();
        return error(res, `Đơn hàng tối thiểu ${voucher.min_order_value.toLocaleString()}đ để dùng mã này`, 400);
      }

      if (voucher.discount_type === 'percent') {
        discountAmount = Math.round(subtotal * voucher.discount_value / 100);
      } else {
        discountAmount = voucher.discount_value;
      }
    }

    // Tính thuế & tổng
    const afterDiscount = subtotal - discountAmount;
    const taxAmount     = Math.round(afterDiscount * 0.1);
    const totalPrice    = afterDiscount + taxAmount;
    const depositAmount = calcDeposit(totalPrice);

    // Tạo mã đơn hàng
    const orderCode = generateOrderCode();

    // Insert order
    const [orderResult] = await conn.query(
      `INSERT INTO orders
       (order_code, user_id, voucher_id, booking_date, booking_time,
        guest_count, note, payment_method, subtotal, discount_amount,
        tax_amount, total_price, deposit_amount, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'wait_deposit')`,
      [
        orderCode, user_id, voucher_id, booking_date, booking_time,
        guest_count, note || null, payment_method || 'at_restaurant',
        subtotal, discountAmount, taxAmount, totalPrice, depositAmount,
      ]
    );

    const orderId = orderResult.insertId;

    // Insert order items
    for (const item of orderItems) {
      await conn.query(
        'INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.menu_item_id, item.quantity, item.price]
      );
    }

    // Cập nhật used_count voucher
    if (voucher_id) {
      await conn.query('UPDATE vouchers SET used_count = used_count + 1 WHERE id = ?', [voucher_id]);
    }

    await conn.commit();
    try {
      const { io } = require('../socket/chat.socket');
      if (io) {
        io.to('user_1').emit('new_notification', {
          type:    'order',
          message: `Đơn đặt bàn mới: ${orderCode}`,
          time:    new Date().toISOString(),
        });
      }
    } catch {}

    return success(res, {
      order_id:       orderId,
      order_code:     orderCode,
      subtotal,
      discount_amount: discountAmount,
      tax_amount:      taxAmount,
      total_price:     totalPrice,
      deposit_amount:  depositAmount,
    }, 'Đặt bàn thành công! Vui lòng thanh toán cọc.', 201);

  } catch (err) {
    await conn.rollback();
    console.error('createOrder error:', err);
    return error(res, 'Lỗi server', 500);
  } finally {
    conn.release();
  }
};

// ============================
// LẤY DANH SÁCH ĐƠN (Admin/Staff)
// ============================
const getAllOrders = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT o.*, u.full_name, u.email, u.phone,
             t.table_number, v.code as voucher_code
      FROM orders o
      LEFT JOIN users u ON o.user_id = u.id
      LEFT JOIN restaurant_tables t ON o.table_id = t.id
      LEFT JOIN vouchers v ON o.voucher_id = v.id
      WHERE 1=1
    `;
    const params = [];

    if (status) { query += ' AND o.status = ?'; params.push(status); }
    if (search) {
      query += ' AND (u.full_name LIKE ? OR u.phone LIKE ? OR o.order_code LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    const [countRows] = await pool.query(
      query.replace(
        'SELECT o.*, u.full_name, u.email, u.phone, t.table_number, v.code as voucher_code',
        'SELECT COUNT(*) as total'
      ), params
    );
    const total = countRows[0].total;

    query += ' ORDER BY o.created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));

    const [rows] = await pool.query(query, params);

    return success(res, {
      orders: rows,
      pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) }
    });
  } catch (err) {
    console.error(err);
    return error(res, 'Lỗi server', 500);
  }
};

// ============================
// LẤY ĐƠN CỦA KHÁCH HÀNG
// ============================
const getMyOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT o.*, t.table_number, v.code as voucher_code
      FROM orders o
      LEFT JOIN restaurant_tables t ON o.table_id = t.id
      LEFT JOIN vouchers v ON o.voucher_id = v.id
      WHERE o.user_id = ?
    `;
    const params = [req.user.id];

    if (status) { query += ' AND o.status = ?'; params.push(status); }

    const [countRows] = await pool.query(
      query.replace(
        'SELECT o.*, t.table_number, v.code as voucher_code',
        'SELECT COUNT(*) as total'
      ), params
    );
    const total = countRows[0].total;

    query += ' ORDER BY o.created_at DESC LIMIT ? OFFSET ?';
    params.push(Number(limit), Number(offset));

    const [rows] = await pool.query(query, params);

    return success(res, {
      orders: rows,
      pagination: { total, page: Number(page), limit: Number(limit), totalPages: Math.ceil(total / limit) }
    });
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// ============================
// CHI TIẾT ĐƠN HÀNG
// ============================
const getOrderDetail = async (req, res) => {
  try {
    const { id } = req.params;

    const [orders] = await pool.query(
      `SELECT o.*, u.full_name, u.email, u.phone,
              t.table_number, v.code as voucher_code
       FROM orders o
       LEFT JOIN users u ON o.user_id = u.id
       LEFT JOIN restaurant_tables t ON o.table_id = t.id
       LEFT JOIN vouchers v ON o.voucher_id = v.id
       WHERE o.id = ?`,
      [id]
    );
    if (orders.length === 0) return error(res, 'Không tìm thấy đơn hàng', 404);

    const [items] = await pool.query(
      `SELECT oi.*, m.name as menu_name, m.image
       FROM order_items oi
       LEFT JOIN menu_items m ON oi.menu_item_id = m.id
       WHERE oi.order_id = ?`,
      [id]
    );

    return success(res, { ...orders[0], items });
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// ============================
// CẬP NHẬT TRẠNG THÁI (Admin/Staff)
// ============================

const { sendBookingConfirmEmail } = require('../utils/mailer');

const updateOrderStatus = async (req, res) => {
  try {
    const { id }     = req.params;
    const { status, table_id } = req.body;

    const validStatuses = [
      'wait_deposit','deposited','expired_deposit',
      'wait_full_payment','completed','cancelled'
    ];
    if (!validStatuses.includes(status)) {
      return error(res, 'Trạng thái không hợp lệ', 400);
    }

    const fields = ['status = ?'];
    const values = [status];

    if (table_id) {
      fields.push('table_id = ?');
      values.push(table_id);
      await pool.query(
        "UPDATE restaurant_tables SET status = 'reserved' WHERE id = ?",
        [table_id]
      );
    }

    if (status === 'completed' || status === 'cancelled') {
      const [orders] = await pool.query('SELECT table_id FROM orders WHERE id = ?', [id]);
      if (orders[0]?.table_id) {
        await pool.query(
          "UPDATE restaurant_tables SET status = 'available' WHERE id = ?",
          [orders[0].table_id]
        );
      }
    }

    values.push(id);
    await pool.query(`UPDATE orders SET ${fields.join(', ')} WHERE id = ?`, values);

    // Gửi email khi admin xác nhận đơn (deposited)
    if (status === 'deposited') {
      try {
        // Lấy thông tin đơn hàng đầy đủ
        const [orders] = await pool.query(
          `SELECT o.*, u.full_name, u.email, u.phone,
                  t.table_number
           FROM orders o
           LEFT JOIN users u ON o.user_id = u.id
           LEFT JOIN restaurant_tables t ON o.table_id = t.id
           WHERE o.id = ?`,
          [id]
        );

        if (orders.length > 0 && orders[0].email) {
          const order = orders[0];

          // Nếu có gán bàn mới thì cập nhật table_number
          if (table_id) {
            const [tables] = await pool.query(
              'SELECT table_number FROM restaurant_tables WHERE id = ?',
              [table_id]
            );
            if (tables.length > 0) {
              order.table_number = tables[0].table_number;
            }
          }

          // Lấy danh sách món
          const [items] = await pool.query(
            `SELECT oi.*, m.name as menu_name
             FROM order_items oi
             LEFT JOIN menu_items m ON oi.menu_item_id = m.id
             WHERE oi.order_id = ?`,
            [id]
          );

          await sendBookingConfirmEmail(order, items);
        }
      } catch (mailErr) {
        console.error('Lỗi gửi email:', mailErr.message);
        // Không return error — vẫn cập nhật trạng thái thành công
      }
    }

    return success(res, null, 'Cập nhật trạng thái thành công');
  } catch (err) {
    console.error(err);
    return error(res, 'Lỗi server', 500);
  }
};
// ============================
// THANH TOÁN CỌC
// ============================
const payDeposit = async (req, res) => {
  try {
    const { id } = req.params;

    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );
    if (orders.length === 0) return error(res, 'Không tìm thấy đơn hàng', 404);

    const order = orders[0];
    if (order.status !== 'wait_deposit') {
      return error(res, 'Đơn hàng không ở trạng thái chờ thanh toán cọc', 400);
    }

    await pool.query(
      "UPDATE orders SET status = 'deposited', deposit_paid = 1 WHERE id = ?",
      [id]
    );

    return success(res, {
      deposit_amount: order.deposit_amount,
      remaining:      order.total_price - order.deposit_amount,
    }, 'Thanh toán cọc thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// ============================
// HỦY ĐƠN
// ============================
const cancelOrder = async (req, res) => {
  try {
    const { id } = req.params;

    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [id, req.user.id]
    );
    if (orders.length === 0) return error(res, 'Không tìm thấy đơn hàng', 404);

    const order = orders[0];
    if (['completed', 'cancelled'].includes(order.status)) {
      return error(res, 'Không thể hủy đơn này', 400);
    }

    await pool.query(
      "UPDATE orders SET status = 'cancelled' WHERE id = ?",
      [id]
    );

    // Trả lại bàn nếu đã gán
    if (order.table_id) {
      await pool.query(
        "UPDATE restaurant_tables SET status = 'available' WHERE id = ?",
        [order.table_id]
      );
    }

    return success(res, null, 'Hủy đơn thành công');
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};
// Yêu cầu thay đổi món ăn
const requestChangeItems = async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    const { id }    = req.params;
    const { items } = req.body; // [{ menu_item_id, quantity }]

    if (!items || items.length === 0) {
      return error(res, 'Vui lòng chọn ít nhất 1 món', 400);
    }

    // Kiểm tra đơn hàng
    const [orders] = await conn.query(
      "SELECT * FROM orders WHERE id = ? AND user_id = ? AND status = 'deposited'",
      [id, req.user.id]
    );

    if (orders.length === 0) {
      return error(res, 'Không tìm thấy đơn hàng hoặc chưa thanh toán cọc', 404);
    }

    const order = orders[0];

    // Kiểm tra phải trước 2 tiếng
    const bookingDateTime = new Date(
      `${order.booking_date.toISOString().split('T')[0]}T${order.booking_time}`
    );
    const now        = new Date();
    const diffHours  = (bookingDateTime - now) / (1000 * 60 * 60);

    if (diffHours < 2) {
      await conn.rollback();
      return error(res, 'Chỉ có thể thay đổi món trước 2 tiếng so với giờ đến ăn', 400);
    }

    // Tính lại tiền
    let newSubtotal = 0;
    const newItems  = [];

    for (const item of items) {
      const [menuItems] = await conn.query(
        'SELECT * FROM menu_items WHERE id = ? AND is_available = 1',
        [item.menu_item_id]
      );
      if (menuItems.length === 0) {
        await conn.rollback();
        return error(res, `Món ID ${item.menu_item_id} không tồn tại`, 400);
      }
      newSubtotal += menuItems[0].price * item.quantity;
      newItems.push({ ...menuItems[0], quantity: item.quantity });
    }

    // Tính tổng mới
    const newTax   = Math.round(newSubtotal * 0.1);
    const newTotal = newSubtotal + newTax;

    // Xóa items cũ và thêm items mới
    await conn.query('DELETE FROM order_items WHERE order_id = ?', [id]);
    for (const item of newItems) {
      await conn.query(
        'INSERT INTO order_items (order_id, menu_item_id, quantity, price) VALUES (?,?,?,?)',
        [id, item.id, item.quantity, item.price]
      );
    }

    // Cập nhật tổng tiền
    await conn.query(
      `UPDATE orders SET
        subtotal = ?, tax_amount = ?, total_price = ?,
        deposit_amount = ?
       WHERE id = ?`,
      [newSubtotal, newTax, newTotal, Math.round(newTotal * 0.33), id]
    );

    await conn.commit();

    return success(res, {
      new_subtotal:      newSubtotal,
      new_tax:           newTax,
      new_total:         newTotal,
      new_deposit:       Math.round(newTotal * 0.33),
    }, 'Cập nhật món ăn thành công! Admin sẽ xác nhận và gửi email cho bạn.');

  } catch (err) {
    await conn.rollback();
    console.error('requestChangeItems error:', err);
    return error(res, 'Lỗi server', 500);
  } finally {
    conn.release();
  }
};
// ============================
// THỐNG KÊ DASHBOARD
// ============================
const getDashboardStats = async (req, res) => {
  try {
    const [[{ totalUsers }]]  = await pool.query('SELECT COUNT(*) as totalUsers FROM users');
    const [[{ totalMenus }]]  = await pool.query('SELECT COUNT(*) as totalMenus FROM menu_items WHERE deleted_at IS NULL');
    const [[{ totalCats }]]   = await pool.query('SELECT COUNT(*) as totalCats FROM menu_categories WHERE is_active = 1');
    const [[{ totalPosts }]]  = await pool.query('SELECT COUNT(*) as totalPosts FROM posts');

    const [orderStats] = await pool.query(
      `SELECT status, COUNT(*) as count FROM orders GROUP BY status`
    );

    return success(res, {
      totalUsers, totalMenus, totalCats, totalPosts, orderStats
    });
  } catch (err) {
    return error(res, 'Lỗi server', 500);
  }
};

// ============================
// THỐNG KÊ DOANH THU
// ============================
const getRevenueStats = async (req, res) => {
  try {
    const { year = new Date().getFullYear() } = req.query;

    // Doanh thu theo tháng
    const [monthlyRevenue] = await pool.query(
      `SELECT
        MONTH(created_at) as month,
        COUNT(*) as total_orders,
        SUM(total_price) as revenue,
        SUM(deposit_amount) as deposit_collected
       FROM orders
       WHERE YEAR(created_at) = ?
       AND status IN ('completed', 'deposited', 'wait_full_payment')
       GROUP BY MONTH(created_at)
       ORDER BY month ASC`,
      [year]
    );

    // Tạo mảng 12 tháng đầy đủ
    const months = Array.from({ length: 12 }, (_, i) => {
      const found = monthlyRevenue.find(r => r.month === i + 1);
      return {
        month:            `Tháng ${i + 1}`,
        revenue:          found ? Number(found.revenue)          : 0,
        total_orders:     found ? Number(found.total_orders)     : 0,
        deposit_collected: found ? Number(found.deposit_collected): 0,
      };
    });

    // Top 5 món ăn bán chạy
    const [topItems] = await pool.query(
      `SELECT
        m.name,
        m.image,
        SUM(oi.quantity) as total_quantity,
        SUM(oi.quantity * oi.price) as total_revenue
       FROM order_items oi
       JOIN menu_items m ON oi.menu_item_id = m.id
       JOIN orders o ON oi.order_id = o.id
       WHERE o.status IN ('completed','deposited','wait_full_payment')
       AND YEAR(o.created_at) = ?
       GROUP BY m.id, m.name, m.image
       ORDER BY total_quantity DESC
       LIMIT 5`,
      [year]
    );

    // Tổng doanh thu
    const [[totals]] = await pool.query(
      `SELECT
        COUNT(*) as total_orders,
        SUM(CASE WHEN status = 'completed' THEN total_price ELSE 0 END) as total_revenue,
        SUM(CASE WHEN status IN ('deposited','wait_full_payment','completed')
            THEN deposit_amount ELSE 0 END) as total_deposit,
        COUNT(CASE WHEN status = 'cancelled' THEN 1 END) as cancelled_orders,
        COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed_orders
       FROM orders
       WHERE YEAR(created_at) = ?`,
      [year]
    );

    // Thống kê theo khoảng thời gian
    const { from_date, to_date } = req.query;
    let rangeStats = null;

    if (from_date && to_date) {
      const [[range]] = await pool.query(
        `SELECT
          COUNT(*) as total_orders,
          SUM(total_price) as total_revenue,
          SUM(deposit_amount) as total_deposit,
          AVG(total_price) as avg_order_value
         FROM orders
         WHERE DATE(created_at) BETWEEN ? AND ?
         AND status IN ('completed','deposited','wait_full_payment')`,
        [from_date, to_date]
      );
      rangeStats = range;
    }

    // Khách hàng mới theo tháng
    const [newCustomers] = await pool.query(
      `SELECT
        MONTH(created_at) as month,
        COUNT(*) as count
       FROM users
       WHERE role_id = 3 AND YEAR(created_at) = ?
       GROUP BY MONTH(created_at)`,
      [year]
    );

    const customersByMonth = Array.from({ length: 12 }, (_, i) => {
      const found = newCustomers.find(r => r.month === i + 1);
      return { month: `T${i+1}`, count: found ? Number(found.count) : 0 };
    });

    return success(res, {
      monthly_revenue:    months,
      top_items:          topItems,
      totals,
      range_stats:        rangeStats,
      customers_by_month: customersByMonth,
      year:               Number(year),
    });
  } catch (err) {
    console.error('getRevenueStats error:', err);
    return error(res, 'Lỗi server', 500);
  }
};

module.exports = {
  createOrder, getAllOrders, getMyOrders, getOrderDetail,
  updateOrderStatus, payDeposit, cancelOrder, getDashboardStats,
   requestChangeItems, getRevenueStats // thêm dòng này
};

