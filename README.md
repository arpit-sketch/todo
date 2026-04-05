# ✦ Taskr — Full-Stack Todo App

A clean, modern task management app with user authentication, priority-based organization, and a persistent backend. Built as a frontend + backend collaboration project.

---

## 📸 Features

- 🔐 **User Authentication** — Signup, login, and logout with JWT-based sessions
- ✅ **Todo Management** — Create, complete, and delete tasks
- 🎯 **Priority Levels** — Assign Low / Medium / High priority to each task
- 🔎 **Smart Filters** — View tasks by status (All, Today, Active, Completed) or priority
- ⚡ **Optimistic UI** — Instant feedback before server confirmation
- 💾 **Session Persistence** — Stays logged in across page refreshes
- 📱 **Responsive** — Works on desktop and mobile

---

## 🗂 Project Structure

```
taskr/
├── index.html          # Complete frontend (single file)
├── API_CONTRACT.md     # Backend API spec & DB schema
└── README.md           # You're here
```

> The frontend is a **zero-dependency single HTML file** — no build tools, no npm. Just open it in a browser or serve it statically.

---

## 🚀 Getting Started

### Frontend

No installation needed. Either:

**Option A — Open directly:**
```bash
open index.html
```

**Option B — Serve locally** (recommended, avoids CORS issues):
```bash
# Python
python3 -m http.server 8080

# Node
npx serve .
```

Then visit `http://localhost:8080`.

---

### Backend

The frontend is pre-wired to call `http://localhost:3000/api`. To change this, edit line ~70 in `index.html`:

```js
const API = {
  BASE: 'http://localhost:3000/api',  // ← update this
  ...
};
```

Implement the REST API described in [`API_CONTRACT.md`](./API_CONTRACT.md). Any language/framework works — Express, FastAPI, Django, Rails, etc.

---

## 🔌 API Overview

All endpoints live under `/api`. Protected routes require `Authorization: Bearer <token>`.

### Auth

| Method | Endpoint | Description | Auth required |
|--------|----------|-------------|---------------|
| `POST` | `/auth/signup` | Register new user, returns JWT + user | ❌ |
| `POST` | `/auth/login` | Login, returns JWT + user | ❌ |
| `POST` | `/auth/logout` | Invalidate session | ✅ |

### Todos

| Method | Endpoint | Description | Auth required |
|--------|----------|-------------|---------------|
| `GET` | `/todos` | Get all todos for current user | ✅ |
| `POST` | `/todos` | Create a new todo | ✅ |
| `PATCH` | `/todos/:id` | Update a todo (complete, edit, reprioritize) | ✅ |
| `DELETE` | `/todos/:id` | Delete a todo | ✅ |

See [`API_CONTRACT.md`](./API_CONTRACT.md) for full request/response shapes.

---

## 🗄 Database Schema

### `users`
| Column | Type | Notes |
|--------|------|-------|
| `id` | UUID / INT | Primary key |
| `name` | VARCHAR(100) | |
| `email` | VARCHAR(255) | Unique |
| `password` | VARCHAR(255) | Bcrypt hashed |
| `created_at` | TIMESTAMP | |

### `todos`
| Column | Type | Notes |
|--------|------|-------|
| `id` | UUID / INT | Primary key |
| `user_id` | FK → users.id | Owner |
| `title` | VARCHAR(200) | |
| `completed` | BOOLEAN | Default: `false` |
| `priority` | ENUM | `low` \| `medium` \| `high` |
| `created_at` | TIMESTAMP | |

---

## 🔒 Auth Flow

```
User fills signup/login form
        ↓
POST /auth/signup  or  POST /auth/login
        ↓
Server returns { token, user }
        ↓
Frontend stores token in localStorage
        ↓
All subsequent requests include:
  Authorization: Bearer <token>
        ↓
Server validates token on every protected route
        ↓
401 response → frontend auto-logs out
```

---

## 🛠 Backend Implementation Notes

- **Password hashing** — Use `bcrypt` (min cost factor 10) before storing passwords. Never store plaintext.
- **JWT** — Sign with a secret key, set a reasonable expiry (`7d` recommended). Return as `token` in auth responses.
- **User isolation** — Always filter todos by `user_id` from the decoded token, not from the request body.
- **CORS** — Enable `Access-Control-Allow-Origin` for the frontend's origin (or `*` in development).
- **Optimistic UI** — The frontend updates the UI immediately and reconciles on server response. Your API just needs to return the correct shaped object.
- **Error format** — Always return `{ "message": "..." }` on errors with the appropriate HTTP status code.

---

## 🧪 Testing the API (cURL examples)

```bash
# Signup
curl -X POST http://localhost:3000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane","email":"jane@example.com","password":"secret123"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"jane@example.com","password":"secret123"}'

# Get todos (replace TOKEN)
curl http://localhost:3000/api/todos \
  -H "Authorization: Bearer TOKEN"

# Create todo
curl -X POST http://localhost:3000/api/todos \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Ship the backend","priority":"high"}'

# Toggle complete (replace TODO_ID)
curl -X PATCH http://localhost:3000/api/todos/TODO_ID \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete todo
curl -X DELETE http://localhost:3000/api/todos/TODO_ID \
  -H "Authorization: Bearer TOKEN"
```

---

## 🧑‍💻 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Vanilla HTML / CSS / JavaScript |
| Fonts | Syne (headings) + DM Sans (body) via Google Fonts |
| Auth | JWT (Bearer token) |
| Backend | Your choice (Express / FastAPI / Django / etc.) |
| Database | Your choice (PostgreSQL / MySQL / MongoDB / etc.) |

---

## 📋 Backend Checklist

- [ ] Set up project & install dependencies
- [ ] Connect to database
- [ ] Create `users` table/model
- [ ] Create `todos` table/model
- [ ] `POST /auth/signup` — hash password, create user, return JWT
- [ ] `POST /auth/login` — verify credentials, return JWT
- [ ] `POST /auth/logout` — invalidate token (optional)
- [ ] JWT middleware for protected routes
- [ ] `GET /todos` — return user's todos
- [ ] `POST /todos` — create todo
- [ ] `PATCH /todos/:id` — update todo (with ownership check)
- [ ] `DELETE /todos/:id` — delete todo (with ownership check)
- [ ] Enable CORS
- [ ] Test all endpoints with cURL or Postman
- [ ] Point frontend `API.BASE` to your server URL

---

## 📄 License

MIT — free to use, modify, and distribute.
