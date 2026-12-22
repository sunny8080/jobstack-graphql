import { RegisterCompanyInput, UpdateCompanyInput } from '../generated/graphql.js';
import { CompanyModel } from '../models/Company.model.js';
import { UserDocument } from '../models/User.model.js';
import ApiError from '../utils/ApiError.js';
import { requiresAuth, requiresEmployer } from '../utils/utils.js';

export const getCompanyById = async (companyId: string) => {
  const company = await CompanyModel.findById(companyId);
  if (!company) {
    throw new ApiError('Company not found', 'NOT_FOUND');
  }
  return company;
};

export const registerCompany = async (input: RegisterCompanyInput, user: UserDocument | null) => {
  requiresAuth(user);
  requiresEmployer(user);

  try {
    const name = input.name?.trim();
    const website = input.website?.trim();
    const description = input.description?.trim();

    if (!name) {
      throw new ApiError('Company name is required', 'BAD_USER_INPUT');
    }
    if (name.length > 150) {
      throw new ApiError('Company name must be 150 characters or fewer', 'BAD_USER_INPUT');
    }
    if (description && description.length > 2000) {
      throw new ApiError('Company description must be 2000 characters or fewer', 'BAD_USER_INPUT');
    }

    const ownedCompany = await CompanyModel.findOne({ owner: user!._id });
    if (ownedCompany) {
      throw new ApiError('User already has a company', 'BAD_USER_INPUT');
    }

    const company = await CompanyModel.create({
      name,
      website: website || undefined,
      description: description || undefined,
      owner: user!._id,
    });
    return company;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const updateCompany = async (input: UpdateCompanyInput, user: UserDocument | null) => {
  requiresAuth(user);
  requiresEmployer(user);

  const updates: {
    name?: string;
    website?: string | null;
    description?: string | null;
  } = {};

  if (input.name !== undefined && input.name !== null) {
    const name = input.name.trim();
    if (!name || name.length > 150) {
      throw new ApiError('Company name must be between 1 and 150 characters', 'BAD_USER_INPUT');
    }
    updates.name = name;
  }
  if (input.website !== undefined) {
    updates.website = input.website?.trim() || null;
  }
  if (input.description !== undefined) {
    const description = input.description?.trim() || null;
    if (description && description.length > 2000) {
      throw new ApiError('Company description must be 2000 characters or fewer', 'BAD_USER_INPUT');
    }
    updates.description = description;
  }

  if (Object.keys(updates).length === 0) {
    throw new ApiError('At least one field must be provided', 'BAD_USER_INPUT');
  }

  const company = await CompanyModel.findOneAndUpdate({ owner: user!._id }, updates, {
    new: true,
    runValidators: true,
  });
  if (!company) {
    throw new ApiError('Company not found', 'NOT_FOUND');
  }
  return company;
};

export const getCurrentUserCompany = async (user: UserDocument | null) => {
  try {
    requiresAuth(user);
    requiresEmployer(user);

    const company = await CompanyModel.findOne({ owner: user!._id });
    // if (!company) {
    //   throw new ApiError('Company not found', 'NOT_FOUND');
    // }
    return company;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};
