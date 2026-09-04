import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IPart extends Document {
  name: string;
  partNumber?: string; // OEM Part number e.g. 17801-BZ010 (Optional)
  brand: 'Perodua' | 'Proton' | 'Toyota' | 'Daihatsu' | 'Generic';
  vehicleModels: string[]; // e.g. ['Axia', 'Bezza', 'Myvi']
  category: 'Engine' | 'Braking' | 'Suspension & Steering' | 'Transmission' | 'Electrical' | 'Filters & Fluids' | 'Body & Lighting' | 'Cooling System';
  priceLKR: number;
  originalPriceLKR?: number;
  stock: number;
  image: string;
  additionalImages?: string[];
  description: string;
  specifications: Record<string, string>;
  isGenuine: boolean;
  warranty: string;
  isFeatured: boolean;
  isVisible?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const PartSchema: Schema<IPart> = new Schema(
  {
    name: { type: String, required: true, trim: true },
    partNumber: { type: String, required: false, default: '', trim: true, index: true },
    brand: { type: String, required: true, enum: ['Perodua', 'Proton', 'Toyota', 'Daihatsu', 'Generic'] },
    vehicleModels: [{ type: String, required: true }],
    category: {
      type: String,
      required: true,
      enum: [
        'Engine',
        'Braking',
        'Suspension & Steering',
        'Transmission',
        'Electrical',
        'Filters & Fluids',
        'Body & Lighting',
        'Cooling System',
      ],
    },
    priceLKR: { type: Number, required: true, min: 0 },
    originalPriceLKR: { type: Number },
    stock: { type: Number, required: true, default: 10, min: 0 },
    image: { type: String, required: true },
    additionalImages: [{ type: String }],
    description: { type: String, required: true },
    specifications: { type: Map, of: String, default: {} },
    isGenuine: { type: Boolean, default: true },
    warranty: { type: String, default: '6 Months Genuine Warranty' },
    isFeatured: { type: Boolean, default: false },
    isVisible: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

// Search indexes
PartSchema.index({ name: 'text', partNumber: 'text', description: 'text' });

const Part: Model<IPart> = mongoose.models.Part || mongoose.model<IPart>('Part', PartSchema);

export default Part;
