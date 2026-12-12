import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import { connectDatabase } from './config/db.js';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import http from 'node:http';

import { ApolloServer } from '@apollo/server';
import { expressMiddleware as apolloMiddleware } from '@as-integrations/express5';
import { ApolloServerPluginDrainHttpServer } from '@apollo/server/plugin/drainHttpServer';
import { createContext, GraphQLContext } from './graphql/config.js';

export const __filename = fileURLToPath(import.meta.url);
export const __dirname = path.dirname(__filename);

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

const books = [
  {
    title: 'The Awakening',
    author: 'Kate Chopin',
  },
  {
    title: 'City of Glass',
    author: 'Paul Auster',
  },
];

const typeDefs = `#graphql
  type Book {
    title: String
    author: String
  }

  type Query {
    books: [Book]
  }
`;

const resolvers = {
  Query: {
    books: () => books,
  },
};

// Apollo server
const apolloServer = new ApolloServer<GraphQLContext>({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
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
app.get('/api/health', (req, res) => {
  res.send({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.send('Hello from JobStack backend');
});

try {
  await connectDatabase();

  httpServer.listen(PORT, () => {
    console.info(`⚙️ Server is running at : http://localhost:${PORT}`);
    console.info(`🚀 GraphQL is running at : http://localhost:${PORT}/graphql`);
  });
} catch (error) {
  console.error('Failed to start server : ', error);
  process.exit(1);
}
