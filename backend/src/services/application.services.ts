import { ApplyForJobInput } from '../generated/graphql.js';
import { ApplicationModel } from '../models/Application.model.js';
import { JobModel } from '../models/Job.model.js';
import { UserDocument } from '../models/User.model.js';
import ApiError from '../utils/ApiError.js';
import { requiresAuth, requiresCandidate, requiresEmployer } from '../utils/utils.js';

/**
 *
 * @param user current user
 * @returns return all application sent by a user candidate
 */
export const getSentApplications = async (user: UserDocument | null) => {
  try {
    requiresAuth(user);
    requiresCandidate(user);

    return ApplicationModel.find({ candidate: user!._id }).sort({ createdAt: -1 });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const getReceivedApplications = async (jobId: string, user: UserDocument | null) => {
  try {
    requiresAuth(user);
    requiresEmployer(user);

    const job = await JobModel.findOne({ _id: jobId, employer: user!._id });
    if (!job) throw new ApiError('Job not found', 'NOT_FOUND');

    return ApplicationModel.find({ job: job._id }).sort({ createdAt: -1 });
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const applyForJob = async (input: ApplyForJobInput, user: UserDocument | null) => {
  try {
    requiresAuth(user);
    requiresCandidate(user);

    const job = await JobModel.findById(input.jobId);
    if (!job) throw new ApiError('Job not found', 'NOT_FOUND');

    const existingApplication = await ApplicationModel.exists({
      job: job._id,
      candidate: user!._id,
    });
    if (existingApplication) {
      throw new ApiError('You have already applied for this job', 'BAD_USER_INPUT');
    }

    const message = input.message?.trim() ?? '';
    if (message.length > 2000) {
      throw new ApiError('Application message must be 2000 characters or fewer', 'BAD_USER_INPUT');
    }

    try {
      return await ApplicationModel.create({
        job: job._id,
        candidate: user!._id,
        message,
      });
    } catch (error) {
      if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
        throw new ApiError('You have already applied for this job', 'BAD_USER_INPUT');
      }
      throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
    }
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const getApplications = async (jobId: string, user: UserDocument | null) => {
  try {
    requiresAuth(user);
    requiresEmployer(user);

    const job = await JobModel.findOne({ _id: jobId, employer: user!._id });
    if (!job) {
      throw new ApiError('Job not found', 'NOT_FOUND');
    }

    const applications = await ApplicationModel.find({ job: job._id }).sort({ createdAt: -1 });
    return { job, applications };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};
