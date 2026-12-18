import { HydratedDocument, Schema, model, type InferSchemaType } from 'mongoose';

const jobSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    employmentType: {
      type: String,
      enum: ['full-time', 'part-time', 'contract', 'internship'],
      required: true,
    },
    category: {
      type: String,
      default: 'Tech',
      required: true,
      trim: true,
      index: true,
    },
    salaryRange: {
      type: String,
      trim: true,
      default: 'Not provided',
    },
    company: {
      type: Schema.Types.ObjectId,
      ref: 'Company',
      required: true,
      index: true,
    },
    employer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['opened', 'closed'],
      default: 'opened',
      index: true,
    },
  },
  { timestamps: true },
);

jobSchema.index({ title: 'text', description: 'text', category: 'text' });

export type JobDocument = HydratedDocument<InferSchemaType<typeof jobSchema>>;
export const JobModel = model('Job', jobSchema);
