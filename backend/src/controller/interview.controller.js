const pdfParse = require("pdf-parse");
const generateInterviewReport = require("../services/ai.services");
const Interview = require("../models/interview.models");
const { create } = require("../models/blacklist.models");

const generatereport = async (req, res) => {
  try {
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
      const parser = new pdfParse.PDFParse({ data: new Uint8Array(buf) });
      try {
        const parsed = await parser.getText();
        resume = parsed.text;
      } catch (parseErr) {
        console.error("PDF parse failed:", parseErr, "cause:", parseErr?.cause);
        return res.status(400).json({
          message:
            "Could not read the PDF. The file may be corrupted or password-protected.",
        });
      } finally {
        await parser.destroy();
      }
    } else {
      resume = buf.toString("utf8");
    }

    if (!resume || !resume.trim()) {
      return res.status(400).json({
        message: "Resume appears to be empty after reading. Please check the file.",
      });
    }

    const { selfDescription, jobDescription } = req.body;
    if (!selfDescription || !jobDescription) {
      return res.status(400).json({
        message: "selfDescription and jobDescription are required",
      });
    }

    const report = await generateInterviewReport({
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
    return res.status(200).json({ message: "report created", storedata });
  } catch (err) {
    console.error("Error in generating interview report:", err);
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

    const report = await Interview.findOne({_id:id,user:user.id});
    return res.status(200).json({message:"report fetched",report});
  }
  catch(err){
    return res.status(500).json({message:"Failed to fetch report"});
  }
}

const getAllReports = async(req,res)=>{
try {
  const {id} = req.params.id
const userid = req.user.id
const report = await Interview.find({user :userid})
.sort({createAt:-1})
.select("-resume -selfDescription");
return res.status(200).json({message:"reports fetched",report});
} catch (error) {
  return res.status(500).json({message:"Failed to fetch reports"});
}

}
module.exports = { generateInterviewReport, getSingleReport, getAllReports };
