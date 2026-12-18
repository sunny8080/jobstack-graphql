import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  schema: '../backend/src/graphql/schema/**/*.graphql',
  // schema: 'http://localhost:3000/graphql',
  documents: ['src/**/*.{ts,tsx,graphql}', '!src/generated/**'],
  generates: {
    './src/generated/': {
      preset: 'client',
      config: {
        useTypeImports: true,
      },
    },
  },
  watch: true,
};

export default config;
