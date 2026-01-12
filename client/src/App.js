import React from 'react';
import { SocketProvider } from './contexts/SocketContext';
import MessageList from './components/MessageList';
import MessageInput from './components/MessageInput';
import UserList from './components/UserList';
import useChatStore from './store/chatStore';
import './App.css';

function AppContent() {
  const { currentUser } = useChatStore();

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>💬 Socket.io Chat</h1>
          <div className="user-info">
            {currentUser && (
              <span className="current-user-display">
                Logged in as: <strong>{currentUser.username}</strong>
              </span>
            )}
          </div>
        </div>
      </header>
      
      <main className="chat-container">
        <div className="chat-main">
          <MessageList />
          <MessageInput />
        </div>
        <UserList />
      </main>
    </div>
  );
}

function App() {
  return (
    <SocketProvider>
      <AppContent />
    </SocketProvider>
  );
}

export default App;
