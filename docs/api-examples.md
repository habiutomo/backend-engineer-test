# API Usage Examples

This document provides comprehensive examples of how to use the Task Management API.

## Authentication Flow

### 1. Register a New User

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepassword123"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "email": "john@example.com",
      "created_at": "2024-01-01T00:00:00Z"
    }
  },
  "message": "User registered successfully"
}
```

### 2. Login User

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepassword123"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "email": "john@example.com"
    },
    "session": {
      "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "expires_at": 1735689600
    }
  },
  "message": "Login successful"
}
```

## Task Management

### 1. Create a Task

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "title": "Learn Node.js",
    "description": "Study Express framework and API development",
    "status": "pending"
  }'
```

### 2. Get All Tasks

```bash
curl "http://localhost:3000/api/tasks" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 3. Get Tasks with Filtering and Pagination

```bash
curl "http://localhost:3000/api/tasks?status=pending&page=1&limit=5&search=node&sortBy=created_at&sortOrder=desc" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 4. Get a Single Task

```bash
curl "http://localhost:3000/api/tasks/123e4567-e89b-12d3-a456-426614174000" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 5. Update a Task

```bash
curl -X PUT http://localhost:3000/api/tasks/123e4567-e89b-12d3-a456-426614174000 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "status": "in_progress",
    "description": "Updated description"
  }'
```

### 6. Delete a Task

```bash
curl -X DELETE http://localhost:3000/api/tasks/123e4567-e89b-12d3-a456-426614174000 \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 7. Bulk Update Tasks

```bash
curl -X PUT http://localhost:3000/api/tasks/bulk \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{
    "taskIds": [
      "123e4567-e89b-12d3-a456-426614174000",
      "987fcdeb-51d2-43a1-b789-123456789abc"
    ],
    "updates": {
      "status": "completed"
    }
  }'
```

## JavaScript/Frontend Integration

### Using Fetch API

```javascript
const API_BASE_URL = 'http://localhost:3000/api';

class TaskAPI {
  constructor(accessToken) {
    this.accessToken = accessToken;
    this.headers = {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken}`
    };
  }

  // Authentication
  static async register(email, password) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return response.json();
  }

  static async login(email, password) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return response.json();
  }

  // Tasks
  async createTask(title, description, status = 'pending') {
    const response = await fetch(`${API_BASE_URL}/tasks`, {
      method: 'POST',
      headers: this.headers,
      body: JSON.stringify({ title, description, status })
    });
    return response.json();
  }

  async getTasks(options = {}) {
    const params = new URLSearchParams();
    Object.entries(options).forEach(([key, value]) => {
      if (value !== undefined) params.append(key, value);
    });

    const response = await fetch(`${API_BASE_URL}/tasks?${params}`, {
      headers: this.headers
    });
    return response.json();
  }

  async getTask(id) {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      headers: this.headers
    });
    return response.json();
  }

  async updateTask(id, updates) {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: this.headers,
      body: JSON.stringify(updates)
    });
    return response.json();
  }

  async deleteTask(id) {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: this.headers
    });
    return response.json();
  }

  async bulkUpdateTasks(taskIds, updates) {
    const response = await fetch(`${API_BASE_URL}/tasks/bulk`, {
      method: 'PUT',
      headers: this.headers,
      body: JSON.stringify({ taskIds, updates })
    });
    return response.json();
  }
}

// Usage Example
async function example() {
  // Login
  const loginResult = await TaskAPI.login('user@example.com', 'password123');
  const api = new TaskAPI(loginResult.data.session.access_token);

  // Create tasks
  await api.createTask('Buy groceries', 'Milk, bread, eggs');
  await api.createTask('Write report', 'Quarterly sales report');

  // Get filtered tasks
  const pendingTasks = await api.getTasks({ 
    status: 'pending', 
    page: 1, 
    limit: 10 
  });
  
  // Update task
  await api.updateTask(taskId, { status: 'completed' });
}
```

## Error Handling

### Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (invalid/missing token)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate resource)
- `500` - Internal Server Error

### Error Response Format

```json
{
  "success": false,
  "error": {
    "message": "Detailed error description"
  }
}
```

## Testing with Postman

### Setup Environment Variables
- `API_URL`: `http://localhost:3000/api`
- `ACCESS_TOKEN`: Set after login

### Collection Structure
1. **Auth Folder**
   - Register User
   - Login User
   - Refresh Token

2. **Tasks Folder**
   - Create Task
   - Get All Tasks
   - Get Single Task
   - Update Task
   - Delete Task
   - Bulk Update

3. **System Folder**
   - Health Check