import type { Resolvers } from '../../generated/graphql.js';
import { loginUser, logoutUser, registerUser } from '../../services/auth.services.js';

const authResolvers: Resolvers = {
  Mutation: {
    register: async (_parent, { input }) => {
      return registerUser(input);
    },

    login: async (_parent, { input }) => {
      return loginUser(input.email, input.password);
    },

    logout: async (_, __, { user }) => {
      return logoutUser(user);
    },
  },
};

export default authResolvers;
