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

export const GET_APPLICATIONS = graphql(`
  query GetApplications($jobId: ID!) {
    getApplications(jobId: $jobId) {
      job {
        id
        location
        status
        title
        description
        createdAt
        category
        employmentType
        salaryRange
        company {
          id
          name
        }
      }
      applications {
        id
        status
        createdAt
        updatedAt
        candidate {
          id
          email
          name
        }
      }
    }
  }
`);
