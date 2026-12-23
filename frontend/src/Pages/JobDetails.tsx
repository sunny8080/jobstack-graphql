import { useNavigate, useParams } from 'react-router';
import Icon from '../components/Icon';
import { useApolloClient, useMutation, useQuery } from '@apollo/client/react';
import Footer from '../components/Footer';
import { formatDateIST, jobType } from '../utils/utils';
import { ApplyForJobDocument, GetJobDocument, JobFragmentFragmentDoc } from '../generated/graphql';
import { useFragment } from '../generated';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const JobDetails = () => {
  const navigate = useNavigate();
  const { jobId } = useParams();
  const [applyJobMutate, { loading: applyLoading }] = useMutation(ApplyForJobDocument);
  const apolloClient = useApolloClient();
  const { user } = useAuth();

  const {
    data: { job: maskedJob } = {},
    error,
    loading: getJobLoading,
  } = useQuery(GetJobDocument, {
    variables: { id: jobId ?? '' },
  });

  const job = useFragment(JobFragmentFragmentDoc, maskedJob);

  const [applied, setApplied] = useState(false);
  const jobApplied = maskedJob?.isApplied || applied;

  const onApply = async () => {
    if (!job || applied) return;

    await applyJobMutate({
      variables: { input: { jobId: job.id } },
      onCompleted: (data) => {
        // update applied jobs list in candidate dashboard
        if (data?.applyForJob) {
          apolloClient.cache.modify({
            id: apolloClient.cache.identify({
              __typename: 'User',
              id: user?.id,
            }),
            fields: {
              applications(existingApplicationRefs = [], { toReference }) {
                const appliedJobRef = toReference(data.applyForJob);
                return appliedJobRef ? [appliedJobRef, ...existingApplicationRefs] : existingApplicationRefs;
              },
            },
          });

          setApplied(true);
        }
      },
      onError: (error: any) => {
        alert(error.message);
      },
    });
  };

  return (
    <>
      <main className="detail-page">
        <button className="back-link" onClick={() => navigate('/#jobs')}>
          ← <span>Back to all jobs</span>
        </button>

        {!job && getJobLoading && <div>Loading ...</div>}
        {!job && (!getJobLoading || error) && <div>Job not found !!</div>}

        {job && (
          <div className="detail-layout">
            <article className="detail-main">
              <div className="detail-company">
                <div className={`company-logo large violet`}>{job.title[0]}</div>
                <div>
                  <span className="company-name">{job.company?.name}</span>
                  <span className="detail-posted">Posted {formatDateIST(job.createdAt)}</span>
                </div>
              </div>
              <h1 className="detail-title">{job.title}</h1>
              <div className="detail-facts">
                <span>
                  <Icon name="pin" />
                  {job.location}
                </span>
                <span>
                  <Icon name="briefcase" />
                  {jobType(job.employmentType)}
                </span>
                <span>
                  <Icon name="clock" />
                  {formatDateIST(job.createdAt)}
                </span>
              </div>
              <div className="detail-rule" />
              <h2>About the role</h2>
              <p>{job.description}</p>
              <br />
              <p>You’ll collaborate with a kind, curious team that cares deeply about the details and the people behind the work. We’re excited to meet someone who brings fresh perspective and a thoughtful approach to solving problems.</p>
              <h2>What you’ll bring</h2>
              <ul>
                <li>Clear communication and a collaborative spirit</li>
                <li>Curiosity, care, and a bias toward making things better</li>
              </ul>
              <div className="detail-rule" />
              <div className="about-company">
                <div className={`company-logo violet`}>{job.company?.name[0].toUpperCase()}</div>
                <div>
                  <h3>About {job.company?.name}</h3>
                  <p>{job.company?.description}</p>
                </div>

                <a href={job.company?.website ?? '/'} className="small-outline">
                  Company Site ↗
                </a>
              </div>
            </article>

            <aside className="apply-card">
              <div className="apply-card-top">
                <span className="eyebrow muted">YOUR NEXT CHAPTER</span>
                <h3>Interested in this role?</h3>
                <p>It only takes a minute to put your name forward.</p>
                <div className="salary-highlight">
                  <span>Compensation</span>
                  <b>{job.salaryRange}</b>
                </div>
                <button className="button button-purple apply-button" onClick={onApply} disabled={applyLoading || jobApplied}>
                  {applyLoading ? 'Applying for this job...' : jobApplied ? 'Applied' : 'Apply for this job'}
                  {jobApplied ? <span>✓</span> : <span>↗</span>}
                </button>
                <div className="apply-note">No resume needed. Just you, being you.</div>
              </div>
            </aside>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
};

export default JobDetails;
