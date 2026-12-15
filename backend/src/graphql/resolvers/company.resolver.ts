import { getCompanyById } from '../../services/company.services.js';
import type { Resolvers } from '../../generated/graphql.js';
import { GraphQLError } from 'graphql';

const companyResolver: Resolvers = {
  Query: {
    company: async (_parent, args) => {
      const company = await getCompanyById(args.id);
      if (!company) throw new GraphQLError('Company not found');
      return company;
    },
  },
};

export default companyResolver;
