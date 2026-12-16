import { UserModel } from '../models/User.model.js';
import ApiError from '../utils/ApiError.js';

export const getUserById = async (userId: string) => {
  const user = await UserModel.findById(userId);
  if (!user) {
    throw new ApiError('User not found', 'NOT_FOUND');
  }
  return user;
};
