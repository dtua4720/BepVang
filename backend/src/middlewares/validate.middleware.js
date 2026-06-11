const { error } = require('../utils/response');

// Validate đăng ký
const validateRegister = (req, res, next) => {
  const { full_name, password, email, phone } = req.body;

  if (!full_name?.trim()) {
    return error(res, 'Họ và tên không được trống', 400);
  }
  if (full_name.trim().length < 2) {
    return error(res, 'Họ và tên phải ít nhất 2 ký tự', 400);
  }
  if (!email && !phone) {
    return error(res, 'Vui lòng nhập email hoặc số điện thoại', 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return error(res, 'Email không hợp lệ', 400);
  }
  if (phone && !/^(0[3|5|7|8|9])[0-9]{8}$/.test(phone)) {
    return error(res, 'Số điện thoại không hợp lệ (phải là số VN 10 chữ số)', 400);
  }
  if (!password || password.length < 6) {
    return error(res, 'Mật khẩu phải ít nhất 6 ký tự', 400);
  }

  next();
};

// Validate đăng nhập
const validateLogin = (req, res, next) => {
  const { password, email, phone } = req.body;

  if (!email && !phone) {
    return error(res, 'Vui lòng nhập email hoặc số điện thoại', 400);
  }
  if (!password) {
    return error(res, 'Vui lòng nhập mật khẩu', 400);
  }

  next();
};

// Validate tạo đơn hàng
const validateCreateOrder = (req, res, next) => {
  const { booking_date, booking_time, guest_count, items } = req.body;

  if (!booking_date) return error(res, 'Vui lòng chọn ngày đặt bàn', 400);
  if (!booking_time) return error(res, 'Vui lòng chọn giờ đặt bàn', 400);

  // Kiểm tra ngày không trong quá khứ
  const bookingDateTime = new Date(`${booking_date}T${booking_time}`);
  if (bookingDateTime <= new Date()) {
    return error(res, 'Thời gian đặt bàn phải sau thời điểm hiện tại', 400);
  }

  // Phải đặt trước ít nhất 1 tiếng
  const diffHours = (bookingDateTime - new Date()) / (1000 * 60 * 60);
  if (diffHours < 1) {
    return error(res, 'Vui lòng đặt bàn trước ít nhất 1 tiếng', 400);
  }

  // Giờ hoạt động
  const hour = bookingDateTime.getHours();
  if (hour < 7 || hour >= 22) {
    return error(res, 'Nhà hàng hoạt động từ 7:00 đến 22:00', 400);
  }

  if (!guest_count || guest_count < 1 || guest_count > 50) {
    return error(res, 'Số người phải từ 1 đến 50', 400);
  }
  if (!items || !Array.isArray(items) || items.length === 0) {
    return error(res, 'Vui lòng chọn ít nhất 1 món ăn', 400);
  }

  next();
};

// Validate voucher
const validateVoucher = (req, res, next) => {
  const { code, discount_type, discount_value } = req.body;

  if (!code?.trim()) return error(res, 'Mã voucher không được trống', 400);
  if (code.length < 3)  return error(res, 'Mã voucher phải ít nhất 3 ký tự', 400);
  if (!discount_type)   return error(res, 'Loại giảm giá không được trống', 400);
  if (!discount_value || discount_value <= 0) {
    return error(res, 'Giá trị giảm phải lớn hơn 0', 400);
  }
  if (discount_type === 'percent' && discount_value > 100) {
    return error(res, 'Phần trăm giảm không được vượt quá 100%', 400);
  }

  next();
};

module.exports = {
  validateRegister,
  validateLogin,
  validateCreateOrder,
  validateVoucher,
};