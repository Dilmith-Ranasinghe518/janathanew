import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IInquiry extends Document {
  name: string;
  phone: string;
  vehicleMake: string;
  vehicleModel: string;
  year?: string;
  partRequired: string;
  chassisNumber?: string;
  message?: string;
  status: 'new' | 'contacted' | 'resolved';
  createdAt: Date;
}

const InquirySchema: Schema<IInquiry> = new Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    vehicleMake: { type: String, required: true },
    vehicleModel: { type: String, required: true },
    year: { type: String },
    partRequired: { type: String, required: true },
    chassisNumber: { type: String },
    message: { type: String },
    status: { type: String, enum: ['new', 'contacted', 'resolved'], default: 'new' },
  },
  {
    timestamps: true,
  }
);

const Inquiry: Model<IInquiry> = mongoose.models.Inquiry || mongoose.model<IInquiry>('Inquiry', InquirySchema);

export default Inquiry;
