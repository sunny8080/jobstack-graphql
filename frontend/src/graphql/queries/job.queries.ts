import { graphql } from '../../generated/gql';
import { JOB_FRAGMENT } from '../fragments/job.fragments';

export const GET_JOBS = graphql(`
  query GetJobs {
    jobs {
      ...${JOB_FRAGMENT}
    }
  }
`);

export const GET_JOB = graphql(`
  query GetJob($id: ID!) {
    job(id: $id) {
      ...${JOB_FRAGMENT}
      updatedAt
      isApplied
    }
  }
`);
