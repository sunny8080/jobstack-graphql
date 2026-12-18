import type { Resolvers } from '../../generated/graphql.js';
import { applyForJob, getSentApplications, getReceivedApplications, getApplications } from '../../services/application.services.js';
import { getJobById } from '../../services/job.services.js';
import { getUserById } from '../../services/user.services.js';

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
    candidate: async (parent) => {
      return getUserById(parent.candidate.toString());
    },
    job: async (parent, _, { user }) => {
      return getJobById(parent.job.toString(), user);
    },
  },
};

export default applicationResolver;
