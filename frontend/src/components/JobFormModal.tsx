import React, { useState } from 'react';
import type { JobInterface } from '../types/job.types';

type Props = {
  setModal: React.Dispatch<React.SetStateAction<'' | 'login' | 'signup' | 'job-form'>>;
};

const JobFormModal = ({ setModal }: Props) => {
  const [editingJob, setEditingJob] = useState<JobInterface | null>(null);
  const onSaveJob = () => {};

  return (
    <>
      <div className="eyebrow muted">{editingJob ? 'MAKE A CHANGE' : 'MEET YOUR NEXT GREAT HIRE'}</div>
      <h2>{editingJob ? 'Update your job post.' : 'Post a new role.'}</h2>
      <p className="modal-subtitle">The right person is out there. Tell them a little about the work.</p>
      <form className="modal-form job-editor" onSubmit={onSaveJob}>
        <label>
          Job title
          <input name="title" placeholder="e.g. Product Designer" defaultValue={editingJob?.title} required />
        </label>
        <div className="form-pair">
          <label>
            Location
            <input name="location" placeholder="Remote · US" defaultValue={editingJob?.location} required />
          </label>

          <label>
            Salary range
            <input name="salary" placeholder="$120k – $160k" defaultValue={editingJob?.salaryRange} required />
          </label>
        </div>
        <div className="form-pair">
          <label>
            Category
            <select name="category" defaultValue={editingJob?.category || 'Engineering'}>
              <option>Engineering</option>
              <option>Design</option>
              <option>Marketing</option>
              <option>Product</option>
              <option>Data</option>
            </select>
          </label>

          <label>
            Job type
            <select name="type" defaultValue={editingJob?.employmentType || 'Full time'}>
              <option>Full time</option>
              <option>Part time</option>
              <option>Contract</option>
              <option>Internship</option>
            </select>
          </label>
        </div>

        <label>
          About the role
          <textarea name="description" rows={5} placeholder="What will they work on?" defaultValue={editingJob?.description} required />
        </label>
        <button className="button button-purple full-button" type="submit">
          {editingJob ? 'Save changes' : 'Publish job'} <span>↗</span>
        </button>
        {editingJob && (
          <button
            className="button button-danger full-button"
            type="button"
            onClick={() => {
              setModal('');
              setEditingJob(null);
              // notify('Job post deleted.');
            }}>
            Delete this job
          </button>
        )}
      </form>
    </>
  );
};

export default JobFormModal;
