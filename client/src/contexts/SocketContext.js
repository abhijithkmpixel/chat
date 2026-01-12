import React, { createContext, useContext, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import useChatStore from '../store/chatStore';

const SocketContext = createContext();

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

export const SocketProvider = ({ children }) => {
  const socketRef = useRef(null);
  const sendMessageRef = useRef(null);
  const {
    setCurrentUser,
    setMessages,
    addMessage,
    setUsers,
    setConnected,
    addTypingUser,
    removeTypingUser
  } = useChatStore();

  useEffect(() => {
    // Prevent multiple socket connections
    if (socketRef.current) {
      return;
    }

    // Initialize socket connection
    socketRef.current = io(SOCKET_URL);
    const socket = socketRef.current;

    // Connection events
    socket.on('connect', () => {
      console.log('Connected to server');
      setConnected(true);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from server');
      setConnected(false);
    });

    // User events
    socket.on('user-info', (user) => {
      setCurrentUser(user);
    });

    socket.on('users-list', (users) => {
      setUsers(users);
    });

    // Message events
    socket.on('message-history', (messages) => {
      setMessages(messages);
    });

    socket.on('new-message', (message) => {
      addMessage(message);
    });

    // Typing events
    socket.on('user-typing', (username) => {
      addTypingUser(username);
    });

    socket.on('user-stop-typing', (username) => {
      removeTypingUser(username);
    });

    // Cleanup on unmount
    return () => {
      if (sendMessageRef.current) {
        clearTimeout(sendMessageRef.current);
      }
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [setCurrentUser, setMessages, addMessage, setUsers, setConnected, addTypingUser, removeTypingUser]);

  // Send message function with debounce
  const sendMessage = (content) => {
    if (socketRef.current && content.trim()) {
      // Clear existing timeout
      if (sendMessageRef.current) {
        clearTimeout(sendMessageRef.current);
      }
      
      // Debounce the message send
      sendMessageRef.current = setTimeout(() => {
        socketRef.current.emit('send-message', { content });
        sendMessageRef.current = null;
      }, 100);
    }
  };

  // Typing functions
  const startTyping = () => {
    if (socketRef.current) {
      socketRef.current.emit('typing');
    }
  };

  const stopTyping = () => {
    if (socketRef.current) {
      socketRef.current.emit('stop-typing');
    }
  };

  const value = {
    sendMessage,
    startTyping,
    stopTyping,
    isConnected: socketRef.current?.connected || false
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};
