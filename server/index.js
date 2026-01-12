const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: function (origin, callback) {
      const allowedOrigins = [
        process.env.FRONTEND_URL?.replace(/\/$/, ''),
        "http://localhost:3000",
        "https://chat-two-snowy-29.vercel.app"
      ].filter(Boolean);
      
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    methods: ["GET", "POST"],
    credentials: true
  }
});

app.use(cors());
app.use(express.json());

// Store connected users and messages
let users = {};
let messages = [];

// Generate a random username for new connections
function generateUsername() {
  const adjectives = ['Happy', 'Cool', 'Smart', 'Brave', 'Quick', 'Silent', 'Friendly', 'Wise'];
  const nouns = ['Tiger', 'Eagle', 'Lion', 'Wolf', 'Bear', 'Fox', 'Hawk', 'Shark'];
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const number = Math.floor(Math.random() * 1000);
  return `${adjective}${noun}${number}`;
}

io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);
  
  // Create a new user with random username
  const username = generateUsername();
  users[socket.id] = {
    id: socket.id,
    username: username,
    joinedAt: new Date().toISOString()
  };
  
  // Send user info to the connected client
  socket.emit('user-info', users[socket.id]);
  
  // Send current users list to all clients
  io.emit('users-list', Object.values(users));
  
  // Send message history to new user
  socket.emit('message-history', messages);
  
  // Broadcast that a new user joined
  const joinMessage = {
    id: uuidv4(),
    type: 'system',
    content: `${username} joined the chat`,
    timestamp: new Date().toISOString()
  };
  messages.push(joinMessage);
  io.emit('new-message', joinMessage);
  
  // Handle new messages
  socket.on('send-message', (messageData) => {
    const message = {
      id: uuidv4(),
      userId: socket.id,
      username: users[socket.id].username,
      content: messageData.content,
      timestamp: new Date().toISOString(),
      type: 'user'
    };
    
    // Check for duplicate messages (same content from same user within last 5 seconds)
    const isDuplicate = messages.some(msg => 
      msg.userId === socket.id && 
      msg.content === messageData.content && 
      (new Date(msg.timestamp).getTime() > Date.now() - 5000)
    );
    
    if (!isDuplicate) {
      messages.push(message);
      io.emit('new-message', message);
      console.log('Message from', users[socket.id].username, ':', messageData.content);
    } else {
      console.log('Duplicate message blocked from', users[socket.id].username);
    }
  });
  
  // Handle typing indicators
  socket.on('typing', () => {
    socket.broadcast.emit('user-typing', users[socket.id].username);
  });
  
  socket.on('stop-typing', () => {
    socket.broadcast.emit('user-stop-typing', users[socket.id].username);
  });
  
  // Handle disconnection
  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    const disconnectedUser = users[socket.id];
    
    if (disconnectedUser) {
      // Broadcast that user left
      const leaveMessage = {
        id: uuidv4(),
        type: 'system',
        content: `${disconnectedUser.username} left the chat`,
        timestamp: new Date().toISOString()
      };
      messages.push(leaveMessage);
      io.emit('new-message', leaveMessage);
      
      // Remove user from users list
      delete users[socket.id];
      io.emit('users-list', Object.values(users));
    }
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
});
