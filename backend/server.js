const express    = require('express');
const cors       = require('cors');
const helmet     = require('helmet');
const morgan     = require('morgan');
const http       = require('http');
const { Server } = require('socket.io');
const passport = require('./src/config/passport');
const { errorHandler, notFound } = require('./src/middlewares/error.middleware');

require('dotenv').config();

require('./src/config/db');

const app    = express();
const server = http.createServer(app);
const io     = new Server(server, {
  cors: {
    origin:  ['http://localhost:3000', 'http://localhost:3001'],
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors({
  origin:      ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
  methods:     ['GET','POST','PUT','PATCH','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
}));
app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// Passport
app.use(passport.initialize());

// Routes
app.use('/api/auth',     require('./src/routes/auth.routes'));
app.use('/api/auth',     require('./src/routes/oauth.routes'));
app.use('/api/menu',     require('./src/routes/menu.routes'));
app.use('/api/orders',   require('./src/routes/order.routes'));
app.use('/api/vouchers', require('./src/routes/voucher.routes'));
app.use('/api/tables',   require('./src/routes/table.routes'));
app.use('/api/users',    require('./src/routes/user.routes'));
app.use('/api/messages', require('./src/routes/message.routes'));
app.use('/api/reviews',  require('./src/routes/review.routes'));
app.use('/api/posts',    require('./src/routes/post.routes'));
app.use('/api/payments', require('./src/routes/payment.routes'));

// Test route
app.get('/', (req, res) => {
  res.json({ message: '🍜 Bếp Vàng API đang chạy!' });
});

// Socket.IO
require('./src/socket/chat.socket')(io);

// 404 handler
app.use(notFound);

// Global error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server chạy tại http://localhost:${PORT}`);
});