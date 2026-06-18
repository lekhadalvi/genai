import React from 'react'
import useAuth from '../hooks/auth.hooks'
import icon1 from "../../../src/assets/icon1.svg"
import { Lightbulb, SearchSlash } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAllInterviewReport } from '../../interview/services/interview.api';
import { useEffect } from 'react';
import { useState } from 'react';

const displayName = (user) => user?.name || user?.username 

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const data = await getAllInterviewReport();

      console.log(data);

      setReports(data.reports || data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-[#F7F9FB] p-6">
  <div className="mb-6">
    <h1 className="text-3xl font-bold text-black">Interview Intelligence</h1>
    <p className="text-slate-500 mt-2 pr-10">
      Benchmark your current skill levels against industry standards before your next major interview.
    </p>
  </div>

  <div className="grid grid-cols-12 gap-4">
 
    <div className="col-span-9 space-y-4">

      {/* Hero Card */}
     <div className="bg-white rounded-lg  p-6">
  <div className="flex items-center justify-between gap-5">

    {/* Left Content */}
    <div className="max-w-md">
      <h2 className="text-2xl font-bold text-slate-900 mb-3">
        Scan Your Readiness
      </h2>

      <p className="text-sm leading-6 text-slate-600 mb-6 pb-4">
        Our AI engine compares your profile against 10,000+
        successful interview patterns for your target role.
      </p>

      <button  onClick={() => navigate("/interview")} className="bg-[#0F172A] text-white px-5 py-3 rounded-md font-medium shadow-sm hover:bg-slate-800 transition">
        +  New Readiness Scan
      </button>
    </div>

    {/* Right Icon Box */}
    <div className="w-50 h-50 rounded-xl bg-[#F3FEFC] flex items-center justify-center shrink-0 border border-[#AAD1CD]">
      <img
        src={icon1}
        alt="readiness"
        className="w-30 h-30 object-contain opacity-70"
      />
    </div>

  </div>
</div>
      {/* Reports Card */}
    <div className="bg-white rounded-xl p-6">
  <div className="flex justify-between border-b pb-4">
    <h3 className="text-xs tracking-widest uppercase text-black font-medium">
      Recent Reports
    </h3>

    <span className="text-xs text-black font-medium">
      {reports?.length || 0} Reports
    </span>
  </div>

  {reports && reports.length > 0 ? (
    <div className="mt-6 space-y-4">
      {reports.map((report) => (
        <div
          key={report._id}
          onClick={() => navigate(`/dashboard/${report._id}`)}
          className="border border-slate-200 rounded-xl p-4 cursor-pointer hover:border-[#006A61] hover:shadow-md transition"
        >
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-semibold text-slate-900">
                {report.title}
              </h3>

              <p className="text-sm text-slate-500 mt-1">
                {new Date(report.createdAt).toLocaleDateString()}
              </p>
            </div>

            <div className="text-right">
              <p className="text-xs text-slate-500">
                Match Score
              </p>

              <span
                className={`font-bold ${
                  report.matchScore >= 0.8
                    ? "text-green-600"
                    : report.matchScore >= 0.6
                    ? "text-yellow-600"
                    : "text-red-600"
                }`}
              >
                {Math.round(report.matchScore * 100)}%
              </span>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {report.skillGaps?.slice(0, 3).map((gap, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-slate-100 rounded-md text-xs text-slate-600"
              >
                {gap.skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center h-[420px]">
      <div className="w-20 h-20 bg-[#ECEEF0] rounded-xl flex items-center justify-center">
        <SearchSlash size={38} color="#006A61" />
      </div>

      <h3 className="text-xl font-bold mt-4 text-slate-900">
        No Analyses Yet
      </h3>

      <p className="text-slate-500 text-center max-w-lg mt-2 leading-7">
        Start your journey by generating your first deep-dive report.
        We'll analyze your competency gaps and provide a tailored growth
        plan.
      </p>

      <button
        onClick={() => navigate("/interview")}
        className="mt-8 px-6 py-3 border-2 border-[#006A61] text-[#006A61] rounded-md hover:bg-[#F3FEFC] font-bold"
      >
        Start Your First Analysis
      </button>
    </div>
  )}
</div>
    </div>

    {/* Right Sidebar */}
    <div className="col-span-3 space-y-4">

      {/* Tip Card */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-5">
        <p className="text-xs uppercase tracking-widest text-indigo-500 font-semibold flex flex-row gap-4">
   <Lightbulb color="#7073FF" /> <span>Pro tip</span>
        </p>

        <p className="mt-4 text-slate-600 text-[16px] ">
          Complete your technical profile first.
          Reports are 40% more accurate when they can
          cross-reference your project history.
        </p>
      </div>


     
    </div>
  </div>
</div>
  )
}

export default Home
