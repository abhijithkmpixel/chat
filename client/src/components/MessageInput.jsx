import React, { useState, useRef, useEffect } from 'react';
import { useSocket } from '../contexts/SocketContext';
import useChatStore from '../store/chatStore';
import './MessageInput.css';

const MessageInput = () => {
  const [message, setMessage] = useState('');
  const { sendMessage, startTyping, stopTyping, isConnected } = useSocket();
  const { typingUsers } = useChatStore();
  const typingTimeoutRef = useRef(null);
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && isConnected) {
      sendMessage(message.trim());
      setMessage('');
      stopTyping();
    }
  };

  const handleInputChange = (e) => {
    setMessage(e.target.value);
    
    // Start typing indicator
    if (e.target.value.trim()) {
      startTyping();
      
      // Clear existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      
      // Set new timeout to stop typing after 1 second of inactivity
      typingTimeoutRef.current = setTimeout(() => {
        stopTyping();
      }, 1000);
    } else {
      stopTyping();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  useEffect(() => {
    // Focus input when component mounts
    inputRef.current?.focus();
  }, []);

  return (
    <div className="message-input-container">
      {typingUsers.length > 0 && (
        <div className="typing-indicator">
          {typingUsers.join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing...
          <span className="typing-dots">
            <span></span>
            <span></span>
            <span></span>
          </span>
        </div>
      )}
      <form onSubmit={handleSubmit} className="message-form">
        <div className="input-group">
          <input
            ref={inputRef}
            type="text"
            value={message}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder={isConnected ? "Type a message..." : "Connecting..."}
            disabled={!isConnected}
            className="message-input"
            maxLength={500}
          />
          <button
            type="submit"
            disabled={!message.trim() || !isConnected}
            className="send-button"
          >
            <svg 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2"
            >
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
            </svg>
          </button>
        </div>
        <div className="input-info">
          {message.length > 0 && (
            <span className="character-count">{message.length}/500</span>
          )}
          {!isConnected && (
            <span className="connection-status">Disconnected</span>
          )}
        </div>
      </form>
    </div>
  );
};

export default MessageInput;
