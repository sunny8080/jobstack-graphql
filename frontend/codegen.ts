/// <reference types="node" />

import type { CodegenConfig } from '@graphql-codegen/cli';
import 'dotenv/config';

const config: CodegenConfig = {
  // schema: '../backend/src/graphql/schema/**/*.graphql',
  // schema: 'http://localhost:3000/graphql',
  schema: process.env.CODEGEN_SCHEMA,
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
