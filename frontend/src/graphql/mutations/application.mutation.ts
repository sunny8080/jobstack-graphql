import { graphql } from '../../generated';

export const APPLY_FOR_JOB = graphql(`
  mutation ApplyForJob($input: ApplyForJobInput!) {
    applyForJob(input: $input) {
      id
      job {
        id
        title
        company {
          id
          name
        }
      }
      status
      createdAt
    }
  }
`);
