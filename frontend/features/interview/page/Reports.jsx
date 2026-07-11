import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { RotateCw } from "lucide-react";
import { getAllInterviewReport } from "../services/interview.api";
import { useToast } from "../../../src/components/toast/ToastContext";

const Reports = () => {
  const navigate = useNavigate();
  const toast = useToast();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Pagination State settings
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;

  // Circular progress settings
  const radius = 22;
  const circumference = 2 * Math.PI * radius;

  const loadReports = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllInterviewReport();
      setReports(data?.report || data?.reports || data || []);
    } catch (error) {
      console.error("Failed to load reports:", error);
      const message =
        error?.response?.data?.message || "Failed to load reports";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const reportCards = (Array.isArray(reports) ? reports : []).map((report) => ({
    id: report._id || report.id,
    score: report.matchingScore ?? report.matchScore ?? 0,
    role:
      report.title ||
      report.jobTitle ||
      report.jobDescription ||
      "Interview Report",
    company: report.company || "Unknown Company",
    location: report.location || "Remote",
    skills: (report.skillGaps || [])
      .slice(0, 2)
      .map((gap) => gap?.skill?.toUpperCase() || "UNKNOWN"),
    raw: report,
  }));

  // Pagination Math calculations
  const totalReports = reportCards.length;
  const totalPages = Math.ceil(totalReports / itemsPerPage) || 1;
  
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentReportCards = reportCards.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 font-sans antialiased text-slate-800 flex flex-col justify-between">
      <div className="space-y-6 flex-1">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">
              Scan Reports Workspace
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Showing {indexOfFirstItem + 1}-{Math.min(indexOfLastItem, totalReports)} of {totalReports} entries
            </p>
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-12 gap-4">
          {loading ? (
            <div className="col-span-12 text-center text-xs font-medium text-slate-400 py-24">
              Loading workspace records...
            </div>
          ) : error ? (
            <div className="col-span-12 flex flex-col items-center justify-center py-20 bg-white border border-slate-100 rounded-2xl">
              <p className="text-sm font-semibold text-red-600">{error}</p>
              <p className="text-xs text-slate-400 mt-1">
                We couldn't load your workspace records.
              </p>
              <button
                onClick={loadReports}
                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 border border-teal-700 text-teal-700 rounded-xl text-xs font-bold hover:bg-teal-50 transition-colors"
              >
                <RotateCw size={14} /> Try Again
              </button>
            </div>
          ) : totalReports === 0 ? (
            <div className="col-span-12 text-center text-xs font-medium text-slate-400 py-24 bg-white border border-slate-100 rounded-2xl">
              No reports found. Generate an interview report first.
            </div>
          ) : (
            currentReportCards.map((card) => {
              // Normalized score scaling
              const displayScore =
                card.score <= 1
                  ? Math.round(card.score * 100)
                  : Math.round(card.score);

              const strokeOffset =
                circumference - (displayScore / 100) * circumference;

              return (
                <div
                  key={card.id}
                  onClick={() => navigate(`/report/${card.id}`)}
                  className="col-span-12 sm:col-span-6 lg:col-span-4 xl:col-span-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-slate-200 transition-all cursor-pointer flex items-center gap-4 group h-24"
                >
                  {/* Score Circle Frame */}
                  <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 56 56">
                      <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        strokeWidth="3.5"
                        fill="transparent"
                        className="text-slate-100"
                        stroke="currentColor"
                      />
                      <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        strokeWidth="3.5"
                        fill="transparent"
                        className="text-teal-700"
                        stroke="currentColor"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeOffset}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-xs font-bold text-slate-900">
                      {displayScore}%
                    </span>
                  </div>

                  {/* Strictly Clamped Fixed Height Content Pane */}
                  <div className="flex-1 min-w-0 flex flex-col justify-center h-full">
                    <h4 className="text-sm font-semibold text-slate-900 truncate group-hover:text-teal-700 transition-colors line-clamp-1 block">
                      {card.role}
                    </h4>

                    <p className="text-xs text-slate-400 truncate mt-0.5 line-clamp-1 block">
                      {card.company} • {card.location}
                    </p>

                    <div className="flex items-center gap-1 mt-2 h-[18px] overflow-hidden">
                      {card.skills.length > 0 ? (
                        card.skills.map((skill, index) => (
                          <span
                            key={index}
                            className="text-[9px] px-1.5 py-0.5 rounded bg-slate-50 text-slate-500 font-bold uppercase tracking-tight border border-slate-100 truncate max-w-[80px]"
                          >
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-50 text-slate-400 font-medium">
                          No Skill Gaps
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Pagination Toolbar Footer */}
      {!loading && totalPages > 1 && (
        <div className="mt-8 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-center gap-1.5">
          <button
            disabled={currentPage === 1}
            onClick={() => handlePageChange(currentPage - 1)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-colors"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                currentPage === page
                  ? "bg-teal-700 text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => handlePageChange(currentPage + 1)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default Reports;