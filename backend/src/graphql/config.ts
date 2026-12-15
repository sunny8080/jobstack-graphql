import type { Request } from 'express';
import { UserModel, type UserDocument } from '../models/User.model.js';
import jwt from 'jsonwebtoken';

export interface GraphQLContext {
  user: UserDocument | null;
}

export async function createContext(req: Request): Promise<GraphQLContext> {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ') ? authHeader.replace('Bearer ', '') : null;

  // verify jwt and retrieve the user
  const user = token ? await getCurrentUser(token) : null;
  return { user };
}

const getCurrentUser = async (token: string): Promise<UserDocument | null> => {
  try {
    const decodedToken = jwt.verify(token, process.env.JWT_TOKEN_SECRET!);
    if (typeof decodedToken === 'string' || typeof decodedToken.id !== 'string') {
      throw new Error('Invalid access token payload');
    }

    const user = await UserModel.findById(decodedToken.id);
    if (!user) {
      throw new Error('Unauthenticated request');
    }
    return user;
  } catch (error) {
    throw new Error('Invalid access token');
  }
};
