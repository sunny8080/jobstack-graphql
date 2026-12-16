import { Schema, model, type InferSchemaType } from 'mongoose';

const applicationSchema = new Schema(
  {
    job: {
      type: Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
      index: true,
    },
    candidate: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    message: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
    },
    status: {
      type: String,
      enum: ['submitted', 'reviewed', 'shortlisted', 'rejected'],
      default: 'submitted',
    },
  },
  { timestamps: true },
);

applicationSchema.index({ job: 1, candidate: 1 }, { unique: true });

export type ApplicationDocument = InferSchemaType<typeof applicationSchema>;
export const ApplicationModel = model('Application', applicationSchema);
