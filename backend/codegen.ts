import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: 'src/graphql/schema/**/*.graphql',

  generates: {
    './src/generated/graphql.ts': {
      plugins: ['typescript', 'typescript-resolvers'],
      config: {
        contextType: '../graphql/config.js#GraphQLContext',
        useIndexSignature: true,
        mappers: {
          Job: './src/models/Job.model.ts#JobDocument',
          Company: './src/models/Company.model.ts#CompanyDocument',
          User: './src/models/User.model.ts#UserDocument',
        },
      },
    },
  },
};

export default config;
