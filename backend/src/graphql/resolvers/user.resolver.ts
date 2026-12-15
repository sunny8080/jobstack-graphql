import type { Resolvers } from '../../generated/graphql.js';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const userResolvers: Resolvers = {
  // Enum Resolver
  UserRole: {
    CANDIDATE: 'candidate',
    EMPLOYER: 'employer',
  },

  // Graphql Query defined in user schema
  Query: {
    me: (parent, args, context, info) => {
      // console.log(parent);
      // console.log(args);
      // console.log(context.user);
      // console.log(info.fieldName);

      return {
        id: '12345',
        email: 'abc@gmail.com',
        name: 'Sunny',
        role: 'candidate',
      };
    },
  },
};

export default userResolvers;
