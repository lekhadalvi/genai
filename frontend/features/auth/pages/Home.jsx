import  { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lightbulb, SearchSlash, RotateCw } from 'lucide-react';
import icon1 from "../../../src/assets/icon1.svg";
import { getAllInterviewReport } from '../../interview/services/interview.api';
import { useToast } from '../../../src/components/toast/ToastContext';

const Home = () => {
  const navigate = useNavigate();
  const toast = useToast();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchReports = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getAllInterviewReport();

      // Target correct nested list safely
      const parsedReports = data?.reports || data?.report || data || [];
      setReports(Array.isArray(parsedReports) ? parsedReports : []);
    } catch (error) {
      console.error("Failed to fetch reports:", error);
      const message =
        error?.response?.data?.message || "Failed to load your reports";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    fetchReports();
  }, [fetchReports]);

  // Safe fallback calculation variable
  const reportsList = Array.isArray(reports) ? reports : [];

  return (
    <div className="min-h-screen bg-[#F7F9FB] p-6 font-sans antialiased">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Interview Intelligence</h1>
        <p className="text-slate-500 mt-1.5 max-w-2xl text-sm font-medium">
          Benchmark your current skill levels against industry standards before your next major interview.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Main Content Area */}
        <div className="col-span-12 lg:col-span-9 space-y-6">

          {/* Hero Card */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
              {/* Left Content */}
              <div className="max-w-md space-y-3">
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                  Scan Your Readiness
                </h2>
                <p className="text-xs leading-relaxed text-slate-500 pb-2">
                  Our AI engine compares your profile against 10,000+ successful interview patterns for your target role.
                </p>
                <button 
                  onClick={() => navigate("/interview")} 
                  className="bg-[#0F172A] text-white px-5 py-2.5 rounded-xl text-xs font-bold shadow-sm hover:bg-slate-800 transition-all"
                >
                  + New Readiness Scan
                </button>
              </div>

              {/* Right Icon Box */}
              <div className="w-44 h-44 rounded-xl bg-[#F3FEFC] flex items-center justify-center shrink-0 border border-[#AAD1CD]">
                <img
                  src={icon1}
                  alt="readiness visual asset"
                  className="w-28 h-28 object-contain opacity-80"
                />
              </div>
            </div>
          </div>

          {/* Reports Card Container */}
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="text-xs tracking-wider uppercase text-slate-400 font-bold">
                Recent Reports
              </h3>
              <span className="text-xs font-bold px-2.5 py-1 bg-slate-50 text-slate-600 rounded-md">
                {reportsList.length} {reportsList.length === 1 ? 'Report' : 'Reports'}
              </span>
            </div>

            {loading ? (
              <div className="flex items-center justify-center h-40 text-xs font-medium text-slate-400">
                Loading workspace reports...
              </div>
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                <p className="text-sm font-semibold text-red-600">{error}</p>
                <p className="text-xs text-slate-400 mt-1">
                  Something went wrong while loading your reports.
                </p>
                <button
                  onClick={fetchReports}
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 border border-[#006A61] text-[#006A61] rounded-xl text-xs font-bold hover:bg-[#F3FEFC] transition-colors"
                >
                  <RotateCw size={14} /> Try Again
                </button>
              </div>
            ) : reportsList.length > 0 ? (
              <div className="mt-5 space-y-3">
                {reportsList.map((report) => {
                  const matchScore = report.matchScore ?? 0;
                  const displayPercent = matchScore <= 1 ? Math.round(matchScore * 100) : Math.round(matchScore);

                  return (
                    <div
                      key={report._id}
                      onClick={() => navigate(`/report/${report._id}`)}
                      className="group border border-slate-100 rounded-xl p-4 cursor-pointer hover:border-[#006A61] hover:shadow-sm transition-all bg-white"
                    >
                      <div className="flex justify-between items-start gap-4">
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <h4 className="font-semibold text-sm text-slate-900 truncate group-hover:text-[#006A61] transition-colors">
                            {report.title || "Evaluation Summary"}
                          </h4>
                          <p className="text-xs text-slate-400">
                            {report.createdAt ? new Date(report.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' }) : "Recently Scanned"}
                          </p>
                        </div>

                        <div className="text-right shrink-0">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight mb-0.5">
                            Match Score
                          </p>
                          <span
                            className={`text-sm font-extrabold px-2 py-0.5 rounded ${
                              displayPercent >= 80
                                ? "text-emerald-600"
                                : displayPercent >= 60
                                ? "text-amber-600"
                                : "text-rose-600"
                            }`}
                          >
                            {displayPercent}%
                          </span>
                        </div>
                      </div>

                      {/* Tags Render block */}
                      {report.skillGaps && report.skillGaps.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {report.skillGaps.slice(0, 3).map((gap, index) => (
                            <span
                              key={index}
                              className="px-2 py-0.5 bg-slate-50 border border-slate-100 rounded text-[10px] text-slate-500 font-medium"
                            >
                              {gap.skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Empty Fallback Wrapper */
              <div className="flex flex-col items-center justify-center py-12 px-4">
                <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center shadow-inner">
                  <SearchSlash size={28} className="text-[#006A61]" />
                </div>

                <h3 className="text-sm font-bold mt-4 text-slate-900 tracking-tight">
                  No Analyses Yet
                </h3>

                <p className="text-slate-400 text-xs text-center max-w-sm mt-1 leading-relaxed font-medium">
                  Start your journey by generating your first deep-dive report. We'll analyze your competency gaps and provide a tailored growth plan.
                </p>

                <button
                  onClick={() => navigate("/interview")}
                  className="mt-5 px-5 py-2.5 border border-[#006A61] text-[#006A61] rounded-xl text-xs font-bold hover:bg-[#F3FEFC] transition-colors"
                >
                  Start Your First Analysis
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar Column */}
        <div className="col-span-12 lg:col-span-3">
          <div className="bg-indigo-50/60 border border-indigo-100/80 rounded-2xl p-5 shadow-sm space-y-3">
            <div className="text-[10px] uppercase tracking-widest text-indigo-600 font-bold flex items-center gap-2">
              <Lightbulb size={16} className="text-indigo-500" />
              <span>Pro Tip</span>
            </div>
            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              Complete your technical profile first. Reports are 40% more accurate when they can cross-reference your project history.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;