import jwt from 'jsonwebtoken';
import { UserDocument, UserModel } from '../models/User.model.js';
import ApiError from './ApiError.js';

export const generateToken = (userId: string, userEmail: string) => {
  return jwt.sign(
    {
      id: userId,
      email: userEmail,
    },
    process.env.JWT_TOKEN_SECRET!,
    {
      expiresIn: '30d',
    },
  );
};

export const getCurrentUser = async (token: string): Promise<UserDocument | null> => {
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

export const requiresAuth = (user: UserDocument | null) => {
  if (!user) {
    throw new ApiError('Please login first', 'UNAUTHENTICATED');
  }
};

export const requiresEmployer = (user: UserDocument | null) => {
  if (!user) {
    throw new ApiError('Please login first', 'UNAUTHENTICATED');
  }
  if (user.role !== 'employer') {
    throw new ApiError('Unauthorized access!', 'FORBIDDEN');
  }
};

export const requiresCandidate = (user: UserDocument | null) => {
  if (!user) {
    throw new ApiError('Please login first', 'UNAUTHENTICATED');
  }
  if (user.role !== 'candidate') {
    throw new ApiError('Unauthorized access!', 'FORBIDDEN');
  }
};
