/**
 * Chuẩn hóa response API
 * @param {object} res - Express response object
 * @param {*} data - Data trả về
 * @param {string} message - Thông báo
 * @param {number} statusCode - HTTP status code
 */
const success = (res, data = null, message = 'Thành công', statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
  });
};

const error = (res, message = 'Lỗi server', statusCode = 500) => {
  return res.status(statusCode).json({
    success: false,
    message,
    data: null,
  });
};

module.exports = { success, error };