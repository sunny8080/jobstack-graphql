import { CreateJobInput, EmploymentType, UpdateJobInput } from '../generated/graphql.js';
import { ApplicationModel } from '../models/Application.model.js';
import { CompanyModel } from '../models/Company.model.js';
import { JobModel } from '../models/Job.model.js';
import { UserDocument } from '../models/User.model.js';
import ApiError from '../utils/ApiError.js';
import { requiresAuth, requiresEmployer } from '../utils/utils.js';

export const getAllJobs = async (offset: number, limit: number) => {
  try {
    offset = Math.max(offset, 0);
    limit = Math.min(limit ? limit : 10, 20);

    const jobsQuery = JobModel.find({
      status: 'opened',
    })
      .sort({ createdAt: -1, _id: -1 })
      .skip(offset)
      .limit(limit)
      .lean()
      .exec();

    const [jobs, totalCount] = await Promise.all([jobsQuery, JobModel.countDocuments({ status: 'opened' }).exec()]);
    const currentPage = Math.floor(offset / limit) + 1;
    const totalPages = Math.ceil(totalCount / limit);

    return {
      jobs,
      totalCount,
      currentPage,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPreviousPage: currentPage > 1 && totalPages > 0,
    };
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const getJobById = async (jobId: string, user: UserDocument | null) => {
  try {
    const job = await JobModel.findById(jobId);
    if (!job) throw new ApiError('Job not found', 'BAD_USER_INPUT');

    //   const job = {
    //   ...createdJob.toObject(),
    //   applicationCount: 0,
    // };

    const isApplied = user?.role === 'candidate' ? Boolean(await ApplicationModel.exists({ job: job._id, candidate: user._id })) : undefined;

    let normJob = {
      ...job.toObject(),
      ...(isApplied && { isApplied }),
    };
    return normJob;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const createJob = async (input: CreateJobInput, user: UserDocument | null) => {
  requiresAuth(user);
  requiresEmployer(user);

  try {
    const title = input.title.trim();
    const description = input.description.trim();
    const location = input.location.trim();
    const category = input.category.trim();
    const salaryRange = input.salaryRange?.trim();
    const employmentType = input.employmentType;
    if (!title || title.length > 160 || !description || !location || !category) {
      throw new ApiError('Please provide valid job details', 'BAD_USER_INPUT');
    }

    const company = await CompanyModel.findOne({ owner: user!._id });
    if (!company) {
      throw new ApiError('Register a company before creating jobs', 'BAD_USER_INPUT');
    }

    const createdJob = await JobModel.create({
      title,
      description,
      location,
      employmentType,
      category,
      salaryRange: salaryRange || undefined,
      company: company._id,
      employer: user!._id,
    });

    const job = {
      ...createdJob.toObject(),
      applicationCount: 0,
    };

    return job;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const updateJob = async (input: UpdateJobInput, user: UserDocument | null) => {
  requiresAuth(user);
  requiresEmployer(user);

  try {
    const updates: Record<string, string> = {};
    const jobId = input.id;

    if (!jobId) {
      throw new ApiError('Please select a job first', 'BAD_USER_INPUT');
    }

    if (input.title !== undefined && input.title !== null) {
      const title = input.title.trim();
      if (!title || title.length > 160) throw new ApiError('Please provide a valid job title', 'BAD_USER_INPUT');
      updates.title = title;
    }

    if (input.description !== undefined && input.description !== null) {
      const description = input.description.trim();
      if (!description) throw new ApiError('Job description cannot be empty', 'BAD_USER_INPUT');
      updates.description = description;
    }

    if (input.location !== undefined && input.location !== null) {
      const location = input.location.trim();
      if (!location) throw new ApiError('Job location cannot be empty', 'BAD_USER_INPUT');
      updates.location = location;
    }

    if (input.employmentType !== undefined && input.employmentType !== null) {
      updates.employmentType = input.employmentType.toLowerCase().replace('_', '-');
    }

    if (input.category !== undefined && input.category !== null) {
      const category = input.category.trim();
      if (!category) throw new ApiError('Job category cannot be empty', 'BAD_USER_INPUT');
      updates.category = category;
    }

    if (input.salaryRange !== undefined && input.salaryRange !== null) {
      updates.salaryRange = input.salaryRange.trim();
    }

    if (Object.keys(updates).length === 0) {
      throw new ApiError('At least one field must be provided', 'BAD_USER_INPUT');
    }

    const job = await JobModel.findOneAndUpdate({ _id: jobId, employer: user!._id }, updates, {
      returnDocument: 'after',
      runValidators: true,
    });
    if (!job) throw new ApiError('Job not found', 'NOT_FOUND');
    return job;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const deleteJob = async (jobId: string, user: UserDocument | null) => {
  requiresAuth(user);
  requiresEmployer(user);

  try {
    const job = await JobModel.findOneAndDelete({ _id: jobId, employer: user!._id });
    if (!job) throw new ApiError('Job not found', 'NOT_FOUND');

    // Delete all applications related to this job
    await ApplicationModel.deleteMany({
      job: job._id,
    });
    return 'Job deleted successfully';
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};

export const getJobsPostedByCurrentEmployer = async (user: UserDocument | null) => {
  try {
    requiresAuth(user);
    requiresEmployer(user);

    // fetch jobs posted by current user
    const jobs = await JobModel.aggregate([
      {
        $match: {
          // posted by current user
          employer: user!._id,
        },
      },
      {
        $lookup: {
          // fetch all applications for a job and name this value as applications
          from: 'applications',
          localField: '_id',
          foreignField: 'job',
          as: 'applications',
        },
      },
      {
        // add new field applicationCount for the size of application array
        $addFields: {
          applicationCount: {
            $size: '$applications',
          },
        },
      },
      {
        // remove applications field, as we want only count
        $project: {
          applications: 0,
        },
      },
    ]).sort({ createdAt: -1 });
    return jobs;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError('Something went wrong!!', 'INTERNAL_SERVER_ERROR');
  }
};
