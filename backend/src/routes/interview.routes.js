const { Router } = require("express");
const authMiddleware = require("../middleware/auth.middleware");
const upload = require("../middleware/file.middleware");
const { generatereport, getAllReports, getSingleReport } = require("../controller/interview.controller");


const interviewRouter = Router();

interviewRouter.post("/",authMiddleware,upload.single("resume"),generateInterviewReport);
interviewRouter.get("/report/:id",authMiddleware,getSingleReport);
interviewRouter.get("/reports",authMiddleware,getAllReports);


module.exports = interviewRouter;