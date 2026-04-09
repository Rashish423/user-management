'use client';

import React, { useEffect, useState } from 'react';
import { User } from '@/types';

interface UserModalProps {
  isOpen: boolean;
  isEditMode: boolean;
  userData?: User;
  onClose: () => void;
  onSave: (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  isLoading?: boolean;
}

const initialFormState = {
  username: '',
  fullName: '',
  role: 'user' as 'admin' | 'editor' | 'coordinator' | 'nurse' | 'user',
  isActive: true,
};

export const UserModal: React.FC<UserModalProps> = ({
  isOpen,
  isEditMode,
  userData,
  onClose,
  onSave,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState(initialFormState);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      if (isEditMode && userData) {
        setFormData({
          username: userData.username || '',
          fullName: userData.fullName || '',
          role: userData.role || 'user',
          isActive: userData.isActive ?? true,
        });
      } else {
        setFormData({ ...initialFormState });
      }
      setErrors({});
    }
  }, [isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.role) {
      newErrors.role = 'Role is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await onSave(formData);
      handleClose();
    } catch (error) {
      // Error handling is done in the parent component
    }
  };

  const handleClose = () => {
    setFormData(initialFormState);
    setErrors({});
    onClose();
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }
  };

  return (
    <div className={`modal-overlay ${isOpen ? 'show' : ''}`} onClick={handleClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-section">
            <h2>{isEditMode ? 'Edit User' : 'Add User'}</h2>
            <p>{isEditMode ? 'Update user information' : 'Add a new user'}</p>
          </div>
          <button className="modal-close" onClick={handleClose} disabled={isLoading}>
            <i className="fa-solid fa-times"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-row full">
              <div className="form-group">
                <label className="form-label required">Username</label>
                <input
                  type="text"
                  className={`form-input ${errors.username ? 'error' : ''}`}
                  placeholder="Enter username"
                  value={formData.username}
                  onChange={(e) => handleInputChange('username', e.target.value)}
                  disabled={isLoading}
                />
                {errors.username && (
                  <span style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px' }}>
                    {errors.username}
                  </span>
                )}
              </div>
            </div>

            <div className="form-row full">
              <div className="form-group">
                <label className="form-label required">Full Name</label>
                <input
                  type="text"
                  className={`form-input ${errors.fullName ? 'error' : ''}`}
                  placeholder="Enter full name"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  disabled={isLoading}
                />
                {errors.fullName && (
                  <span style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px' }}>
                    {errors.fullName}
                  </span>
                )}
              </div>
            </div>

            <div className="form-row full">
              <div className="form-group">
                <label className="form-label required">Role</label>
                <select
                  className={`form-select ${errors.role ? 'error' : ''}`}
                  value={formData.role}
                  onChange={(e) => handleInputChange('role', e.target.value)}
                  disabled={isLoading}
                >
                  <option value="user">User</option>
                  <option value="editor">Editor</option>
                  <option value="coordinator">Coordinator</option>
                  <option value="nurse">Nurse</option>
                  <option value="admin">Admin</option>
                </select>
                {errors.role && (
                  <span style={{ color: '#dc2626', fontSize: '12px', marginTop: '4px' }}>
                    {errors.role}
                  </span>
                )}
              </div>
            </div>

            <div className="form-row full">
              <div className="form-group">
                <label className="form-checkbox">
                  <input
                    type="checkbox"
                    checked={formData.isActive}
                    onChange={(e) => handleInputChange('isActive', e.target.checked)}
                    disabled={isLoading}
                  />
                  <span>Active</span>
                </label>
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn-cancel"
              onClick={handleClose}
              disabled={isLoading}
            >
              Cancel
            </button>
            <button type="submit" className="btn-save" disabled={isLoading}>
              {isLoading ? 'Saving...' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
