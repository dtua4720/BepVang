const bcrypt = require('bcryptjs');
const pool   = require('../src/config/db');

const reset = async () => {
  const hashed = await bcrypt.hash('Admin@123', 10);
  await pool.query(
    'UPDATE users SET password = ? WHERE email = ?',
    [hashed, 'admin@bepvang.com']
  );
  console.log('✅ Reset password Admin thành công!');
  console.log('📧 Email: admin@bepvang.com');
  console.log('📱 Phone: 0900000000');
  console.log('🔑 Password: Admin@123');
  process.exit(0);
};

reset().catch(err => {
  console.error('❌ Lỗi:', err);
  process.exit(1);
});