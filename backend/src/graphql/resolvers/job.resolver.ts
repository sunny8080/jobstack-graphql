import type { Resolvers } from '../../generated/graphql.js';
import { createJob, getAllJobs, getJobById, updateJob, deleteJob } from '../../services/job.services.js';
import { JobResolverParent } from '../../types/job.types.js';
import ApiError from '../../utils/ApiError.js';

const jobResolver: Resolvers = {
  // Enum resolver
  EmploymentType: {
    FULL_TIME: 'full-time',
    PART_TIME: 'part-time',
    CONTRACT: 'contract',
    INTERNSHIP: 'internship',
  },

  JobStatus: {
    OPENED: 'opened',
    CLOSED: 'closed',
  },

  Query: {
    // jobs: async (_parent: unknown, _args: any, _context: GraphQLContext) => {
    jobs: async (_, { offset, limit }) => {
      return getAllJobs(offset, limit);
    },
    job: async (_parent, args, { user }) => {
      return getJobById(args.id, user);
    },
  },

  Job: {
    id: (parent: JobResolverParent) => {
      return parent._id.toString();
    },
    company: async (parent: JobResolverParent, _args, { companyLoader }) => {
      // handle N+1 problem
      const company = await companyLoader.load(parent.company.toString());
      if (!company) {
        throw new ApiError('Company not found', 'NOT_FOUND');
      }
      return company;
    },
  },

  Mutation: {
    createJob: async (_, { input }, { user }) => {
      return createJob(input, user);
    },
    updateJob: async (_, { input }, { user }) => {
      return updateJob(input, user);
    },
    deleteJob: async (_, { id }, { user }) => {
      return deleteJob(id, user);
    },
  },
};

export default jobResolver;
