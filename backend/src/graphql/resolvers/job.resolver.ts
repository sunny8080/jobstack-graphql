import { GraphQLError } from 'graphql';
import type { Resolvers } from '../../generated/graphql.js';
import type { JobDocument } from '../../models/Job.model.js';
import { getCompanyById } from '../../services/company.services.js';
import { getAllJobs, getJobById } from '../../services/job.services.js';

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
      const job = await getJobById(args.id);
      if (!job) throw new GraphQLError('Job not found');
      return job;
    },
  },

  Job: {
    company: async (parent: JobDocument) => {
      const company = await getCompanyById(parent.company.toString());
      if (!company) throw new GraphQLError('Company not found');
      return company;
    },
    // employer: async (parent: JobDocument) => {
    //   return getUserById(parent.employer);
    // },
  },
};

export default jobResolver;
