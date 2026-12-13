import { UserDocument } from '../../models/User.model.js';
import type { GraphQLContext } from '../config.js';
import type { GraphQLResolveInfo } from 'graphql';

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

const userResolvers = {
  // Enum Resolver
  UserRole: {
    CANDIDATE: 'candidate',
    EMPLOYER: 'employer',
  },

  // Graphql Query defined in user schema
  Query: {
    me: (parent: unknown, args: any, context: GraphQLContext, info: GraphQLResolveInfo): User | null => {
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
