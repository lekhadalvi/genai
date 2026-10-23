const jwt = require("jsonwebtoken");

const adminMiddleware = async (req, res, next) => {
  try {
    // Check cookie first, then Authorization header
    let token = req.cookies.admin_token;
    if (!token && req.headers.authorization) {
      const parts = req.headers.authorization.split(" ");
      if (parts.length === 2 && parts[0] === "Bearer") {
        token = parts[1];
      }
    }

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: Admin session required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Forbidden: Admin privileges required" });
    }

    req.admin = decoded;
    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.NotBeforeError) {
      return res.status(401).json({ message: "Unauthorized: Invalid or expired admin token" });
    }
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = adminMiddleware;
