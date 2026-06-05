const { verifyToken } = require('../utils/jwt');
const { error }       = require('../utils/response');

// Kiểm tra đăng nhập
const authenticate = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token      = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) return error(res, 'Bạn chưa đăng nhập', 401);

  try {
    const decoded = verifyToken(token);
    req.user = decoded; // { id, email, role_id }
    next();
  } catch (err) {
    return error(res, 'Token không hợp lệ hoặc đã hết hạn', 401);
  }
};

// Kiểm tra quyền theo role
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role_id)) {
      return error(res, 'Bạn không có quyền thực hiện thao tác này', 403);
    }
    next();
  };
};

module.exports = { authenticate, authorize };