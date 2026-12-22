import { graphql } from '../../generated/gql';

export const GET_JOBS = graphql(`
  query GetJobs {
    jobs {
      ...JobFragment
    }
  }
`);

export const GET_JOB = graphql(`
  query GetJob($id: ID!) {
    job(id: $id) {
      ...JobFragment
      updatedAt
      isApplied
    }
  }
`);
