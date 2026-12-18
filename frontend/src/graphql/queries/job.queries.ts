import { graphql } from '../../generated/gql';

export const GET_JOBS = graphql(`
  query GetJobs {
    jobs {
      id
      title
      location
      employmentType
      category
      salaryRange
      company {
        id
        name
        website
        description
      }
      status
      createdAt
      description
    }
  }
`);

export const GET_JOB = graphql(`
  query GetJob($id: ID!) {
    job(id: $id) {
      id
      title
      location
      employmentType
      category
      salaryRange
      company {
        id
        name
        website
        description
      }
      status
      createdAt
      updatedAt
      description
      isApplied
    }
  }
`);
