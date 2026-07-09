import mongoose, { Schema, model, models } from 'mongoose';

export interface IUser {
  email: string;
  name: string;
  password?: string;
  image?: string;
  role: 'developer' | 'admin';
  apiToken?: string; 
}

const UserSchema = new Schema<IUser>(
  {
    email: { type: String, unique: true, required: true },
    name: { type: String, required: true },
    password: { type: String, required: false },
    image: { type: String, required: false },
    role: { type: String, enum: ['developer', 'admin'], default: 'developer' },
    apiToken: { type: String, default: null }, 
  },
  { timestamps: true }
);

const User = models.User || model<IUser>('User', UserSchema);

export default User;