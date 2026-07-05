# Employee Task Management System

A production-quality employee task management application built with React, Node.js, Express, and MySQL.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Redux Toolkit, Material UI 5, React Router 6, Axios, React Hook Form, Yup |
| Backend | Node.js, Express, MySQL2 |
| Auth | JWT (access + refresh tokens), bcrypt, HTTP-only cookies |
| Storage | ImageKit.io (no local file storage) |
| Security | Helmet, CORS, Rate Limiting, Input Validation, SQL Injection Prevention |

## Features

- **Authentication**: Register, Login, Logout, Remember Me, JWT with refresh token rotation
- **Role-Based Access**: Admin and Employee roles with protected routes
- **Employee Management**: CRUD, search, sort, pagination (admin only)
- **Task Management**: CRUD, file uploads, priority/status tracking, business rules
- **Dashboard**: Stats cards, pie/bar charts, recent tasks, upcoming deadlines
- **Notifications**: Bell icon, drawer, auto-refresh, cron-based due-tomorrow alerts
- **Reports**: Completed, Pending, Employee-wise reports with CSV/Excel export
- **Security**: Helmet, CORS, rate limiting, input sanitization, parameterized queries

## Project Structure

```
employee-task-management/
├── client/                    # React frontend
│   └── src/
│       ├── api/               # Axios instance + interceptors
│       ├── components/        # Reusable UI components
│       ├── features/          # Feature-based modules
│       ├── hooks/             # Custom hooks
│       ├── layouts/           # Admin, Employee, Auth layouts
│       ├── pages/             # Page components
│       ├── redux/             # Redux store + slices
│       ├── routes/            # Route configuration
│       ├── services/          # API service layer
│       ├── theme/             # MUI theme customization
│       └── utils/             # Helpers and formatters
├── server/                    # Express backend
│   └── src/
│       ├── config/            # Environment, DB, ImageKit config
│       ├── database/          # Connection pool
│       ├── middlewares/        # Auth, validation, error handling
│       ├── modules/           # Feature modules (controller/service/repository/route)
│       ├── cron/              # Scheduled tasks
│       ├── imagekit/          # File upload helper
│       └── utils/             # ApiResponse, ApiError, catchAsync
├── schema.sql                 # Database schema
└── architecture.md            # Architecture documentation
```

## Getting Started

### Prerequisites

- Node.js 18+
- MySQL 8+
- ImageKit account

### Installation

1. Clone the repository:
   ```
   git clone <repo-url>
   cd employee-task-management
   ```

2. Install all dependencies:
   ```
   npm run install:all
   ```

3. Set up the database:
   ```
   mysql -u root -p < schema.sql
   ```

4. Configure environment variables:

   **server/.env:**
   ```
   NODE_ENV=development
   PORT=5000
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASSWORD=yourpassword
   DB_NAME=employee_task_management
   JWT_ACCESS_SECRET=your-access-secret-min-32-chars
   JWT_REFRESH_SECRET=your-refresh-secret-min-32-chars
   JWT_ACCESS_EXPIRES=15m
   JWT_REFRESH_EXPIRES=1d
   JWT_REFRESH_EXPIRES_REMEMBER=30d
   JWT_ACCESS_EXPIRES_REMEMBER=30m
   IMAGEKIT_PUBLIC_KEY=your-public-key
   IMAGEKIT_PRIVATE_KEY=your-private-key
   IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your-endpoint
   CLIENT_URL=http://localhost:5173
   ```

   **client/.env:**
   ```
   VITE_API_URL=http://localhost:5000/api
   VITE_IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your-endpoint
   VITE_IMAGEKIT_PUBLIC_KEY=your-public-key
   ```

5. Start development:
   ```
   npm run dev
   ```

   This starts both server (port 5000) and client (port 5173) concurrently.

### Default Admin Account

Run this SQL after seeding (update password hash with bcrypt):
```sql
INSERT INTO users (full_name, email, password, role) VALUES
('Admin User', 'admin@example.com', '<bcrypt-hashed-password>', 'admin');
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/logout` - Logout (revoke refresh token)
- `POST /api/auth/logout-all` - Logout all sessions
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/me` - Get current user

### Employees (Admin only)
- `GET /api/employees` - List employees (paginated, searchable, sortable)
- `POST /api/employees` - Add employee
- `GET /api/employees/:id` - Get employee details
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Tasks
- `GET /api/tasks` - List tasks (admin: all, employee: assigned)
- `POST /api/tasks` - Create task (admin only)
- `GET /api/tasks/:id` - Get task details
- `PUT /api/tasks/:id` - Update task
- `PUT /api/tasks/:id/status` - Update status
- `DELETE /api/tasks/:id` - Delete task (admin only)
- `POST /api/tasks/:id/attachment` - Upload attachment

### Dashboard
- `GET /api/dashboard/admin` - Admin dashboard stats
- `GET /api/dashboard/employee` - Employee dashboard stats

### Reports (Admin only)
- `GET /api/reports/completed` - Completed tasks
- `GET /api/reports/pending` - Pending tasks
- `GET /api/reports/employee-wise` - Employee-wise report
- `GET /api/reports/export/csv?type=completed|pending|employee-wise` - Export CSV
- `GET /api/reports/export/excel?type=completed|pending|employee-wise` - Export Excel

### Notifications
- `GET /api/notifications` - List notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read

## Security

- Helmet for HTTP headers
- CORS with specific origin
- Rate limiting on auth routes (10 req/15min)
- Rate limiting on API routes (100 req/15min)
- Input validation with express-validator
- SQL injection prevention with parameterized queries
- Passwords hashed with bcrypt (12 rounds)
- JWT access tokens (15-30 min expiry)
- Refresh tokens with rotation (stored in DB)
- HTTP-only cookies for refresh tokens
- File upload validation (type, size)
- No stack traces in production
- Centralized error handling

## Architecture

See [architecture.md](./architecture.md) for detailed architecture diagrams and data flow documentation.
