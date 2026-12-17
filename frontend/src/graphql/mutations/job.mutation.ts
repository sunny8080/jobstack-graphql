import { graphql } from '../../generated';

export const CREATE_JOB = graphql(`
  mutation CreateJob($input: CreateJobInput!) {
    createJob(input: $input) {
      id
      title
      location
      employmentType
      category
      salaryRange
      status
      createdAt
      updatedAt
      description
    }
  }
`);

export const UPDATE_JOB = graphql(`
  mutation UpdateJob($input: UpdateJobInput!) {
    updateJob(input: $input) {
      id
      title
      location
      employmentType
      category
      salaryRange
      status
      createdAt
      updatedAt
      description
    }
  }
`);

export const DELETE_JOB = graphql(`
  mutation DeleteJob($id: ID!) {
    deleteJob(id: $id)
  }
`);
