import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IVehicleModel extends Document {
  brand: 'Perodua' | 'Proton';
  name: string;
  slug: string;
  generationYears: string;
  popularPartsCount?: number;
  description?: string;
  image?: string;
  accentColor?: string;
  isVisible?: boolean;
}

const VehicleModelSchema: Schema<IVehicleModel> = new Schema(
  {
    brand: { type: String, required: true, enum: ['Perodua', 'Proton'] },
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true, index: true },
    generationYears: { type: String, required: true },
    popularPartsCount: { type: Number, default: 0 },
    description: { type: String },
    image: { type: String },
    accentColor: { type: String },
    isVisible: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

const VehicleModel: Model<IVehicleModel> =
  mongoose.models.VehicleModel || mongoose.model<IVehicleModel>('VehicleModel', VehicleModelSchema);

export default VehicleModel;
