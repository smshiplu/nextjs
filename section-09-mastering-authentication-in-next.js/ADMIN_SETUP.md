# Admin User & Admin Dashboard Setup Guide

## Overview
This guide explains how to set up and use the admin user and admin dashboard in the authentication system.

## Features Implemented

### 1. Admin User Creation
- A dedicated API endpoint to create an admin user with predefined credentials
- Admin user has special privileges to manage other users and their tasks

### 2. Admin Credentials
- **Email**: nasiruddinshiplu@gmail.com
- **Phone**: +8801686183665
- **Password**: Admin@1234 (hashed using bcrypt)
- **Name**: Admin User

### 3. Admin Dashboard
- View last 5 registered users
- See all tasks for each user
- Edit user information (name, email, mobile)
- Delete users (cascades delete all their tasks)
- Edit user tasks
- Toggle task completion status
- Delete user tasks
- View dashboard statistics

## Setup Instructions

### Step 1: Create the Admin User

Make a POST request to create the admin user:

```bash
curl -X POST http://localhost:3000/api/admin/create-admin
```

Or using JavaScript/Fetch:

```javascript
const response = await fetch('/api/admin/create-admin', {
  method: 'POST'
});
const data = await response.json();
console.log(data);
```

**Response (Success)**:
```json
{
  "admin": {
    "id": "user_id_here",
    "name": "Admin User",
    "email": "nasiruddinshiplu@gmail.com",
    "mobile": "+8801686183665",
    "isAdmin": true
  },
  "message": "Admin user created successfully!"
}
```

### Step 2: Login as Admin

1. Navigate to http://localhost:3000/login
2. Use either:
   - **Username**: nasiruddinshiplu@gmail.com or +8801686183665
   - **Password**: Admin@1234

### Step 3: Access Admin Dashboard

After logging in as admin:
1. Click on the profile icon in the header
2. Click on "Admin Dashboard" link (appears only for admin users)
3. Or navigate directly to http://localhost:3000/admin

## API Endpoints

### 1. Create Admin User
```
POST /api/admin/create-admin
```
- Creates the admin user (only works if no admin exists)

### 2. Get Last 5 Users with Tasks
```
GET /api/admin/users
```
- Returns last 5 registered users with their tasks
- Requires admin authentication

**Response**:
```json
{
  "users": [
    {
      "id": "user_id",
      "name": "User Name",
      "email": "user@example.com",
      "mobile": "+8801234567890",
      "createdAt": "2024-01-01T00:00:00.000Z",
      "tasksCount": 5,
      "tasks": [
        {
          "id": "task_id",
          "text": "Task description",
          "completed": false
        }
      ]
    }
  ],
  "message": "Users fetched successfully!"
}
```

### 3. Update User
```
PUT /api/admin/users/{userId}
```
- Updates user information (name, email, mobile, avatar)
- Requires admin authentication

**Request Body**:
```json
{
  "name": "Updated Name",
  "email": "newemail@example.com",
  "mobile": "+8801987654321",
  "avatar": "https://..."
}
```

### 4. Delete User
```
DELETE /api/admin/users/{userId}
```
- Deletes user and all their tasks
- Requires admin authentication

### 5. Get User Tasks
```
GET /api/admin/users/{userId}/tasks
```
- Returns all tasks for a specific user
- Requires admin authentication

### 6. Update User Task
```
PUT /api/admin/users/{userId}/tasks
```
- Updates task text or completion status
- Requires admin authentication

**Request Body**:
```json
{
  "taskId": "task_id",
  "text": "Updated task text",
  "completed": true
}
```

### 7. Delete User Task
```
DELETE /api/admin/users/{userId}/tasks
```
- Deletes a specific user task
- Requires admin authentication

**Request Body**:
```json
{
  "taskId": "task_id"
}
```

## Files Created/Modified

### New Files Created:
1. `/app/api/admin/create-admin/route.js` - Admin creation endpoint
2. `/app/api/admin/users/route.js` - Get users list endpoint
3. `/app/api/admin/users/[id]/route.js` - User management endpoint
4. `/app/api/admin/users/[id]/tasks/route.js` - Task management endpoint
5. `/app/admin/page.js` - Admin dashboard page
6. `/components/AdminDashboard.js` - Main dashboard component
7. `/components/AdminUserCard.js` - User card component with task management

### Modified Files:
1. `/models/userModel.js` - Added `isAdmin` field to User schema
2. `/components/LoggedInMenu.js` - Added Admin Dashboard link for admin users

## Security Features

1. **Admin Verification**: All admin endpoints verify that the logged-in user is an admin
2. **Unauthorized Access Protection**: Returns 403 Forbidden if non-admin tries to access admin features
3. **Password Hashing**: Admin password is hashed using bcrypt
4. **Session Validation**: Uses existing session-based authentication

## Dashboard Features

### Statistics Panel
- **Total Users**: Count of all registered users
- **Total Tasks**: Sum of all tasks across users
- **Avg Tasks/User**: Average number of tasks per user

### User Management
For each user, you can:
- **View Information**: See user name, email, mobile, and creation date
- **Edit User**: Update name, email, and mobile number
- **Delete User**: Permanently remove user and all their tasks
- **View Tasks**: See all tasks created by the user
- **Edit Task**: Modify task text
- **Toggle Task Status**: Mark task as complete/incomplete
- **Delete Task**: Remove individual tasks

## Usage Example

```javascript
// Login as admin
const loginResponse = await fetch('/api/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    username: 'nasiruddinshiplu@gmail.com',
    password: 'Admin@1234'
  })
});

// Fetch users and tasks
const usersResponse = await fetch('/api/admin/users');
const data = await usersResponse.json();
console.log(data.users);

// Delete a user
const deleteResponse = await fetch(`/api/admin/users/${userId}`, {
  method: 'DELETE'
});

// Update a user task
const updateResponse = await fetch(`/api/admin/users/${userId}/tasks`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    taskId: taskId,
    completed: true
  })
});
```

## Next Steps

1. Run the development server: `npm run dev`
2. Create the admin user using the API endpoint
3. Login with admin credentials
4. Access the admin dashboard
5. Start managing users and tasks

---

For any issues or questions, check the API responses for detailed error messages.
