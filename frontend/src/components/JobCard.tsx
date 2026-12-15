import { useNavigate } from 'react-router';
import { formatDateIST, jobType } from '../utils/utils';
import type { GetJobsQuery } from '../generated/graphql';
// import type { GetJobsDocument } from '../generated/graphql';
// import type { ResultOf } from '@graphql-typed-document-node/core';

type Job = NonNullable<GetJobsQuery['jobs']>[number];
// type Job = NonNullable<ResultOf<typeof GetJobsDocument>['jobs']>[number];

type JobCardProps = {
  job: Job;
};

export function JobCard({ job }: JobCardProps) {
  const navigate = useNavigate();

  return (
    <article className="job-row" onClick={() => navigate(`/jobs/${job.id}`)} tabIndex={0} onKeyDown={(event) => event.key === 'Enter' && navigate(`/job/${job.id}`)}>
      {/* <div className={`company-logo ${job.color}`}>{job.logo}</div> */}
      <div className={`company-logo violet`}>{job.company?.name[0]}</div>

      <div className="job-main">
        <h3>{job.title}</h3>
        <div className="job-meta">
          <span>{job.company?.name}</span>
          <i /> <span>{job.location}</span>
        </div>
      </div>
      <div className="job-tags">
        <span className="job-category">{job.category}</span>
        <span className="job-type">{jobType(job.employmentType)}</span>
      </div>
      <div className="job-pay">
        <b>{job.salaryRange ?? 'Not provided'}</b>
        <span>{formatDateIST(job.createdAt)}</span>
      </div>
      <button className="job-open" aria-label={`View ${job.title}`}>
        <ArrowIcon />
      </button>
    </article>
  );
}

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}
