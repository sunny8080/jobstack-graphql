import DataLoader from 'dataloader';
import { JobModel, type JobDocument } from '../../models/Job.model.js';

export const createJobLoader = () =>
  new DataLoader<string, JobDocument | null>(async (jobIds: readonly string[]) => {
    const jobs = await JobModel.find({ _id: { $in: [...jobIds] } });
    const jobsById = new Map(jobs.map((job) => [job._id.toString(), job]));
    return jobIds.map((jobId) => jobsById.get(jobId) ?? null);
  });
