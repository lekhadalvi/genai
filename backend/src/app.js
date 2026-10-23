const express = require("express");
const app = express();
const cors = require("cors");
const cookieParser = require("cookie-parser");
const helmet = require("helmet");
const hpp = require("hpp");
const mongoSanitize = require("express-mongo-sanitize");
const mongoose = require("mongoose");
require("dotenv").config();

const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");
const adminRouter = require("./routes/admin.routes");
const { globalLimiter } = require("./middleware/rateLimit.middleware");
const { notFound, errorHandler } = require("./middleware/error.middleware");

// Fail fast on missing critical secrets rather than booting an insecure server.
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
  throw new Error(
    "JWT_SECRET is missing or too weak (set a strong secret of >= 16 chars)."
  );
}

// We sit behind a proxy/load balancer in production; trust it so req.ip and the
// secure-cookie / rate-limit logic see the real client IP. Use a numbered hop
// rather than `true` to avoid IP spoofing of X-Forwarded-For.
app.set("trust proxy", Number(process.env.TRUST_PROXY_HOPS) || 1);

// Disable the framework fingerprint header.
app.disable("x-powered-by");

// Secure HTTP headers (CSP, HSTS, no-sniff, frameguard, etc.).
app.use(helmet());

const allowedOrigins = (process.env.ORIGINS || "")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""))
  .filter(Boolean);
app.use(
  cors({
    origin: function (origin, callback) {
      // allow tools like Postman or server-to-server
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  })
);

// Body parsers with explicit size limits to cap memory use per request.
app.use(express.json({ limit: "100kb" }));
app.use(express.urlencoded({ extended: true, limit: "100kb" }));
app.use(cookieParser());

// Strip any keys containing `$` or `.` from req.body/query/params to neutralize
// NoSQL operator injection (defense-in-depth alongside zod validation).
app.use(mongoSanitize());

// Protect against HTTP Parameter Pollution (duplicate query params).
app.use(hpp());

// Coarse global rate limit across all routes.
app.use(globalLimiter);

// Database connection guard: prevents 10-second request hangs and 500 errors when DB is disconnected
const dbGuard = (req, res, next) => {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message:
        "Database is unavailable. Please verify that your MongoDB cluster is running and unpaused in MongoDB Atlas, and that MONGO_URI in Render is up to date.",
    });
  }
  next();
};

// Route to query and return database info & data directly
const getDbInfo = async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        status: "disconnected",
        message: "Database is not connected",
        readyState: mongoose.connection.readyState,
      });
    }

    const User = require("./models/user.model");
    const Interview = require("./models/interview.models");

    const [userCount, reportCount, recentReports] = await Promise.all([
      User.countDocuments().catch(() => 0),
      Interview.countDocuments().catch(() => 0),
      Interview.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("-resume -selfDescription")
        .populate("user", "username email")
        .catch(() => []),
    ]);

    return res.status(200).json({
      success: true,
      status: "connected",
      message: "Database is connected and responding",
      database: {
        name: mongoose.connection.name,
        host: mongoose.connection.host,
        readyState: mongoose.connection.readyState,
      },
      counts: {
        totalUsers: userCount,
        totalReports: reportCount,
      },
      recentReports,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      status: "error",
      message: error.message || "Failed to query database",
    });
  }
};

// Direct DB routes
app.get("/api/db", getDbInfo);
app.get("/auth/api/db", getDbInfo);

// Protected API routes
app.use("/auth/api", dbGuard, authRouter);
app.use("/auth/api/interview", dbGuard, interviewRouter);
app.use("/auth/api/admin", dbGuard, adminRouter);

// ✅ Health check routes
app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK" });
});

app.get("/health/db", async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ status: "unavailable", database: "disconnected" });
    }

    await mongoose.connection.db.command({ ping: 1 });
    return res.status(200).json({ status: "OK", database: "connected" });
  } catch (error) {
    return res.status(503).json({ status: "unavailable", database: "disconnected" });
  }
});

// 404 + centralized error handling (must be registered last).
app.use(notFound);
app.use(errorHandler);

module.exports = app;
