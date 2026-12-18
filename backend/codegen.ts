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
          // Job: './../models/Job.model.js#JobDocument',
          Job: './../types/job.types.js#JobResolverParent',
          Company: './../models/Company.model.js#CompanyDocument',
          User: './../models/User.model.js#UserDocument',
          Application: './../models/Application.model.js#ApplicationDocument',
        },
        enumValues: {
          EmploymentType: {
            FULL_TIME: 'full-time',
            PART_TIME: 'part-time',
            CONTRACT: 'contract',
            INTERNSHIP: 'internship',
          },
        },
      },
    },
  },
};

export default config;
