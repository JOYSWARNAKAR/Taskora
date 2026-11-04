const express = require("express");
const connectDB = require("./config/database");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
require("dotenv").config();
const { clerkMiddleware } = require("@clerk/express");

// Import routes
const taskRoutes = require("./routes/tasks");

// Import middleware
const errorHandler = require("./middleware/errorHandler");
const { authenticate } = require("./middleware/auth");

const app = express();
const PORT = process.env.PORT || 5000;

// Clerk environment variables
const clerkPublishableKey =
  process.env.CLERK_PUBLISHABLE_KEY?.trim();

const clerkSecretKeyLoaded =
  Boolean(process.env.CLERK_SECRET_KEY?.trim());

// Log only key status, never print actual keys
console.log("Clerk environment check:", {
  publishableKeyLoaded: Boolean(clerkPublishableKey),
  secretKeyLoaded: clerkSecretKeyLoaded,
});

// Frontend URL configuration
const frontendOrigins = (
  process.env.FRONTEND_URL || "https://taskora.joyswarnakar.co.in"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// Security middleware
app.use(helmet());
app.use(
  cors({
    origin: [...frontendOrigins, /^http:\/\/localhost:\d+$/],
    credentials: true,
  })
);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Clerk authentication and task routes
app.use(
  "/api/tasks",
  clerkMiddleware({
    publishableKey: clerkPublishableKey,
  }),
  authenticate,
  taskRoutes
);

// Routes
// app.use("/api/tasks", clerkMiddleware(), authenticate, taskRoutes);

// Root route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Taskora API is running 🚀"
  });
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;