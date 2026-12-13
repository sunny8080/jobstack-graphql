import { JobModel } from '../models/Job.model.js';

export const getAllJobs = async () => {
  return JobModel.find({}).sort({ createdAt: -1 });
};
