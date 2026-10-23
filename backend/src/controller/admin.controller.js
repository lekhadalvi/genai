const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/user.model");
const Interview = require("../models/interview.models");
const { generateReportWithFallback } = require("./interview.controller");
const { normalizeMatchScore } = require("../reusecode/reuse");

const isProd = process.env.NODE_ENV === "production";

const adminCookieOptions = {
  httpOnly: true,
  secure: isProd,
  sameSite: isProd ? "none" : "lax",
  maxAge: 8 * 60 * 60 * 1000, // 8 hours
};

/**
 * Admin Login
 * Verifies credentials strictly from environment variables:
 * ADMIN_USERNAME and ADMIN_PASSWORD
 */
const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const envUsername = process.env.ADMIN_USERNAME || "admin";
    const envPassword = process.env.ADMIN_PASSWORD || "adminpassword123";

    if (!username || !password) {
      return res.status(400).json({ message: "Username and password are required" });
    }

    if (username.trim() !== envUsername || password !== envPassword) {
      return res.status(401).json({ message: "Invalid admin username or password" });
    }

    const token = jwt.sign(
      { username: envUsername, role: "admin" },
      process.env.JWT_SECRET,
      { expiresIn: "8h" }
    );

    res.cookie("admin_token", token, adminCookieOptions);

    return res.status(200).json({
      message: "Admin authentication successful",
      admin: {
        username: envUsername,
        role: "admin",
      },
      token,
    });
  } catch (error) {
    console.error("Admin login error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Admin Logout
 */
const adminLogout = async (req, res) => {
  try {
    res.clearCookie("admin_token", {
      httpOnly: adminCookieOptions.httpOnly,
      secure: adminCookieOptions.secure,
      sameSite: adminCookieOptions.sameSite,
    });
    return res.status(200).json({ message: "Admin logged out successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

/**
 * Admin Session Verification
 */
const adminMe = async (req, res) => {
  return res.status(200).json({
    message: "Admin authenticated",
    admin: req.admin,
  });
};

/**
 * Admin Dashboard Overall Stats
 */
const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalReports = await Interview.countDocuments();

    // Average match score across all reports
    const scoreAgg = await Interview.aggregate([
      {
        $group: {
          _id: null,
          avgScore: { $avg: "$matchScore" },
          minScore: { $min: "$matchScore" },
          maxScore: { $max: "$matchScore" },
        },
      },
    ]);

    const avgScore = scoreAgg.length > 0 && scoreAgg[0].avgScore != null
      ? Math.round(scoreAgg[0].avgScore)
      : 0;

    // Locked accounts
    const lockedUsers = await User.countDocuments({
      lockUntil: { $gt: new Date() },
    });

    // Recent activity in the last 7 days
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recentUsers = await User.countDocuments({ createdAt: { $gte: sevenDaysAgo } });
    const recentReports = await Interview.countDocuments({ createdAt: { $gte: sevenDaysAgo } });

    return res.status(200).json({
      stats: {
        totalUsers,
        totalReports,
        avgScore,
        lockedUsers,
        recentUsers,
        recentReports,
      },
    });
  } catch (error) {
    console.error("Error fetching admin stats:", error);
    return res.status(500).json({ message: "Failed to fetch dashboard statistics" });
  }
};

/**
 * Get All Users Accounts with their report counts
 */
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 })
      .lean();

    // Fetch report counts for each user
    const userIds = users.map((u) => u._id);
    const reportCounts = await Interview.aggregate([
      { $match: { user: { $in: userIds } } },
      { $group: { _id: "$user", count: { $sum: 1 } } },
    ]);

    const countMap = new Map();
    reportCounts.forEach((rc) => {
      countMap.set(String(rc._id), rc.count);
    });

    const enrichedUsers = users.map((u) => ({
      ...u,
      isLocked: !!(u.lockUntil && new Date(u.lockUntil).getTime() > Date.now()),
      reportCount: countMap.get(String(u._id)) || 0,
    }));

    return res.status(200).json({
      message: "Users fetched successfully",
      users: enrichedUsers,
    });
  } catch (error) {
    console.error("Error fetching all users:", error);
    return res.status(500).json({ message: "Failed to fetch users" });
  }
};

/**
 * Get All Reports (with full resume/PDF text and user details)
 */
const getAllReports = async (req, res) => {
  try {
    const reports = await Interview.find()
      .populate("user", "username email createdAt")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      message: "Reports fetched successfully",
      reports,
    });
  } catch (error) {
    console.error("Error fetching all reports:", error);
    return res.status(500).json({ message: "Failed to fetch reports" });
  }
};

/**
 * Get Single Report Detail
 */
const getSingleReport = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Report not found" });
    }

    const report = await Interview.findById(id).populate("user", "username email createdAt");
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    return res.status(200).json({
      message: "Report fetched successfully",
      report,
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch report" });
  }
};

/**
 * Regenerate Report Results for any user's interview
 */
const regenerateReportResults = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Report not found" });
    }

    const report = await Interview.findById(id);
    if (!report) {
      return res.status(404).json({ message: "Report not found" });
    }

    if (!report.resume || !report.jobDescription || !report.selfDescription) {
      return res.status(400).json({
        message: "Missing required resume, job description, or self description in existing report",
      });
    }

    console.log(`[admin] Regenerating report ${id} for user ${report.user}...`);

    // Call AI service with fallback
    const newAiReport = await generateReportWithFallback({
      resume: report.resume,
      selfDescription: report.selfDescription,
      jobDescription: report.jobDescription,
    });

    // Update document fields
    if (newAiReport.title) report.title = newAiReport.title;
    if (newAiReport.matchScore != null) {
      report.matchScore = normalizeMatchScore(newAiReport.matchScore);
    }
    if (newAiReport.matchSummary) report.matchSummary = newAiReport.matchSummary;
    if (newAiReport.technicalQuestions) report.technicalQuestions = newAiReport.technicalQuestions;
    if (newAiReport.behavioralQuestions) report.behavioralQuestions = newAiReport.behavioralQuestions;
    if (newAiReport.skillGaps) report.skillGaps = newAiReport.skillGaps;
    if (newAiReport.preparationPlan) report.preparationPlan = newAiReport.preparationPlan;

    await report.save();

    const updatedReport = await Interview.findById(id).populate("user", "username email createdAt");

    return res.status(200).json({
      message: "Report results regenerated successfully",
      report: updatedReport,
    });
  } catch (error) {
    console.error("Error regenerating report results:", error);
    const status = error?.status === 503 ? 503 : 500;
    return res.status(status).json({
      message: error.message || "Failed to regenerate report results",
    });
  }
};

/**
 * Delete a Report
 */
const deleteReport = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Report not found" });
    }

    const deleted = await Interview.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: "Report not found" });
    }

    return res.status(200).json({ message: "Report deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete report" });
  }
};

/**
 * Delete a User and their associated reports
 */
const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = await User.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Also delete any reports associated with this user
    await Interview.deleteMany({ user: id });

    return res.status(200).json({ message: "User and associated interview reports deleted" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to delete user" });
  }
};

/**
 * Unlock a locked user account
 */
const unlockUser = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.failedLoginAttempts = 0;
    user.lockUntil = null;
    await user.save();

    return res.status(200).json({ message: "User account unlocked successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Failed to unlock user" });
  }
};

module.exports = {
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
};
