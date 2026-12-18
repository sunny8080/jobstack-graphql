import { Types } from 'mongoose';

export type JobResolverParent = {
  _id: Types.ObjectId;
  title: string;
  description: string;
  location: string;
  employmentType: string;
  category: string;
  salaryRange: string;
  company: Types.ObjectId;
  employer: Types.ObjectId;
  status: string;
  applicationCount?: number;
  isApplied?: boolean;
};
