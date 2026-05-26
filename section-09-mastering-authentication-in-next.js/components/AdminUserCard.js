'use client';

import { useState } from 'react';
import { toast } from 'react-toastify';

export default function AdminUserCard({ user, onDelete, onUserUpdated }) {
  const [isEditing, isSetEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: user.name,
    email: user.email,
    mobile: user.mobile
  });
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editingTaskText, setEditingTaskText] = useState('');
  const [updatingTaskId, setUpdatingTaskId] = useState(null);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveUser = async () => {
    try {
      const response = await fetch(`/api/admin/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData)
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message);
      }

      toast.success('User updated successfully!');
      isSetEditing(false);
      onUserUpdated();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Delete this task?')) {
      try {
        setUpdatingTaskId(taskId);
        const response = await fetch(`/api/admin/users/${user.id}/tasks`, {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ taskId })
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message);
        }

        toast.success('Task deleted successfully!');
        onUserUpdated();
      } catch (error) {
        toast.error(error.message);
      } finally {
        setUpdatingTaskId(null);
      }
    }
  };

  const handleEditTask = (task) => {
    setEditingTaskId(task.id);
    setEditingTaskText(task.text);
  };

  const handleSaveTask = async (taskId) => {
    try {
      setUpdatingTaskId(taskId);
      const response = await fetch(`/api/admin/users/${user.id}/tasks`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskId,
          text: editingTaskText
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message);
      }

      toast.success('Task updated successfully!');
      setEditingTaskId(null);
      onUserUpdated();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUpdatingTaskId(null);
    }
  };

  const handleToggleTask = async (taskId, task) => {
    try {
      setUpdatingTaskId(taskId);
      const response = await fetch(`/api/admin/users/${user.id}/tasks`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          taskId,
          completed: !task.completed
        })
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message);
      }

      onUserUpdated();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUpdatingTaskId(null);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      {/* User Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 text-white">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-bold">{user.name}</h3>
            <p className="text-blue-100">{user.email}</p>
            <p className="text-blue-100 text-sm">{user.mobile}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{user.tasksCount}</div>
            <div className="text-blue-100 text-sm">Tasks</div>
          </div>
        </div>
      </div>

      {/* User Details */}
      <div className="p-4">
        {isEditing ? (
          <div className="space-y-3 mb-4">
            <input
              type="text"
              name="name"
              value={editData.name}
              onChange={handleEditChange}
              placeholder="Name"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
            />
            <input
              type="email"
              name="email"
              value={editData.email}
              onChange={handleEditChange}
              placeholder="Email"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
            />
            <input
              type="text"
              name="mobile"
              value={editData.mobile}
              onChange={handleEditChange}
              placeholder="Mobile"
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-700 dark:text-white"
            />
            <div className="flex gap-2">
              <button
                onClick={handleSaveUser}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-2 rounded"
              >
                Save
              </button>
              <button
                onClick={() => isSetEditing(false)}
                className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="flex gap-2 mb-4">
            <button
              onClick={() => isSetEditing(true)}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded"
            >
              Edit User
            </button>
            <button
              onClick={onDelete}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2 rounded"
            >
              Delete User
            </button>
          </div>
        )}

        {/* Tasks Section */}
        <div className="border-t pt-4 dark:border-gray-700">
          <h4 className="font-bold text-gray-900 dark:text-white mb-3">
            Tasks ({user.tasksCount})
          </h4>
          {user.tasks.length === 0 ? (
            <p className="text-gray-600 dark:text-gray-400 text-sm">No tasks</p>
          ) : (
            <ul className="space-y-2">
              {user.tasks.map(task => (
                <li
                  key={task.id}
                  className="flex items-center gap-2 p-2 bg-gray-100 dark:bg-gray-700 rounded"
                >
                  {editingTaskId === task.id ? (
                    <>
                      <input
                        type="text"
                        value={editingTaskText}
                        onChange={(e) => setEditingTaskText(e.target.value)}
                        className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded dark:bg-gray-600 dark:text-white text-sm"
                        disabled={updatingTaskId === task.id}
                      />
                      <button
                        onClick={() => handleSaveTask(task.id)}
                        disabled={updatingTaskId === task.id}
                        className="text-green-600 hover:text-green-700 text-sm font-semibold"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingTaskId(null)}
                        disabled={updatingTaskId === task.id}
                        className="text-gray-600 hover:text-gray-700 text-sm font-semibold"
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleToggleTask(task.id, task)}
                        disabled={updatingTaskId === task.id}
                        className="rounded"
                      />
                      <span
                        className={`flex-1 text-sm ${
                          task.completed
                            ? 'line-through text-gray-500'
                            : 'text-gray-900 dark:text-white'
                        }`}
                      >
                        {task.text}
                      </span>
                      <button
                        onClick={() => handleEditTask(task)}
                        disabled={updatingTaskId === task.id}
                        className="text-blue-600 hover:text-blue-700 text-sm font-semibold"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteTask(task.id)}
                        disabled={updatingTaskId === task.id}
                        className="text-red-600 hover:text-red-700 text-sm font-semibold"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
