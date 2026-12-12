import { GraphQLContext } from '../config.js';
import type { GraphQLResolveInfo } from 'graphql';

interface User {
  id: string;
  name: string;
  email: string;
}

const userResolvers = {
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
      };
    },
  },
};

export default userResolvers;
