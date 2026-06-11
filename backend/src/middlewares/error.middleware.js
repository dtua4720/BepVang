/**
 * Global error handler — bắt tất cả lỗi không xử lý được
 */
const errorHandler = (err, req, res, next) => {
  console.error('❌ Unhandled error:', err);

  // Lỗi validation MySQL
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(400).json({
      success: false,
      message: 'Dữ liệu đã tồn tại trong hệ thống',
      data: null,
    });
  }

  // Lỗi foreign key
  if (err.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(400).json({
      success: false,
      message: 'Không thể xóa vì dữ liệu đang được sử dụng',
      data: null,
    });
  }

  // Lỗi JWT
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Token không hợp lệ',
      data: null,
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Token đã hết hạn, vui lòng đăng nhập lại',
      data: null,
    });
  }

  // Lỗi Multer
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      message: 'File quá lớn, tối đa 5MB',
      data: null,
    });
  }

  // Lỗi mặc định
  return res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Lỗi server, vui lòng thử lại',
    data: null,
  });
};

// Bắt lỗi 404
const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Không tìm thấy route: ${req.originalUrl}`,
    data: null,
  });
};

module.exports = { errorHandler, notFound };