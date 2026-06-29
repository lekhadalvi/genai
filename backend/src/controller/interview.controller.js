const mongoose = require("mongoose");
const pdfParse = require("pdf-parse");
const { generateInterviewReport: generateInterviewReportGemini } = require("../services/gemini.ai.services");
const Interview = require("../models/interview.models");
const generateInterviewReportGroq = require("../services/groq.ai.services");

// Try each AI provider in order and use whichever succeeds first. If one fails
// (overloaded, invalid output, etc.) we fall back to the next instead of failing
// the whole request.
const AI_PROVIDERS = [
  { name: "groq", generate: generateInterviewReportGroq },
  { name: "gemini", generate: generateInterviewReportGemini },
];

const generateReportWithFallback = async (input) => {
  let lastErr;
  for (const provider of AI_PROVIDERS) {
    try {
      const report = await provider.generate(input);
      console.log(`[interview] report generated via ${provider.name}`);
      return report;
    } catch (err) {
      lastErr = err;
      console.warn(
        `[interview] provider "${provider.name}" failed: ${err.message}. Trying next provider.`,
      );
    }
  }
  throw lastErr || new Error("All AI providers failed to generate a report");
};

const generatereport = async (req, res) => {
  try {
    const existingReport = await Interview.findOne({ user: req.user?.id });
    if (existingReport) {
      return res.status(403).json({
        message: "You have already generated a report. Only one report is allowed per user.",
      });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Resume file is required" });
    }
    const buf = req.file.buffer;
    const magic = buf.slice(0, 5).toString("ascii");
    const looksLikePdf = magic.startsWith("%PDF-");
    console.log("[interview] upload:", {
      originalname: req.file.originalname,
      mimetype: req.file.mimetype,
      size: buf.length,
      magic,
      looksLikePdf,
    });
let resume;

if (looksLikePdf) {
  try {
    const parsed = await pdfParse(buf);

    resume = parsed.text;
  } catch (parseErr) {
    console.error("PDF parse failed:", parseErr);

    return res.status(400).json({
      message:
        "Could not read the PDF. The file may be corrupted or password-protected.",
    });
  }
} else {
  resume = buf.toString("utf8");
}

    if (!resume || !resume.trim()) {
      return res.status(400).json({
        message: "Resume appears to be empty after reading. Please check the file.",
      });
    }

    // Cap resume text before it reaches the LLM. A large PDF can yield very
    // long text that runs up token cost/latency or gets rejected by the
    // provider; 20k chars is plenty for any real resume.
    const MAX_RESUME_CHARS = 20000;
    if (resume.length > MAX_RESUME_CHARS) {
      resume = resume.slice(0, MAX_RESUME_CHARS);
    }

    const { selfDescription, jobDescription } = req.body;
    if (!selfDescription || !jobDescription) {
      return res.status(400).json({
        message: "selfDescription and jobDescription are required",
      });
    }

    const report = await generateReportWithFallback({
      resume,
      selfDescription,
      jobDescription,
    });

    const storedata = await Interview.create({
      resume,
      selfDescription,
      jobDescription,
      user: req.user?.id,
      ...report,
    });
    return res.status(200).json({
      message: "report created",
      storedata,
      interviewReportId: storedata._id,
    });
  } catch (err) {
    console.error("Error in generating interview report:", err);
    // Surface "service overloaded" as 503 so the client can retry later;
    // everything else is an internal failure.
    const status = err?.status === 503 ? 503 : 500;
    return res
      .status(status)
      .json({ message: err.message || "Failed to generate report" });
  }
};

const getSingleReport = async (req, res) => {
  try{
    const {id} = req.params;
    const userid = req.user.id;

    // Reject malformed ids up front so a bad ObjectId returns a clean 404
    // instead of throwing a CastError that surfaces as a 500.
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({message:"report not found"});
    }

    const report = await Interview.findOne({_id:id,user:userid});
    if (!report) {
      return res.status(404).json({message:"report not found"});
    }
    return res.status(200).json({message:"report fetched",report});
  }
  catch(err){
    return res.status(500).json({message:"Failed to fetch report"});
  }
}

const getAllReports = async(req,res)=>{
  try {
    const userid = req.user.id;
    const report = await Interview.find({user :userid})
      .sort({createdAt:-1})
      .select("-resume -selfDescription");
    return res.status(200).json({message:"reports fetched",report});
  } catch (error) {
    return res.status(500).json({message:"Failed to fetch reports"});
  }
}
module.exports = { generatereport, getSingleReport, getAllReports };
