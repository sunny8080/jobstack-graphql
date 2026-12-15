import { GraphQLError } from 'graphql';
import { UserDocument, UserModel } from '../models/User.model.js';
import ApiError from '../utils/ApiError.js';
import { generateToken, requiresAuth } from '../utils/utils.js';

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: string;
}

export const registerUser = async (input: RegisterInput) => {
  try {
    let { name, email, password, role } = input;
    name = name.trim().toLowerCase();
    email = email.trim().toLowerCase();
    password = password.trim();
    role = role.trim().toLowerCase();

    if (!(name && email && password && role)) {
      throw new ApiError('Some data are missing!', 'BAD_USER_INPUT');
    }

    if (!(role === 'candidate' || role === 'employer')) {
      throw new ApiError('Invalid role!', 'BAD_USER_INPUT');
    }

    if (password.length < 8) {
      throw new ApiError('Password must have at least 8 chars', 'BAD_USER_INPUT');
    }

    // check if user exist
    const userExist = await UserModel.findOne({ email });

    if (userExist) {
      throw new ApiError('User already exits, try to login!', 'BAD_USER_INPUT');
    }

    let user = await UserModel.create({ name, email, password, role });
    const token = generateToken(user._id.toString(), user.email);
    return {
      user,
      token,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    email = email.trim().toLowerCase();
    password = password.trim();

    if (!(email && password)) {
      throw new ApiError('Some data are missing!', 'BAD_USER_INPUT');
    }

    const user = await UserModel.findOne({ email }).select('+password');

    if (!user) {
      throw new ApiError('Invalid email or password!', 'UNAUTHENTICATED');
    }

    if (!(await user.isPasswordCorrect(password))) {
      throw new ApiError('Invalid email or password!', 'UNAUTHENTICATED');
    }

    const token = generateToken(user._id.toString(), user.email);
    return {
      user,
      token,
    };
  } catch (error) {
    if (error instanceof GraphQLError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const logoutUser = (user: UserDocument | null) => {
  requiresAuth(user);
  return 'User logged out successfully!';
};
