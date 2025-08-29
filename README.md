# Task Management API

A secure and scalable task management API built with Node.js, Express, and Supabase. Features user authentication, full CRUD operations, filtering, pagination, and bulk operations.

## Features

### Core Features
- ✅ User registration and login with JWT authentication
- ✅ Complete task CRUD operations (Create, Read, Update, Delete)
- ✅ User-specific data isolation with row-level security
- ✅ Input validation and comprehensive error handling
- ✅ RESTful API design with proper HTTP status codes

### Bonus Features
- 🔍 **Task Filtering**: Filter tasks by status and search by title/description
- 📄 **Pagination**: Efficient pagination for large task lists
- 🔄 **Bulk Operations**: Update multiple tasks simultaneously
- 🛡️ **Security**: Helmet.js, CORS, and Supabase RLS
- 📊 **Monitoring**: Health check endpoint and structured error responses

## API Endpoints

### Authentication
```
POST /api/auth/register    - Register a new user
POST /api/auth/login       - Login user
POST /api/auth/refresh     - Refresh access token
```

### Tasks
```
GET    /api/tasks          - List all tasks (with filtering/pagination)
POST   /api/tasks          - Create a new task
GET    /api/tasks/:id      - Get a single task
PUT    /api/tasks/:id      - Update a task
DELETE /api/tasks/:id      - Delete a task
PUT    /api/tasks/bulk     - Bulk update multiple tasks
```

### System
```
GET /                      - API information
GET /api/health           - Health check
```

## Quick Start

### 1. Environment Setup

Copy the environment template:
```bash
cp .env.example .env
```

### 2. Supabase Setup

1. **Connect to Supabase**: Click the "Connect to Supabase" button in the top right
2. **Database Schema**: The migration file will automatically create the required tables
3. **Environment Variables**: Will be automatically configured

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Server

```bash
npm run dev
```

The API will be running at `http://localhost:3000`

## API Usage Examples

### Register a User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com", "password": "password123"}'
```

### Create a Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{"title": "Learn Node.js", "description": "Study Express and API development", "status": "pending"}'
```

### Get Tasks with Filtering
```bash
curl "http://localhost:3000/api/tasks?status=pending&page=1&limit=5&search=learn" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### Bulk Update Tasks
```bash
curl -X PUT http://localhost:3000/api/tasks/bulk \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -d '{"taskIds": ["uuid1", "uuid2"], "updates": {"status": "completed"}}'
```

## Database Schema

### Tasks Table
```sql
tasks (
  id uuid PRIMARY KEY,
  title text NOT NULL,
  description text,
  status task_status DEFAULT 'pending',
  user_id uuid REFERENCES auth.users(id),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
)
```

### Task Status Enum
- `pending` - Task is created but not started
- `in_progress` - Task is currently being worked on
- `completed` - Task is finished

## Query Parameters

### GET /api/tasks
- `page` (number): Page number for pagination (default: 1)
- `limit` (number): Items per page (default: 10)
- `status` (string): Filter by task status (pending, in_progress, completed)
- `search` (string): Search in title and description
- `sortBy` (string): Sort field (default: created_at)
- `sortOrder` (string): Sort direction - asc or desc (default: desc)

## Response Format

All API responses follow this structure:

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "message": "Error description"
  }
}
```

## Security Features

- 🔒 **Authentication**: JWT tokens via Supabase Auth
- 🛡️ **Authorization**: Row-level security ensures users only access their data
- ✅ **Input Validation**: Joi schema validation for all inputs
- 🔐 **Security Headers**: Helmet.js for security headers
- 🌐 **CORS**: Configurable CORS settings

## Error Handling

The API includes comprehensive error handling:
- Input validation errors (400)
- Authentication errors (401)
- Authorization errors (403)
- Not found errors (404)
- Conflict errors (409)
- Server errors (500)

## Development

### Project Structure
```
src/
├── config/          # Configuration files
├── controllers/     # Route handlers
├── middleware/      # Express middleware
├── routes/          # API routes
├── utils/           # Utility functions
├── validation/      # Input validation schemas
├── app.js          # Express app setup
└── server.js       # Server entry point

supabase/
└── migrations/     # Database migrations
```

### Adding New Features

1. Create database migrations in `supabase/migrations/`
2. Add validation schemas in `src/validation/schemas.js`
3. Implement controllers in `src/controllers/`
4. Define routes in `src/routes/`
5. Update documentation

## Production Deployment

### Environment Variables
Ensure all required environment variables are set:
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NODE_ENV=production`
- `PORT`

### Running in Production
```bash
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License - see LICENSE file for details