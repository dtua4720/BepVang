const bcrypt = require('bcryptjs');
const pool   = require('../src/config/db');
require('dotenv').config();

const reset = async () => {
  const hashed = await bcrypt.hash('Admin@123', 10);

  await pool.query(
    'UPDATE users SET password = ? WHERE phone = ?',
    [hashed, '0911111111']
  );
  console.log('✅ Reset password Staff thành công!');
  console.log('📱 Phone: 0911111111');
  console.log('🔑 Password: Admin@123');
  process.exit(0);
};

reset().catch(err => {
  console.error('❌ Lỗi:', err);
  process.exit(1);
});