import { loadFilesSync } from '@graphql-tools/load-files';
import { mergeTypeDefs } from '@graphql-tools/merge';
import { resolve } from 'node:path';

const schemaPattern = process.env.NODE_ENV === 'production' ? 'dist/graphql/schema/**/*.graphql' : 'src/graphql/schema/**/*.graphql';

const typesArray = loadFilesSync(resolve(process.cwd(), schemaPattern));
export const typeDefs = mergeTypeDefs(typesArray);
