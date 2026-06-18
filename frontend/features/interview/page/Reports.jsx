import React, { useState, useEffect } from 'react';
// Import useNavigate for handling the card redirect actions
import { useNavigate } from 'react-router-dom';
import { getAllInterviewReport } from '../services/interview.api';

const Reports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAllReports, setShowAllReports] = useState(false);
  const [activeTab, setActiveTab] = useState('Technical');
  const [selectedQuestion, setSelectedQuestion] = useState(1);

  // Configuration for matching radial rings
  const radius = 22;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const loadReports = async () => {
      try {
        const data = await getAllInterviewReport();
        setReports(data.report || []);
      } catch (error) {
        console.error('Failed to load reports', error);
      } finally {
        setLoading(false);
      }
    };

    loadReports();
  }, []);

  const reportCards = reports.map((report) => ({
    id: report._id || report.id,
    score: report.matchingScore ?? report.matchScore ?? 0,
    role: report.title || report.jobDescription || 'Interview Report',
    company: report.company || 'Unknown Company',
    location: report.location || 'Remote',
    skills: (report.skillGaps || []).slice(0, 2).map((gap) => gap.skill.toUpperCase()),
    raw: report,
  }));

  const visibleReportCards = showAllReports ? reportCards : reportCards.slice(0, 4);
  const totalReports = reportCards.length;

  const tabs = ['Technical', 'Behavioral', 'Prep Plan'];

  

  const currentQuestionData = questions.find(q => q.id === selectedQuestion) || questions[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 font-sans antialiased text-slate-800 space-y-8">
      <div className=" space-y-8">
        
        {/* UPPER ROW - 4 SCAN CARDS DYNAMIC GRID */}
        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <div>
              <h2 className="text-lg font-bold text-slate-900 tracking-tight">Recent Scan Reports</h2>
              <p className="text-xs text-slate-400 mt-0.5">Select an active intelligence matrix configuration below to view detailed breakdown analysis.</p>
              {totalReports > 0 && (
                <p className="text-[10px] text-slate-500 mt-1">
                  {showAllReports
                    ? `Showing all ${totalReports} reports.`
                    : `Showing recent ${Math.min(4, totalReports)} of ${totalReports} reports.`}
                </p>
              )}
            </div>
            {totalReports > 0 && (
              <button
                className="text-teal-700 hover:text-teal-800 font-bold text-xs"
                onClick={() => setShowAllReports(!showAllReports)}
              >
                {showAllReports ? 'View Recent' : 'View All'} →
              </button>
            )}
          </div>

          <div className="grid grid-cols-12 gap-4">
            {loading ? (
              <div className="col-span-12 text-center text-sm text-slate-500 py-10">
                Loading reports...
              </div>
            ) : reportCards.length === 0 ? (
              <div className="col-span-12 text-center text-sm text-slate-500 py-10">
                No reports found. Generate a new assessment to see your latest reports.
              </div>
            ) : (
              visibleReportCards.map((card) => {
                const strokeOffset = circumference - (card.score / 100) * circumference;
                return (
                  <div
                    key={card.id}
                    onClick={() => navigate(`/report/${card.id}`)}
                    className="col-span-12 sm:col-span-6 lg:col-span-3 bg-white border border-slate-100 rounded-xl p-4 shadow-2xs hover:shadow-md hover:border-slate-200 transition-all cursor-pointer flex items-center gap-4 group relative"
                  >
                  {/* Circular Score Dial Mini */}
                  <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="28" cy="28" r={radius} className="text-slate-50" strokeWidth="3.5" fill="transparent" stroke="currentColor"/>
                      <circle cx="28" cy="28" r={radius} className="text-teal-700" strokeWidth="3.5" strokeDasharray={circumference} strokeDashoffset={strokeOffset} strokeLinecap="round" fill="transparent" stroke="currentColor"/>
                    </svg>
                    <span className="absolute text-xs font-extrabold text-slate-900">{card.score}%</span>
                  </div>

                  {/* Core Card Context Meta */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 truncate group-hover:text-teal-700 transition-colors">
                        {card.role}
                      </h4>
                      <p className="text-[10px] text-slate-400 font-medium truncate">
                        {card.company} • {card.location}
                      </p>
                    </div>

                    {/* Miniature Badges Array */}
                    <div className="flex flex-wrap gap-1">
                      {card.skills.map((skill, sIdx) => (
                        <span 
                          key={sIdx} 
                          className={`text-[8px] font-bold px-1.5 py-0.5 rounded tracking-wide ${
                            skill === 'CRITICAL GAP' 
                              ? 'bg-rose-50 text-rose-600' 
                              : 'bg-slate-50 text-slate-500'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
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