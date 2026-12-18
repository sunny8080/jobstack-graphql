import Header from './components/Header';
import './App.css';
import Homepage from './Pages/Homepage';
import JobDetails from './Pages/JobDetails';
import { Route, Routes } from 'react-router';
import PageNotFound from './Pages/PageNotFound';
import { useState } from 'react';
import Icon from './components/Icon';
import AuthModal from './components/AuthModal';
import JobFormModal from './components/JobFormModal';
import Dashboard from './Pages/Dashboard';
import type { JobInterface } from './types/job.types';
import ViewApplications from './Pages/ViewApplications';

function App() {
  const [modal, setModal] = useState<'login' | 'signup' | 'job-form' | ''>('');
  const [editingJob, setEditingJob] = useState<JobInterface | null>(null);

  return (
    <div className="app-shell">
      <Header setModal={setModal} />

      {modal && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setModal('');
          }}>
          <section className="modal-card" role="dialog" aria-modal="true">
            <button className="modal-close" onClick={() => setModal('')} aria-label="Close">
              <Icon name="close" />
            </button>
            {(modal === 'login' || modal === 'signup') && <AuthModal modal={modal} setModal={setModal} />}
            {modal === 'job-form' && <JobFormModal setModal={setModal} editingJob={editingJob} setEditingJob={setEditingJob} />}
          </section>
        </div>
      )}

      <Routes>
        <Route path="/" element={<Homepage setModal={setModal} />} />
        <Route path="/jobs/:jobId" element={<JobDetails />} />
        <Route path="/dashboard" element={<Dashboard setModal={setModal} setEditingJob={setEditingJob} />} />
        <Route path="/view-applications/:jobId" element={<ViewApplications setModal={setModal} setEditingJob={setEditingJob} />} />

        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </div>
  );
}

export default App;
