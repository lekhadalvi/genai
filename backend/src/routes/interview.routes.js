const { Router } = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const upload = require("../middleware/file.middleware");
const { generatereport, getAllReports, getSingleReport } = require("../controller/interview.controller");
const { reportLimiter } = require("../middleware/rateLimit.middleware");
const { validateBody } = require("../middleware/validate.middleware");
const { interviewSchema } = require("../validators/interview.validator");


const interviewRouter = Router();

// Order matters: authenticate -> rate limit (per authenticated user) -> parse
// the file -> validate the text fields -> handle.
interviewRouter.post(
  "/",
  authMiddleware,
  reportLimiter,
  upload.single("resume"),
  validateBody(interviewSchema),
  generatereport
);
interviewRouter.get("/report/:id", authMiddleware, getSingleReport);
interviewRouter.get("/reports", authMiddleware, getAllReports);


module.exports = interviewRouter;
