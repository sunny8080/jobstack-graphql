import DataLoader from 'dataloader';
import { UserModel, type UserDocument } from '../../models/User.model.js';

export const createUserLoader = () =>
  new DataLoader<string, UserDocument | null>(async (userIds: readonly string[]) => {
    const users = await UserModel.find({ _id: { $in: [...userIds] } });
    const usersById = new Map(users.map((user) => [user._id.toString(), user]));
    return userIds.map((userId) => usersById.get(userId) ?? null);
  });
