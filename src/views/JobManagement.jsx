import { useState, useEffect } from 'react';

export default function JobManagement() {
  const [jobs, setJobs] = useState(() => {
    const savedJobs = localStorage.getItem('inovtek_jobs_v2');
    if (savedJobs) {
      return JSON.parse(savedJobs);
    }
    return [
      { id: 1, title: 'Frontend Developer', type: 'Full-time', status: 'Active', vacancies: 3 },
      { id: 2, title: 'UI/UX Designer', type: 'Contract', status: 'Active', vacancies: 1 },
      { id: 3, title: 'Product Manager', type: 'Full-time', status: 'Closed', vacancies: 1 },
      { id: 4, title: 'Customer Service', type: 'Full-time', status: 'Active', vacancies: 8 },
      { id: 5, title: 'Sales Executive', type: 'Full-time', status: 'Active', vacancies: 15 },
    ];
  });

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [vacancyFilter, setVacancyFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({ title: '', type: 'Full-time', status: 'Active', vacancies: 1 });

  useEffect(() => {
    localStorage.setItem('inovtek_jobs_v2', JSON.stringify(jobs));
  }, [jobs]);

  const filteredJobs = jobs.filter((job) => {
    const matchSearch = job.title.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'All' || job.status === filter;
    
    let matchVacancy = true;
    if (vacancyFilter === '>5') {
      matchVacancy = job.vacancies > 5;
    } else if (vacancyFilter === '>10') {
      matchVacancy = job.vacancies > 10;
    }

    return matchSearch && matchFilter && matchVacancy;
  });

  const handleOpenAdd = () => {
    setFormData({ title: '', type: 'Full-time', status: 'Active', vacancies: 1 });
    setEditId(null);
    setShowModal(true);
  };

  const handleOpenEdit = (job) => {
    setFormData({ 
      title: job.title, 
      type: job.type, 
      status: job.status, 
      vacancies: job.vacancies || 1 
    });
    setEditId(job.id);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this job vacancy?')) {
      setJobs(jobs.filter(job => job.id !== id));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const processedData = { 
      ...formData, 
      vacancies: parseInt(formData.vacancies) || 1 
    };

    if (editId) {
      setJobs(jobs.map(job => job.id === editId ? { ...job, ...processedData } : job));
    } else {
      const newJob = { id: Date.now(), ...processedData };
      setJobs([newJob, ...jobs]);
    }
    setShowModal(false);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Job Management</h2>
          <p className="text-slate-500 text-sm mt-1">Manage and track your company job vacancies.</p>
        </div>
        <button 
          onClick={handleOpenAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm whitespace-nowrap"
        >
          + Add New Job
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search jobs by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div className="w-full sm:w-48">
          <select
            value={vacancyFilter}
            onChange={(e) => setVacancyFilter(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="All">All Vacancies</option>
            <option value=">5">Vacancies &gt; 5</option>
            <option value=">10">Vacancies &gt; 10</option>
          </select>
        </div>

        <div className="w-full sm:w-48">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 text-sm">
              <th className="py-3 px-6 font-semibold">Job Title</th>
              <th className="py-3 px-6 font-semibold">Type</th>
              <th className="py-3 px-6 font-semibold text-center">Vacancies</th>
              <th className="py-3 px-6 font-semibold">Status</th>
              <th className="py-3 px-6 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <tr key={job.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-6 font-medium text-slate-800">{job.title}</td>
                  <td className="py-4 px-6 text-slate-600">{job.type}</td>
                  <td className="py-4 px-6 text-center">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-semibold text-sm ${
                      job.vacancies > 10 ? 'bg-purple-100 text-purple-700' : 
                      job.vacancies > 5 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {job.vacancies}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      job.status === 'Active' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    <button 
                      onClick={() => handleOpenEdit(job)}
                      className="inline-flex items-center justify-center px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded-md font-medium text-xs transition-colors"
                    >
                      Edit
                    </button>
                    <button 
                      onClick={() => handleDelete(job.id)}
                      className="inline-flex items-center justify-center px-3 py-1.5 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 rounded-md font-medium text-xs transition-colors"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-8 text-center text-slate-500">
                  No jobs found matching the criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-5">
              {editId ? 'Edit Job' : 'Add New Job'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Job Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g. Backend Engineer"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Job Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Vacancies</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.vacancies}
                    onChange={(e) => setFormData({...formData, vacancies: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Status</label>
                <select
                  value={formData.status}
                  onChange={(e) => setFormData({...formData, status: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="Active">Active</option>
                  <option value="Closed">Closed</option>
                </select>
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
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
                >
                  {editId ? 'Update Job' : 'Save Job'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}