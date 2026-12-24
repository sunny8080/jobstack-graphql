import type { Resolvers } from '../../generated/graphql.js';
import { applyForJob, getSentApplications, getReceivedApplications, getApplications } from '../../services/application.services.js';
import ApiError from '../../utils/ApiError.js';

const applicationResolver: Resolvers = {
  ApplicationStatus: {
    SUBMITTED: 'submitted',
    REVIEWED: 'reviewed',
    SHORTLISTED: 'shortlisted',
    REJECTED: 'rejected',
  },

  Query: {
    getSentApplications: async (_, __, { user }) => {
      return getSentApplications(user);
    },
    getReceivedApplications: async (_, { jobId }, { user }) => {
      return getReceivedApplications(jobId, user);
    },
    getApplications: async (_, { jobId }, { user }) => {
      return getApplications(jobId, user);
    },
  },

  Mutation: {
    applyForJob: async (_, { input }, { user }) => {
      return applyForJob(input, user);
    },
  },

  Application: {
    candidate: async (parent, _args, { userLoader }) => {
      const candidate = await userLoader.load(parent.candidate.toString());
      if (!candidate) throw new ApiError('User not found', 'NOT_FOUND');
      return candidate;
    },
    job: async (parent, _args, { jobLoader }) => {
      const job = await jobLoader.load(parent.job.toString());
      if (!job) throw new ApiError('Job not found', 'NOT_FOUND');
      return job;
    },
  },
};

export default applicationResolver;
