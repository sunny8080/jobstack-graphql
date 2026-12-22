import { skipToken, useApolloClient, useMutation, useQuery } from '@apollo/client/react';
import { useAuth } from '../context/AuthContext';
import { FetchCandidateDashboardDocument, FetchEmployerDashboardDocument, RegisterCompanyDocument } from '../generated/graphql';
import Icon from '../components/Icon';
import { formatDateIST } from '../utils/utils';
import type { JobInterface } from '../types/job.types';
import { useNavigate } from 'react-router';

type Props = {
  setModal: React.Dispatch<React.SetStateAction<'' | 'login' | 'signup' | 'job-form'>>;
  setEditingJob: React.Dispatch<React.SetStateAction<JobInterface | null>>;
};

const Dashboard = ({ setModal, setEditingJob }: Props) => {
  const { user } = useAuth();
  const { data: employerData, loading: employerLoading } = useQuery(FetchEmployerDashboardDocument, user?.role === 'EMPLOYER' ? {} : skipToken);
  const { data: candidateData, loading: candidateLoading } = useQuery(FetchCandidateDashboardDocument, user?.role === 'CANDIDATE' ? {} : skipToken);

  const employerDashboard = employerData?.getCurrentUser;
  const candidateDashboard = candidateData?.getCurrentUser;
  const loadingQuery = user?.role === 'EMPLOYER' ? employerLoading : candidateLoading;

  const [registerCompanyMutate, { loading: loadingRegister }] = useMutation(RegisterCompanyDocument);
  const loading = loadingQuery || loadingRegister;
  const navigate = useNavigate();
  const { cache } = useApolloClient();

  if (!user) return;

  if (loading) return <div>Loading...</div>;

  const onRegisterCompany = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const name = formData.get('name')?.toString();
    const website = formData.get('website')?.toString();
    const description = formData.get('description')?.toString();

    if (!name) {
      return;
    }

    try {
      const res = await registerCompanyMutate({
        variables: {
          input: {
            name,
            website,
            description,
          },
        },
      });

      if (res.data?.registerCompany) {
        // update company cache for user in employer dashboard
        const createdCompany = res.data.registerCompany;

        cache.modify({
          id: cache.identify({
            __typename: 'User',
            id: user.id,
          }),
          fields: {
            company(_, { toReference }) {
              return toReference(createdCompany);
            },
          },
        });
      }
    } catch (error) {
      // do nothing
    }
  };

  return (
    <main className="dashboard-page">
      <div className="dashboard-heading">
        <div>
          <div className="eyebrow muted">YOUR JOBSTACK</div>
          <h1>
            Hey, {user?.name.split(' ')[0]}
            <span className="hello-dot">.</span>
          </h1>
          <p>{user.role === 'CANDIDATE' ? 'Your job search, all in one place.' : 'A little home base for your hiring.'}</p>
        </div>

        {user.role === 'EMPLOYER' && employerDashboard?.company && (
          <button
            className="button button-purple"
            onClick={() => {
              setEditingJob(null);
              setModal('job-form');
            }}>
            <Icon name="plus" /> Post a job
          </button>
        )}
      </div>

      {user.role === 'CANDIDATE' && (
        <section className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h2>Applications</h2>
              <p>Keep an eye on where things are going.</p>
            </div>
            <span className="status-count">{candidateDashboard?.applications.length ?? 0} applications sent</span>
          </div>

          {candidateDashboard?.applications.length ? (
            <div className="dashboard-jobs">
              {candidateDashboard.applications.map((item) => {
                return (
                  <div className="application-row" key={item?.id}>
                    <div className={`company-logo violet`}>{item?.job.company.name[0]}</div>
                    <div className="job-main">
                      <h3>{item?.job.title}</h3>
                      <div className="job-meta">
                        <span>{item?.job.company.name}</span>
                        <i />
                        <span>Applied - {formatDateIST(item!.createdAt)}</span>
                      </div>
                    </div>
                    <span className="applied-status">Application sent</span>
                    <button className="job-open" onClick={() => navigate(`/jobs/${item?.job.id}`)}>
                      <Icon name="arrow" />
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="empty-state dashboard-empty">
              <span>✳</span>
              <h3>Your next move starts here.</h3>
              <p>When you apply to a role, you'll find it waiting here.</p>
              <button className="button button-dark" onClick={() => navigate('/')}>
                Explore open roles <span>↗</span>
              </button>
            </div>
          )}
        </section>
      )}

      {user.role === 'EMPLOYER' && !employerDashboard?.company && (
        <section className="company-setup">
          <div className="setup-icon">✳</div>
          <div className="eyebrow muted">FIRST, A LITTLE ABOUT YOU</div>
          <h2>Let's set up your company.</h2>
          <p>Share a few details so candidates know who they’re meeting.</p>

          <form onSubmit={onRegisterCompany}>
            <label>
              Company name
              <input name="name" placeholder="e.g. Acme Studio" required />
            </label>
            <label>
              Website
              <input name="website" placeholder="https://yourcompany.com" type="url" />
            </label>
            <label>
              What do you do?
              <textarea name="description" placeholder="A sentence or two about your team" rows={3} />
            </label>
            <button className="button button-purple" type="submit" disabled={loading}>
              {loading ? 'Creating company profile ...' : 'Create company profile'}
              {!loading ? <span>↗</span> : null}
            </button>
          </form>
        </section>
      )}

      {user.role === 'EMPLOYER' && employerDashboard?.company ? (
        <section className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h2>Your job posts</h2>
              <p>Good people are looking. Here’s what’s out there.</p>
            </div>
          </div>
          {employerDashboard.postedJobs.length ? (
            <div className="dashboard-jobs">
              {employerDashboard.postedJobs.map((job) => (
                <div className="application-row" key={job.id}>
                  <div className="company-logo violet">{employerDashboard.company?.name[0]}</div>
                  <div className="job-main">
                    <h3>{job.title}</h3>
                    <div className="job-meta">
                      <span>{job.location}</span>
                      <i />
                      <span>{formatDateIST(job.createdAt)}</span>
                    </div>
                  </div>
                  <span className="applicant-count">{job.applicationCount} applicants</span>
                  <button className="button button-outline compact" onClick={() => navigate(`/view-applications/${job.id}`)}>
                    View applicants
                  </button>
                  <button
                    className="job-open"
                    onClick={() => {
                      setEditingJob({
                        ...job,
                        salaryRange: job.salaryRange ?? '',
                      });
                      setModal('job-form');
                    }}>
                    ✎
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state dashboard-empty">
              <span>↗</span>
              <h3>Your first great hire starts with a post.</h3>
              <p>Tell candidates about the role and the kind of person you’d love to meet.</p>
              <button
                className="button button-dark"
                onClick={() => {
                  setEditingJob(null);
                  setModal('job-form');
                }}>
                Post your first job <span>↗</span>
              </button>
            </div>
          )}
        </section>
      ) : null}
    </main>
  );
};

export default Dashboard;
