import { graphql } from '../../generated';

export const JOB_FRAGMENT = graphql(`
  fragment JobFragment on Job {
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
`);
