import { useEffect, useState } from 'react';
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
  <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
);

const SparklesIcon = () => (
  <svg className="w-4 h-4 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const Dashboard = () => {
  const { id } = useParams();

  const [activeTab, setActiveTab] = useState('Technical');
  const [loading, setLoading] = useState(true);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [report, setReport] = useState(null);

  const tabs = ['Technical', 'Behavioral', 'Prep Plan'];
  
  const severityMap = {
    low: 30,
    medium: 60,
    high: 90,
  };

  const gaps =
    report?.skillGaps?.map((gap) => ({
      title: gap.skill,
      subtitle: `Severity: ${gap.severity}`,
      percent: severityMap[gap.severity] || 50,
    })) || [];

  const courses =
    report?.preparationPlan?.map((item, index) => ({
      title: `Day ${item.day}: ${item.focus}`,
      progress: Math.round(((index + 1) / report.preparationPlan.length) * 100),
      tasks: item.tasks,
    })) || [];

  const technicalQuestions =
    report?.technicalQuestions?.map((q, index) => ({
      id: index + 1,
      question: q.question,
      whyAsking: q.intention,
      howToAnswer: q.answer,
    })) || [];

  const behavioralQuestions =
    report?.behavioralQuestions?.map((q, index) => ({
      id: index + 1,
      question: q.question,
      whyAsking: q.intention,
      howToAnswer: q.answer,
    })) || [];

  const questions =
    activeTab === "Technical"
      ? technicalQuestions
      : activeTab === "Behavioral"
      ? behavioralQuestions
      : [];

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const matchScore = Math.round((report?.matchScore || 0) * 100);
  const scoreOffset = circumference - (matchScore / 100) * circumference;

  const currentQuestionData =
    questions.find((q) => q.id === selectedQuestion) || null;

  useEffect(() => {
    fetchReport();
  }, [id]);

  const fetchReport = async () => {
    try {
      const data = await getInterviewReportByID({ interviewReportId: id });
      setReport(data.report || data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (questions.length > 0) {
      setSelectedQuestion(questions[0].id);
    } else {
      setSelectedQuestion(null);
    }
  }, [activeTab, questions.length]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen font-medium text-slate-500">
        Loading Report...
      </div>
    );
  }

  if (!report) {
    return (
      <div className="flex items-center justify-center h-screen font-medium text-red-500">
        Report not found
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-6 font-sans antialiased text-slate-800 space-y-6">
      <div className="space-y-6">
        
        {/* UPPER ROW - THREE CARDS */}
        <div className="grid grid-cols-12 gap-6 items-stretch">
          
          {/* 1. MATCH SCORE CARD */}
          <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between items-center text-center">
            <div className="w-full flex justify-between items-center mb-2">
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">Match Score</h3>
              <p className="bg-[#84EFE1]/30 text-teal-950 text-[10px] font-bold px-2 py-0.5 rounded-md">
                {matchScore >= 80 ? "High Match" : matchScore >= 60 ? "Medium Match" : "Low Match"}
              </p>
            </div>

            <div className="relative w-36 h-36 flex items-center justify-center my-3">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="72" cy="72" r={radius} className="text-slate-50" strokeWidth="7" fill="transparent" stroke="currentColor" />
                <circle cx="72" cy="72" r={radius} className="text-teal-700" strokeWidth="7" strokeDasharray={circumference} strokeDashoffset={scoreOffset} strokeLinecap="round" fill="transparent" stroke="currentColor" />
              </svg>
              <div className="absolute text-center">
                <span className="text-3xl font-extrabold text-slate-900 block">{matchScore}</span>
                <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">Out of 100</span>
              </div>
            </div>
            <p className="text-xs text-slate-500 font-medium leading-tight">
              {matchScore >= 80 ? "Excellent match for this role." : matchScore >= 60 ? "Good match. Improve skill gaps." : "Needs significant preparation."}
            </p>
          </div>

          {/* 2. SKILL GAP CARD */}
          <div className="col-span-12 lg:col-span-6 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-slate-900 tracking-tight">Skill Gap Analysis</h3>
              <span className="text-[9px] bg-slate-100 text-slate-600 font-mono px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                {gaps.length} Active Areas
              </span>
            </div>

            <div className="space-y-4 flex-1 flex flex-col justify-center">
              {gaps.map((gap, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700">{gap.title}</span>
                    <span className="text-slate-400 capitalize">{gap.subtitle.replace("Severity: ", "")}</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        gap.subtitle.includes("high") ? "bg-red-500" : gap.subtitle.includes("medium") ? "bg-amber-500" : "bg-emerald-500"
                      }`}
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
                <h3 className="text-sm font-bold text-slate-900 tracking-tight">Learning Roadmap</h3>
                <p className="text-[10px] text-slate-400 font-medium">Active paths</p>
              </div>
              {/* <button className="text-teal-700 hover:text-teal-800 font-bold text-[11px] tracking-tight transition-colors">
                View All
              </button> */}
            </div>

            <div className="space-y-3">
              {courses.map((course, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-700">
                    <span className="truncate max-w-[180px]">{course.title}</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-1.5">
                    <div className="bg-teal-700 h-1.5 rounded-full" style={{ width: `${course.progress}%` }} />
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
          <div className="flex-1 min-h-[460px]">
            {activeTab === "Prep Plan" ? (
              <div className="p-6 space-y-4">
                {report?.preparationPlan?.map((plan) => (
                  <div key={plan.day} className="border border-slate-100 rounded-xl p-5 bg-slate-50/50">
                    <h3 className="font-bold text-base text-slate-900">Day {plan.day}</h3>
                    <p className="text-teal-700 text-xs font-semibold mt-0.5">{plan.focus}</p>
                    <ul className="list-disc ml-5 mt-3 space-y-2 text-xs font-medium text-slate-600">
                      {plan.tasks.map((task, index) => (
                        <li key={index}>{task}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-12 md:divide-x divide-slate-100 h-full min-h-[460px]">
                {/* QUESTIONS SIDEBAR LIST */}
                <div className="col-span-12 md:col-span-4 p-4 space-y-2 h-full overflow-y-auto max-h-[500px]">
                  <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
                    Questions List
                  </p>
                  {questions.map((q) => (
                    <button
                      key={q.id}
                      onClick={() => setSelectedQuestion(q.id)}
                      className={`w-full text-left p-3 rounded-xl transition-all flex items-start gap-3 border ${
                        selectedQuestion === q.id
                          ? 'bg-teal-50/60 border-teal-100 text-teal-950 font-medium shadow-sm'
                          : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className={`text-xs px-2 py-0.5 rounded-md font-bold mt-0.5 ${
                        selectedQuestion === q.id ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-500'
                      }`}>
                        Q{q.id}
                      </span>
                      <span className="text-xs font-medium leading-relaxed line-clamp-2">
                        {q.question}
                      </span>
                    </button>
                  ))}
                </div>

                {/* DETAILED QUESTION BREAKDOWN PANEL */}
                <div className="col-span-12 md:col-span-8 p-6 space-y-6 bg-slate-50/30">
                  {currentQuestionData ? (
                    <div className="space-y-6">
                      <div>
                        <span className="text-[10px] bg-teal-100 text-teal-800 px-2.5 py-1 rounded-md font-bold tracking-wider uppercase">
                          Selected Question
                        </span>
                        <h2 className="text-lg font-bold text-slate-900 mt-3 leading-snug">
                          {currentQuestionData.question}
                        </h2>
                      </div>

                      <div className="grid gap-4">
                        {/* WHY THEY ARE ASKING */}
                        <div className="bg-amber-50/60 border border-amber-100 rounded-xl p-4 flex gap-3">
                          <div className="p-2 bg-amber-100 rounded-lg h-fit">
                            <SearchIcon />
                          </div>
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-amber-900">Intent / Why they ask</h4>
                            <p className="text-xs text-amber-800 font-medium leading-relaxed">
                              {currentQuestionData.whyAsking}
                            </p>
                          </div>
                        </div>

                        {/* HOW TO ANSWER */}
                        <div className="bg-emerald-50/60 border border-emerald-100 rounded-xl p-4 flex gap-3">
                          <div className="p-2 bg-emerald-100 rounded-lg h-fit">
                            <LightBulbIcon />
                          </div>
                          <div className="space-y-1">
                            <h4 className="text-xs font-bold text-emerald-900">Suggested Approach / Feedback</h4>
                            <p className="text-xs text-emerald-800 font-medium leading-relaxed">
                              {currentQuestionData.howToAnswer}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-slate-400 py-12">
                      <SparklesIcon />
                      <p className="text-xs font-medium mt-2">Select a question to inspect metrics.</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        
        </div>
      </div>
    </div>
  );
};

export default Dashboard;