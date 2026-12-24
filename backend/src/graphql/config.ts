import type { Request } from 'express';
import type { UserDocument } from '../models/User.model.js';
import { getCurrentUser } from '../utils/utils.js';
import ApiError from '../utils/ApiError.js';
import { createCompanyLoader } from './loaders/company.loader.js';
import type DataLoader from 'dataloader';
import type { CompanyDocument } from '../models/Company.model.js';
import type { JobDocument } from '../models/Job.model.js';
import { createJobLoader } from './loaders/job.loader.js';
import { createUserLoader } from './loaders/user.loader.js';

export interface GraphQLContext {
  user: UserDocument | null;
  companyLoader: DataLoader<string, CompanyDocument | null>;
  jobLoader: DataLoader<string, JobDocument | null>;
  userLoader: DataLoader<string, UserDocument | null>;
}

export async function createContext(req: Request): Promise<GraphQLContext> {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith('Bearer ') ? authHeader.replace('Bearer ', '') : null;

    // verify jwt and retrieve the user
    const user = token ? await getCurrentUser(token) : null;
    return {
      user,
      companyLoader: createCompanyLoader(),
      jobLoader: createJobLoader(),
      userLoader: createUserLoader(),
    };
  } catch (error) {
    throw new ApiError('Invalid or expired token', 'UNAUTHENTICATED');
  }
}
