import { registerCompany, getCompanyById, updateCompany } from '../../services/company.services.js';
import type { Resolvers } from '../../generated/graphql.js';

const companyResolver: Resolvers = {
  Query: {
    company: async (_parent, args) => {
      return getCompanyById(args.id);
    },
  },

  Mutation: {
    registerCompany: async (_parent, { input }, { user }) => {
      return registerCompany(input, user);
    },
    updateCompany: async (_parent, { input }, { user }) => {
      return updateCompany(input, user);
    },
  },
};

export default companyResolver;
