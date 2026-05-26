'use client';

import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import AdminUserCard from './AdminUserCard';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/users');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch users');
      }

      setUsers(data.users);
      setError(null);
    } catch (error) {
      setError(error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user and all their tasks?')) {
      try {
        const response = await fetch(`/api/admin/users/${userId}`, {
          method: 'DELETE'
        });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        setUsers(users.filter(u => u.id !== userId));
        toast.success('User deleted successfully!');
      } catch (error) {
        toast.error(error.message);
      }
    }
  };

  const handleUserUpdated = () => {
    fetchUsers();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl text-gray-600 dark:text-gray-300">Loading users...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Admin Dashboard
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Manage users and their tasks
        </p>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {users.length === 0 ? (
          <div className="text-center py-12 bg-gray-100 dark:bg-gray-800 rounded">
            <p className="text-gray-600 dark:text-gray-400">No users found</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded">
                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {users.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Users</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded">
                <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {users.reduce((acc, u) => acc + u.tasksCount, 0)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</div>
              </div>
              <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded">
                <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {(users.reduce((acc, u) => acc + u.tasksCount, 0) / (users.length || 1)).toFixed(1)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Avg Tasks/User</div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                Last 5 Registered Users
              </h3>
              {users.map(user => (
                <AdminUserCard
                  key={user.id}
                  user={user}
                  onDelete={() => handleDeleteUser(user.id)}
                  onUserUpdated={handleUserUpdated}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
