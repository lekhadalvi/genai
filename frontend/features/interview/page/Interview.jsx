import { ChartColumn, FileText, Upload } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateInterviewReport, getAllInterviewReport } from "../services/interview.api";
import { useToast } from "../../../src/components/toast/ToastContext";

const Interview = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [reports, setReports] = useState([]);
  const[selfDescription,setSelfDescription]=useState("")
  const[jobDescription,setJobDescription]=useState("")
  const [loading,setLoading]=useState(false)
  const [recentLoading, setRecentLoading] = useState(true);
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");

  const hasReport = reports.length > 0;

  useEffect(() => {
    const loadRecentReports = async () => {
      try {
        const data = await getAllInterviewReport();
        setReports(data?.report || data?.reports || []);
      } catch (error) {
        console.error("Failed to load recent reports", error);
        toast.error(
          error?.response?.data?.message || "Couldn't load recent reports"
        );
      } finally {
        setRecentLoading(false);
      }
    };

    loadRecentReports();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
const handleFileChange = (e) => {
  const file = e.target.files[0];

  if (!file) return;

  // Backend accepts PDF or plain-text resumes; mirror that here.
  const name = file.name.toLowerCase();
  const isAllowed =
    (file.type && (file.type.includes("pdf") || file.type === "text/plain")) ||
    name.endsWith(".pdf") ||
    name.endsWith(".txt");
  if (!isAllowed) {
    setError("Please upload a PDF or TXT file");
    toast.error("Please upload a PDF or TXT file");
    return;
  }

  // Match the backend 5MB cap so oversized files fail fast in the UI.
  if (file.size > 5 * 1024 * 1024) {
    setError("File too large. Maximum size is 5MB.");
    toast.error("File too large. Maximum size is 5MB.");
    return;
  }

  setError("");
  setResume(file);
  toast.success("Resume uploaded");
};
const fail = (message) => {
  setError(message);
  toast.error(message);
};

const handleGenerateAssessment = async () => {
  try {
    setError("");

    if (hasReport) {
      fail("You have already generated a report. Only one report is allowed per user.");
      return;
    }

    if (!resume) {
      fail("Please upload a resume");
      return;
    }

    if (!jobDescription.trim()) {
      fail("Please enter Job Description");
      return;
    }

    if (!selfDescription.trim()) {
      fail("Please enter a Self Description");
      return;
    }

    setLoading(true);

    const response = await generateInterviewReport({
      resume,
      selfDescription,
      jobDescription,
    });
    const reportId = response.interviewReportId || response.storedata?._id || response.storedata?.id;
    if (!reportId) {
      throw new Error("Interview report ID not returned from server");
    }

    toast.success("Assessment generated successfully");
    navigate(`/report/${reportId}`);

  } catch (error) {
    console.error(error);
    setError(
      error?.response?.data?.message || "Failed to generate report"
    );
    toast.error(
      error?.response?.data?.message || "Failed to generate report"
    );
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Interview Intelligence
        </h1>

        <p className="mt-2 text-slate-500 max-w-2xl">
          Objective, data-driven readiness assessment for your next career move.
          Upload your materials to generate a custom competency matrix.
        </p>
      </div>

      <div className="md:grid md:grid-cols-12 gap-8">
        {/* LEFT SIDE */}
        <div className="col-span-8">
          <div className="bg-white rounded-2xl  p-6 shadow-sm">
            <div className="flex flex-row items-center gap-3 border-b border-slate-400 pb-4 mb-6">
  <ChartColumn size={30} color="#006960" />
  
  <h2 className="text-xl font-bold text-slate-900">
    New Readiness Scan
  </h2>
</div>

            {/* Upload */}
      <div className="mb-6">
  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
    Professional Resume (PDF or TXT)
  </label>

  <label
    htmlFor="resume-upload"
    className="h-44 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-100 transition"
  >
    {resume ? (
      <div className="flex flex-col items-center">
        <div className="w-14 h-14 rounded-lg bg-red-100 flex items-center justify-center mb-3">
          <FileText size={28} className="text-red-600" />
        </div>

        <p className="font-medium text-slate-700 max-w-xs text-center break-all">
          {resume.name}
        </p>

        <p className="text-xs text-green-600 mt-1">
          File uploaded successfully
        </p>
      </div>
    ) : (
      <>
        <Upload size={32} className="text-slate-400 mb-3" />

        <p className="text-slate-600">
          Drag and drop or
          <span className="text-teal-600 font-medium ml-1">
            browse files
          </span>
        </p>

        <p className="text-xs text-slate-400 mt-1">
          Maximum file size: 5MB
        </p>
      </>
    )}
  </label>

  <input
    id="resume-upload"
    type="file"
    accept=".pdf,.txt"
    className="hidden"
    onChange={handleFileChange}
  />
</div>
            {/* Job Description */}
            <div className="mb-6">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                Job Description
              </label>

              <textarea
                rows={5}
                placeholder="Paste the complete job requirements here..."
                className="w-full border border-slate-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
              value={jobDescription}
              onChange={(e)=>setJobDescription(e.target.value)}
              />
            </div>

            {/* Career Context */}
            <div className="mb-6">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
               Self Description
              </label>

            <textarea
                rows={5}
                placeholder="Describe yourself: your goals, strengths, and any skills you're still developing..."
                className="w-full border border-slate-200 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-teal-500"
               value={selfDescription}
              onChange={(e)=>setSelfDescription(e.target.value)}
              />
            </div>

            {hasReport && (
              <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
                You have already generated a report. Only one report is allowed per user.
              </div>
            )}

            {error && !hasReport && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={handleGenerateAssessment}
                disabled={loading || hasReport}
                className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-xl font-medium disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Generating…" : "Generate Assessment →"}
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-4">
          <div className="flex justify-between items-center mb-4 mt-4 md:mt-0">
            <h2 className="text-lg font-bold text-slate-900">
              Recent Reports
            </h2>

            <button
              className="text-teal-600 text-sm font-medium"
              onClick={() => navigate('/reports')}
            >
              View All ↗
            </button>
          </div>

          <div className="flex flex-col gap-4">
            {/* Reports: horizontal scroll on mobile, vertical column on desktop */}
            <div className="flex flex-row md:flex-col gap-4 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0">
            {recentLoading ? (
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm text-sm text-slate-500 flex-shrink-0 w-full md:w-auto">
                Loading recent reports...
              </div>
            ) : reports.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm text-sm text-slate-500 flex-shrink-0 w-full md:w-auto">
                No reports found. Generate a scan to see recent reports here.
              </div>
            ) : (
              reports.slice(0, 4).map((report) => {
                const rawScore = report.matchScore ?? report.score ?? 0;
                const score_num = rawScore <= 1 ? Math.round(rawScore * 100) : Math.round(rawScore);
                const title = report.title || report.jobDescription || 'Interview Report';
                const company = report.company || 'Unknown Company';
                const tags = (report.skillGaps || []).slice(0, 2).map((gap) => gap?.skill?.toUpperCase() || "UNKNOWN");
                const radius = 22;
                const circumference = 2 * Math.PI * radius;
                const offset = circumference - (score_num / 100) * circumference;
                return (
                  <div
                    key={report._id || report.id}
                    onClick={() => navigate(`/report/${report._id || report.id}`)}
                    className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition cursor-pointer flex-shrink-0 w-64 md:w-auto"
                  >
                  <div className="flex gap-4 flex-col">
                    {/* Progress Circle */}
                    <div className="relative w-14 h-14 flex-shrink-0">
                      <svg className="w-14 h-14 -rotate-90">
                        <circle
                          cx="28"
                          cy="28"
                          r={radius}
                          stroke="#E2E8F0"
                          strokeWidth="4"
                          fill="none"
                        />

                        <circle
                          cx="28"
                          cy="28"
                          r={radius}
                          stroke="#0F766E"
                          strokeWidth="4"
                          fill="none"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={offset}
                        />
                      </svg>

                      <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-slate-700">
                        { score_num}%
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">
                        {title}
                      </h3>

                      <p className="text-sm text-slate-500">
                        {company}
                      </p>

                      <div className="flex flex-wrap gap-2 mt-3">
                        {tags.length > 0 ? (
                          tags.map((tag) => (
                            <span
                              key={tag}
                              className="bg-slate-100 text-slate-600 text-[10px] uppercase font-semibold px-2 py-1 rounded"
                            >
                              {tag}
                            </span>
                          ))
                        ) : (
                          <span className="bg-slate-100 text-slate-500 text-[10px] uppercase font-semibold px-2 py-1 rounded">
                            No highlights available
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
            </div>

            {/* Insight Card: stays below reports on mobile */}
            <div className="bg-[#0F172A] rounded-xl p-5 text-white shadow-sm">
              <h3 className="font-semibold mb-3">
                Pro Insight
              </h3>

              <p className="text-slate-300 text-sm leading-6">
                Users who include a personal career summary see
                <span className="text-white font-semibold">
                  {" "}12% more accurate{" "}
                </span>
                interview simulations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Interview;