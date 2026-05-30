import { useState, useEffect } from 'react';
import JobManagement from './JobManagement';
import CandidatePipeline from './CandidatePipeline';

export default function Dashboard({ onLogout }) {
  const [currentView, setCurrentView] = useState('dashboard'); 
  const [dashboardStats, setDashboardStats] = useState({ jobs: 0, candidates: 0, vacancies: 0 });
  const [chartData, setChartData] = useState({
    applied: 0, interview: 0, offer: 0,
    active: 0, closed: 0
  });

  useEffect(() => {
    if (currentView === 'dashboard') {
      // Ambil data terbaru dari LocalStorage
      const savedJobs = JSON.parse(localStorage.getItem('inovtek_jobs_v2')) || [
        { vacancies: 3, status: 'Active' }, { vacancies: 1, status: 'Active' }, { vacancies: 1, status: 'Closed' }, { vacancies: 8, status: 'Active' }, { vacancies: 15, status: 'Active' }
      ];
      const savedCandidates = JSON.parse(localStorage.getItem('inovtek_candidates_v3')) || [
        { stage: 'Applied' }, { stage: 'Applied' }, { stage: 'Interview' }, { stage: 'Interview' }, { stage: 'Interview' }, { stage: 'Interview' }, { stage: 'Offer' }, { stage: 'Offer' }
      ];
      
      const totalVacancies = savedJobs.reduce((sum, job) => sum + (num => isNaN(num) ? 1 : num)(Number(job.vacancies)), 0);

      setDashboardStats({
        jobs: savedJobs.length,
        candidates: savedCandidates.length,
        vacancies: totalVacancies
      });

      // Hitung data untuk diagram
      setChartData({
        applied: savedCandidates.filter(c => c.stage === 'Applied').length,
        interview: savedCandidates.filter(c => c.stage === 'Interview').length,
        offer: savedCandidates.filter(c => c.stage === 'Offer').length,
        active: savedJobs.filter(j => j.status === 'Active').length,
        closed: savedJobs.filter(j => j.status === 'Closed').length,
      });
    }
  }, [currentView]);

  const stats = [
    { title: 'Total Jobs', value: dashboardStats.jobs, color: 'text-blue-600' },
    { title: 'Total Candidates', value: dashboardStats.candidates, color: 'text-emerald-600' },
    { title: 'Total Vacancies', value: dashboardStats.vacancies, color: 'text-indigo-600' },
  ];

  // Logic persentase untuk diagram Candidates
  const totalCand = dashboardStats.candidates || 1; 
  const pctApplied = (chartData.applied / totalCand) * 100;
  const pctInterview = (chartData.interview / totalCand) * 100;
  
  const candidateConic = dashboardStats.candidates === 0 
    ? 'conic-gradient(#e2e8f0 0% 100%)' 
    : `conic-gradient(#3b82f6 0% ${pctApplied}%, #f59e0b ${pctApplied}% ${pctApplied + pctInterview}%, #10b981 ${pctApplied + pctInterview}% 100%)`;

  // Logic persentase untuk diagram Jobs
  const totalJob = dashboardStats.jobs || 1;
  const pctActive = (chartData.active / totalJob) * 100;

  const jobConic = dashboardStats.jobs === 0
    ? 'conic-gradient(#e2e8f0 0% 100%)'
    : `conic-gradient(#10b981 0% ${pctActive}%, #ef4444 ${pctActive}% 100%)`;

  return (
    <div className="flex h-screen bg-slate-50 font-sans">
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-slate-200">
          <span className="text-xl font-bold text-blue-600 tracking-tight">Inovtek.</span>
        </div>
        <nav className="flex-1 p-4 space-y-1.5">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className={`w-full flex items-center px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors ${
              currentView === 'dashboard' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => setCurrentView('jobs')}
            className={`w-full flex items-center px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors ${
              currentView === 'jobs' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Job Management
          </button>
          <button 
            onClick={() => setCurrentView('candidates')}
            className={`w-full flex items-center px-4 py-2.5 rounded-lg font-semibold text-sm transition-colors ${
              currentView === 'candidates' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Candidate Pipeline
          </button>
        </nav>
        <div className="p-4 border-t border-slate-200">
          <button 
            onClick={onLogout} 
            className="w-full flex items-center justify-center px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg font-medium text-sm transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <h1 className="text-lg font-semibold text-slate-800">
            {currentView === 'dashboard' && 'Dashboard Overview'}
            {currentView === 'jobs' && 'Job Management'}
            {currentView === 'candidates' && 'Candidate Pipeline'}
          </h1>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm">
              AD
            </div>
            <span className="text-sm font-medium text-slate-700">Admin</span>
          </div>
        </header>

        {currentView === 'dashboard' && (
          <div className="p-8 max-w-6xl mx-auto">
            {/* Top Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-slate-500 text-sm font-medium mb-2">{stat.title}</h3>
                  <span className={`text-4xl font-bold tracking-tight ${stat.color}`}>
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Welcome Banner */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center mb-6">
               <h2 className="text-xl font-semibold text-slate-800 mb-1">Welcome to Workspace</h2>
               <p className="text-slate-500 text-sm">
                 Please select <strong>Job Management</strong> or <strong>Candidate Pipeline</strong> from the left sidebar menu.
               </p>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Candidates Chart */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-8">
                <div 
                  className="relative w-32 h-32 rounded-full flex items-center justify-center shrink-0" 
                  style={{ background: candidateConic }}
                >
                  <div className="w-24 h-24 bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
                    <span className="text-2xl font-bold text-slate-800 leading-none">{dashboardStats.candidates}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">Total</span>
                  </div>
                </div>
                <div className="flex-1 w-full space-y-3">
                  <h3 className="font-semibold text-slate-800 border-b border-slate-100 pb-2">Candidates by Stage</h3>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500"></span><span className="text-slate-600">Applied</span></div>
                    <span className="font-medium text-slate-800">{chartData.applied}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-amber-500"></span><span className="text-slate-600">Interview</span></div>
                    <span className="font-medium text-slate-800">{chartData.interview}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500"></span><span className="text-slate-600">Offer</span></div>
                    <span className="font-medium text-slate-800">{chartData.offer}</span>
                  </div>
                </div>
              </div>

              {/* Jobs Chart */}
              <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-8">
                <div 
                  className="relative w-32 h-32 rounded-full flex items-center justify-center shrink-0" 
                  style={{ background: jobConic }}
                >
                  <div className="w-24 h-24 bg-white rounded-full flex flex-col items-center justify-center shadow-inner">
                    <span className="text-2xl font-bold text-slate-800 leading-none">{dashboardStats.jobs}</span>
                    <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">Total</span>
                  </div>
                </div>
                <div className="flex-1 w-full space-y-3">
                  <h3 className="font-semibold text-slate-800 border-b border-slate-100 pb-2">Jobs by Status</h3>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500"></span><span className="text-slate-600">Active</span></div>
                    <span className="font-medium text-slate-800">{chartData.active}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500"></span><span className="text-slate-600">Closed</span></div>
                    <span className="font-medium text-slate-800">{chartData.closed}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {currentView === 'jobs' && <JobManagement />}
        {currentView === 'candidates' && <CandidatePipeline />}
      </main>
    </div>
  );
}