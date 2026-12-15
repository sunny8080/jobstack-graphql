import type { Resolvers } from '../../generated/graphql.js';

const userResolvers: Resolvers = {
  // Enum Resolver
  UserRole: {
    CANDIDATE: 'candidate',
    EMPLOYER: 'employer',
  },

  // Graphql Query defined in user schema
  Query: {},
};

export default userResolvers;
