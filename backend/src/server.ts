import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import { connectDatabase } from './config/db.js';
import cors from 'cors';
import path from 'node:path';
import http from 'node:http';

import { ApolloServer } from '@apollo/server';
import { expressMiddleware as apolloMiddleware } from '@as-integrations/express5';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { createContext, GraphQLContext } from './graphql/config.js';
import { typeDefs } from './graphql/schema/index.js';
import { resolvers } from './graphql/resolvers/index.js';
import { seedDatabase } from './controllers/seedController.js';

export const __filename = import.meta.filename;
export const __dirname = import.meta.dirname;

const app = express();
const httpServer = http.createServer(app);
const PORT = Number(process.env.PORT) || 3000;

// Global Middlewares
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
  cookieParser(),
  express.json({ limit: '10kb' }),
  express.urlencoded({ extended: true, limit: '10kb' }),
  express.static(path.join(__dirname, 'public')),
);

// Apollo server
const apolloServer = new ApolloServer<GraphQLContext>({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  introspection: process.env.NODE_ENV !== 'production',
});

await apolloServer.start();

// Global middlewares for graphql
app.use(
  '/graphql',
  apolloMiddleware(apolloServer, {
    context: async ({ req }) => createContext(req),
  }),
);

// REST endpoints
app.get('/health', (req, res) => {
  res.send({ status: 'ok' });
});

if (process.env.NODE_ENV !== 'production') {
  app.get('/seed', seedDatabase);
}

app.get('/', (_req, res) => {
  res.send('Hello from JobStack backend');
});

try {
  await connectDatabase();

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.info(`⚙️ Server is running at : http://localhost:${PORT}`);
    console.info(`🚀 GraphQL is running at : http://localhost:${PORT}/graphql`);
  });
} catch (error) {
  console.error('Failed to start server : ', error);
  process.exit(1);
}
