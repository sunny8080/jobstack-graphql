import { getCompanyById } from '../../services/company.services.js';

const companyResolver = {
  Query: {
    company: async (_parent: unknown, args: any) => {
      return getCompanyById(args.id);
    },
  },
};

export default companyResolver;
