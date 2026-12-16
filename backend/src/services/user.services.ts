import { UserDocument, UserModel } from '../models/User.model.js';
import ApiError from '../utils/ApiError.js';
import { requiresAuth } from '../utils/utils.js';

export const getUserById = async (userId: string) => {
  try {
    const user = await UserModel.findById(userId);
    if (!user) {
      throw new ApiError('User not found', 'NOT_FOUND');
    }
    return user;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const getCurrentLoggedUser = (user: UserDocument | null): UserDocument => {
  try {
    requiresAuth(user);
    if (!user) {
      throw new ApiError('Login first!', 'UNAUTHENTICATED');
    }
    return user;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};
