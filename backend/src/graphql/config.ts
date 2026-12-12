import type { Request } from 'express';

export interface GraphQLContext {
  user: {
    id: string;
    email: string;
  } | null;
}

export async function createContext(req: Request): Promise<GraphQLContext> {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.replace('Bearer ', '') : null;

  // verify jwt and retrieve the user
  const user = token ? await getUserFromToken(token) : null;
  return { user };
}

// TODO - update and move it to utils.ts
const getUserFromToken = async (token: string): Promise<{ id: string; email: string } | null> => {
  // for now
  return new Promise((resolve, reject) => {
    resolve({
      id: '12345',
      email: 'abc@gmail.com',
    });
  });
};
