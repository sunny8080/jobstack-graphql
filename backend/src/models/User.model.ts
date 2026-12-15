import { HydratedDocument, Model, Schema, model, type InferSchemaType } from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Enter valid email!'],
    },
    password: {
      type: String,
      required: true,
      select: false,
    },
    role: {
      type: String,
      enum: ['candidate', 'employer'],
      required: true,
      default: 'candidate',
    },
  },
  { timestamps: true },
);

// User middlewares to update password
userSchema.pre('save', async function () {
  if (!this.isModified('password') || !this.password) {
    return;
  }

  this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isPasswordCorrect = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

interface UserMethods {
  isPasswordCorrect(password: string): Promise<boolean>;
}

export type UserDocument = HydratedDocument<InferSchemaType<typeof userSchema>, UserMethods>;
export const UserModel = model<InferSchemaType<typeof userSchema>, Model<InferSchemaType<typeof userSchema>, {}, UserMethods>>('User', userSchema);
