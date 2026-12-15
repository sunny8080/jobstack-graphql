import { CompanyModel } from '../models/Company.model.js';

export const getCompanyById = async (companyId: string) => {
  return CompanyModel.findById(companyId);
};
