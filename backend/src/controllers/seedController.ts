import type { Request, Response } from 'express';
import companies from '../data/company.json' with { type: 'json' };
import jobs from '../data/jobs.json' with { type: 'json' };
import users from '../data/users.json' with { type: 'json' };
import { CompanyModel } from '../models/Company.model.js';
import { JobModel } from '../models/Job.model.js';
import { UserModel } from '../models/User.model.js';

export async function seedDatabase(_req: Request, res: Response) {
  try {
    await UserModel.bulkWrite(
      users.map((user) => ({
        updateOne: {
          filter: {
            _id: user._id,
          },
          update: {
            $set: user,
          },
          upsert: true,
        },
      })),
    );

    await CompanyModel.bulkWrite(
      companies.map((company) => ({
        updateOne: {
          filter: { _id: company._id },
          update: {
            $set: company,
          },
          upsert: true,
        },
      })),
    );

    await JobModel.bulkWrite(
      jobs.map((job) => ({
        updateOne: {
          filter: { _id: job._id },
          update: {
            $set: job,
          },
          upsert: true,
        },
      })),
    );

    return res.status(200).json({
      message: 'Seed data loaded successfully.',
      counts: {
        users: users.length,
        companies: companies.length,
        jobs: jobs.length,
      },
    });
  } catch (error) {
    console.error('Database seeding failed:', error);
    return res.status(500).json({ message: 'Database seeding failed.' });
  }
}
