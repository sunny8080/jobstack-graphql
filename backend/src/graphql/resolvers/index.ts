import { loadFilesSync, loadFiles } from '@graphql-tools/load-files';
import { mergeResolvers } from '@graphql-tools/merge';
import { resolve } from 'node:path';

const schemaPattern = process.env.NODE_ENV === 'production' ? 'dist/graphql/resolvers/**/*.js' : 'src/graphql/resolvers/**/*.ts';

const resolverModules = await loadFiles(resolve(process.cwd(), schemaPattern), {
  ignoreIndex: true,
});

export const resolvers = mergeResolvers(resolverModules);

// const resolversArray = loadFilesSync(resolve(process.cwd(), schemaPattern), {
//   ignoreIndex: true,
//   useRequire: false,
// });
// export const resolvers = mergeResolvers(resolversArray);

// import { userResolvers } from './user.resolver.js';
// import { mergeResolvers } from '@graphql-tools/merge';
// export const resolvers = mergeResolvers([userResolvers]);
