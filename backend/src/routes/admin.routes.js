const { Router } = require("express");
const adminMiddleware = require("../middleware/admin.middleware");
const {
  adminLogin,
  adminLogout,
  adminMe,
  getStats,
  getAllUsers,
  getAllReports,
  getSingleReport,
  regenerateReportResults,
  deleteReport,
  deleteUser,
  unlockUser,
} = require("../controller/admin.controller");

const adminRouter = Router();

// Authentication
adminRouter.post("/login", adminLogin);
adminRouter.post("/logout", adminMiddleware, adminLogout);
adminRouter.get("/me", adminMiddleware, adminMe);

// Dashboard Statistics
adminRouter.get("/stats", adminMiddleware, getStats);

// User Accounts Management
adminRouter.get("/users", adminMiddleware, getAllUsers);
adminRouter.patch("/users/:id/unlock", adminMiddleware, unlockUser);
adminRouter.delete("/users/:id", adminMiddleware, deleteUser);

// Interview Reports & PDFs / Regeneration
adminRouter.get("/reports", adminMiddleware, getAllReports);
adminRouter.get("/reports/:id", adminMiddleware, getSingleReport);
adminRouter.post("/reports/:id/regenerate", adminMiddleware, regenerateReportResults);
adminRouter.delete("/reports/:id", adminMiddleware, deleteReport);

module.exports = adminRouter;
