# User Management Application

A full-stack web application for managing users with CRUD operations. Built with React/Next.js frontend and FastAPI backend, using PostgreSQL database.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup Instructions](#setup-instructions)
- [Development](#development)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Troubleshooting](#troubleshooting)

## ✨ Features

### User Management
- **Create Users** - Add new users with username, full name, role, and status
- **Read Users** - View all users with pagination and detailed view
- **Update Users** - Edit user information including role and status
- **Delete Users** - Remove users with confirmation dialog

### Table Features
- **Pagination** - Navigate through user list with customizable page sizes
- **Search** - Real-time search across username and full name
- **Filtering** - Filter by user role and active status
- **Column Visibility** - Toggle column visibility in the table
- **Export** - Export user data in CSV, Excel, and PDF formats (UI ready)
- **Print** - Print-friendly view of the user table
- **Sorting** - Click column headers to sort data

### User Interface
- Responsive design with modern UI
- Modal dialogs for add/edit/view operations
- Form validation with error messages
- Toast notifications for user feedback
- Clean, professional styling with Tailwind-like approach
- Font Awesome icons integration

### User Roles
- **Admin** 
- **Editor** 
- **Coordinator**
- **Nurse** 
- **User** 

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 18 with Next.js 14
- **Language**: TypeScript
- **API Client**: Axios

### Backend
- **Framework**: FastAPI 0.104.1
- **Database**: PostgreSQL 16
- **ORM**: SQLAlchemy 2.0

### DevOps
- **Containerization**: Docker & Docker Compose
- **Database Admin**: PgAdmin 4
- **Package Manager**: npm, pip

## 📁 Project Structure

```
user-management/
├── apps/
│   ├── web/                          # React/Next.js frontend
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── layout.tsx
│   │   │   │   └── page.tsx          # Main page
│   │   │   ├── components/           # Reusable React components
│   │   │   │   ├── TopNav.tsx
│   │   │   │   ├── UserTable.tsx
│   │   │   │   ├── UserModal.tsx
│   │   │   │   ├── ViewUserModal.tsx
│   │   │   │   ├── DeleteConfirmModal.tsx
│   │   │   │   ├── Toolbar.tsx
│   │   │   │   ├── Pagination.tsx
│   │   │   │   └── index.ts
│   │   │   ├── lib/
│   │   │   │   └── api.ts            # API client
│   │   │   ├── styles/
│   │   │   │   └── globals.css       # Global styles
│   │   │   └── types/
│   │   │       └── index.ts          # TypeScript types
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   ├── next.config.js
│   │   └── .eslintrc.json
│   │
│   └── api/                          # FastAPI backend
│       ├── src/
│       │   ├── main.py               # FastAPI app entry
│       │   ├── config.py             # Configuration
│       │   ├── database.py           # Database setup
│       │   ├── models.py             # SQLAlchemy models
│       │   ├── schemas.py            # Pydantic schemas
│       │   ├── routes.py             # API routes
│       │   └── __init__.py
│       ├── pyproject.toml
│       └── .env.example
│
├── docker-compose.yml                # Docker Compose configuration
├── package.json                      # Root npm workspace config
├── .gitignore
├── .env.example
└── README.md
```

## 📋 Prerequisites

### System Requirements
- **Node.js**: v18 or higher (for frontend)
- **Python**: 3.9 or higher (for backend)
- **PostgreSQL**: 13 or higher
- **Docker & Docker Compose**: (optional, for containerized setup)
- **Git**: For version control



## 🚀 Setup Instructions

1. **Clone the repository**
   ```bash
   cd /path/to/user-management
   ```

2. **Create environment file**
   ```bash
   cp .env.example .env
   ```

3. **Start PostgreSQL with Docker**
   ```bash
   docker-compose up -d
   ```

4. **Install frontend dependencies**
   ```bash
   npm install -w apps/web
   ```

5. **Install backend dependencies**
   ```bash
   cd apps/api
   python3.9 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -e .
   cd ../..
   ```

6. **Run the development servers**

   Terminal 1 - Frontend:
   ```bash
   npm run dev -w apps/web
   # Runs on http://localhost:3000
   ```

   Terminal 2 - Backend:
   ```bash
   cd apps/api
   source venv/bin/activate
   python -m uvicorn src.main:app --reload --host 0.0.0.0 --port 8000
   # Runs on http://localhost:8000
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - API: http://localhost:8000
   - API Docs: http://localhost:8000/docs
   - PgAdmin: http://localhost:5050 (admin@example.com / admin)



## 📚 API Documentation

### Endpoints

All endpoints are prefixed with `/api`

#### Users

- **GET** `/users` - List all users with pagination
  - Query params: `page`, `page_size`, `search`, `role`, `is_active`
  - Returns: Paginated list of users

- **GET** `/users/{user_id}` - Get a specific user
  - Returns: User details

- **POST** `/users` - Create a new user
  - Body: UserCreate schema
  - Returns: Created user

- **PUT** `/users/{user_id}` - Update a user
  - Body: UserUpdate schema
  - Returns: Updated user

- **DELETE** `/users/{user_id}` - Delete a user
  - Returns: 204 No Content

### Example Requests

```bash
# Create a user
curl -X POST http://localhost:8000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "full_name": "John Doe",
    "role": "admin",
    "is_active": true
  }'

# List users
curl http://localhost:8000/api/users?page=1&page_size=10

# Filter by role
curl "http://localhost:8000/api/users?role=admin"

# Search users
curl "http://localhost:8000/api/users?search=john"

# Get specific user
curl http://localhost:8000/api/users/1

# Update user
curl -X PUT http://localhost:8000/api/users/1 \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Jane Doe",
    "role": "editor"
  }'

# Delete user
curl -X DELETE http://localhost:8000/api/users/1
```

### Interactive API Documentation

Visit `http://localhost:8000/docs` for Swagger UI documentation.

## 🗄️ Database Schema

### Users Table

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(200) NOT NULL,
    role VARCHAR(50) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_role ON users(role);
CREATE INDEX idx_users_is_active ON users(is_active);
```

### User Roles

- `admin` 
- `editor` 
- `coordinator` 
- `nurse` 
- `user` 

## 🐛 Troubleshooting

### Frontend Issues

1. **API connection errors**
   - Ensure backend is running on port 8000
   - Check `NEXT_PUBLIC_API_URL` in `.env.local`
   - Check browser console for CORS errors

2. **Module not found**
   ```bash
   rm -rf apps/web/node_modules
   npm install -w apps/web
   ```

3. **Port already in use**
   ```bash
   # Change port
   npm run dev -w apps/web -- -p 3001
   ```

### Backend Issues

1. **Database connection errors**
   - Ensure PostgreSQL is running
   - Check `DATABASE_URL` in `.env`
   - Verify database exists: `psql -l`

2. **Port already in use**
   ```bash
   # Change port
   python -m uvicorn src.main:app --port 8001
   ```

3. **Missing dependencies**
   ```bash
   cd apps/api
   pip install -e .
   ```

4. **Database not created**
   ```bash
   psql
   CREATE DATABASE user_management;
   \q
   ```

### Docker Issues

1. **Containers not starting**
   ```bash
   docker-compose logs
   ```

2. **Port conflicts**
   - Modify ports in `docker-compose.yml`
   - Restart containers: `docker-compose restart`

3. **Database connection**
   ```bash
   # Check PostgreSQL is healthy
   docker-compose ps
   ```

## 📝 Notes

- The frontend uses TypeScript for type safety
- The backend uses Pydantic for data validation
- Database migrations can be managed with Alembic (future enhancement)
- CORS is configured for local development
- Environment variables are loaded from `.env` file.