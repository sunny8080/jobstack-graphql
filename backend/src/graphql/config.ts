import type { Request } from 'express';
import type { UserDocument } from '../models/User.model.js';
import { getCurrentUser } from '../utils/utils.js';
import { GraphQLError } from 'graphql';
import ApiError from '../utils/ApiError.js';

export interface GraphQLContext {
  user: UserDocument | null;
}

export async function createContext(req: Request): Promise<GraphQLContext> {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.replace('Bearer ', '') : null;

    // verify jwt and retrieve the user
    const user = token ? await getCurrentUser(token) : null;
    return { user };
  } catch (error) {
    throw new ApiError('Invalid or expired token', 'UNAUTHENTICATED');
  }
}
