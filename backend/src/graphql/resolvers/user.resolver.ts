import type { Resolvers } from '../../generated/graphql.js';
import { getSentApplications } from '../../services/application.services.js';
import { getCurrentUserCompany } from '../../services/company.services.js';
import { getJobsPostedByCurrentEmployer } from '../../services/job.services.js';
import { getCurrentLoggedUser } from '../../services/user.services.js';

const userResolvers: Resolvers = {
  // Enum Resolver
  UserRole: {
    CANDIDATE: 'candidate',
    EMPLOYER: 'employer',
  },

  // Graphql Query defined in user schema
  Query: {
    getCurrentUser: (_, __, { user }) => {
      return getCurrentLoggedUser(user);
    },
  },

  User: {
    company: async (_, __, { user }) => {
      return getCurrentUserCompany(user);
    },
    postedJobs: async (_, __, { user }) => {
      return getJobsPostedByCurrentEmployer(user);
    },
    applications: async (_, __, { user }) => {
      return getSentApplications(user);
    },
  },
};

export default userResolvers;
