require('dotenv').config();
const http = require('http');
const express = require('express');
const mongoose = require('mongoose');
const { Server } = require('socket.io');

const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');
const appEvents = require('./events/appEvents');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' }
});

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  socket.on('joinRoom', (payload) => {
    const room = typeof payload === 'string' ? payload : payload?.room || 'general';
    socket.join(room);
    console.log(`${socket.id} joined room ${room}`);
  });

  socket.on('sendMessage', ({ room = 'general', username = 'Anonymous', message }) => {
    if (!message) return;
    console.log(`[${room}] ${username}: ${message}`);
    appEvents.emit('chatMessage', { room, username });
    io.to(room).emit('receiveMessage', {
      room,
      username,
      message,
      timestamp: new Date().toISOString()
    });
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      server.listen(PORT, () => {
        console.log(`[server] listening on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('MongoDB connection failed:', err.message);
      process.exit(1);
    });
}

module.exports = { app, server, io };
