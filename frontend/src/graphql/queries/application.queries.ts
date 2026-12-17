import { graphql } from '../../generated';

export const GET_SENT_APPLICATION = graphql(`
  query GetSentApplications {
    getSentApplications {
      id
      status
      message
      createdAt
      job {
        id
        title
        category
        createdAt
        company {
          id
          name
          description
          website
        }
      }
    }
  }
`);

export const GET_RECEIVED_APPLICATION = graphql(`
  query GetReceivedApplications($jobId: ID!) {
    getReceivedApplications(jobId: $jobId) {
      id
      message
      status
      createdAt
      updatedAt
      candidate {
        id
        name
        email
      }
      job {
        id
        title
      }
    }
  }
`);
