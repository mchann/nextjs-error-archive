import mongoose, { Schema, model, models } from 'mongoose';

export interface IErrorLog {
  title: string;
  category: string;      
  errorMessage: string;
  solution: string;
  status: string;     
  imageUrl?: string;
  userId: string;
  isDeleted: boolean; // <-- Tambahan untuk Soft Delete
}

const ErrorLogSchema = new Schema<IErrorLog>(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    errorMessage: { type: String, required: true },
    solution: { type: String, required: false, default: '' },
    status: { type: String, default: 'Unsolved' },
    imageUrl: { type: String, required: false, default: '' },
    userId: { type: String, required: true },
    isDeleted: { type: Boolean, default: false }, // <-- Tambahan untuk Soft Delete
  },
  { 
    timestamps: true 
  }
);

const ErrorLog = models.ErrorLog || model<IErrorLog>('ErrorLog', ErrorLogSchema);

export default ErrorLog;