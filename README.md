# Socket.io Chat Application

A real-time chat application built with React frontend and Express.js backend using Socket.io for real-time communication.

## Features

- **Real-time Messaging**: Instant message delivery between connected users
- **Multiple Users**: Each browser window/tab creates a new user connection
- **User Management**: Automatic username generation and user list
- **Typing Indicators**: See when other users are typing
- **Local Storage**: Messages persist using Zustand state management
- **Responsive Design**: Works on desktop and mobile devices
- **Connection Status**: Visual indicators for online/offline status

## Tech Stack

### Backend
- **Express.js**: Web server framework
- **Socket.io**: Real-time bidirectional communication
- **CORS**: Cross-origin resource sharing
- **UUID**: Unique identifier generation

### Frontend
- **React**: UI framework
- **Socket.io Client**: Real-time communication client
- **Zustand**: State management with persistence
- **CSS3**: Modern styling with animations

## Project Structure

```
socket/
├── server/
│   └── index.js              # Express server with Socket.io
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── MessageList.jsx
│   │   │   ├── MessageInput.jsx
│   │   │   └── UserList.jsx
│   │   ├── hooks/
│   │   │   └── useSocket.js
│   │   ├── store/
│   │   │   └── chatStore.js
│   │   ├── App.js
│   │   └── App.css
│   └── package.json
├── package.json              # Root package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Install dependencies**:
   ```bash
   npm run install-all
   ```

2. **Start the application**:
   ```bash
   npm run dev
   ```

   This will start both the backend server (port 5000) and frontend development server (port 3000) concurrently.

3. **Open multiple browser windows**:
   - Open `http://localhost:3000` in multiple browser windows or tabs
   - Each window will create a new user with a random username
   - Start chatting between windows!

## Available Scripts

- `npm run dev` - Start both backend and frontend concurrently
- `npm run server` - Start only the backend server
- `npm run client` - Start only the frontend development server
- `npm run install-all` - Install dependencies for both root and client

## How It Works

### Backend (server/index.js)
- Express server with Socket.io integration
- Generates random usernames for new connections
- Manages connected users and message history
- Handles real-time events: messages, typing indicators, user joins/leaves

### Frontend (client/src/)
- **useSocket Hook**: Manages Socket.io connection and events
- **chatStore**: Zustand store with persistence for messages and user state
- **Components**:
  - `MessageList`: Displays chat messages with timestamps
  - `MessageInput`: Handles message sending and typing indicators
  - `UserList`: Shows connected users with online status

### Socket.io Events

#### Client → Server
- `send-message`: Send a new message
- `typing`: User started typing
- `stop-typing`: User stopped typing

#### Server → Client
- `user-info`: Current user information
- `users-list`: Updated list of connected users
- `message-history`: Previous messages when joining
- `new-message`: New message from any user
- `user-typing`: User started typing
- `user-stop-typing`: User stopped typing

## Future Enhancements

- **MongoDB Integration**: Replace local storage with MongoDB
- **Private Messaging**: Direct messages between users
- **User Authentication**: Login system with persistent usernames
- **File Sharing**: Image and file upload capabilities
- **Message Reactions**: Emoji reactions to messages
- **Message Editing/Deletion**: Edit or delete sent messages
- **Online Status**: Show last seen time for offline users
- **Message Search**: Search through message history

## Troubleshooting

### Common Issues

1. **Connection Issues**:
   - Ensure backend is running on port 5000
   - Check CORS settings in server/index.js
   - Verify frontend is running on port 3000

2. **Messages Not Persisting**:
   - Check browser localStorage permissions
   - Verify Zustand persistence configuration

3. **Multiple Windows Not Working**:
   - Each window must be a separate browser instance (not just tabs in same browser)
   - Or use incognito/private windows for testing

## License

MIT License
