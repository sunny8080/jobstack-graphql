import { UserModel } from '../models/User.model.js';
import type { Types } from 'mongoose';

export const getUserById = async (userId: Types.ObjectId) => {
  return UserModel.findById(userId);
};
