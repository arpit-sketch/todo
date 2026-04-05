# ✦ Taskr — Full-Stack Todo App

A modern, responsive todo application with user authentication, priority-based task management, and a beautiful dark theme. Built with Node.js, Express, MongoDB, and vanilla JavaScript.

---

## 📸 Features

- 🔐 **User Authentication** — Secure signup, login, and logout with JWT tokens
- ✅ **Todo Management** — Create, complete, edit, and delete tasks
- 🎯 **Priority Levels** — Organize tasks with Low, Medium, and High priority
- 🔎 **Smart Filtering** — Filter by All, Today, Active, Completed, or Priority
- ⚡ **Real-time UI** — Instant feedback with optimistic updates
- 💾 **Data Persistence** — All data stored in MongoDB
- 📱 **Responsive Design** — Works perfectly on desktop and mobile
- 🎨 **Dark Theme** — Beautiful UI with smooth animations

---

## 🗂 Project Structure

```
<<<<<<< HEAD
todo-app/
├── public/
│   ├── index.html          # Landing page
│   ├── login.html          # Login page
│   ├── signup.html         # Signup page
│   └── app.html            # Main todo application
├── src/
│   ├── app.js              # Express application setup
│   ├── index.js            # Server entry point
│   ├── constants.js        # App constants
│   ├── db/
│   │   └── database.js     # MongoDB connection
│   ├── models/
│   │   ├── user.models.js  # User schema
│   │   └── todo.models.js  # Todo schema
│   ├── controllers/
│   │   ├── auth.controller.js  # Authentication logic
│   │   └── todo.controller.js  # Todo CRUD operations
│   ├── middlewares/
│   │   └── auth.middleware.js  # JWT authentication middleware
│   └── routes/
│       ├── auth.routes.js   # Auth API endpoints
│       └── todo.routes.js   # Todo API endpoints
├── .env                    # Environment variables
├── package.json
├── API_CONTRACT.md         # API documentation
└── README.md               # This file
=======
taskr/
├── index.js            # APP entry point
├── src                 # Backend API & DB schema
└── README.md           # You're here
>>>>>>> c045ad68c7a61a54835b5976ae3503fb34caf064
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally on port 27017)

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd todo-app
   npm install
   ```

2. **Environment setup:**
   Create a `.env` file in the root directory:
   ```env
   PORT=8000
   MONGO_URI=mongodb://localhost:27017
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   SESSION_SECRET=your-session-secret-key-change-this-in-production
   CORS_ORIGIN=http://localhost:8000
   ```

3. **Start MongoDB:**
   Make sure MongoDB is running locally on port 27017.

4. **Start the application:**
   ```bash
   npm run dev
   ```

5. **Open the app:**
   Visit `http://localhost:8000` in your browser.

---

## 🛠 Tech Stack

| Component | Technology |
|-----------|------------|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB with Mongoose ODM |
| **Authentication** | JWT tokens with bcrypt hashing |
| **Styling** | Custom CSS with dark theme |
| **Fonts** | Syne + DM Sans (Google Fonts) |

---

## 🔌 API Endpoints

**Base URL:** `http://localhost:8000/api`

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/auth/signup` | User registration |
| `POST` | `/auth/login` | User login |
| `POST` | `/auth/logout` | User logout |

### Todos
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/todos` | Get all user todos |
| `POST` | `/todos` | Create new todo |
| `PATCH` | `/todos/:id` | Update todo (complete/edit) |
| `DELETE` | `/todos/:id` | Delete todo |

All todo endpoints require JWT authentication via `Authorization: Bearer <token>` header.

---

## 🛠 Development

### Available Scripts

- `npm run dev` - Start development server with auto-reload (nodemon)
- `npm test` - Run tests (currently not implemented)

### Project Architecture

- **Backend:** RESTful API with Express.js
- **Database:** MongoDB with Mongoose schemas
- **Authentication:** JWT tokens with bcrypt password hashing
- **Frontend:** Single-page application with vanilla JavaScript
- **Security:** CORS protection, input validation, secure password storage

### Security Features

- Password hashing with bcrypt
- JWT token authentication
- CORS protection
- Input validation and sanitization

---

## 🗄 Database Schema

### Users Collection
```javascript
{
  FullName: String (required),
  Email: String (required, unique),
  Password: String (required, min: 8 chars),
  createdAt: Date,
  updatedAt: Date
}
```

### Todos Collection
```javascript
{
  title: String (required),
  completed: Boolean (default: false),
  priority: String (enum: ['low', 'medium', 'high'], default: 'medium'),
  user: ObjectId (ref: 'User', required),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔒 Authentication Flow

```
User submits login/signup form
        ↓
Frontend sends POST to /api/auth/login or /api/auth/signup
        ↓
Server validates credentials, creates JWT token
        ↓
Server returns { token, user } object
        ↓
Frontend stores token in localStorage
        ↓
All API requests include Authorization: Bearer <token>
        ↓
Server validates token on protected routes
        ↓
Invalid token → 401 response → auto-logout
```

---

## 🧪 Testing the API

```bash
# Signup
curl -X POST http://localhost:8000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get todos (replace TOKEN with actual JWT)
curl http://localhost:8000/api/todos \
  -H "Authorization: Bearer TOKEN"

# Create todo
curl -X POST http://localhost:8000/api/todos \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Complete project","priority":"high"}'

# Toggle complete (replace TODO_ID)
curl -X PATCH http://localhost:8000/api/todos/TODO_ID \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete todo
curl -X DELETE http://localhost:8000/api/todos/TODO_ID \
  -H "Authorization: Bearer TOKEN"
```

---

## 📄 License

MIT — free to use, modify, and distribute.
