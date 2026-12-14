import type { JobDocument } from '../../models/Job.model.js';
import { getCompanyById } from '../../services/company.services.js';
import { getAllJobs, getJobById } from '../../services/job.services.js';
import { getUserById } from '../../services/user.services.js';
import { GraphQLContext } from '../config.js';

const jobResolver = {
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
    jobs: async (_parent: unknown, _args: any, _context: GraphQLContext) => {
      return getAllJobs();
    },
    job: async (_parent: unknown, args: any) => {
      return getJobById(args.id);
    },
  },

  Job: {
    company: async (parent: JobDocument) => {
      return getCompanyById(parent.company);
    },
    // employer: async (parent: JobDocument) => {
    //   return getUserById(parent.employer);
    // },
  },
};

export default jobResolver;
