const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// ==========================================
// 1. Hàm gửi email xác nhận đặt bàn
// ==========================================
const sendBookingConfirmEmail = async (order, items) => {
  try {
    const itemsHtml = items.map((item, i) => `
      <tr style="background:${i%2===0?'#fff':'#f9f9f9'}">
        <td style="padding:10px;border:1px solid #eee">${i+1}</td>
        <td style="padding:10px;border:1px solid #eee">${item.menu_name || item.name}</td>
        <td style="padding:10px;border:1px solid #eee;text-align:center">${item.quantity}</td>
        <td style="padding:10px;border:1px solid #eee;text-align:right">
          ${Number(item.price).toLocaleString('vi-VN')}đ
        </td>
        <td style="padding:10px;border:1px solid #eee;text-align:right">
          ${(item.price * item.quantity).toLocaleString('vi-VN')}đ
        </td>
      </tr>
    `).join('');

    const html = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="UTF-8"></head>
      <body style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px">
        <div style="background:#1a1a2e;padding:24px;border-radius:12px 12px 0 0;text-align:center">
          <h1 style="color:#F5A623;margin:0;font-size:24px">🍳 Bếp Vàng Restaurant</h1>
          <p style="color:#adb5bd;margin:8px 0 0;font-size:14px">
            123 Đường Lê Lợi, Hải Phòng | ĐT: 0900 000 000
          </p>
        </div>

        <div style="background:#fff;padding:24px;border:1px solid #eee">
          <h2 style="color:#1a1a2e;font-size:20px;margin:0 0 8px">✅ Đặt bàn đã được xác nhận!</h2>
          <p style="color:#6c757d;font-size:14px;margin:0 0 20px">
            Kính chào <strong>${order.full_name}</strong>,<br/>
            Nhà hàng Bếp Vàng xác nhận đơn đặt bàn của bạn. Vui lòng đọc kỹ thông tin bên dưới.
          </p>

          <div style="background:#f8f9fa;border-radius:8px;padding:16px;margin-bottom:20px">
            <h3 style="color:#1a1a2e;font-size:15px;margin:0 0 12px">📋 Thông tin đặt bàn</h3>
            <table style="width:100%;font-size:14px">
              <tr>
                <td style="padding:4px 0;color:#6c757d;width:140px">Mã đơn hàng:</td>
                <td style="padding:4px 0;font-weight:bold;color:#F5A623">${order.order_code}</td>
              </tr>
              <tr>
                <td style="padding:4px 0;color:#6c757d">Ngày đặt:</td>
                <td style="padding:4px 0">
                  ${new Date(order.booking_date).toLocaleDateString('vi-VN')}
                  lúc ${order.booking_time?.slice(0,5)}
                </td>
              </tr>
              <tr>
                <td style="padding:4px 0;color:#6c757d">Số người:</td>
                <td style="padding:4px 0">${order.guest_count} người</td>
              </tr>
              <tr>
                <td style="padding:4px 0;color:#6c757d">Số bàn:</td>
                <td style="padding:4px 0">${order.table_number || 'Nhà hàng sẽ sắp xếp'}</td>
              </tr>
              ${order.note ? `
              <tr>
                <td style="padding:4px 0;color:#6c757d">Ghi chú:</td>
                <td style="padding:4px 0">${order.note}</td>
              </tr>` : ''}
            </table>
          </div>

          <h3 style="color:#1a1a2e;font-size:15px;margin:0 0 12px">🍽️ Danh sách món ăn</h3>
          <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:20px">
            <thead>
              <tr style="background:#1a1a2e;color:#fff">
                <th style="padding:10px;border:1px solid #eee">STT</th>
                <th style="padding:10px;border:1px solid #eee">Món ăn</th>
                <th style="padding:10px;border:1px solid #eee">SL</th>
                <th style="padding:10px;border:1px solid #eee">Đơn giá</th>
                <th style="padding:10px;border:1px solid #eee">Thành tiền</th>
              </tr>
            </thead>
            <tbody>${itemsHtml}</tbody>
          </table>

          <div style="background:#fff8ee;border-radius:8px;padding:16px;margin-bottom:20px;border-left:4px solid #F5A623">
            <h3 style="color:#1a1a2e;font-size:15px;margin:0 0 12px">💰 Thông tin thanh toán</h3>
            <table style="width:100%;font-size:14px">
              <tr>
                <td style="padding:4px 0;color:#6c757d">Tạm tính:</td>
                <td style="padding:4px 0;text-align:right">${Number(order.subtotal).toLocaleString('vi-VN')}đ</td>
              </tr>
              ${Number(order.discount_amount) > 0 ? `
              <tr>
                <td style="padding:4px 0;color:#28a745">Giảm giá:</td>
                <td style="padding:4px 0;text-align:right;color:#28a745">-${Number(order.discount_amount).toLocaleString('vi-VN')}đ</td>
              </tr>` : ''}
              <tr>
                <td style="padding:4px 0;color:#6c757d">Thuế VAT (10%):</td>
                <td style="padding:4px 0;text-align:right">${Number(order.tax_amount).toLocaleString('vi-VN')}đ</td>
              </tr>
              <tr style="border-top:2px solid #dee2e6">
                <td style="padding:8px 0;font-weight:bold;font-size:16px">Tổng cộng:</td>
                <td style="padding:8px 0;text-align:right;font-weight:bold;font-size:16px;color:#F5A623">
                  ${Number(order.total_price).toLocaleString('vi-VN')}đ
                </td>
              </tr>
              <tr>
                <td style="padding:4px 0;color:#6c757d">✅ Đã thanh toán cọc (30%):</td>
                <td style="padding:4px 0;text-align:right;color:#28a745">
                  ${Number(order.deposit_amount).toLocaleString('vi-VN')}đ
                </td>
              </tr>
              <tr>
                <td style="padding:4px 0;color:#dc3545;font-weight:bold">💵 Còn lại thanh toán tại quán (70%):</td>
                <td style="padding:4px 0;text-align:right;color:#dc3545;font-weight:bold">
                  ${(order.total_price - order.deposit_amount).toLocaleString('vi-VN')}đ
                </td>
              </tr>
            </table>
          </div>

          <div style="background:#fff3cd;border-radius:8px;padding:16px;margin-bottom:20px;border-left:4px solid #ffc107">
            <h3 style="color:#856404;font-size:14px;margin:0 0 8px">⚠️ Lưu ý quan trọng</h3>
            <ul style="color:#856404;font-size:13px;margin:0;padding-left:20px;line-height:1.8">
              <li>Vui lòng <strong>đến đúng giờ</strong>. Nếu đến trễ quá <strong>30 phút</strong>, nhà hàng sẽ hủy bàn và <strong>không hoàn lại tiền cọc</strong>.</li>
              <li>Nếu muốn thay đổi món ăn, vui lòng yêu cầu trước <strong>2 tiếng</strong> so với giờ đến ăn.</li>
              <li>Phần còn lại <strong>${(order.total_price - order.deposit_amount).toLocaleString('vi-VN')}đ</strong> sẽ được thanh toán tại quán sau khi dùng bữa.</li>
            </ul>
          </div>

          <p style="color:#6c757d;font-size:13px;text-align:center">
            Mọi thắc mắc vui lòng liên hệ: <strong>0900 000 000</strong><br/>
            hoặc email: <strong>info@bepvang.com</strong>
          </p>
        </div>

        <div style="background:#f8f9fa;padding:16px;border-radius:0 0 12px 12px;text-align:center;border:1px solid #eee;border-top:none">
          <p style="color:#6c757d;font-size:12px;margin:0">
            © 2024 Bếp Vàng Restaurant. Cảm ơn bạn đã tin tưởng chúng tôi! 🍳
          </p>
        </div>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: order.email,
      subject: `[Bếp Vàng] Xác nhận đặt bàn ${order.order_code}`,
      html,
    });

    console.log(`✅ Đã gửi email xác nhận tới ${order.email}`);
  } catch (error) {
    console.error("❌ Lỗi khi gửi email xác nhận đặt bàn:", error);
  }
};

// ==========================================
// 2. Hàm gửi OTP
// ==========================================
const sendOTPEmail = async (email, otp, type) => {
  try {
    const typeLabels = {
      login: 'Đăng nhập',
      register: 'Đăng ký',
      reset_password: 'Đặt lại mật khẩu',
    };

    const html = `
      <!DOCTYPE html>
      <html>
      <head><meta charset="UTF-8"></head>
      <body style="font-family:Arial,sans-serif;max-width:500px;margin:0 auto;padding:20px">
        <div style="background:#1a1a2e;padding:24px;border-radius:12px 12px 0 0;text-align:center">
          <h1 style="color:#F5A623;margin:0;font-size:22px">🍳 Bếp Vàng Restaurant</h1>
        </div>

        <div style="background:#fff;padding:32px;border:1px solid #eee;border-top:none;border-radius:0 0 12px 12px;text-align:center">
          <h2 style="color:#1a1a2e;font-size:18px;margin:0 0 8px">
            Mã xác thực ${typeLabels[type] || 'OTP'}
          </h2>
          <p style="color:#6c757d;font-size:14px;margin:0 0 24px">
            Sử dụng mã bên dưới để ${typeLabels[type]?.toLowerCase() || 'xác thực'} tài khoản của bạn
          </p>

          <div style="background:#fff8ee;border:2px dashed #F5A623;border-radius:12px;padding:24px;margin:0 0 24px">
            <div style="font-size:42px;font-weight:800;letter-spacing:12px;color:#1a1a2e">
              ${otp}
            </div>
          </div>

          <p style="color:#dc3545;font-size:13px;margin:0 0 16px">
            ⏰ Mã có hiệu lực trong <strong>5 phút</strong>
          </p>

          <p style="color:#6c757d;font-size:12px;margin:0">
            Nếu bạn không yêu cầu mã này, vui lòng bỏ qua email này.<br/>
            Không chia sẻ mã OTP với bất kỳ ai.
          </p>
        </div>

        <p style="text-align:center;color:#adb5bd;font-size:12px;margin-top:16px">
          © 2024 Bếp Vàng Restaurant
        </p>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: `[Bếp Vàng] Mã OTP ${typeLabels[type] || ''} — ${otp}`,
      html,
    });

    console.log(`✅ Đã gửi OTP ${otp} tới ${email}`);
  } catch (error) {
    console.error(`❌ Lỗi khi gửi OTP tới ${email}:`, error);
  }
};

module.exports = { sendBookingConfirmEmail, sendOTPEmail };