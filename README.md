# 🚀 Employee Management System API

<p align="center">
  A powerful and secure RESTful API for managing employees, attendance, and leave applications.
</p>

## 💻 About The Project

The **Employee Management System API** is a backend application designed to simplify employee management within an organization.

It provides secure authentication, role-based access control, employee records management, attendance tracking, and leave management.

Built with modern backend technologies, this project focuses on clean architecture, security, and efficient API development.

## ✨ Features

- 🔐 User Registration & Login
- 🔑 JWT-Based Authentication
- 🔒 Password Hashing with bcryptjs
- 👥 Role-Based Authorization (Admin & Employee)
- 📝 Employee Management (CRUD Operations)
- 📅 Attendance Tracking
- 🏖️ Leave Application Management
- ✅ Admin Leave Approval & Rejection
- 🗄️ MongoDB Database Integration
- ⚡ RESTful API Architecture

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Backend Runtime |
| Express.js | API Framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcryptjs | Password Security |
| Thunder Client | API Testing |

## 📁 Project Structure

```text
employee-management-system/
│
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
│
├── .env
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git HusnaAfridi/employee-management-system.git
```

**2. Navigate to project directory**

```bash
cd employee-management-system
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env` file:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/employee_management
JWT_SECRET=your_secure_random_secret
```

**5. Start the server**

```bash
npm start
```

Server will run at:

`http://localhost:3000`

## 🔗 API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register employee |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

### Employee Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |

### Attendance Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/attendance` | Mark attendance |
| GET | `/api/attendance` | View attendance |
| PATCH | `/api/attendance/:id/checkout` | Check out |

### Leave Management

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/leaves` | Apply for leave |
| GET | `/api/leaves` | View leave applications |
| PATCH | `/api/leaves/:id/status` | Approve or reject leave |

## 🔒 Security

- Passwords are hashed before storage.
- JWT tokens protect private routes.
- Role-based permissions restrict access.
- Environment variables keep configuration and secrets out of source control.

## 🧪 API Testing

API endpoints are tested using **Thunder Client**.

## 🎯 Project Goals

This project demonstrates practical backend development skills, including:

- REST API development
- Database modeling and relationships
- Authentication and authorization
- Middleware implementation
- CRUD operations
- Backend project architecture

## 👩‍💻 Author

**HusnaAfridi**

GitHub: [@HusnaAfridi](https://github.com/HusnaAfridi)

---

⭐ If you find this project interesting, feel free to explore the repository!