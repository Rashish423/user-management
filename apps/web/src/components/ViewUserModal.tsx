'use client';

import React from 'react';
import { User } from '@/types';

interface ViewUserModalProps {
  isOpen: boolean;
  userData?: User;
  onClose: () => void;
}

export const ViewUserModal: React.FC<ViewUserModalProps> = ({ isOpen, userData, onClose }) => {
  const roleLabels: Record<string, string> = {
    admin: 'Admin',
    editor: 'Editor',
    coordinator: 'Coordinator',
    nurse: 'Nurse',
    user: 'User',
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'show' : ''}`} onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-section">
            <h2>User Details</h2>
            <p>View user information</p>
          </div>
          <button className="modal-close" onClick={onClose}>
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <div className="modal-body">
          <div className="form-row full">
            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                type="text"
                className="form-input"
                value={userData?.username || ''}
                disabled
              />
            </div>
          </div>

          <div className="form-row full">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-input"
                value={userData?.fullName || ''}
                disabled
              />
            </div>
          </div>

          <div className="form-row full">
            <div className="form-group">
              <label className="form-label">Role</label>
              <input
                type="text"
                className="form-input"
                value={userData ? roleLabels[userData.role] : ''}
                disabled
              />
            </div>
          </div>

          <div className="form-row full">
            <div className="form-group">
              <label className="form-label">Status</label>
              <input
                type="text"
                className="form-input"
                value={userData?.isActive ? 'Active' : 'Inactive'}
                disabled
              />
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
