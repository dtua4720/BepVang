const crypto             = require('crypto');
const axios              = require('axios');
const pool               = require('../config/db');
const { success, error } = require('../utils/response');
require('dotenv').config();

// ================================
// THANH TOÁN CỌC (30%)
// ================================
const createMoMoPayment = async (req, res) => {
  try {
    const { order_id } = req.body;
    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE id = ? AND user_id = ?',
      [order_id, req.user.id]
    );
    if (orders.length === 0) return error(res, 'Không tìm thấy đơn hàng', 404);
    const order = orders[0];
    if (order.status !== 'wait_deposit') {
      return error(res, 'Đơn hàng không ở trạng thái chờ thanh toán', 400);
    }
    const partnerCode = process.env.MOMO_PARTNER_CODE || 'MOMO';
    const accessKey   = process.env.MOMO_ACCESS_KEY   || 'F8BBA842ECF85';
    const secretKey   = process.env.MOMO_SECRET_KEY   || 'K951B6PE1waDMi640xX08PD3vg6EkVlz';
    const endpoint    = process.env.MOMO_ENDPOINT     || 'https://test-payment.momo.vn/v2/gateway/api/create';
    const frontendUrl = process.env.FRONTEND_URL       || 'http://localhost:3000';
    const orderId     = `BV_${order.order_code}_${Date.now()}`;
    const requestId   = `REQ_${Date.now()}`;
    const amount      = Math.round(order.deposit_amount);
    const orderInfo   = `Thanh toan coc don hang ${order.order_code}`;
    const redirectUrl = `${frontendUrl}/payment/result`;
    const ipnUrl      = process.env.MOMO_IPN_URL || 'http://localhost:5000/api/payments/momo-ipn';
    const requestType = 'captureWallet';
    const extraData   = Buffer.from(JSON.stringify({ order_id })).toString('base64');

    const rawSignature =
      `accessKey=${accessKey}` +
      `&amount=${String(amount)}` +
      `&extraData=${extraData}` +
      `&ipnUrl=${ipnUrl}` +
      `&orderId=${orderId}` +
      `&orderInfo=${orderInfo}` +
      `&partnerCode=${partnerCode}` +
      `&redirectUrl=${redirectUrl}` +
      `&requestId=${requestId}` +
      `&requestType=${requestType}`;

    const signature = crypto
      .createHmac('sha256', secretKey)
      .update(rawSignature)
      .digest('hex');

    const requestBody = {
      partnerCode, accessKey, requestId,
      amount, orderId, orderInfo,
      redirectUrl, ipnUrl, extraData,
      requestType, signature, lang: 'vi',
    };

    const momoRes = await axios.post(endpoint, requestBody, {
      headers: { 'Content-Type': 'application/json' }
    });

    if (momoRes.data.resultCode === 0) {
      await pool.query(
        'UPDATE orders SET momo_order_id = ? WHERE id = ?',
        [orderId, order_id]
      );
      return success(res, {
        payUrl:   momoRes.data.payUrl,
        deeplink: momoRes.data.deeplink,
        orderId,
        amount,
      }, 'Tạo link thanh toán thành công');
    } else {
      console.error('MoMo error:', momoRes.data);
      return error(res, `MoMo: ${momoRes.data.message}`, 400);
    }
  } catch (err) {
    console.error('createMoMoPayment error:', err.message);
    return error(res, 'Lỗi tạo thanh toán MoMo', 500);
  }
};

// IPN callback cọc
const momoIPN = async (req, res) => {
  try {
    const { resultCode, extraData } = req.body;
    console.log('MoMo IPN received:', req.body);

    if (resultCode === 0) {
      const decoded  = JSON.parse(Buffer.from(extraData, 'base64').toString());
      await pool.query(
        "UPDATE orders SET status = 'deposited', deposit_paid = 1 WHERE id = ?",
        [decoded.order_id]
      );
    }
    return res.status(200).json({ message: 'ok' });
  } catch (err) {
    console.error('momoIPN error:', err);
    return res.status(200).json({ message: 'ok' });
  }
};

// Kiểm tra kết quả redirect cọc
const checkPaymentResult = async (req, res) => {
  try {
    const { resultCode, extraData } = req.query;

    if (resultCode === '0') {
      const decoded  = JSON.parse(Buffer.from(extraData, 'base64').toString());
      await pool.query(
        "UPDATE orders SET status = 'deposited', deposit_paid = 1 WHERE id = ?",
        [decoded.order_id]
      );
      return success(res, { order_id: decoded.order_id, success: true },
        'Thanh toán cọc thành công!');
    }
    return success(res, { success: false }, 'Thanh toán thất bại hoặc bị hủy');
  } catch (err) {
    return error(res, 'Lỗi kiểm tra thanh toán', 500);
  }
};

// ================================
// THANH TOÁN PHẦN CÒN LẠI (70%)
// ================================
const createMoMoFinalPayment = async (req, res) => {
  try {
    const { order_id } = req.body;

    const [orders] = await pool.query(
      `SELECT o.*, u.full_name, u.email
       FROM orders o
       LEFT JOIN users u ON o.user_id = u.id
       WHERE o.id = ? AND o.user_id = ?`,
      [order_id, req.user.id]
    );

    if (orders.length === 0) return error(res, 'Không tìm thấy đơn hàng', 404);

    const order = orders[0];

    if (order.status !== 'wait_full_payment') {
      return error(res, 'Đơn hàng không ở trạng thái chờ thanh toán toàn bộ', 400);
    }

    const remainingAmount = Math.round(order.total_price - order.deposit_amount);

    const partnerCode = process.env.MOMO_PARTNER_CODE || 'MOMO';
    const accessKey   = process.env.MOMO_ACCESS_KEY   || 'F8BBA842ECF85';
    const secretKey   = process.env.MOMO_SECRET_KEY   || 'K951B6PE1waDMi640xX08PD3vg6EkVlz';
    const endpoint    = process.env.MOMO_ENDPOINT     || 'https://test-payment.momo.vn/v2/gateway/api/create';
    const frontendUrl = process.env.FRONTEND_URL       || 'http://localhost:3000';

    const orderId     = `BV_FINAL_${order.order_code}_${Date.now()}`;
    const requestId   = `REQ_FINAL_${Date.now()}`;
    const amount      = String(remainingAmount);
    const orderInfo   = `Thanh toan con lai don hang ${order.order_code}`;
    const redirectUrl = `${frontendUrl}/payment/final-result`;
    const ipnUrl      = process.env.MOMO_IPN_FINAL_URL || 'http://localhost:5000/api/payments/momo-final-ipn';
    const requestType = 'captureWallet'; // Fix: dùng captureWallet thay vì paymentCode
    const extraData   = Buffer.from(JSON.stringify({ order_id })).toString('base64');

    const rawSignature =
      `accessKey=${accessKey}` +
      `&amount=${amount}` +
      `&extraData=${extraData}` +
      `&ipnUrl=${ipnUrl}` +
      `&orderId=${orderId}` +
      `&orderInfo=${orderInfo}` +
      `&partnerCode=${partnerCode}` +
      `&redirectUrl=${redirectUrl}` +
      `&requestId=${requestId}` +
      `&requestType=${requestType}`;

    const signature = crypto
      .createHmac('sha256', secretKey)
      .update(rawSignature)
      .digest('hex');

    const requestBody = {
      partnerCode, accessKey, requestId,
      amount, orderId, orderInfo,
      redirectUrl, ipnUrl, extraData,
      requestType, signature, lang: 'vi',
    };

    const momoRes = await axios.post(endpoint, requestBody, {
      headers: { 'Content-Type': 'application/json' }
    });

    if (momoRes.data.resultCode === 0) {
      return success(res, {
        payUrl:    momoRes.data.payUrl,
        deeplink:  momoRes.data.deeplink,
        orderId,
        amount,
        remaining: remainingAmount,
      }, 'Tạo link thanh toán thành công');
    } else {
      console.error('MoMo Final error:', momoRes.data);
      return error(res, `MoMo: ${momoRes.data.message}`, 400);
    }
  } catch (err) {
    console.error('createMoMoFinalPayment error:', err.message);
    return error(res, 'Lỗi tạo thanh toán MoMo', 500);
  }
};

// IPN callback thanh toán cuối
const momoFinalIPN = async (req, res) => {
  try {
    const { resultCode, extraData } = req.body;
    if (resultCode === 0) {
      const decoded = JSON.parse(Buffer.from(extraData, 'base64').toString());
      await pool.query(
        "UPDATE orders SET status = 'completed' WHERE id = ?",
        [decoded.order_id]
      );
      // Trả bàn về available
      const [orders] = await pool.query(
        'SELECT table_id FROM orders WHERE id = ?', [decoded.order_id]
      );
      if (orders[0]?.table_id) {
        await pool.query(
          "UPDATE restaurant_tables SET status = 'available' WHERE id = ?",
          [orders[0].table_id]
        );
      }
    }
    return res.status(200).json({ message: 'ok' });
  } catch (err) {
    return res.status(200).json({ message: 'ok' });
  }
};

// Kiểm tra kết quả redirect thanh toán cuối
const checkFinalPaymentResult = async (req, res) => {
  try {
    const { resultCode, extraData } = req.query;

    if (resultCode === '0') {
      const decoded = JSON.parse(Buffer.from(extraData, 'base64').toString());
      await pool.query(
        "UPDATE orders SET status = 'completed' WHERE id = ?",
        [decoded.order_id]
      );
      // Trả bàn về available
      const [orders] = await pool.query(
        'SELECT table_id FROM orders WHERE id = ?', [decoded.order_id]
      );
      if (orders[0]?.table_id) {
        await pool.query(
          "UPDATE restaurant_tables SET status = 'available' WHERE id = ?",
          [orders[0].table_id]
        );
      }
      return success(res, { order_id: decoded.order_id, success: true },
        'Thanh toán hoàn tất!');
    }
    return success(res, { success: false }, 'Thanh toán thất bại hoặc bị hủy');
  } catch (err) {
    return error(res, 'Lỗi kiểm tra thanh toán', 500);
  }
};

// ================================
// THANH TOÁN TẠI QUÁN (Admin xác nhận)
// ================================
const confirmCashPayment = async (req, res) => {
  try {
    const { order_id } = req.body;

    const [orders] = await pool.query(
      'SELECT * FROM orders WHERE id = ?', [order_id]
    );
    if (orders.length === 0) return error(res, 'Không tìm thấy đơn hàng', 404);

    await pool.query(
      "UPDATE orders SET status = 'completed' WHERE id = ?",
      [order_id]
    );

    // Trả bàn về available
    if (orders[0].table_id) {
      await pool.query(
        "UPDATE restaurant_tables SET status = 'available' WHERE id = ?",
        [orders[0].table_id]
      );
    }

    return success(res, null, 'Xác nhận thanh toán tại quán thành công!');
  } catch (err) {
    console.error('confirmCashPayment error:', err);
    return error(res, 'Lỗi server', 500);
  }
};

module.exports = {
  createMoMoPayment,
  momoIPN,
  checkPaymentResult,
  createMoMoFinalPayment,
  momoFinalIPN,
  checkFinalPaymentResult,
  confirmCashPayment,
};