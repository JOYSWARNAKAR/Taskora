# Taskora

A comprehensive task management application built with the MERN stack. Organize, track, and manage your tasks efficiently with user authentication, priority levels, and status tracking.

---

## 🌟 Features

- **User Authentication**: Clerk-managed email/password, email verification, Google sign-in, and password recovery
- **Task Management**: Create, read, update, and delete tasks
- **Task Status Tracking**: Mark tasks as pending, in progress, or completed
- **Priority Levels**: Assign low, medium, or high priority to tasks
- **User-Specific Tasks**: Each user sees only their own tasks
- **Input Validation**: Client and server-side validation for data integrity
- **Error Handling**: Comprehensive error handling and user-friendly messages
- **Rate Limiting**: Protected endpoints with rate limiting for security
- **Responsive Design**: Mobile-friendly frontend interface

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Clerk** - Hosted authentication, sessions, and profile management
- **Helmet** - Security headers
- **express-rate-limit** - Rate limiting middleware
- **express-validator** - Input validation

### Frontend
- **React 19** - UI library
- **Vite** - Next-generation frontend build tool
- **React Router** - Client-side routing
- **date-fns** - Date utility library
- **CSS** - Styling

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.19 or higher)
- **npm** or **yarn** package manager
- **MongoDB** (local installation or MongoDB Atlas cloud account)

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd fullstact-taskmanagementapp
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create a backend .env file from the example
cp .env.sample .env
```

### 3. Frontend Setup

```bash
cd ../frontend

# Install dependencies
npm install

# Create a frontend .env file from the example
cp .env.example .env
```

---

## 🔑 Environment Variables

### Backend (.env)

Create `backend/.env` with:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/task_management_db
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

**Configuration Details:**
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string (use MongoDB Atlas for cloud or local MongoDB)
- `NODE_ENV`: Environment mode (development or production)
- `FRONTEND_URL`: Allowed frontend origin (use your production domain in deployment)
- `CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`: Clerk API keys; keep the secret key on the server only

### Frontend (`frontend/.env`)

Set these Vite variables:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
VITE_API_URL=http://localhost:5000
VITE_TERMS_URL=https://taskora.joyswarnakar.co.in/terms
VITE_PRIVACY_URL=https://taskora.joyswarnakar.co.in/privacy
```

`VITE_API_URL` is the backend origin used by the Vite development proxy and production frontend (for example, `https://api.example.com`). Do not append `/api`; frontend endpoints already include that path, and the app strips a trailing `/api` if one is supplied accidentally. The publishable key is intended for browser use; never put the Clerk secret key in a `VITE_` variable.

### Clerk Dashboard

1. Create or select the Taskora Clerk application and copy its publishable and secret keys into the corresponding environment files.
2. In **User & authentication**, enable email/password sign-up and require email verification. Clerk's prebuilt forms provide email verification and password reset.
3. In **SSO connections**, enable Google and complete Google's OAuth consent screen and credentials. Google sign-in appears in the UI when the connection is enabled.
4. Add `http://localhost:5173` and `https://taskora.joyswarnakar.co.in` to the application's allowed origins/redirect settings. Set the production frontend and API origins for the production Clerk instance.
5. Configure `VITE_TERMS_URL` and `VITE_PRIVACY_URL` to the published Taskora legal pages before launch.

No webhook is required: the API verifies Clerk sessions and synchronizes a verified Clerk identity to the existing MongoDB user record on its first authenticated request. Existing task records stay attached to that record. Existing users should sign up/verify with the same email address to link their records; their existing bcrypt passwords are not imported, so they will set a password through Clerk or use Google.

---

## 🎯 Running the Application

### Development Mode

**Terminal 1 - Backend Server:**
```bash
cd backend
npm run dev
```

The backend server will start on `http://localhost:5000`

**Terminal 2 - Frontend Server:**
```bash
cd frontend
npm run dev
```

The frontend will be available on `http://localhost:5173` (default Vite port)

### Production Build

**Build Frontend:**
```bash
cd frontend
npm run build
```

**Start Backend (Production):**
```bash
cd backend
npm start
```

---

## 📁 Project Structure

```
fullstact-taskmanagementapp/
├── backend/
│   ├── controllers/
│   │   ├── authController.js      # Authentication logic
│   │   └── taskController.js      # Task CRUD operations
│   ├── middleware/
│   │   ├── auth.js                # Clerk session verification and user linking
│   │   ├── errorHandler.js        # Error handling middleware
│   │   └── validation.js          # Input validation middleware
│   ├── models/
│   │   ├── User.js                # User schema
│   │   └── Task.js                # Task schema
│   ├── routes/
│   │   ├── auth.js                # Legacy auth endpoints (not mounted)
│   │   ├── tasks.js               # Task management endpoints
│   │   └── users.js               # User endpoints
│   ├── utils/
│   │   └── helpers.js             # Utility functions
│   ├── scripts/
│   │   └── seed.js                # Database seeding script
│   ├── server.js                  # Express app configuration
│   ├── package.json               # Backend dependencies
│   └── .env                       # Local environment variables (not committed)
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/              # Login & Register components
│   │   │   ├── Common/            # Reusable components (Spinner, Error)
│   │   │   ├── Layout/            # Header, Footer, Layout
│   │   │   └── Tasks/             # Task-related components
│   │   ├── contexts/
│   │   │   └── useAuth.js         # Clerk session and user adapter
│   │   ├── services/
│   │   │   ├── api.jsx            # Clerk-authenticated API client
│   │   │   └── taskService.jsx    # Task API calls
│   │   ├── utils/
│   │   │   └── constants.jsx      # App constants
│   │   ├── App.jsx                # Main app component
│   │   ├── main.jsx               # Entry point
│   │   └── index.css              # Global styles
│   ├── public/                    # Static assets
│   ├── package.json               # Frontend dependencies
│   ├── vite.config.js             # Vite configuration
│   └── index.html                 # HTML template
│
└── README.md                      # Project documentation
```

---

## 🔌 API Endpoints

### Task Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get the authenticated user's tasks |
| GET | `/api/tasks/stats` | Get the authenticated user's task statistics |
| POST | `/api/tasks` | Create a task for the authenticated user |
| GET | `/api/tasks/:id` | Get an owned task |
| PUT | `/api/tasks/:id` | Update an owned task |
| PUT | `/api/tasks/:id/toggle` | Toggle an owned task's completion |
| DELETE | `/api/tasks/:id` | Delete an owned task |

All task endpoints require `Authorization: Bearer <Clerk session token>`. Ownership is resolved server-side; client-supplied user IDs are ignored.

---

## 💾 Database Seeding

To populate your database with sample data:

```bash
cd backend
npm run seed
```

This will run the seed script and create sample users and tasks.

---

## 🔒 Security Features

- **Clerk Authentication**: Clerk-signed sessions verified on the Express API
- **Task Ownership**: Every read, update, and delete is scoped to the server-resolved MongoDB user
- **Helmet**: Security headers to protect against common vulnerabilities
- **Rate Limiting**: Prevents brute force attacks
- **CORS**: Controlled cross-origin requests
- **Input Validation**: Server-side validation using express-validator

---

## 🧪 Testing

Run backend tests using:

```bash
cd backend
npm test
```

---

## 📱 Features in Detail

### Task Status
- **Pending**: Task is awaiting action
- **In Progress**: Task is currently being worked on
- **Completed**: Task has been finished

### Task Priority
- **Low**: Non-urgent tasks
- **Medium**: Standard priority tasks
- **High**: Urgent, high-priority tasks

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running locally or check your MongoDB Atlas connection string
- Verify the `MONGODB_URI` in your `.env` file

### CORS Errors
- Check the frontend's `API_BASE_URL` in `src/utils/constants.jsx`
- Ensure the backend CORS configuration allows the frontend URL

### Port Already in Use
- Change the `PORT` in backend `.env` file
- For frontend, Vite will automatically use the next available port

---

## 👨‍💻 Author

**Joy Swarnkar**

---

**Happy Task Managing! 🎉**
