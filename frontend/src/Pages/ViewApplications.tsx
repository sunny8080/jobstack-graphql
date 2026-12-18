import { skipToken, useQuery } from '@apollo/client/react';
import { useNavigate, useParams } from 'react-router';
import { GetApplicationsDocument } from '../generated/graphql';
import Footer from '../components/Footer';
import type { JobInterface } from '../types/job.types';

type Props = {
  setModal: React.Dispatch<React.SetStateAction<'' | 'login' | 'signup' | 'job-form'>>;
  setEditingJob: React.Dispatch<React.SetStateAction<JobInterface | null>>;
};

const ViewApplications = ({ setModal, setEditingJob }: Props) => {
  const { jobId } = useParams();
  const { data, loading } = useQuery(GetApplicationsDocument, jobId ? { variables: { jobId } } : skipToken);
  const jobData = data?.getApplications;
  const navigate = useNavigate();

  if (!jobId) return;
  if (loading) return <div>Loading...</div>;

  return (
    <>
      <main className="dashboard-page">
        <button className="back-link" onClick={() => navigate('/dashboard')}>
          ← <span>Back to your jobs</span>
        </button>

        {jobData && (
          <>
            <div className="dashboard-heading employer-detail-heading">
              <div>
                <div className="eyebrow muted">APPLICANTS</div>
                <h1>{jobData.job.title}</h1>
                <p>
                  {jobData.job.company.name} · {jobData.job.location}
                </p>
              </div>
              <div className="employer-actions">
                <button
                  className="button button-outline"
                  onClick={() => {
                    setEditingJob({
                      ...jobData.job,
                      salaryRange: jobData.job.salaryRange ?? '',
                    });
                    setModal('job-form');
                  }}>
                  Edit role
                </button>
              </div>
            </div>

            <section className="dashboard-panel">
              <div className="panel-heading">
                <div>
                  <h2>People who raised their hand</h2>
                  <p>A name, a note, and a little bit of possibility.</p>
                </div>
                <span className="status-count">{jobData.applications.length} applications received</span>
              </div>
              {jobData.applications.length ? (
                jobData.applications.map((item) => (
                  <div className="candidate-row" key={item.id}>
                    <div className="candidate-avatar">{item.candidate.name[0].toUpperCase()}</div>
                    <div>
                      <h3>{item.candidate.name[0]}</h3>
                      <a href={`mailto:${item.candidate.email}`}>{item.candidate.email}</a>
                      {/* {item.message && <p>“{item.message}”</p>} */}
                    </div>
                    <span className="applied-status">New applicant</span>
                  </div>
                ))
              ) : (
                <div className="empty-state dashboard-empty">
                  <span>♧</span>
                  <h3>The right person is out there.</h3>
                  <p>There aren't any applicants just yet. We'll keep the door open.</p>
                </div>
              )}
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  );
};

export default ViewApplications;
