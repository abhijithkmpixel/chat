import React, { useEffect, useRef } from 'react';
import useChatStore from '../store/chatStore';
import './MessageList.css';

const MessageList = () => {
  const { messages, currentUser } = useChatStore();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const renderMessage = (message) => {
    const isOwnMessage = message.userId === currentUser?.id;
    const isSystemMessage = message.type === 'system';

    if (isSystemMessage) {
      return (
        <div key={message.id} className="system-message">
          <span className="system-content">{message.content}</span>
          <span className="system-time">{formatTime(message.timestamp)}</span>
        </div>
      );
    }

    return (
      <div 
        key={message.id} 
        className={`message ${isOwnMessage ? 'own-message' : 'other-message'}`}
      >
        <div className="message-header">
          {!isOwnMessage && (
            <span className="username">{message.username}</span>
          )}
          <span className="timestamp">{formatTime(message.timestamp)}</span>
        </div>
        <div className="message-content">
          {message.content}
        </div>
      </div>
    );
  };

  return (
    <div className="message-list">
      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="no-messages">
            Welcome to the chat! Start a conversation...
          </div>
        ) : (
          messages.map(renderMessage)
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default MessageList;
