# Employee Management System - MVC Architecture

## 📋 Project Overview

A complete Employee Management System built with **100% MVC (Model-View-Controller) Architecture** using Node.js, Express.js, and MySQL.

## 🏗️ Project Structure

```
MediaNV Assignment/
│
├── app.js                          # Main application entry point
├── package.json                    # Project dependencies
├── README.md                       # This file
│
├── config/
│   └── database.js                # Database configuration & connection pool
│
├── models/
│   └── employeeModel.js           # Database operations (CRUD logic)
│
├── controllers/
│   └── employeeController.js      # Business logic & request handlers
│
├── routes/
│   └── employeeRoutes.js          # API endpoint definitions
│
├── middleware/
│   └── errorHandler.js            # Centralized error handling
│
├── views/
│   └── employees.html             # HTML template (serves to frontend)
│
└── public/
    ├── index.html                 # (old, can be deleted)
    ├── css/
    │   └── style.css              # Styling
    └── js/
        └── app.js                 # Frontend JavaScript (API calls)
```

## 🎯 MVC Architecture Breakdown

### **MODEL** (Data Layer)
**File:** `models/employeeModel.js`

Handles all database operations:
- `getAllEmployees()` - Fetch all employees
- `getEmployeeById(empno)` - Fetch single employee
- `createEmployee(data)` - Insert new employee
- `updateEmployee(empno, data)` - Update employee record
- `deleteEmployee(empno)` - Delete employee

**Features:**
- Static methods for clean syntax
- Error handling and validation
- Connection pooling for efficiency

---

### **VIEW** (Presentation Layer)
**Files:** `views/employees.html`, `public/css/style.css`, `public/js/app.js`

Handles all user interface:
- HTML structure in `views/employees.html`
- Responsive CSS styling in `public/css/style.css`
- Frontend logic and API communication in `public/js/app.js`

**Features:**
- Modern, responsive design
- Form validation on client-side
- Real-time table updates
- Success/error notifications

---

### **CONTROLLER** (Business Logic Layer)
**File:** `controllers/employeeController.js`

Handles request processing and response:
- `getAllEmployees(req, res, next)` - Get all employees
- `getEmployeeById(req, res, next)` - Get single employee
- `createEmployee(req, res, next)` - Create new employee
- `updateEmployee(req, res, next)` - Update employee
- `deleteEmployee(req, res, next)` - Delete employee

**Features:**
- Input validation
- Error handling via middleware
- Standardized JSON responses
- Business logic encapsulation

---

### **ROUTES** (API Endpoints)
**File:** `routes/employeeRoutes.js`

Maps HTTP requests to controller methods:

| Method | Endpoint | Handler |
|--------|----------|---------|
| GET | `/api/employees` | getAllEmployees |
| GET | `/api/employees/:empno` | getEmployeeById |
| POST | `/api/employees` | createEmployee |
| PUT | `/api/employees/:empno` | updateEmployee |
| DELETE | `/api/employees/:empno` | deleteEmployee |

---

### **CONFIG** (Configuration)
**File:** `config/database.js`

Database connection setup:
- MySQL connection pool configuration
- Database and table initialization
- Error handling for database operations

---

### **MIDDLEWARE** (Supporting Layer)
**File:** `middleware/errorHandler.js`

Centralized error handling:
- Catches all errors from controllers
- Standardized error response format
- Development vs production error details

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v12 or higher)
- MySQL Server running locally
- npm (Node Package Manager)

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Ensure MySQL is Running**
   ```bash
   # Make sure MySQL server is running
   # Default: localhost, user: root, password: (empty)
   ```

3. **Start the Server**
   ```bash
   npm start
   ```

4. **Open in Browser**
   ```
   http://localhost:3000
   ```

## 📡 API Endpoints

### Get All Employees
```
GET /api/employees

Response:
{
  "success": true,
  "message": "Employees fetched successfully",
  "data": [...],
  "count": 5
}
```

### Get Single Employee
```
GET /api/employees/1

Response:
{
  "success": true,
  "message": "Employee fetched successfully",
  "data": {
    "empno": 1,
    "ename": "John Doe",
    "salary": 50000,
    "designation": "Manager"
  }
}
```

### Create Employee
```
POST /api/employees
Content-Type: application/json

{
  "ename": "Jane Smith",
  "salary": 45000,
  "designation": "Developer"
}

Response:
{
  "success": true,
  "message": "Employee created successfully",
  "data": {
    "empno": 2,
    "ename": "Jane Smith",
    "salary": 45000,
    "designation": "Developer"
  }
}
```

### Update Employee
```
PUT /api/employees/1
Content-Type: application/json

{
  "ename": "John Doe",
  "salary": 55000,
  "designation": "Senior Manager"
}

Response:
{
  "success": true,
  "message": "Employee updated successfully",
  "data": { ... }
}
```

### Delete Employee
```
DELETE /api/employees/1

Response:
{
  "success": true,
  "message": "Employee deleted successfully",
  "data": { "empno": 1 }
}
```

## 💾 Database Schema

```sql
CREATE TABLE employee (
  empno INT PRIMARY KEY AUTO_INCREMENT,
  ename VARCHAR(100) NOT NULL,
  salary DECIMAL(10, 2) NOT NULL,
  designation VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
)
```

## 🔄 Request/Response Flow

```
User Request (Frontend)
        ↓
   Routes (employeeRoutes.js)
        ↓
   Controller (employeeController.js)
        ↓ (Input Validation)
   Model (employeeModel.js)
        ↓ (Database Query)
   Database (MySQL)
        ↓ (Response)
   Controller (Processing)
        ↓
   Middleware (Error Handling if any)
        ↓
   JSON Response (To Frontend)
        ↓
   Frontend (UI Update)
```

## ✅ Features

- ✅ **Full CRUD Operations** - Create, Read, Update, Delete employees
- ✅ **MVC Architecture** - Clean separation of concerns
- ✅ **RESTful API** - Standard HTTP methods
- ✅ **Input Validation** - Both frontend and backend
- ✅ **Error Handling** - Centralized middleware
- ✅ **Responsive Design** - Mobile-friendly UI
- ✅ **Real-time Updates** - Instant table refresh
- ✅ **Connection Pooling** - Efficient database connections
- ✅ **CORS Enabled** - Cross-origin requests
- ✅ **Clean Code** - Well-commented and organized

## 🛠️ Environment Variables (Optional)

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=employee_db
```

## 📝 Code Quality

- **Comments** - Detailed JSDoc comments on all functions
- **Error Handling** - Try-catch blocks and centralized error middleware
- **Validation** - Input validation at controller level
- **Separation of Concerns** - Each layer has single responsibility
- **Reusability** - Helper functions and modular code

## 🐛 Troubleshooting

### Database Connection Failed
- Ensure MySQL is running
- Check host, user, and password in `config/database.js`
- Verify database user has appropriate permissions

### Port Already in Use
- Change PORT in environment variables
- Or kill process using the port

### CORS Errors
- CORS is already enabled in app.js
- Check frontend domain settings if needed

## 📄 License

ISC

## 👨‍💻 Author

MediaNV Assignment

---

**Happy Coding! 🚀**
