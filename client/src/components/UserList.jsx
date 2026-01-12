import React from 'react';
import useChatStore from '../store/chatStore';
import './UserList.css';

const UserList = () => {
  const { users, currentUser, isConnected } = useChatStore();

  const formatJoinTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    
    return date.toLocaleDateString();
  };

  return (
    <div className="user-list">
      <div className="user-list-header">
        <h3>Connected Users</h3>
        <div className={`connection-indicator ${isConnected ? 'connected' : 'disconnected'}`}>
          <span className="indicator-dot"></span>
          <span className="indicator-text">
            {isConnected ? 'Online' : 'Offline'}
          </span>
        </div>
      </div>
      
      <div className="users-container">
        {users.length === 0 ? (
          <div className="no-users">
            {isConnected ? 'No users connected' : 'Connecting...'}
          </div>
        ) : (
          users.map((user) => (
            <div 
              key={user.id} 
              className={`user-item ${user.id === currentUser?.id ? 'current-user' : ''}`}
            >
              <div className="user-avatar">
                <span className="avatar-text">
                  {user.username.substring(0, 2).toUpperCase()}
                </span>
              </div>
              <div className="user-info">
                <div className="user-name">
                  {user.username}
                  {user.id === currentUser?.id && (
                    <span className="you-badge">You</span>
                  )}
                </div>
                <div className="user-status">
                  Joined {formatJoinTime(user.joinedAt)}
                </div>
              </div>
              <div className="user-status-dot">
                <span className="online-dot"></span>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="user-stats">
        <div className="stat-item">
          <span className="stat-number">{users.length}</span>
          <span className="stat-label">Online</span>
        </div>
      </div>
    </div>
  );
};

export default UserList;
