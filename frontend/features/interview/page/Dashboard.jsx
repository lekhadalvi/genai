import  { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getInterviewReportByID } from '../services/interview.api';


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
  const {id} = useParams()
  // SVG Circle configuration for Match score (85%)
  const radius = 56; 
  const circumference = 2 * Math.PI * radius;
  const matchScore = report?.matchScore || 0;

const scoreOffset =
  circumference - (matchScore / 100) * circumference;

  // Interview Prep Plan Local State Management
  const [activeTab, setActiveTab] = useState('Technical');
  const [selectedQuestion, setSelectedQuestion] = useState(null);
const [report, setReport] = useState(null);
const [loading, setLoading] = useState(true);

  const tabs = ['Technical', 'Behavioral', 'Prep Plan'];
const gaps = report?.skillGaps || [];
const courses = report?.roadmap || [];
const questions = report?.technicalQuestions || [];

const currentQuestionData =
  questions.find((q) => q.id === selectedQuestion)||{};
  useEffect(() => {
  fetchReport();
}, [id]);

const fetchReport = async () => {
  try {
    const data = await getInterviewReportByID({
      interviewReportId: id,
    });

    console.log(data);

    setReport(data.report || data);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  if (questions.length > 0 && !selectedQuestion) {
    setSelectedQuestion(questions[0].id);
  }
}, [questions]);
 
if (loading) {
  return (
    <div className="flex items-center justify-center h-screen">
      Loading Report...
    </div>
  );
}
if (!report) {
  return (
    <div className="flex items-center justify-center h-screen">
      Report not found
    </div>
  );
}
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
  <span className="text-3xl font-extrabold text-slate-900 block">
    {matchScore}
  </span>

  <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">
    Out of 100
  </span>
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
  <div key={idx}>
    <h4>{gap.title}</h4>
    <p>{gap.subtitle}</p>

   <div className="w-full bg-slate-100 rounded-full h-2">
  <div
    className="bg-teal-700 h-2 rounded-full"
    style={{
      width: `${gap.percent}%`,
    }}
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
  <div key={idx}>
    <h4>{course.title}</h4>

  <div className="w-full bg-slate-100 rounded-full h-2">
  <div
    className="bg-teal-700 h-2 rounded-full"
    style={{
      width: `${course.progress}%`,
    }}
  />
</div>

    <span>{course.progress}%</span>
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
                     {q.question}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* INTERVIEW EXPLORER PANEL */}
            <div className="col-span-12 md:col-span-8 p-5 flex flex-col justify-between space-y-5">
              <div className="space-y-4">
                
                <span className="inline-block text-[8px] font-extrabold tracking-widest text-teal-600 bg-teal-50 px-2 py-0.5 rounded uppercase font-mono">
                  Question {currentQuestionData?.id}
                </span>

                <h2 className="text-base font-bold text-slate-955 tracking-tight leading-snug">
                  {currentQuestionData?.question}
                </h2>

                {/* Why they're asking block */}
                <div className="bg-amber-50/50 border border-amber-100/60 rounded-xl p-3.5 flex gap-3 items-start">
                  <div className="mt-0.5 flex-shrink-0"><SearchIcon /></div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-900 tracking-tight">Why they're asking</h4>
                    <p className="text-xs text-amber-800/90 leading-relaxed font-medium mt-1">
                      {currentQuestionData?.whyAsking}
                    </p>
                  </div>
                </div>

                {/* How to answer block */}
                <div className="bg-[#F4FBF9] border border-teal-50 rounded-xl p-3.5 flex gap-3 items-start">
                  <div className="mt-0.5 flex-shrink-0"><LightBulbIcon /></div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-teal-900 tracking-tight">How to answer</h4>
                    <div className="text-xs text-slate-500 leading-relaxed font-medium mt-2">
                      {currentQuestionData?.howToAnswer}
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