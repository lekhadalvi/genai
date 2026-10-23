import { useState, useEffect, useCallback, useMemo } from "react";
import {
  Users,
  FileText,
  RotateCw,
  Sparkles,
  Trash2,
  Unlock,
  ExternalLink,
  Search,
  Download,
  Copy,
  Check,
  X,
  Activity,
  Database,
  Award,
  LogOut,
  AlertTriangle,
  RefreshCw,
  Eye,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import {
  adminGetStatsApi,
  adminGetUsersApi,
  adminGetReportsApi,
  adminRegenerateReportApi,
  adminDeleteReportApi,
  adminDeleteUserApi,
  adminUnlockUserApi,
} from "../services/admin.api";
import { useToast } from "../../../src/components/toast/ToastContext";

const AdminDashboard = ({ adminUser, onLogout }) => {
  const toast = useToast();

  const [activeTab, setActiveTab] = useState("reports"); // 'reports' | 'users' | 'system'
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Filters & Search
  const [userSearch, setUserSearch] = useState("");
  const [userStatusFilter, setUserStatusFilter] = useState("all");
  const [reportSearch, setReportSearch] = useState("");
  const [scoreFilter, setScoreFilter] = useState("all");
  const [selectedUserFilter, setSelectedUserFilter] = useState("all");

  // Regeneration state tracking: { [reportId]: boolean }
  const [regeneratingIds, setRegeneratingIds] = useState({});

  // Active Modals
  const [viewingResumeReport, setViewingResumeReport] = useState(null);
  const [viewingAnalysisReport, setViewingAnalysisReport] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null); // { type: 'user' | 'report', id, name }
  const [copiedResume, setCopiedResume] = useState(false);

  // Load all dashboard data
  const loadDashboardData = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      const [statsRes, usersRes, reportsRes] = await Promise.all([
        adminGetStatsApi().catch((err) => {
          console.warn("Stats API failed:", err);
          return { stats: null };
        }),
        adminGetUsersApi().catch((err) => {
          console.warn("Users API failed:", err);
          return { users: [] };
        }),
        adminGetReportsApi().catch((err) => {
          console.warn("Reports API failed:", err);
          return { reports: [] };
        }),
      ]);

      if (statsRes?.stats) setStats(statsRes.stats);
      if (usersRes?.users) setUsers(usersRes.users);
      if (reportsRes?.reports) setReports(reportsRes.reports);
      if (isRefresh) toast.success("Dashboard data refreshed");
    } catch (err) {
      console.error("Failed to load admin data:", err);
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [toast]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  // Handle Regenerate Report Results
  const handleRegenerateReport = async (reportId) => {
    if (regeneratingIds[reportId]) return;

    setRegeneratingIds((prev) => ({ ...prev, [reportId]: true }));
    toast.info("Regenerating report analysis with AI... please wait.");

    try {
      const res = await adminRegenerateReportApi(reportId);
      const updatedReport = res?.report;

      if (updatedReport) {
        // Update reports in list
        setReports((prev) =>
          prev.map((r) => (r._id === reportId ? updatedReport : r))
        );

        // Update modal state if open
        if (viewingAnalysisReport?._id === reportId) {
          setViewingAnalysisReport(updatedReport);
        }
        if (viewingResumeReport?._id === reportId) {
          setViewingResumeReport(updatedReport);
        }

        toast.success("Report results regenerated successfully!");
      }
    } catch (err) {
      console.error("Regeneration error:", err);
      toast.error(
        err?.response?.data?.message || "Failed to regenerate report results"
      );
    } finally {
      setRegeneratingIds((prev) => ({ ...prev, [reportId]: false }));
    }
  };

  // Handle Delete Report
  const handleDeleteReport = async (reportId) => {
    try {
      await adminDeleteReportApi(reportId);
      setReports((prev) => prev.filter((r) => r._id !== reportId));
      if (viewingAnalysisReport?._id === reportId) setViewingAnalysisReport(null);
      if (viewingResumeReport?._id === reportId) setViewingResumeReport(null);
      setDeleteConfirm(null);
      toast.success("Report deleted successfully");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete report");
    }
  };

  // Handle Delete User
  const handleDeleteUser = async (userId) => {
    try {
      await adminDeleteUserApi(userId);
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      setReports((prev) => prev.filter((r) => r.user?._id !== userId && r.user !== userId));
      setDeleteConfirm(null);
      toast.success("User account and associated records deleted");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to delete user");
    }
  };

  // Handle Unlock User
  const handleUnlockUser = async (userId) => {
    try {
      await adminUnlockUserApi(userId);
      setUsers((prev) =>
        prev.map((u) =>
          u._id === userId
            ? { ...u, isLocked: false, failedLoginAttempts: 0, lockUntil: null }
            : u
        )
      );
      toast.success("User account unlocked successfully");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to unlock user");
    }
  };

  // Copy resume text to clipboard
  const copyResumeToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedResume(true);
    toast.success("Resume text copied to clipboard");
    setTimeout(() => setCopiedResume(false), 2000);
  };

  // Download resume as text file
  const downloadResumeTxt = (report) => {
    if (!report?.resume) return;
    const blob = new Blob([report.resume], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const filename = `${report.user?.username || "candidate"}-resume.txt`;
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${filename}`);
  };

  // Filtered Users
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const q = userSearch.toLowerCase();
      const matchQuery =
        u.username?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u._id?.toLowerCase().includes(q);

      if (!matchQuery) return false;

      if (userStatusFilter === "locked") return u.isLocked;
      if (userStatusFilter === "active") return !u.isLocked;
      return true;
    });
  }, [users, userSearch, userStatusFilter]);

  // Filtered Reports
  const filteredReports = useMemo(() => {
    return reports.filter((r) => {
      const q = reportSearch.toLowerCase();
      const candidateName = r.user?.username?.toLowerCase() || "";
      const candidateEmail = r.user?.email?.toLowerCase() || "";
      const roleTitle = r.title?.toLowerCase() || "";
      const jobDesc = r.jobDescription?.toLowerCase() || "";

      const matchQuery =
        candidateName.includes(q) ||
        candidateEmail.includes(q) ||
        roleTitle.includes(q) ||
        jobDesc.includes(q);

      if (!matchQuery) return false;

      // User filter
      if (selectedUserFilter !== "all") {
        const uId = r.user?._id || r.user;
        if (uId !== selectedUserFilter) return false;
      }

      // Score filter
      const score = r.matchScore || 0;
      if (scoreFilter === "high") return score >= 80;
      if (scoreFilter === "medium") return score >= 60 && score < 80;
      if (scoreFilter === "low") return score < 60;

      return true;
    });
  }, [reports, reportSearch, scoreFilter, selectedUserFilter]);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 font-sans antialiased">
      {/* Top Navigation Bar */}
      <header className="border-b border-slate-800 bg-[#111827]/80 backdrop-blur sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 font-bold">
              <Award size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white text-base tracking-tight">
                  Admin Command Center
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-teal-950 text-teal-400 border border-teal-800/80">
                  Protected
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                Logged in as <span className="text-teal-400 font-semibold">{adminUser?.username || "admin"}</span> (via .env)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => loadDashboardData(true)}
              disabled={refreshing}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800/60 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
              title="Refresh Dashboard"
            >
              <RefreshCw size={13} className={refreshing ? "animate-spin text-teal-400" : ""} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <a
              href="/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800/60 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
            >
              <ExternalLink size={13} />
              <span className="hidden sm:inline">Candidate App</span>
            </a>

            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-950/60 hover:bg-red-900 border border-red-800/80 text-xs font-semibold text-red-200 transition-colors"
            >
              <LogOut size={13} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* KPI Stats Overview Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Users */}
          <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Registered Candidates
              </p>
              <h3 className="text-3xl font-extrabold text-white mt-1">
                {stats?.totalUsers ?? users.length}
              </h3>
              <p className="text-[11px] text-teal-400 mt-1 flex items-center gap-1">
                <CheckCircle2 size={12} /> {users.filter((u) => !u.isLocked).length} active accounts
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 flex items-center justify-center text-teal-400">
              <Users size={24} />
            </div>
          </div>

          {/* Card 2: Interview Reports */}
          <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Total PDF Scans / Reports
              </p>
              <h3 className="text-3xl font-extrabold text-white mt-1">
                {stats?.totalReports ?? reports.length}
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                All candidates competency records
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
              <FileText size={24} />
            </div>
          </div>

          {/* Card 3: Average Match Score */}
          <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Avg Match Score
              </p>
              <h3 className="text-3xl font-extrabold text-white mt-1">
                {stats?.avgScore ??
                  (reports.length > 0
                    ? Math.round(
                        reports.reduce((acc, r) => acc + (r.matchScore || 0), 0) /
                          reports.length
                      )
                    : 0)}
                %
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                Across all candidate interviews
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Award size={24} />
            </div>
          </div>

          {/* Card 4: System Health */}
          <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-5 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Database Status
              </p>
              <h3 className="text-xl font-bold text-emerald-400 mt-1 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                Connected
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                AI Fallback (Groq + Gemini) Active
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
              <Database size={24} />
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 gap-6">
          <button
            onClick={() => setActiveTab("reports")}
            className={`pb-3.5 text-sm font-semibold transition-all flex items-center gap-2 relative ${
              activeTab === "reports"
                ? "text-teal-400 border-b-2 border-teal-400"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <FileText size={16} />
            <span>Interview Reports & PDF Resumes</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold">
              {reports.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("users")}
            className={`pb-3.5 text-sm font-semibold transition-all flex items-center gap-2 relative ${
              activeTab === "users"
                ? "text-teal-400 border-b-2 border-teal-400"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Users size={16} />
            <span>Candidate Accounts</span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold">
              {users.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("system")}
            className={`pb-3.5 text-sm font-semibold transition-all flex items-center gap-2 relative ${
              activeTab === "system"
                ? "text-teal-400 border-b-2 border-teal-400"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Activity size={16} />
            <span>System Health & Config</span>
          </button>
        </div>

        {/* ======================================================== */}
        {/* TAB 1: REPORTS & RESUMES (PDFs) */}
        {/* ======================================================== */}
        {activeTab === "reports" && (
          <div className="space-y-6">
            {/* Filter toolbar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#131B2E] border border-slate-800 rounded-2xl p-4">
              <div className="relative flex-1 max-w-md">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by candidate name, email, or role..."
                  value={reportSearch}
                  onChange={(e) => setReportSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#0B0F19] border border-slate-700/80 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Score Filter */}
                <select
                  value={scoreFilter}
                  onChange={(e) => setScoreFilter(e.target.value)}
                  className="bg-[#0B0F19] border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-teal-500"
                >
                  <option value="all">All Match Scores</option>
                  <option value="high">High Match (≥ 80%)</option>
                  <option value="medium">Medium Match (60-79%)</option>
                  <option value="low">Low Match (&lt; 60%)</option>
                </select>

                {/* Candidate Dropdown Filter */}
                <select
                  value={selectedUserFilter}
                  onChange={(e) => setSelectedUserFilter(e.target.value)}
                  className="bg-[#0B0F19] border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-teal-500 max-w-[200px] truncate"
                >
                  <option value="all">All Candidates</option>
                  {users.map((u) => (
                    <option key={u._id} value={u._id}>
                      {u.username} ({u.email})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Reports List */}
            {loading ? (
              <div className="text-center py-20 text-slate-500 text-sm">
                Loading candidate reports and resumes...
              </div>
            ) : filteredReports.length === 0 ? (
              <div className="text-center py-20 bg-[#131B2E] border border-slate-800 rounded-2xl">
                <FileText size={36} className="mx-auto text-slate-600 mb-3" />
                <p className="text-sm font-semibold text-slate-300">No interview reports found</p>
                <p className="text-xs text-slate-500 mt-1">
                  Candidates generate reports when uploading their resume in the Interview view.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredReports.map((report) => {
                  const score = report.matchScore || 0;
                  const candidate = report.user;
                  const isRegenerating = !!regeneratingIds[report._id];

                  return (
                    <div
                      key={report._id}
                      className="bg-[#131B2E] border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-sm transition flex flex-col justify-between space-y-4"
                    >
                      {/* Top Info */}
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 bg-teal-950/70 border border-teal-800/60 px-2.5 py-0.5 rounded-full inline-block mb-1.5">
                              {candidate?.username || "Unknown Candidate"}
                            </span>
                            <h4 className="font-bold text-white text-sm line-clamp-1">
                              {report.title || "Interview Readiness Scan"}
                            </h4>
                            <p className="text-xs text-slate-400 truncate mt-0.5">
                              {candidate?.email || "No email"}
                            </p>
                          </div>

                          {/* Score Badge */}
                          <div className="text-right shrink-0">
                            <div className="flex items-center gap-1.5 justify-end">
                              <span
                                className={`text-base font-extrabold ${
                                  score >= 80
                                    ? "text-emerald-400"
                                    : score >= 60
                                    ? "text-amber-400"
                                    : "text-red-400"
                                }`}
                              >
                                {score}%
                              </span>
                            </div>
                            <span className="text-[9px] uppercase font-bold text-slate-500">
                              Match Score
                            </span>
                          </div>
                        </div>

                        {/* Match Summary snippet */}
                        <p className="text-xs text-slate-400 line-clamp-2 mt-3 bg-[#0B0F19]/60 p-2.5 rounded-xl border border-slate-800/60">
                          {report.matchSummary ||
                            report.selfDescription ||
                            "No summary text available."}
                        </p>
                      </div>

                      {/* Middle metadata: Questions & Skill gaps */}
                      <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                        <span>
                          <strong className="text-slate-300">
                            {(report.technicalQuestions?.length || 0) +
                              (report.behavioralQuestions?.length || 0)}
                          </strong>{" "}
                          Questions
                        </span>
                        <span>
                          <strong className="text-slate-300">
                            {report.skillGaps?.length || 0}
                          </strong>{" "}
                          Skill Gaps
                        </span>
                        <span>
                          {new Date(report.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      {/* Action Buttons Row */}
                      <div className="pt-3 border-t border-slate-800/60 flex items-center gap-2">
                        {/* 1. View PDF / Resume */}
                        <button
                          onClick={() => setViewingResumeReport(report)}
                          className="flex-1 py-2 px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                          title="Inspect uploaded resume content"
                        >
                          <FileText size={13} className="text-teal-400" />
                          <span>View PDF</span>
                        </button>

                        {/* 2. View Full Analysis */}
                        <button
                          onClick={() => setViewingAnalysisReport(report)}
                          className="flex-1 py-2 px-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                          title="Inspect AI interview breakdown"
                        >
                          <Eye size={13} className="text-blue-400" />
                          <span>Analysis</span>
                        </button>

                        {/* 3. Regenerate Results Button */}
                        <button
                          onClick={() => handleRegenerateReport(report._id)}
                          disabled={isRegenerating}
                          className="py-2 px-3 bg-teal-600/20 hover:bg-teal-600/30 text-teal-300 border border-teal-500/40 text-xs font-semibold rounded-xl transition flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                          title="Regenerate interview results with AI"
                        >
                          <Sparkles
                            size={13}
                            className={isRegenerating ? "animate-spin text-teal-400" : ""}
                          />
                          <span className="hidden xl:inline">Regenerate</span>
                        </button>

                        {/* 4. Delete Report */}
                        <button
                          onClick={() =>
                            setDeleteConfirm({
                              type: "report",
                              id: report._id,
                              name: `${report.title || "Report"} (${candidate?.username || "Candidate"})`,
                            })
                          }
                          className="p-2 hover:bg-red-950/60 text-slate-400 hover:text-red-400 rounded-xl transition"
                          title="Delete report"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: CANDIDATE ACCOUNTS */}
        {/* ======================================================== */}
        {activeTab === "users" && (
          <div className="space-y-6">
            {/* Filter toolbar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#131B2E] border border-slate-800 rounded-2xl p-4">
              <div className="relative flex-1 max-w-md">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search by username, email, or user ID..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#0B0F19] border border-slate-700/80 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={userStatusFilter}
                  onChange={(e) => setUserStatusFilter(e.target.value)}
                  className="bg-[#0B0F19] border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-teal-500"
                >
                  <option value="all">All Accounts ({users.length})</option>
                  <option value="active">Active Only</option>
                  <option value="locked">Locked Only</option>
                </select>
              </div>
            </div>

            {/* Users Table */}
            <div className="bg-[#131B2E] border border-slate-800 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-[#0B0F19] border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    <tr>
                      <th className="px-6 py-3.5">Candidate</th>
                      <th className="px-6 py-3.5">User ID</th>
                      <th className="px-6 py-3.5">Joined Date</th>
                      <th className="px-6 py-3.5">Reports</th>
                      <th className="px-6 py-3.5">Account Status</th>
                      <th className="px-6 py-3.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                          No candidate accounts found.
                        </td>
                      </tr>
                    ) : (
                      filteredUsers.map((u) => (
                        <tr key={u._id} className="hover:bg-slate-800/30 transition-colors">
                          {/* Candidate info */}
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 font-bold flex items-center justify-center text-xs shrink-0">
                                {u.username?.charAt(0).toUpperCase() || "U"}
                              </div>
                              <div>
                                <p className="font-bold text-white text-xs">{u.username}</p>
                                <p className="text-[11px] text-slate-400">{u.email}</p>
                              </div>
                            </div>
                          </td>

                          {/* User ID */}
                          <td className="px-6 py-4 font-mono text-[11px] text-slate-400">
                            {u._id}
                          </td>

                          {/* Joined */}
                          <td className="px-6 py-4 text-slate-400 text-xs">
                            {new Date(u.createdAt).toLocaleDateString()}
                          </td>

                          {/* Reports count */}
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center gap-1 font-semibold text-slate-200">
                              <FileText size={13} className="text-teal-400" />
                              {u.reportCount || 0}
                            </span>
                          </td>

                          {/* Status */}
                          <td className="px-6 py-4">
                            {u.isLocked ? (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-red-400 bg-red-950/70 border border-red-800/80 px-2 py-0.5 rounded-full">
                                <AlertTriangle size={11} /> Locked
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/70 border border-emerald-800/80 px-2 py-0.5 rounded-full">
                                <CheckCircle2 size={11} /> Active
                              </span>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {/* View candidate's reports */}
                              <button
                                onClick={() => {
                                  setSelectedUserFilter(u._id);
                                  setActiveTab("reports");
                                }}
                                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold transition"
                                title="Filter reports for this user"
                              >
                                View Scans
                              </button>

                              {/* Unlock account if locked */}
                              {u.isLocked && (
                                <button
                                  onClick={() => handleUnlockUser(u._id)}
                                  className="px-2.5 py-1 rounded-lg bg-amber-950/60 hover:bg-amber-900 border border-amber-800 text-amber-300 text-[11px] font-semibold transition flex items-center gap-1"
                                  title="Unlock account"
                                >
                                  <Unlock size={11} /> Unlock
                                </button>
                              )}

                              {/* Delete account */}
                              <button
                                onClick={() =>
                                  setDeleteConfirm({
                                    type: "user",
                                    id: u._id,
                                    name: `${u.username} (${u.email})`,
                                  })
                                }
                                className="p-1.5 hover:bg-red-950/60 text-slate-400 hover:text-red-400 rounded-lg transition"
                                title="Delete account and all scans"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: SYSTEM HEALTH & CONFIG */}
        {/* ======================================================== */}
        {activeTab === "system" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Server & DB Status Card */}
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Database size={18} className="text-teal-400" />
                  Database & API Health
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#0B0F19] border border-slate-800">
                    <span className="text-slate-400">MongoDB Connection</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-bold">
                      <CheckCircle2 size={13} /> Active & Connected
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#0B0F19] border border-slate-800">
                    <span className="text-slate-400">Database Collections</span>
                    <span className="text-slate-200 font-semibold">users, interviews, blacklists</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#0B0F19] border border-slate-800">
                    <span className="text-slate-400">Admin Authentication</span>
                    <span className="inline-flex items-center gap-1 text-teal-400 font-bold">
                      <CheckCircle2 size={13} /> Protected via .env
                    </span>
                  </div>
                </div>
              </div>

              {/* AI Provider Config */}
              <div className="bg-[#131B2E] border border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles size={18} className="text-purple-400" />
                  AI Generation Engine
                </h3>
                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#0B0F19] border border-slate-800">
                    <span className="text-slate-400">Primary Provider</span>
                    <span className="text-slate-200 font-semibold">
                      Groq (llama-3.3-70b-versatile)
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#0B0F19] border border-slate-800">
                    <span className="text-slate-400">Fallback Provider</span>
                    <span className="text-slate-200 font-semibold">
                      Google Gemini (gemini-2.5-flash)
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-[#0B0F19] border border-slate-800">
                    <span className="text-slate-400">Live Result Regeneration</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400 font-bold">
                      <CheckCircle2 size={13} /> Enabled
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ======================================================== */}
      {/* MODAL 1: VIEW FULL RESUME / PDF TEXT */}
      {/* ======================================================== */}
      {viewingResumeReport && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#131B2E] border border-slate-800 w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-400 tracking-wider">
                  Resume / PDF Extracted Text
                </span>
                <h3 className="text-base font-bold text-white mt-0.5">
                  {viewingResumeReport.user?.username || "Candidate"}'s Uploaded Document
                </h3>
              </div>
              <button
                onClick={() => setViewingResumeReport(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Resume Content Body */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              <div className="flex items-center justify-between text-xs text-slate-400 pb-2 border-b border-slate-800/80">
                <span>
                  Length: <strong className="text-slate-200">{viewingResumeReport.resume?.length || 0}</strong> chars
                </span>
                <span>
                  Role: <strong className="text-slate-200">{viewingResumeReport.title || "Scan"}</strong>
                </span>
              </div>

              <pre className="font-mono text-xs text-slate-300 leading-relaxed whitespace-pre-wrap bg-[#0B0F19] p-4 rounded-xl border border-slate-800 overflow-x-auto selection:bg-teal-700 selection:text-white">
                {viewingResumeReport.resume || "No resume text available for this report."}
              </pre>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#0B0F19]/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => copyResumeToClipboard(viewingResumeReport.resume)}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                >
                  {copiedResume ? <Check size={14} className="text-teal-400" /> : <Copy size={14} />}
                  <span>{copiedResume ? "Copied" : "Copy Text"}</span>
                </button>

                <button
                  onClick={() => downloadResumeTxt(viewingResumeReport)}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Download size={14} />
                  <span>Download .txt</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleRegenerateReport(viewingResumeReport._id)}
                  disabled={!!regeneratingIds[viewingResumeReport._id]}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold rounded-xl transition flex items-center gap-1.5 disabled:opacity-60 cursor-pointer shadow-sm"
                >
                  <Sparkles
                    size={14}
                    className={
                      regeneratingIds[viewingResumeReport._id] ? "animate-spin" : ""
                    }
                  />
                  <span>
                    {regeneratingIds[viewingResumeReport._id]
                      ? "Regenerating..."
                      : "Regenerate Results"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: FULL REPORT ANALYSIS INSPECTOR */}
      {/* ======================================================== */}
      {viewingAnalysisReport && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#131B2E] border border-slate-800 w-full max-w-4xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-teal-400 tracking-wider">
                  Report Analysis Inspector
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">
                  {viewingAnalysisReport.title || "Interview Report"}
                </h3>
                <p className="text-xs text-slate-400">
                  Candidate: {viewingAnalysisReport.user?.username} ({viewingAnalysisReport.user?.email})
                </p>
              </div>
              <button
                onClick={() => setViewingAnalysisReport(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Analysis Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
              {/* Score & Justification */}
              <div className="p-4 rounded-xl bg-[#0B0F19] border border-slate-800 flex items-start gap-4">
                <div className="w-16 h-16 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex flex-col items-center justify-center shrink-0">
                  <span className="text-2xl font-extrabold text-teal-400">
                    {viewingAnalysisReport.matchScore || 0}%
                  </span>
                  <span className="text-[8px] uppercase tracking-wider text-slate-500 font-bold">
                    Score
                  </span>
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-white text-sm">Match Justification</h4>
                  <p className="text-slate-300 leading-relaxed">
                    {viewingAnalysisReport.matchSummary || "No match justification available."}
                  </p>
                </div>
              </div>

              {/* Skill Gaps */}
              <div>
                <h4 className="text-sm font-bold text-white mb-3">Skill Gap Analysis</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(viewingAnalysisReport.skillGaps || []).map((gap, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-[#0B0F19] border border-slate-800 flex items-center justify-between"
                    >
                      <span className="font-semibold text-slate-200">{gap.skill}</span>
                      <span
                        className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                          gap.severity === "high"
                            ? "bg-red-950/80 text-red-400 border border-red-800/80"
                            : gap.severity === "medium"
                            ? "bg-amber-950/80 text-amber-400 border border-amber-800/80"
                            : "bg-emerald-950/80 text-emerald-400 border border-emerald-800/80"
                        }`}
                      >
                        {gap.severity} severity
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Questions */}
              <div>
                <h4 className="text-sm font-bold text-white mb-3">Technical Questions</h4>
                <div className="space-y-3">
                  {(viewingAnalysisReport.technicalQuestions || []).map((q, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#0B0F19] border border-slate-800 space-y-2"
                    >
                      <div className="flex items-start gap-2">
                        <span className="px-2 py-0.5 rounded bg-teal-950 text-teal-400 border border-teal-800 text-[10px] font-bold shrink-0">
                          Q{i + 1}
                        </span>
                        <h5 className="font-bold text-slate-200 text-xs">{q.question}</h5>
                      </div>
                      <p className="text-slate-400 pl-8">
                        <strong className="text-amber-400">Intention:</strong> {q.intention}
                      </p>
                      <p className="text-slate-300 pl-8 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                        <strong className="text-emerald-400">Suggested Approach:</strong> {q.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Behavioral Questions */}
              <div>
                <h4 className="text-sm font-bold text-white mb-3">Behavioral Questions</h4>
                <div className="space-y-3">
                  {(viewingAnalysisReport.behavioralQuestions || []).map((q, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-[#0B0F19] border border-slate-800 space-y-2"
                    >
                      <div className="flex items-start gap-2">
                        <span className="px-2 py-0.5 rounded bg-purple-950 text-purple-400 border border-purple-800 text-[10px] font-bold shrink-0">
                          B{i + 1}
                        </span>
                        <h5 className="font-bold text-slate-200 text-xs">{q.question}</h5>
                      </div>
                      <p className="text-slate-400 pl-8">
                        <strong className="text-amber-400">Intention:</strong> {q.intention}
                      </p>
                      <p className="text-slate-300 pl-8 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                        <strong className="text-emerald-400">Suggested Approach:</strong> {q.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-800 bg-[#0B0F19]/60 flex items-center justify-between">
              <a
                href={`/report/${viewingAnalysisReport._id}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-teal-400 hover:text-teal-300"
              >
                <ExternalLink size={13} />
                <span>Open in Public Dashboard View</span>
              </a>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleRegenerateReport(viewingAnalysisReport._id)}
                  disabled={!!regeneratingIds[viewingAnalysisReport._id]}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold rounded-xl transition flex items-center gap-1.5 disabled:opacity-60 cursor-pointer shadow-sm"
                >
                  <Sparkles
                    size={14}
                    className={
                      regeneratingIds[viewingAnalysisReport._id] ? "animate-spin" : ""
                    }
                  />
                  <span>
                    {regeneratingIds[viewingAnalysisReport._id]
                      ? "Regenerating..."
                      : "Regenerate Results"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: DELETE CONFIRMATION MODAL */}
      {/* ======================================================== */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#131B2E] border border-slate-800 w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="w-12 h-12 rounded-xl bg-red-950/60 border border-red-800/80 text-red-400 flex items-center justify-center">
              <AlertTriangle size={24} />
            </div>

            <div>
              <h3 className="text-base font-bold text-white">
                Delete {deleteConfirm.type === "user" ? "User Account" : "Report"}?
              </h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Are you sure you want to permanently delete{" "}
                <strong className="text-slate-200">{deleteConfirm.name}</strong>?
                {deleteConfirm.type === "user" &&
                  " All associated interview reports and resumes will also be deleted."}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (deleteConfirm.type === "user") {
                    handleDeleteUser(deleteConfirm.id);
                  } else {
                    handleDeleteReport(deleteConfirm.id);
                  }
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-xs font-semibold text-white transition shadow-sm"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
