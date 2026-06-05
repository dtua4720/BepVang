# 🍳 Bếp Vàng Restaurant — Hệ Thống Quản Lý Nhà Hàng

> **Hương vị quê hương — Trao trọn yêu thương**

Hệ thống quản lý nhà hàng trực tuyến tích hợp đầy đủ tính năng: đặt bàn, thanh toán MoMo, chat realtime, quản lý thực đơn, phân quyền và gửi email tự động.

---

## 📋 Mục lục

- [Giới thiệu](#-giới-thiệu)
- [Công nghệ sử dụng](#-công-nghệ-sử-dụng)
- [Tính năng](#-tính-năng)
- [Cài đặt](#-cài-đặt)
- [Cấu hình môi trường](#-cấu-hình-môi-trường)
- [Chạy dự án](#-chạy-dự-án)
- [Cấu trúc thư mục](#-cấu-trúc-thư-mục)
- [Database Schema](#-database-schema)
- [API Endpoints](#-api-endpoints)
- [Tài khoản demo](#-tài-khoản-demo)
- [Luồng nghiệp vụ](#-luồng-nghiệp-vụ)

---

## 🌟 Giới thiệu

**Bếp Vàng Restaurant** là hệ thống quản lý nhà hàng toàn diện được xây dựng bằng **ReactJS + NodeJS + MySQL**. Hệ thống phục vụ 3 nhóm người dùng chính:

| Vai trò | Mô tả |
|---------|-------|
| 👤 Khách hàng | Xem thực đơn, đặt bàn, thanh toán, chat hỗ trợ |
| 👨‍💼 Nhân viên | Quản lý đơn hàng, thực đơn, tin nhắn khách hàng |
| 🛡️ Admin | Toàn quyền hệ thống, phân quyền, thống kê |

---

## 🛠 Công nghệ sử dụng

### Frontend
| Công nghệ | Phiên bản | Mô tả |
|-----------|-----------|-------|
| ReactJS | 18.x | UI Framework |
| React Router DOM | 6.x | Điều hướng trang |
| Axios | 1.x | HTTP Client |
| Bootstrap | 5.3 | CSS Framework |
| Bootstrap Icons | 1.11 | Icon Library |
| Socket.IO Client | 4.x | Realtime Chat |
| React Toastify | 9.x | Thông báo |
| SweetAlert2 | 11.x | Popup xác nhận |
| Recharts | 2.x | Biểu đồ thống kê |
| React To Print | 2.x | In hóa đơn |

### Backend
| Công nghệ | Phiên bản | Mô tả |
|-----------|-----------|-------|
| NodeJS | 18.x | Runtime |
| Express | 4.x | Web Framework |
| MySQL2 | 3.x | Database Driver |
| Socket.IO | 4.x | Realtime Server |
| JWT | 9.x | Xác thực token |
| Bcryptjs | 2.x | Mã hóa mật khẩu |
| Multer | 1.x | Upload file |
| Nodemailer | 6.x | Gửi email |
| Passport.js | 0.6 | OAuth2 |
| Passport Google | 2.x | Google OAuth2 |
| Axios | 1.x | Gọi API MoMo |
| OTPLib | 12.x | Tạo mã OTP |
| Nodemon | 3.x | Auto-restart dev |

### Database
- **MySQL 8.x** — Cơ sở dữ liệu quan hệ
- **phpMyAdmin / MySQL Workbench** — Quản lý DB

---

## ✨ Tính năng

### 👤 Khách hàng
- ✅ Đăng ký / Đăng nhập (SĐT + Mật khẩu, Email OTP, Google OAuth2)
- ✅ Xem thực đơn theo danh mục, tìm kiếm, phân trang
- ✅ Đặt bàn 4 bước: Thông tin → Chọn món → Thanh toán → Xác nhận
- ✅ Thanh toán cọc 30% qua **MoMo Payment Link**
- ✅ Áp dụng mã giảm giá (voucher)
- ✅ Tính thuế VAT 10% tự động
- ✅ Xem lịch sử đặt bàn, hủy đơn
- ✅ Yêu cầu thay đổi món ăn (trước 2 tiếng)
- ✅ Thanh toán 70% còn lại qua MoMo hoặc tại quán
- ✅ Xem chi tiết hóa đơn, **in hóa đơn**
- ✅ Đánh giá đơn hàng đã hoàn thành (1–5 sao)
- ✅ Chat realtime với nhân viên
- ✅ Câu hỏi nhanh (quick replies) trong chat
- ✅ Xem bài viết / tin tức
- ✅ Quên mật khẩu qua OTP email
- ✅ Cập nhật thông tin tài khoản, đổi mật khẩu, upload avatar

### 👨‍💼 Nhân viên / Admin
- ✅ Dashboard: thống kê tài khoản, bài viết, món ăn, biểu đồ đơn hàng
- ✅ Quản lý thực đơn: CRUD món ăn, danh mục, soft delete & khôi phục
- ✅ Quản lý đặt bàn: xem, gán bàn, cập nhật trạng thái, xác nhận thanh toán
- ✅ Quản lý bàn ăn: thêm/sửa/xóa, cập nhật trạng thái trực quan
- ✅ Quản lý khuyến mãi: CRUD voucher, phần trăm & cố định
- ✅ Quản lý bài viết: CRUD, phân loại, đăng/lưu nháp
- ✅ Quản lý đánh giá: duyệt / từ chối / xóa
- ✅ Tư vấn khách hàng: chat realtime với sidebar danh sách khách
- ✅ Quản lý tài khoản: xem, khóa/mở khóa
- ✅ Phân quyền: bảng toggle quyền theo vai trò
- ✅ Gửi email xác nhận tự động khi duyệt đơn

---

## 🚀 Cài đặt

### Yêu cầu hệ thống
- Node.js >= 18.x
- MySQL >= 8.x
- npm >= 9.x

### 1. Clone dự án

```bash
git clone https://github.com/your-username/bep-vang.git
cd bep-vang
```

### 2. Cài đặt Backend

```bash
cd backend
npm install
```

### 3. Cài đặt Frontend

```bash
cd frontend
npm install
```

### 4. Tạo Database

Mở **MySQL Workbench** hoặc **phpMyAdmin**, chạy lệnh:

```sql
CREATE DATABASE bepvang_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Sau đó import file `database/bepvang_db.sql` để tạo toàn bộ bảng và dữ liệu mẫu.

---

## ⚙️ Cấu hình môi trường

Tạo file `backend/.env` với nội dung sau:

```env
# ── Server ──────────────────────────────
PORT=5000
FRONTEND_URL=http://localhost:3000

# ── Database ────────────────────────────
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=bepvang_db

# ── JWT ─────────────────────────────────
JWT_SECRET=bepvang_super_secret_key_2024
JWT_EXPIRES_IN=7d

# ── Email (Gmail App Password) ──────────
EMAIL_USER=your_gmail@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx
EMAIL_FROM=Bếp Vàng Restaurant <your_gmail@gmail.com>

# ── Google OAuth2 ───────────────────────
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# ── MoMo Payment (Sandbox) ──────────────
MOMO_PARTNER_CODE=MOMO
MOMO_ACCESS_KEY=F8BBA842ECF85
MOMO_SECRET_KEY=K951B6PE1waDMi640xX08PD3vg6EkVlz
MOMO_ENDPOINT=https://test-payment.momo.vn/v2/gateway/api/create
```

> **Lưu ý:**
> - `EMAIL_PASS`: Lấy từ Google Account → Security → App passwords
> - `GOOGLE_CLIENT_ID/SECRET`: Lấy từ [Google Cloud Console](https://console.cloud.google.com)
> - MoMo Sandbox: Dùng thông tin test mặc định, tài khoản test `0000000000` / OTP `000000`

---

## ▶️ Chạy dự án

### Chạy Backend

```bash
cd backend
npm run dev
```

Terminal hiển thị:
```
🚀 Server chạy tại http://localhost:5000
✅ Kết nối MySQL thành công!
```

### Chạy Frontend

Mở terminal mới:

```bash
cd frontend
npm start
```

Trình duyệt tự mở tại `http://localhost:3000`

---

## 📁 Cấu trúc thư mục

```
bep-vang/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js              # Kết nối MySQL
│   │   │   └── passport.js        # Google OAuth config
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── menu.controller.js
│   │   │   ├── order.controller.js
│   │   │   ├── voucher.controller.js
│   │   │   ├── table.controller.js
│   │   │   ├── user.controller.js
│   │   │   ├── message.controller.js
│   │   │   ├── review.controller.js
│   │   │   ├── post.controller.js
│   │   │   ├── payment.controller.js
│   │   │   └── oauth.controller.js
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js  # Xác thực JWT
│   │   │   ├── upload.middleware.js # Multer upload
│   │   │   └── role.middleware.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── oauth.routes.js
│   │   │   ├── menu.routes.js
│   │   │   ├── order.routes.js
│   │   │   ├── voucher.routes.js
│   │   │   ├── table.routes.js
│   │   │   ├── user.routes.js
│   │   │   ├── message.routes.js
│   │   │   ├── review.routes.js
│   │   │   ├── post.routes.js
│   │   │   └── payment.routes.js
│   │   ├── socket/
│   │   │   └── chat.socket.js     # Socket.IO handler
│   │   └── utils/
│   │       ├── jwt.js
│   │       ├── response.js
│   │       ├── mailer.js          # Gửi email
│   │       └── time.js
│   ├── uploads/                   # Ảnh upload
│   ├── scripts/
│   │   └── resetAdmin.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   ├── Register.jsx
│   │   │   │   ├── ForgotPassword.jsx
│   │   │   │   └── GoogleSuccess.jsx
│   │   │   ├── customer/
│   │   │   │   ├── Home.jsx
│   │   │   │   ├── Menu.jsx
│   │   │   │   ├── Booking.jsx
│   │   │   │   ├── History.jsx
│   │   │   │   ├── OrderDetail.jsx
│   │   │   │   ├── Profile.jsx
│   │   │   │   ├── Posts.jsx
│   │   │   │   ├── PostDetail.jsx
│   │   │   │   ├── Services.jsx
│   │   │   │   ├── PaymentResult.jsx
│   │   │   │   └── PaymentFinalResult.jsx
│   │   │   └── admin/
│   │   │       ├── Dashboard.jsx
│   │   │       ├── AdminMenu.jsx
│   │   │       ├── AdminOrders.jsx
│   │   │       ├── AdminUsers.jsx
│   │   │       ├── AdminVouchers.jsx
│   │   │       ├── AdminTables.jsx
│   │   │       ├── AdminPosts.jsx
│   │   │       ├── AdminReviews.jsx
│   │   │       ├── AdminMessages.jsx
│   │   │       └── AdminRoles.jsx
│   │   ├── components/
│   │   │   ├── customer/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── ChatWidget.jsx
│   │   │   └── admin/
│   │   │       ├── AdminLayout.jsx
│   │   │       └── AdminSidebar.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx    # Global auth state
│   │   ├── services/
│   │   │   ├── api.js             # Axios instance
│   │   │   └── socket.js          # Socket singleton
│   │   ├── utils/
│   │   │   └── time.js            # Format giờ VN
│   │   ├── App.js
│   │   └── index.css
│   └── package.json
│
└── README.md
```

---

## 🗄️ Database Schema

### Danh sách bảng

| Bảng | Mô tả |
|------|-------|
| `roles` | Vai trò: admin, staff, customer |
| `permissions` | Danh sách quyền hệ thống |
| `role_permissions` | Gán quyền cho vai trò |
| `users` | Tài khoản người dùng |
| `menu_categories` | Danh mục thực đơn |
| `menu_items` | Món ăn (hỗ trợ soft delete) |
| `restaurant_tables` | Bàn ăn |
| `vouchers` | Mã giảm giá |
| `orders` | Đơn đặt bàn |
| `order_items` | Chi tiết món trong đơn |
| `post_categories` | Danh mục bài viết |
| `posts` | Bài viết / tin tức |
| `reviews` | Đánh giá của khách |
| `messages` | Tin nhắn chat |
| `otp_codes` | Mã OTP xác thực |

### Trạng thái đơn hàng

```
wait_deposit → deposited → wait_full_payment → completed
     ↓                                              ↑
  cancelled ←─────────────────────────────────────
```

| Trạng thái | Màu | Mô tả |
|------------|-----|-------|
| `wait_deposit` | 🔵 Xanh dương | Chờ thanh toán cọc |
| `deposited` | 🟢 Xanh lá | Đã thanh toán cọc |
| `expired_deposit` | 🟡 Vàng | Hết hạn thanh toán cọc |
| `wait_full_payment` | 🔷 Xanh nhạt | Chờ thanh toán toàn bộ |
| `completed` | 💚 Xanh đậm | Hoàn thành |
| `cancelled` | 🔴 Đỏ | Đã hủy |

---

## 📡 API Endpoints

### Auth
```
POST   /api/auth/register          Đăng ký
POST   /api/auth/login             Đăng nhập
GET    /api/auth/me                Lấy thông tin bản thân
PUT    /api/auth/update-profile    Cập nhật hồ sơ
GET    /api/auth/google            Đăng nhập Google
GET    /api/auth/google/callback   Google OAuth callback
POST   /api/auth/send-otp          Gửi OTP
POST   /api/auth/verify-otp        Xác thực OTP
POST   /api/auth/reset-password    Đặt lại mật khẩu
```

### Menu
```
GET    /api/menu                   Danh sách món ăn
GET    /api/menu/:id               Chi tiết món ăn
POST   /api/menu                   Thêm món (Admin/Staff)
PUT    /api/menu/:id               Sửa món (Admin/Staff)
PATCH  /api/menu/:id/delete        Xóa mềm (Admin/Staff)
PATCH  /api/menu/:id/restore       Khôi phục (Admin/Staff)
DELETE /api/menu/:id/force         Xóa vĩnh viễn (Admin)
GET    /api/menu/categories        Danh mục
POST   /api/menu/categories        Thêm danh mục
```

### Orders
```
POST   /api/orders                 Tạo đơn đặt bàn
GET    /api/orders/my-orders       Đơn của tôi
GET    /api/orders/:id             Chi tiết đơn
PATCH  /api/orders/:id/pay-deposit Thanh toán cọc (tại quán)
PATCH  /api/orders/:id/cancel      Hủy đơn
PATCH  /api/orders/:id/status      Cập nhật trạng thái (Admin)
PATCH  /api/orders/:id/change-items Đổi món
GET    /api/orders                 Tất cả đơn (Admin/Staff)
GET    /api/orders/dashboard       Thống kê dashboard
```

### Payments
```
POST   /api/payments/momo          Tạo link thanh toán cọc MoMo
POST   /api/payments/momo-ipn      MoMo IPN callback (cọc)
GET    /api/payments/momo-result   Kết quả thanh toán cọc
POST   /api/payments/momo-final    Tạo link thanh toán còn lại
POST   /api/payments/momo-final-ipn MoMo IPN callback (còn lại)
GET    /api/payments/momo-final-result Kết quả thanh toán còn lại
POST   /api/payments/cash-confirm  Xác nhận TT tại quán (Admin)
```

### Vouchers
```
POST   /api/vouchers/check         Kiểm tra voucher
GET    /api/vouchers               Danh sách (Admin/Staff)
POST   /api/vouchers               Thêm voucher (Admin)
PUT    /api/vouchers/:id           Sửa voucher (Admin)
DELETE /api/vouchers/:id           Xóa voucher (Admin)
```

---

## 👤 Tài khoản demo

| Vai trò | SĐT | Email | Mật khẩu |
|---------|-----|-------|----------|
| Admin | 0900000000 | admin@bepvang.com | Admin@123 |
| Nhân viên | 0911111111 | staff@bepvang.com | Admin@123 |
| Khách hàng | 0901234567 | — | 123456 |

> **MoMo Sandbox:** SĐT `0000000000` — OTP `000000`

---

## 🔄 Luồng nghiệp vụ

### Luồng đặt bàn & thanh toán

```
Khách đặt bàn (4 bước)
    │
    ▼
Chọn MoMo → Thanh toán cọc 30%
    │
    ▼
Hiện popup điều khoản:
  • Đến trễ > 30 phút → hủy bàn, không hoàn cọc
  • Thay đổi món trước 2 tiếng
    │
    ▼
Admin xác nhận đơn → Gán bàn → Gửi email xác nhận cho khách
    │
    ▼
Khách đến ăn (có thể đổi món trước 2 tiếng)
    │
    ▼
Admin chuyển "Chờ thanh toán toàn bộ"
    │
    ▼
Khách thanh toán 70% còn lại (MoMo hoặc tại quán)
    │
    ▼
Admin xác nhận → Đơn HOÀN THÀNH ✅
    │
    ▼
Khách đánh giá trải nghiệm (1-5 sao)
```

### Luồng xác thực bảo mật

```
Đăng nhập
    ├── SĐT + Mật khẩu → JWT Token
    ├── Email OTP (6 số, hết hạn 5 phút) → JWT Token
    └── Google OAuth2 → JWT Token
```

---

## 📧 Cấu hình Gmail App Password

1. Vào **myaccount.google.com** → **Security**
2. Bật **2-Step Verification**
3. Tìm **App passwords** → Tạo mới
4. Copy 16 ký tự → paste vào `EMAIL_PASS` trong `.env`

---

## 🔑 Cấu hình Google OAuth2

1. Vào **console.cloud.google.com**
2. Tạo project → **APIs & Services** → **Credentials**
3. **Create Credentials** → **OAuth Client ID** → **Web application**
4. Authorized redirect URIs: `http://localhost:5000/api/auth/google/callback`
5. Copy **Client ID** và **Client Secret** → paste vào `.env`

---

## 📝 Scripts

```bash
# Backend
npm run dev      # Chạy development (nodemon)
npm start        # Chạy production

# Reset password admin
node scripts/resetAdmin.js

# Frontend
npm start        # Chạy development
npm run build    # Build production
```

---

## 🐛 Lỗi thường gặp

| Lỗi | Nguyên nhân | Giải pháp |
|-----|-------------|-----------|
| `AxiosError: Network Error` | Backend chưa chạy | Chạy `npm run dev` trong `/backend` |
| `❌ Lỗi kết nối MySQL` | Sai thông tin DB | Kiểm tra `.env` — DB_USER, DB_PASS |
| `Cannot GET /api/auth/google` | Chưa cài passport | Kiểm tra `server.js` có `app.use(passport.initialize())` |
| `MoMo: Lỗi tạo thanh toán` | Sai requestType | Đảm bảo `requestType = 'captureWallet'` |
| Giờ hiển thị `00:00` | Sai timezone | Dùng `timeZone: 'Asia/Ho_Chi_Minh'` khi format |
| Upload ảnh không được | Thiếu thư mục | Tạo thư mục `backend/uploads/` |

---

## 👨‍💻 Tác giả

**Bếp Vàng Restaurant System**

- 📧 Email: admin@bepvang.com
- 🌐 Website: http://localhost:3000

---

## 📄 Giấy phép

© 2024 Bếp Vàng Restaurant. All rights reserved.

---

*Được xây dựng với ❤️ bằng ReactJS + NodeJS + MySQL*
