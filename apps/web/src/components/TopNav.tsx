'use client';

import React from 'react';

interface TopNavProps {
  onNotificationClick?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({ onNotificationClick }) => {
  return (
    <div className="top-nav">
      <div className="nav-logo">
        <svg className="logo-svg" viewBox="0 0 34 34" fill="none">
          <rect width="34" height="34" rx="8" fill="#6d28d9"></rect>
          <g transform="translate(8, 8)">
            {/* User head */}
            <circle cx="9" cy="5" r="3.5" fill="white" />
            {/* User body */}
            <path d="M4 10C4 8.9 6.24 8 9 8C11.76 8 14 8.9 14 10V13H4V10Z" fill="white" />
          </g>
        </svg>
        <span className="nav-title">User Management</span>
      </div>
      <div className="nav-spacer"></div>
      <button className="nav-bell" onClick={onNotificationClick} title="Notifications">
        <i className="fa-regular fa-bell"></i>
        <span className="nav-bell-badge">0</span>
      </button>
      <div className="nav-avatar" title="Profile">CC</div>
    </div>
  );
};
