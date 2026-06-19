import  { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllInterviewReport } from "../services/interview.api";

const Reports = () => {
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAllReports, setShowAllReports] = useState(false);

  // Circular progress settings
  const radius = 22;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const loadReports = async () => {
      try {
        const data = await getAllInterviewReport();
        console.log("Reports API Response:", data);
        setReports(data?.report || data?.reports || []);
      } catch (error) {
        console.error("Failed to load reports:", error);
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, []);

  const reportCards = reports.map((report) => ({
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

  const visibleReportCards = showAllReports
    ? reportCards
    : reportCards.slice(0, 4);

  const totalReports = reportCards.length;

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 font-sans antialiased text-slate-800">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                Recent Scan Reports
              </h2>

              <p className="text-xs text-slate-400 mt-0.5">
                Select a report to view its detailed analysis.
              </p>

              {totalReports > 0 && (
                <p className="text-[10px] text-slate-500 mt-1">
                  {showAllReports
                    ? `Showing all ${totalReports} reports`
                    : `Showing recent ${Math.min(4, totalReports)} of ${totalReports} reports`}
                </p>
              )}
            </div>

            {totalReports > 4 && (
              <button
                onClick={() => setShowAllReports(!showAllReports)}
                className="text-teal-700 hover:text-teal-800 font-bold text-xs"
              >
                {showAllReports ? "View Recent" : "View All"} →
              </button>
            )}
          </div>

          {/* Reports Grid */}
          <div className="grid grid-cols-12 gap-4">
            {loading ? (
              <div className="col-span-12 text-center text-sm text-slate-500 py-10">
                Loading reports...
              </div>
            ) : reportCards.length === 0 ? (
              <div className="col-span-12 text-center text-sm text-slate-500 py-10">
                No reports found. Generate an interview report first.
              </div>
            ) : (
              visibleReportCards.map((card) => {
                // Safely calculate percentage score (handles both decimal 0.85 and integer 85 values)
                const displayScore =
                  card.score <= 1
                    ? Math.round(card.score )
                    : Math.round(card.score);

                // Dynamically offset the progress stroke based on the calculation above
                const strokeOffset =
                  circumference - (displayScore / 100) * circumference;

                return (
                  <div
                    key={card.id}
                    onClick={() => navigate(`/report/${card.id}`)}
                    className="col-span-12 sm:col-span-6 lg:col-span-3 bg-white border border-slate-100 rounded-xl p-4 shadow-sm hover:shadow-md hover:border-slate-200 transition-all cursor-pointer flex items-center gap-4 group"
                  >
                    {/* Score Circle */}
                    <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-full h-full transform -rotate-90"
                        viewBox="0 0 56 56"
                      >
                        {/* Background Circle */}
                        <circle
                          cx="28"
                          cy="28"
                          r={radius}
                          strokeWidth="3.5"
                          fill="transparent"
                          className="text-slate-100"
                          stroke="currentColor"
                        />
                        {/* Progress Circle */}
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

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-slate-900 truncate group-hover:text-teal-700">
                        {card.role}
                      </h4>

                      <p className="text-xs text-slate-500 truncate">
                        {card.company} • {card.location}
                      </p>

                      <div className="flex flex-wrap gap-1 mt-2">
                        {card.skills.length > 0 ? (
                          card.skills.map((skill, index) => (
                            <span
                              key={index}
                              className="text-[10px] px-2 py-1 rounded bg-slate-100 text-slate-600 font-medium"
                            >
                              {skill}
                            </span>
                          ))
                        ) : (
                          <span className="text-[10px] px-2 py-1 rounded bg-slate-100 text-slate-500">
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
      </div>
    </div>
  );
};

export default Reports;