import DataLoader from 'dataloader';
import { type CompanyDocument, CompanyModel } from '../../models/Company.model.js';

export const createCompanyLoader = () => {
  const companyLoader = new DataLoader<string, CompanyDocument | null>(async (companyIds: readonly string[]) => {
    const companies = await CompanyModel.find({
      _id: {
        $in: companyIds,
      },
    });

    // map each company to it's id
    const companiesById = new Map(companies.map((comp) => [comp._id.toString(), comp]));

    return companyIds.map((cId) => companiesById.get(cId) ?? null);
  });

  return companyLoader;
};
