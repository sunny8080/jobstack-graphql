import { gql } from '@apollo/client';
import type { TypedDocumentNode } from '@graphql-typed-document-node/core';
import type { JobInterface } from '../../types/job.types';

interface GetJobsResponse {
  jobs: JobInterface[];
}

export const GET_JOBS: TypedDocumentNode<GetJobsResponse> = gql`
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
`;

export const GET_JOB: TypedDocumentNode<{ job: JobInterface | null }, { id: string }> = gql`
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
    }
  }
`;
