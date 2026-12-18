import { graphql } from '../../generated';

export const GET_CURRENT_USER = graphql(`
  query GetCurrentUser {
    getCurrentUser {
      id
      name
      email
      role

      # company {
      #   id
      #   name
      #   description
      #   website
      # }

      # postedJobs {
      #   id
      #   title
      #   createdAt
      #   category
      #   employmentType
      # }

      # applications {
      #   id
      #   createdAt
      #   message
      #   status
      #   job {
      #     id
      #     title
      #     company {
      #       id
      #       name
      #     }
      #   }
      # }
    }
  }
`);

export const FETCH_CANDIDATE_DASHBOARD = graphql(`
  query FetchCandidateDashboard {
    getCurrentUser {
      id
      applications {
        id
        createdAt
        message
        status
        job {
          id
          title
          company {
            id
            name
          }
        }
      }
    }
  }
`);

export const FETCH_EMPLOYER_DASHBOARD = graphql(`
  query FetchEmployerDashboard {
    getCurrentUser {
      id
      company {
        id
        name
        description
        website
      }

      postedJobs {
        id
        title
        description
        createdAt
        category
        location
        employmentType
        salaryRange
        applicationCount
      }
    }
  }
`);
