import type { Resolvers } from '../../generated/graphql.js';
import type { JobDocument } from '../../models/Job.model.js';
import { getCompanyById } from '../../services/company.services.js';
import { createJob, getAllJobs, getJobById, updateJob, deleteJob } from '../../services/job.services.js';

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
    jobs: async () => {
      return getAllJobs();
    },
    job: async (_parent, args) => {
      return getJobById(args.id);
    },
  },

  Job: {
    company: async (parent: JobDocument) => {
      return getCompanyById(parent.company.toString());
    },
    // employer: async (parent: JobDocument) => {
    //   return getUserById(parent.employer);
    // },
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
