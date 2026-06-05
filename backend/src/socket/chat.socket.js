module.exports = (io) => {
  const onlineUsers = new Map(); // userId -> socketId

  io.on('connection', (socket) => {
    console.log('🟢 Socket connected:', socket.id);

    // User join room
    socket.on('join_room', (userId) => {
      onlineUsers.set(String(userId), socket.id);
      socket.join(`user_${userId}`);
      console.log(`User ${userId} joined room`);
    });

    // Gửi tin nhắn
    socket.on('send_message', (data) => {
      const { receiverId, senderId, content,
              senderName, createdAt } = data;

      // Gửi đến người nhận
      io.to(`user_${receiverId}`).emit('receive_message', {
        sender_id:   senderId,
        receiver_id: receiverId,
        content,
        sender_name: senderName,
        created_at:  createdAt,
      });
    });

    socket.on('disconnect', () => {
      // Xóa user khỏi map khi disconnect
      for (const [userId, sId] of onlineUsers.entries()) {
        if (sId === socket.id) {
          onlineUsers.delete(userId);
          break;
        }
      }
      console.log('🔴 Socket disconnected:', socket.id);
    });
  });

  module.exports = (io) => {
  const onlineUsers = new Map();

  io.on('connection', (socket) => {
    socket.on('join_room', (userId) => {
      onlineUsers.set(String(userId), socket.id);
      socket.join(`user_${userId}`);
    });

    socket.on('send_message', (data) => {
      io.to(`user_${data.receiverId}`).emit('receive_message', {
        sender_id:   data.senderId,
        receiver_id: data.receiverId,
        content:     data.content,
        sender_name: data.senderName,
        created_at:  data.createdAt,
      });

      // Gửi notification cho admin khi có tin nhắn mới
      io.to('user_1').emit('new_notification', {
        type:    'message',
        message: `Tin nhắn mới từ ${data.senderName}`,
        time:    data.createdAt,
      });
    });

    // Admin join room admin
    socket.on('join_admin', () => {
      socket.join('admin_room');
    });

    socket.on('disconnect', () => {
      for (const [uid, sid] of onlineUsers.entries()) {
        if (sid === socket.id) { onlineUsers.delete(uid); break; }
      }
    });
  });

  // Export io để dùng ở controller
  module.exports.io = io;
};
};