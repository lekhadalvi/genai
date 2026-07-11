import { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getInterviewReportByID } from '../services/interview.api';
import { SearchIcon, SparklesIcon, RotateCw } from 'lucide-react';
import { LightBulbIcon } from '../../../src/components/Icons';
import { useToast } from '../../../src/components/toast/ToastContext';



const Dashboard = () => {
  const { id } = useParams();
  const toast = useToast();

  const [activeTab, setActiveTab] = useState('Technical');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [report, setReport] = useState(null);
const [currentDay, setCurrentDay] = useState(0);
const [completedTasks, setCompletedTasks] = useState({});
  const tabs = ['Technical', 'Behavioral', 'Prep Plan'];
  const toggleTask = (day, taskIndex) => {
  setCompletedTasks((prev) => ({
    ...prev,
    [`${day}-${taskIndex}`]: !prev[`${day}-${taskIndex}`],
  }));
};
const currentPlan = report?.preparationPlan?.[currentDay];
  const severityMap = {
    low: 30,
    medium: 60,
    high: 90,
  };
const totalTasks =
  report?.preparationPlan?.reduce(
    (acc, day) => acc + day.tasks.length,
    0
  ) || 0;

const completedCount =
  Object.values(completedTasks).filter(Boolean).length;

const progress =
  totalTasks > 0
    ? Math.round((completedCount / totalTasks) * 100)
    : 0;
  const gaps =
    report?.skillGaps?.map((gap) => ({
      title: gap.skill,
      subtitle: `Severity: ${gap.severity}`,
      percent: severityMap[gap.severity] || 50,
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
  const matchScore = Math.round((report?.matchScore || 0) );
  const scoreOffset = circumference - (matchScore / 100) * circumference;

  // Derive the active question instead of syncing it via an effect: keep the
  // user's selection if it still exists in the current tab, otherwise fall back
  // to the first question. This auto-selects on load and on tab change for free.
  const effectiveSelectedId = questions.some((q) => q.id === selectedQuestion)
    ? selectedQuestion
    : questions[0]?.id ?? null;
  const currentQuestionData =
    questions.find((q) => q.id === effectiveSelectedId) || null;

  const fetchReport = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getInterviewReportByID({ interviewReportId: id });
      setReport(data.report || data);
    } catch (err) {
      console.error(err);
      const message =
        err?.response?.data?.message || "Failed to load report";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  }, [id, toast]);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen font-medium text-slate-500">
        Loading Report...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-3 px-4 text-center">
        <p className="text-sm font-semibold text-red-600">{error}</p>
        <button
          onClick={fetchReport}
          className="inline-flex items-center gap-2 px-5 py-2.5 border border-teal-700 text-teal-700 rounded-xl text-xs font-bold hover:bg-teal-50 transition-colors"
        >
          <RotateCw size={14} /> Try Again
        </button>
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
  <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
    {/* Header */}
    <div className="flex justify-between items-center">
      <h3 className="text-sm font-bold text-slate-900 tracking-tight">
        Match Score
      </h3>
      <span className="bg-[#E6F4F1] text-teal-800 text-[10px] font-bold px-2.5 py-1 rounded-full">
        {matchScore >= 80 ? "High Match" : matchScore >= 60 ? "Medium Match" : "Low Match"}
      </span>
    </div>

    {/* Job Title */}
    <h4 className="mt-4 text-sm font-medium text-slate-800 text-center line-clamp-2 min-h-[40px]">
      {report?.title}
    </h4>

    {/* Score Circle */}
    <div className="relative w-36 h-36 mx-auto flex items-center justify-center my-4">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
        <circle
          cx="80"
          cy="80"
          r={radius}
          strokeWidth="7"
          fill="transparent"
          className="text-slate-100"
          stroke="currentColor"
        />
        <circle
          cx="80"
          cy="80"
          r={radius}
          strokeWidth="7"
          fill="transparent"
          className="text-teal-700"
          stroke="currentColor"
          strokeDasharray={circumference}
          strokeDashoffset={scoreOffset}
          strokeLinecap="round"
        />
      </svg>

      <div className="absolute text-center">
        <div className="text-4xl font-extrabold text-slate-900 tracking-tight">
          {matchScore}
        </div>
        <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
          Out of 100
        </div>
      </div>
    </div>

    {/* Footer text: the AI's grounded justification when available, else a band label */}
    <p className="text-xs text-center font-medium text-slate-500 mt-auto">
      {report?.matchSummary
        ? report.matchSummary
        : matchScore >= 80
        ? "Excellent match for this role."
        : matchScore >= 60
        ? "Good match. Improve skill gaps."
        : "Needs significant preparation."}
    </p>
  </div>

  {/* 2. SKILL GAP ANALYSIS CARD */}
  <div className="col-span-12 md:col-span-6 lg:col-span-3 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
    <div className="flex justify-between items-center mb-4">
      <h3 className="text-sm font-bold text-slate-900 tracking-tight">Skill Gap Analysis</h3>
      <span className="text-[9px] bg-slate-100 text-slate-500 font-mono px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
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

  {/* 3. PREPARATION PLAN ROADMAP CARD */}
  <div className="col-span-12 lg:col-span-6 bg-white border border-slate-100 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
    <div>
      {/* Dynamic Header Block */}
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Day {currentPlan?.day}</h3>
          <p className="text-xs text-slate-500 mt-1">{currentPlan?.focus}</p>
        </div>
        <span className="px-2.5 py-1 rounded-md bg-teal-50 text-teal-700 text-xs font-bold tracking-tight">
          {currentDay + 1} / {report?.preparationPlan?.length || 0}
        </span>
      </div>

      {/* Checklist Tasks */}
      <div className="space-y-2 mt-5">
        {currentPlan?.tasks?.map((task, index) => (
          <label
            key={index}
            className="flex items-center gap-3 p-3 border border-slate-100 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors"
          >
            <input
              type="checkbox"
              className="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300"
              checked={completedTasks[`${currentPlan.day}-${index}`] || false}
              onChange={() => toggleTask(currentPlan.day, index)}
            />
            <span className="text-xs font-medium text-slate-700">{task}</span>
          </label>
        ))}
      </div>
    </div>

    {/* Footer Navigation & Progress elements */}
    <div className="mt-6 space-y-4">
      <div className="flex justify-between gap-4">
        <button
          disabled={currentDay === 0}
          onClick={() => setCurrentDay((prev) => prev - 1)}
          className="px-4 py-2 rounded-lg bg-slate-50 text-slate-600 text-xs font-semibold border border-slate-100 disabled:opacity-40 transition-opacity"
        >
          ← Previous
        </button>

        <button
          disabled={currentDay === (report?.preparationPlan?.length || 1) - 1}
          onClick={() => setCurrentDay((prev) => prev + 1)}
          className="px-4 py-2 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800 disabled:opacity-40 transition-all"
        >
          Next →
        </button>
      </div>

      <div className="pt-2 border-t border-slate-50">
        <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1.5">
          <span>Learning Progress</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2">
          <div
            className="bg-teal-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  </div>

</div>

        
        <div className="w-full bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          
          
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
                        effectiveSelectedId === q.id
                          ? 'bg-teal-50/60 border-teal-100 text-teal-950 font-medium shadow-sm'
                          : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className={`text-xs px-2 py-0.5 rounded-md font-bold mt-0.5 ${
                        effectiveSelectedId === q.id ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-500'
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