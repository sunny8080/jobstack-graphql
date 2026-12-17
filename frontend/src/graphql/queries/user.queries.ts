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
