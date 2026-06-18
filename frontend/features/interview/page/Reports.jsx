import React, { useState, useEffect } from 'react';
// Import useNavigate for handling the card redirect actions
import { useNavigate } from 'react-router-dom';
import { getAllInterviewReport } from '../services/interview.api';

// ==========================================
// CUSTOM SVG ICONS
// ==========================================
const BrainIcon = () => (
  <svg className="w-5 h-5 text-teal-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

const TerminalIcon = () => (
  <svg className="w-5 h-5 text-indigo-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-4 h-4 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const LightBulbIcon = () => (
  <svg className="w-4 h-4 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

// ==========================================
// MAIN REPORTS COMPONENT
// ==========================================
const Reports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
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

  const tabs = ['Technical', 'Behavioral', 'Prep Plan'];

  const questions = [
    {
      id: 1,
      title: 'Explain data fetching and rendering strategies in Next.js (SSR, SSG, ISR, CSR)...',
      fullTitle: 'Explain the different data fetching and rendering strategies available in Next.js (SSR, SSG, ISR, CSR). When would you choose one over the other?',
      whyAsking: "To assess the candidate's understanding of Next.js performance optimizations, SEO implications, and ability to make informed architectural decisions based on project requirements.",
      howToAnswer: (
        <>
          <p className="mb-3">
            Discuss <strong className="text-slate-900 font-bold">Server-Side Rendering (SSR)</strong> for dynamic, frequently updated data and SEO; <strong className="text-slate-900 font-bold">Static Site Generation (SSG)</strong> for static content with high performance and security.
          </p>
          <p className="mb-3">
            <strong className="text-slate-900 font-bold">Incremental Static Regeneration (ISR)</strong> acts as a hybrid for frequently updated static content, while <strong className="text-slate-900 font-bold">Client-Side Rendering (CSR)</strong> is ideal for highly interactive, user-specific content behind authentication.
          </p>
          <p>
            Provide specific use cases for each and how they impact user experience and load times (LCP, CLS metrics).
          </p>
        </>
      )
    },
    {
      id: 2,
      title: 'Redux vs TanStack Query: Scenarios for choosing one over the other...',
      fullTitle: 'Redux vs TanStack Query: What are the primary trade-offs and specific scenarios for choosing state management over server cache systems?',
      whyAsking: "To evaluate state classification mastery, separating client-only user state from remote data caching strategies.",
      howToAnswer: <p>Contrast global client UI state (Redux) with server state synchronization, loading flags, and automated background revalidation (TanStack Query).</p>
    }
  ];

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
            </div>
            <button className="text-teal-700 hover:text-teal-800 font-bold text-xs">View All →</button>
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
              reportCards.map((card) => {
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
            })}
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default Reports;