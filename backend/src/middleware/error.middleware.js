const multer = require("multer");

// 404 handler for unmatched routes.
const notFound = (req, res) => {
  res.status(404).json({ message: "Resource not found" });
};

// Central error handler. Normalizes known error types and, crucially, never
// leaks stack traces or internal error messages to the client in production.
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // Multer (file upload) errors -> 400 with a safe message.
  if (err instanceof multer.MulterError) {
    const message =
      err.code === "LIMIT_FILE_SIZE"
        ? "File too large. Maximum size is 5MB."
        : "File upload error.";
    return res.status(400).json({ message });
  }

  // CORS rejection raised in app.js.
  if (err && err.message === "Not allowed by CORS") {
    return res.status(403).json({ message: "Origin not allowed" });
  }

  // Our own fileFilter rejection.
  if (err && /resumes are supported/i.test(err.message || "")) {
    return res.status(400).json({ message: err.message });
  }

  // Malformed JSON body from express.json().
  if (err && err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON payload" });
  }

  // Payload too large from express.json()/urlencoded limits.
  if (err && err.type === "entity.too.large") {
    return res.status(413).json({ message: "Payload too large" });
  }

  console.error("Unhandled error:", err);
  return res.status(err.status || 500).json({
    message: "Internal server error",
  });
};

module.exports = { notFound, errorHandler };
