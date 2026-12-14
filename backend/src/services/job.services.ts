import { JobModel } from '../models/Job.model.js';

export const getAllJobs = async () => {
  return JobModel.find({}).sort({ createdAt: -1 });
};

export const getJobById = async (jobId: string)=>{
  return JobModel.findById(jobId);
}