import { useState, useEffect } from 'react';

export default function CandidatePipeline() {
  const [candidates, setCandidates] = useState(() => {
    const saved = localStorage.getItem('inovtek_candidates_v3');
    if (saved) return JSON.parse(saved);
    return [
      { id: 1, name: 'Budi Santoso', role: 'Frontend Developer', stage: 'Applied' },
      { id: 2, name: 'Dina Lestari', role: 'Frontend Developer', stage: 'Applied' },
      { id: 3, name: 'Siti Rahma', role: 'UI/UX Designer', stage: 'Interview', interviewDate: '2026-06-02T10:00' },
      { id: 4, name: 'Eko Prasetyo', role: 'Backend Engineer', stage: 'Interview', interviewDate: '2026-06-04T13:30' },
      { id: 5, name: 'Ahmad Fauzi', role: 'System Analyst', stage: 'Interview', interviewDate: '2026-06-05T09:00' },
      { id: 6, name: 'Sarah Nabila', role: 'QA Engineer', stage: 'Interview', interviewDate: '2026-06-06T14:00' },
      { id: 7, name: 'Andi Wijaya', role: 'Product Manager', stage: 'Offer' },
      { id: 8, name: 'Rina Melati', role: 'Data Analyst', stage: 'Offer' },
    ];
  });

  const [showModal, setShowModal] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [interviewDate, setInterviewDate] = useState('');
  
  const [showOfferConfirm, setShowOfferConfirm] = useState(false);
  const [candidateToOffer, setCandidateToOffer] = useState(null);

  useEffect(() => {
    localStorage.setItem('inovtek_candidates_v3', JSON.stringify(candidates));
  }, [candidates]);

  const stages = ['Applied', 'Interview', 'Offer'];

  const stageStyles = {
    Applied: { 
      bg: 'bg-blue-50/50', 
      border: 'border-blue-200', 
      badge: 'bg-blue-100 text-blue-700',
      title: 'text-blue-800'
    },
    Interview: { 
      bg: 'bg-amber-50/40', 
      border: 'border-amber-200', 
      badge: 'bg-amber-100 text-amber-700',
      title: 'text-amber-800'
    },
    Offer: { 
      bg: 'bg-emerald-50/40', 
      border: 'border-emerald-200', 
      badge: 'bg-emerald-100 text-emerald-700',
      title: 'text-emerald-800'
    }
  };

  const moveCandidate = (id, newStage, date = null) => {
    setCandidates(
      candidates.map((candidate) =>
        candidate.id === id 
          ? { ...candidate, stage: newStage, interviewDate: date || candidate.interviewDate } 
          : candidate
      )
    );
  };

  const handleOpenInterviewModal = (candidate) => {
    setSelectedCandidate(candidate);
    setInterviewDate('');
    setShowModal(true);
  };

  const handleScheduleInterview = (e) => {
    e.preventDefault();
    if (!interviewDate) return;
    
    moveCandidate(selectedCandidate.id, 'Interview', interviewDate);
    setShowModal(false);
    setSelectedCandidate(null);
  };

  const handleConfirmOffer = () => {
    if (candidateToOffer) {
      moveCandidate(candidateToOffer.id, 'Offer');
      setShowOfferConfirm(false);
      setCandidateToOffer(null);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto h-full flex flex-col relative">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Candidate Pipeline</h2>
        <p className="text-slate-500 text-sm mt-1">Track recruitment stages and schedule interviews.</p>
      </div>

      {/* Perbaikan layout flex dan scroll */}
      <div className="flex flex-col md:flex-row gap-6 flex-1 overflow-x-auto pb-4 items-start">
        {stages.map((stage) => {
          const style = stageStyles[stage];
          return (
            <div key={stage} className={`flex-1 min-w-[300px] rounded-xl p-4 border flex flex-col transition-colors ${style.bg} ${style.border}`}>
              {/* Bagian Header Kolom (Tidak Ikut Ter-scroll) */}
              <div className="flex items-center justify-between mb-4 px-2 shrink-0">
                <h3 className={`font-semibold ${style.title}`}>{stage}</h3>
                <span className={`${style.badge} text-xs font-bold px-2.5 py-1 rounded-full shadow-sm`}>
                  {candidates.filter((c) => c.stage === stage).length}
                </span>
              </div>

              {/* Area Kartu (Akan Muncul Scrollbar Internal Jika Kepanjangan) */}
              <div className="flex flex-col gap-3 overflow-y-auto max-h-[60vh] pr-2 pb-2" style={{ scrollbarWidth: 'thin' }}>
                {candidates
                  .filter((c) => c.stage === stage)
                  .map((candidate) => (
                    <div key={candidate.id} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                      <h4 className="font-semibold text-slate-800">{candidate.name}</h4>
                      <p className="text-sm text-slate-500">{candidate.role}</p>
                      
                      {stage === 'Interview' && candidate.interviewDate && (
                        <div className="mt-3 mb-1 p-2 bg-amber-50 border border-amber-100 rounded-md">
                          <p className="text-[11px] font-semibold text-amber-800 uppercase tracking-wide">Schedule</p>
                          <p className="text-xs text-amber-900 mt-0.5">{formatDate(candidate.interviewDate)}</p>
                        </div>
                      )}
                      
                      {candidate.stage !== 'Offer' ? (
                        <div className="flex gap-2 mt-4">
                          {candidate.stage === 'Applied' && (
                            <button
                              onClick={() => handleOpenInterviewModal(candidate)}
                              className="w-full text-xs px-2 py-2 bg-amber-50 text-amber-700 border border-amber-200 rounded-md hover:bg-amber-100 transition-colors font-medium"
                            >
                              Schedule Interview
                            </button>
                          )}
                          
                          {candidate.stage === 'Interview' && (
                            <>
                              <button
                                onClick={() => moveCandidate(candidate.id, 'Applied')}
                                className="flex-1 text-xs px-2 py-2 bg-slate-50 text-slate-600 border border-slate-200 rounded-md hover:bg-slate-100 transition-colors font-medium"
                              >
                                Back to Applied
                              </button>
                              <button
                                onClick={() => {
                                  setCandidateToOffer(candidate);
                                  setShowOfferConfirm(true);
                                }}
                                className="flex-1 text-xs px-2 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-md hover:bg-emerald-100 transition-colors font-medium"
                              >
                                Send Offer
                              </button>
                            </>
                          )}
                        </div>
                      ) : (
                        <div className="mt-4 text-xs font-medium text-emerald-700 bg-emerald-100/50 py-2 px-2 rounded-md text-center border border-emerald-200">
                          ✓ Offer Sent
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-2">Schedule Interview</h3>
            <p className="text-sm text-slate-500 mb-5">
              Set interview schedule date and time for <strong>{selectedCandidate?.name}</strong>.
            </p>
            
            <form onSubmit={handleScheduleInterview} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Select Date & Time</label>
                <input
                  type="datetime-local"
                  value={interviewDate}
                  onChange={(e) => setInterviewDate(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                  required
                />
              </div>
              
              <div className="flex justify-end gap-3 mt-8">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 transition-colors shadow-sm"
                >
                  Save Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showOfferConfirm && candidateToOffer && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 border border-slate-200 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4 border-4 border-emerald-50">
              <span className="text-emerald-500 text-3xl font-bold">!</span>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Confirm Job Offer</h3>
            <p className="text-sm text-slate-500 mb-6">
              Are you sure you want to send a job offer to <br/><strong>{candidateToOffer.name}</strong> for the <strong>{candidateToOffer.role}</strong> position?
            </p>
            
            <div className="flex justify-center gap-3">
              <button
                onClick={() => {
                  setShowOfferConfirm(false);
                  setCandidateToOffer(null);
                }}
                className="px-6 py-2 text-slate-600 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmOffer}
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg font-medium hover:bg-emerald-700 transition-colors shadow-sm"
              >
                Yes, Send Offer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}