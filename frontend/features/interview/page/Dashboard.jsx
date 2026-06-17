import React, { useState } from 'react';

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

const NetworkIcon = () => (
  <svg className="w-5 h-5 text-slate-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11V7a4 4 0 118 0v4c0 .417.036.828.107 1.228m-2.118 4.13a11.944 11.944 0 01-4.904 2.033M8.019 19.45c-.419-.312-.796-.684-1.123-1.107m1.237-14.704a7.004 7.004 0 00-11.601 2.566M9 5c0 .962-.112 1.896-.321 2.792M19.143 7.438c.849.794 1.488 1.81 1.821 2.942m-1.921-2.942a13.924 13.924 0 011.055 4.36M17.182 7.42a13.924 13.924 0 00-1.115 4.342m0 0A12.947 12.947 0 0012 10c-3.778 0-7.004 2.296-8.384 5.562" />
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
// MAIN DASHBOARD COMPONENT
// ==========================================
const Dashboard = () => {
  // SVG Circle configuration for Match score (85%)
  const radius = 56; 
  const circumference = 2 * Math.PI * radius;
  const scoreOffset = circumference - (85 / 100) * circumference;

  // Interview Prep Plan Local State Management
  const [activeTab, setActiveTab] = useState('Technical');
  const [selectedQuestion, setSelectedQuestion] = useState(1);

  const tabs = ['Technical', 'Behavioral', 'Prep Plan'];

  const gaps = [
    {
      title: "Backend Frameworks",
      subtitle: "Node.js/Express, Python/Django/Flask",
      level: "HIGH GAP",
      levelColor: "bg-rose-100 text-rose-600",
      progressColor: "bg-red-700",
      percent: 60,
    },
    {
      title: "Database Design & Management",
      subtitle: "SQL/NoSQL schemas, complex queries, ORMs",
      level: "HIGH GAP",
      levelColor: "bg-rose-100 text-rose-600",
      progressColor: "bg-red-700",
      percent: 42,
    },
    {
      title: "API Design & Implementation",
      subtitle: "Scalable APIs, RESTful principles, Security",
      level: "MEDIUM GAP",
      levelColor: "bg-teal-50 text-teal-600",
      progressColor: "bg-teal-700",
      percent: 80,
    }
  ];

  const courses = [
    {
      icon: <BrainIcon />,
      iconBg: "bg-teal-50 border-teal-100/50",
      title: "Python for ML",
      path: "Advanced Data Science",
      progress: 65,
    },
    {
      icon: <TerminalIcon />,
      iconBg: "bg-indigo-50 border-indigo-100/50",
      title: "System Architecture",
      path: "Scalable Infra",
      progress: 20,
    },
    {
      icon: <NetworkIcon />,
      iconBg: "bg-slate-100 border-slate-200/60",
      title: "Kubernetes Mastery",
      path: "DevOps Specialist",
      progress: 42,
    }
  ];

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
    },
    {
      id: 3,
      title: 'Testing React components with Jest and React Testing Library...',
      fullTitle: 'Best practices for testing React hooks and asynchronous workflows using Jest and React Testing Library.',
      whyAsking: "To determine testing philosophy—focusing on user interactions instead of internal component implementation details.",
      howToAnswer: <p>Focus on querying via semantic roles, testing accessibility features, and isolating mock API boundaries with tools like MSW.</p>
    },
    {
      id: 4,
      title: 'Integrating Strapi and Hygraph: Fundamental differences and use cases...',
      fullTitle: 'Integrating Strapi and Hygraph: Fundamental structural architectural differences and hybrid federated API use cases.',
      whyAsking: "To verify your strategic understanding of hosted headless GraphQL CDNs versus self-hosted decoupled backend CMS infrastructures.",
      howToAnswer: <p>Highlight schema-first multi-tenant delivery speeds vs custom node relational extension controls on self-contained compute stacks.</p>
    }
  ];

  const currentQuestionData = questions.find(q => q.id === selectedQuestion) || questions[0];

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 font-sans antialiased text-slate-800 space-y-6">
      <div className="space-y-6">
        
        {/* UPPER ROW - THREE CARDS SIDE-BY-SIDE */}
        <div className="grid grid-cols-12 gap-6 items-stretch">
          
          {/* 1. MATCH SCORE CARD */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between items-center text-center">
            <div className="w-full flex justify-between items-center mb-2">
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                Match Score
              </h3>
              <p className="bg-[#84EFE1]/30 text-teal-950 text-[10px] font-bold px-2 py-0.5 rounded-md">
                High Match
              </p>
            </div>

            <div className="relative w-36 h-36 flex items-center justify-center my-3">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="72" cy="72" r={radius}
                  className="text-slate-50" strokeWidth="7" fill="transparent" stroke="currentColor"
                />
                <circle
                  cx="72" cy="72" r={radius}
                  className="text-teal-700" strokeWidth="7" strokeDasharray={circumference}
                  strokeDashoffset={scoreOffset} strokeLinecap="round" fill="transparent" stroke="currentColor"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight block">85</span>
                <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">Out of 100</span>
              </div>
            </div>

            <p className="text-xs text-slate-500 font-medium leading-tight">
              Decent match — <span className="text-teal-700 underline cursor-pointer hover:text-teal-800 font-semibold">close gaps.</span>
            </p>
          </div>

          {/* 2. SKILL GAP CARD */}
          <div className="col-span-12 lg:col-span-6 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                Skill Gap Analysis
              </h3>
              <span className="text-[9px] bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                3 Active Areas
              </span>
            </div>

            <div className="space-y-4 flex-1 flex flex-col justify-center">
              {gaps.map((gap, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-start">
                    <div className="min-w-0 pr-2">
                      <h4 className="text-xs font-bold text-slate-950 leading-tight truncate">{gap.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 font-medium truncate">{gap.subtitle}</p>
                    </div>
                    <span className={`text-[8px] font-black tracking-wider px-1.5 py-0.5 rounded flex-shrink-0 ${gap.levelColor}`}>
                      {gap.level}
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden relative">
                    <div 
                      className={`h-full rounded-full ${gap.progressColor} transition-all duration-500`}
                      style={{ width: `${gap.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. ROADMAP CARD */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 tracking-tight">
                  Learning Roadmap
                </h3>
                <p className="text-[10px] text-slate-400 font-medium">Active paths</p>
              </div>
              <button className="text-teal-700 hover:text-teal-800 font-bold text-[11px] tracking-tight transition-colors">
                View All
              </button>
            </div>

            <div className="space-y-2.5">
              {courses.map((course, idx) => (
                <div 
                  key={idx} 
                  className="border border-slate-50 rounded-xl p-2 flex items-center gap-2.5 hover:bg-slate-50/50 transition-all cursor-pointer"
                >
                  <div className={`border p-1.5 rounded-md flex-shrink-0 ${course.iconBg}`}>
                    {React.cloneElement(course.icon, { className: 'w-3.5 h-3.5' })}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-900 truncate">{course.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-slate-100 rounded-full h-1 overflow-hidden">
                        <div className="bg-teal-700 h-full rounded-full" style={{ width: `${course.progress}%` }} />
                      </div>
                      <span className="text-[9px] font-mono font-bold text-slate-400">{course.progress}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* LOWER ROW - INTERVIEW PREP PLAN WORKSPACE */}
        <div className="w-full bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          
          {/* INTERVIEW WORKSPACE HEADER */}
          <div className="p-5 border-b border-slate-100 pb-0">
            <h1 className="text-base font-bold text-slate-900 tracking-tight mb-3">
              Interview Prep Plan
            </h1>
            
            <div className="flex gap-6 text-xs font-medium">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-2.5 transition-all relative ${
                    activeTab === tab 
                      ? 'text-teal-700 font-semibold border-b-2 border-teal-700' 
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* SIDEBAR & EXPLORER CONTAINER */}
          <div className="flex-1 grid grid-cols-12 min-h-[460px]">
            
            {/* INTERVIEW SIDEBAR LIST */}
            <div className="col-span-12 md:col-span-4 border-r border-slate-100 p-4 space-y-2.5 bg-slate-50/30">
              {questions.map((q) => {
                const isSelected = q.id === selectedQuestion;
                return (
                  <button
                    key={q.id}
                    onClick={() => setSelectedQuestion(q.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex gap-3 items-start group ${
                      isSelected
                        ? 'bg-white border-teal-600/30 shadow-xs ring-1 ring-teal-600/20'
                        : 'bg-white border-slate-100 hover:border-slate-200 shadow-2xs'
                    }`}
                  >
                    <span className={`text-[10px] font-bold w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      isSelected ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-slate-200'
                    }`}>
                      {q.id}
                    </span>
                    <p className={`text-xs font-medium leading-relaxed line-clamp-3 ${
                      isSelected ? 'text-slate-900 font-semibold' : 'text-slate-500'
                    }`}>
                      {q.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* INTERVIEW EXPLORER PANEL */}
            <div className="col-span-12 md:col-span-8 p-5 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                
                <span className="inline-block text-[8px] font-extrabold tracking-widest text-teal-600 bg-teal-50 px-2 py-0.5 rounded uppercase font-mono">
                  Question {currentQuestionData.id}
                </span>

                <h2 className="text-base font-bold text-slate-955 tracking-tight leading-snug">
                  {currentQuestionData.fullTitle}
                </h2>

                {/* Why they're asking block */}
                <div className="bg-amber-50/50 border border-amber-100/60 rounded-xl p-3.5 flex gap-3 items-start">
                  <div className="mt-0.5 flex-shrink-0"><SearchIcon /></div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-900 tracking-tight">Why they're asking</h4>
                    <p className="text-xs text-amber-800/90 leading-relaxed font-medium mt-1">
                      {currentQuestionData.whyAsking}
                    </p>
                  </div>
                </div>

                {/* How to answer block */}
                <div className="bg-[#F4FBF9] border border-teal-50 rounded-xl p-3.5 flex gap-3 items-start">
                  <div className="mt-0.5 flex-shrink-0"><LightBulbIcon /></div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-teal-900 tracking-tight">How to answer</h4>
                    <div className="text-xs text-slate-500 leading-relaxed font-medium mt-2">
                      {currentQuestionData.howToAnswer}
                    </div>
                  </div>
                </div>
              </div>

              {/* ACTION BOTTOM BAR */}
              <div className="pt-4 border-t border-slate-50 flex flex-wrap gap-3">
                <button className="bg-slate-950 text-white hover:bg-slate-900 text-xs font-bold px-3.5 py-2 rounded-lg flex items-center gap-2 transition-all shadow-xs">
                  <EditIcon />
                  Draft Answer
                </button>
                <button className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold px-3.5 py-2 rounded-lg flex items-center gap-2 transition-all shadow-2xs">
                  <SparklesIcon />
                  AI Practice Session
                </button>
              </div>

            </div>

          </div>

        </div>
        
      </div>
    </div>
  );
};

export default Dashboard;