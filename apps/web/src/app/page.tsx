'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  TopNav,
  UserTable,
  UserModal,
  ViewUserModal,
  DeleteConfirmModal,
  Toolbar,
  Pagination,
} from '@/components';
import { apiClient } from '@/lib/api';
import { exportAsCSV, exportAsExcel, exportAsPDF } from '@/lib/export';
import { User } from '@/types';

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning';
  message: string;
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 10,
    total: 0,
    totalPages: 1,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sortBy, setSortBy] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Modal states
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | undefined>();
  const [modalLoading, setModalLoading] = useState(false);

  // Column visibility
  const [visibleColumns, setVisibleColumns] = useState({
    id: true,
    username: true,
    fullName: true,
    role: true,
    active: true,
    actions: true,
  });

  // Fetch users
  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      const statusValue = statusFilter ? statusFilter === 'active' : undefined;
      const response = await apiClient.getUsers(
        pagination.page,
        pagination.pageSize,
        searchQuery || undefined,
        roleFilter || undefined,
        statusValue,
        sortBy,
        sortOrder
      );

      setUsers(response.data);
      setPagination(response.meta);
    } catch (error: any) {
      showToast('Failed to load users', 'error');
      console.error('Error fetching users:', error);
    } finally {
      setIsLoading(false);
    }
  }, [pagination.page, pagination.pageSize, searchQuery, roleFilter, statusFilter, sortBy, sortOrder]);

  // Fetch users on mount and when filters change
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Toast management
  const showToast = (message: string, type: 'success' | 'error' | 'warning' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // User modal handlers
  const handleAddUser = () => {
    setIsEditMode(false);
    setSelectedUser(undefined);
    setIsUserModalOpen(true);
  };

  const handleEditUser = (userId: number) => {
    const user = users.find((u) => u.id === userId);
    if (user) {
      setSelectedUser(user);
      setIsEditMode(true);
      setIsUserModalOpen(true);
    }
  };

  const handleViewUser = (userId: number) => {
    const user = users.find((u) => u.id === userId);
    if (user) {
      setSelectedUser(user);
      setIsViewModalOpen(true);
    }
  };

  const handleSaveUser = async (
    userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    try {
      setModalLoading(true);
      if (isEditMode && selectedUser) {
        await apiClient.updateUser(selectedUser.id, userData);
        showToast('User updated successfully', 'success');
      } else {
        await apiClient.createUser(userData);
        showToast('User created successfully', 'success');
      }
      setIsUserModalOpen(false);
      setPagination({ ...pagination, page: 1 });
      await fetchUsers();
    } catch (error: any) {
      showToast(error.message || 'Failed to save user', 'error');
      console.error('Error saving user:', error);
    } finally {
      setModalLoading(false);
    }
  };

  // Delete modal handlers
  const handleDeleteUser = (userId: number) => {
    const user = users.find((u) => u.id === userId);
    if (user) {
      setSelectedUser(user);
      setIsDeleteModalOpen(true);
    }
  };

  const handleConfirmDelete = async () => {
    if (!selectedUser) return;

    try {
      setModalLoading(true);
      await apiClient.deleteUser(selectedUser.id);
      showToast('User deleted successfully', 'success');
      setIsDeleteModalOpen(false);
      await fetchUsers();
    } catch (error: any) {
      showToast(error.message || 'Failed to delete user', 'error');
      console.error('Error deleting user:', error);
    } finally {
      setModalLoading(false);
    }
  };

  // Filter and search handlers
  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const handleRoleFilter = useCallback((role: string) => {
    setRoleFilter(role);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const handleStatusFilter = useCallback((status: string) => {
    setStatusFilter(status);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const handleSort = useCallback((column: string, order: string) => {
    setSortBy(column);
    setSortOrder(order);
    setPagination((prev) => ({ ...prev, page: 1 }));
  }, []);

  const handleColumnToggle = useCallback((column: string, visible: boolean) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [column]: visible,
    }));
  }, []);

  // Export handlers
  const handleExport = useCallback(async (format: 'csv' | 'excel' | 'pdf') => {
    try {
      const timestamp = new Date().toISOString().split('T')[0];

      switch (format) {
        case 'csv':
          exportAsCSV(users, `users_${timestamp}.csv`);
          showToast('Users exported as CSV', 'success');
          break;
        case 'excel':
          exportAsExcel(users, `users_${timestamp}.xlsx`);
          showToast('Users exported as Excel', 'success');
          break;
        case 'pdf':
          exportAsPDF(users, `users_${timestamp}.pdf`);
          showToast('Users exported as PDF', 'success');
          break;
      }
    } catch (error: any) {
      showToast('Failed to export data', 'error');
      console.error('Export error:', error);
    }
  }, [users]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  const handleRefresh = useCallback(async () => {
    await fetchUsers();
    showToast('Data refreshed', 'success');
  }, [fetchUsers]);

  return (
    <>
      <TopNav />
      <div className="app-body">
        <main className="main-area">
          {/* Page Header */}
          <div className="page-header">
            <div className="page-title-section">
              <h1>Users</h1>
              <p>Manage application users and permissions</p>
            </div>
            <div className="page-actions">
              <button className="btn-primary" onClick={handleAddUser} disabled={isLoading}>
                <i className="fa-solid fa-plus"></i>
                Add User
              </button>
            </div>
          </div>

          {/* Toolbar */}
          <Toolbar
            onSearch={handleSearch}
            onRoleFilter={handleRoleFilter}
            onStatusFilter={handleStatusFilter}
            onColumnToggle={handleColumnToggle}
            onExport={handleExport}
            onPrint={handlePrint}
            onRefresh={handleRefresh}
            visibleColumns={visibleColumns}
            isLoading={isLoading}
          />

          {/* Table */}
          <UserTable
            users={users}
            onEdit={handleEditUser}
            onView={handleViewUser}
            onDelete={handleDeleteUser}
            onSort={handleSort}
            isLoading={isLoading}
            visibleColumns={visibleColumns}
            currentPage={pagination.page}
            pageSize={pagination.pageSize}
            sortBy={sortBy}
            sortOrder={sortOrder}
          />

          {/* Pagination */}
          {!isLoading && users.length > 0 && (
            <Pagination
              meta={pagination}
              onPageChange={(page) => setPagination({ ...pagination, page })}
              isLoading={isLoading}
            />
          )}
        </main>
      </div>

      {/* Modals */}
      <UserModal
        isOpen={isUserModalOpen}
        isEditMode={isEditMode}
        userData={selectedUser}
        onClose={() => setIsUserModalOpen(false)}
        onSave={handleSaveUser}
        isLoading={modalLoading}
      />

      <ViewUserModal
        isOpen={isViewModalOpen}
        userData={selectedUser}
        onClose={() => setIsViewModalOpen(false)}
      />

      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        isLoading={modalLoading}
      />

      {/* Toast Container */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className={`toast ${toast.type}`}>
            <i
              className={`fa-solid fa-${
                toast.type === 'success'
                  ? 'check-circle'
                  : toast.type === 'error'
                    ? 'circle-exclamation'
                    : 'triangle-exclamation'
              }`}
            ></i>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>
    </>
  );
}
