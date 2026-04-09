'use client';

import React from 'react';
import { User } from '@/types';

interface UserTableProps {
  users: User[];
  onEdit: (userId: number) => void;
  onView: (userId: number) => void;
  onDelete: (userId: number) => void;
  onSort?: (sortBy: string, sortOrder: string) => void;
  isLoading?: boolean;
  visibleColumns?: Record<string, boolean>;
  currentPage?: number;
  pageSize?: number;
  sortBy?: string;
  sortOrder?: string;
}

const defaultVisibleColumns = {
  id: true,
  username: true,
  fullName: true,
  role: true,
  active: true,
  actions: true,
};

export const UserTable: React.FC<UserTableProps> = ({
  users,
  onEdit,
  onView,
  onDelete,
  onSort,
  isLoading = false,
  visibleColumns = defaultVisibleColumns,
  currentPage = 1,
  pageSize = 10,
  sortBy = 'id',
  sortOrder = 'asc',
}) => {
  const roleLabels: Record<string, string> = {
    admin: 'Admin',
    editor: 'Editor',
    coordinator: 'Coordinator',
    nurse: 'Nurse',
    user: 'User',
  };

  const getVisibleCols = () => {
    return Object.entries(visibleColumns)
      .filter(([_, visible]) => visible)
      .map(([key, _]) => key);
  };

  const handleSort = (column: string) => {
    if (!onSort) return;

    let newOrder = 'asc';
    if (sortBy === column && sortOrder === 'asc') {
      newOrder = 'desc';
    }
    onSort(column, newOrder);
  };

  const renderSortIcon = (column: string) => {
    if (sortBy !== column) {
      return <i className="fa-solid fa-arrows-up-down" style={{ marginLeft: '6px', opacity: 0.3 }}></i>;
    }
    return (
      <i
        className={`fa-solid ${sortOrder === 'asc' ? 'fa-arrow-up' : 'fa-arrow-down'}`}
        style={{ marginLeft: '6px', color: '#3b82f6' }}
      ></i>
    );
  };

  if (isLoading) {
    return (
      <div className="table-card">
        <div style={{ padding: '40px', textAlign: 'center', color: '#9ca3af' }}>
          Loading users...
        </div>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="table-card">
        <div style={{ padding: '40px', textAlign: 'center', color: '#9ca3af' }}>
          No users found
        </div>
      </div>
    );
  }

  const visibleCols = getVisibleCols();

  return (
    <div className="table-card">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {visibleCols.includes('id') && <th>Sr.No</th>}
              {visibleCols.includes('username') && (
                <th
                  onClick={() => handleSort('username')}
                  style={{ cursor: 'pointer', userSelect: 'none' }}
                  title="Click to sort"
                >
                  Username {renderSortIcon('username')}
                </th>
              )}
              {visibleCols.includes('fullName') && (
                <th
                  onClick={() => handleSort('fullName')}
                  style={{ cursor: 'pointer', userSelect: 'none' }}
                  title="Click to sort"
                >
                  Full Name {renderSortIcon('fullName')}
                </th>
              )}
              {visibleCols.includes('role') && (
                <th
                  onClick={() => handleSort('role')}
                  style={{ cursor: 'pointer', userSelect: 'none' }}
                  title="Click to sort"
                >
                  Role {renderSortIcon('role')}
                </th>
              )}
              {visibleCols.includes('active') && (
                <th
                  onClick={() => handleSort('active')}
                  style={{ cursor: 'pointer', userSelect: 'none' }}
                  title="Click to sort"
                >
                  Active {renderSortIcon('active')}
                </th>
              )}
              {visibleCols.includes('actions') && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              // Calculate serial number based on page and position
              const serialNumber = (currentPage - 1) * pageSize + index + 1;
              return (
              <tr key={user.id}>
                {visibleCols.includes('id') && <td>{serialNumber}</td>}
                {visibleCols.includes('username') && (
                  <td>
                    <span className="user-name">{user.username}</span>
                  </td>
                )}
                {visibleCols.includes('fullName') && <td>{user.fullName}</td>}
                {visibleCols.includes('role') && <td>{roleLabels[user.role]}</td>}
                {visibleCols.includes('active') && (
                  <td>
                    <span
                      className={
                        user.isActive ? 'badge badge-active' : 'badge badge-inactive'
                      }
                    >
                      <i
                        className={`fa-solid fa-${user.isActive ? 'check' : 'times'}`}
                      ></i>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                )}
                {visibleCols.includes('actions') && (
                  <td>
                    <div className="action-cell">
                      <button
                        className="btn-action edit"
                        title="Edit"
                        onClick={() => onEdit(user.id)}
                      >
                        <i className="fa-solid fa-pen-to-square"></i>
                      </button>
                      <button
                        className="btn-action"
                        title="View"
                        onClick={() => onView(user.id)}
                      >
                        <i className="fa-solid fa-eye"></i>
                      </button>
                      <button
                        className="btn-action delete"
                        title="Delete"
                        onClick={() => onDelete(user.id)}
                      >
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
