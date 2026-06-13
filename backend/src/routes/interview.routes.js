import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware";
import { generateInterviewReport } from "../services/ai.services";


const interviewRouter = Router();

interviewRouter.post("/",authMiddleware,upload.single("resume"),generateInterviewReport);
interviewRouter.get("/report/:id",authMiddleware,getSingleReport);
interviewRouter.get("/reports",authMiddleware,getAllReports);


module.exports = interviewRouter;