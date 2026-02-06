import React, { useState } from 'react';
import { useUsers } from './hooks/useUsers';
import type { User, UserFormData } from './schemas/userSchema';
import { UserCard } from './components/UserCard';
import { UserForm } from './components/UserForm';
import { DeleteConfirmation } from './components/DeleteConfirmation';
import { Modal } from './components/common/Modal';
import { Button } from './components/common/Button';
import { LoadingSpinner } from './components/common/LoadingSpinner';

type ModalType = 'create' | 'edit' | 'delete' | null;

function App() {
  const { users, loading, error, createUser, updateUser, deleteUser } = useUsers();
  const [modalType, setModalType] = useState<ModalType>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const showNotification = (type: 'success' | 'error', message: string) => {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleCreateUser = async (data: UserFormData) => {
    setIsSubmitting(true);
    const result = await createUser(data);
    setIsSubmitting(false);
    
    if (result.success) {
      setModalType(null);
      showNotification('success', 'User created successfully!');
    } else {
      showNotification('error', result.error || 'Failed to create user');
    }
  };

  const handleUpdateUser = async (data: UserFormData) => {
    if (!selectedUser) return;
    
    setIsSubmitting(true);
    const result = await updateUser(selectedUser.id, data);
    setIsSubmitting(false);
    
    if (result.success) {
      setModalType(null);
      setSelectedUser(null);
      showNotification('success', 'User updated successfully!');
    } else {
      showNotification('error', result.error || 'Failed to update user');
    }
  };

  const handleDeleteUser = async () => {
    if (!selectedUser) return;
    
    setIsSubmitting(true);
    const result = await deleteUser(selectedUser.id);
    setIsSubmitting(false);
    
    if (result.success) {
      setModalType(null);
      setSelectedUser(null);
      showNotification('success', 'User deleted successfully!');
    } else {
      showNotification('error', result.error || 'Failed to delete user');
    }
  };

  const openEditModal = (user: User) => {
    setSelectedUser(user);
    setModalType('edit');
  };

  const openDeleteModal = (user: User) => {
    setSelectedUser(user);
    setModalType('delete');
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
            <Button onClick={() => setModalType('create')}>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add User
              </span>
            </Button>
          </div>
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div className="fixed top-4 right-4 z-50 animate-fade-in">
          <div
            className={`px-6 py-3 rounded-lg shadow-lg ${
              notification.type === 'success'
                ? 'bg-green-500 text-white'
                : 'bg-red-500 text-white'
            }`}
          >
            {notification.message}
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading && users.length === 0 ? (
          <LoadingSpinner />
        ) : users.length === 0 ? (
          <div className="text-center py-12">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No users</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by creating a new user.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onEdit={openEditModal}
                onDelete={openDeleteModal}
              />
            ))}
          </div>
        )}
      </main>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={modalType === 'create' || modalType === 'edit'}
        onClose={closeModal}
        title={modalType === 'create' ? 'Create New User' : 'Edit User'}
      >
        <UserForm
          onSubmit={modalType === 'create' ? handleCreateUser : handleUpdateUser}
          initialData={modalType === 'edit' ? selectedUser || undefined : undefined}
          onCancel={closeModal}
          isSubmitting={isSubmitting}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal isOpen={modalType === 'delete'} onClose={closeModal} title="Delete User">
        {selectedUser && (
          <DeleteConfirmation
            user={selectedUser}
            onConfirm={handleDeleteUser}
            onCancel={closeModal}
            isDeleting={isSubmitting}
          />
        )}
      </Modal>
    </div>
  );
}

export default App;
