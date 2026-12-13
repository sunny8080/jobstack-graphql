import { CompanyModel } from '../models/Company.model.js';
import type { Types } from 'mongoose';

export const getCompanyById = async (companyId: Types.ObjectId) => {
  return CompanyModel.findById(companyId);
};
