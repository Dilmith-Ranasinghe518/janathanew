import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOrderItem {
  partId: string;
  name: string;
  partNumber: string;
  priceLKR: number;
  quantity: number;
  image: string;
  brand: string;
}

export interface IOrder extends Document {
  orderNumber: string;
  customerName: string;
  phone: string;
  email?: string;
  district: string;
  deliveryAddress: string;
  notes?: string;
  items: IOrderItem[];
  subtotalLKR: number;
  deliveryFeeLKR: number;
  totalLKR: number;
  paymentMethod: 'cash_on_delivery' | 'bank_transfer' | 'online_card';
  status: 'pending' | 'confirmed' | 'dispatched' | 'delivered' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

const OrderSchema: Schema<IOrder> = new Schema(
  {
    orderNumber: { type: String, required: true, unique: true, index: true },
    customerName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    district: { type: String, required: true },
    deliveryAddress: { type: String, required: true },
    notes: { type: String },
    items: [
      {
        partId: { type: String, required: true },
        name: { type: String, required: true },
        partNumber: { type: String, required: true },
        priceLKR: { type: Number, required: true },
        quantity: { type: Number, required: true, min: 1 },
        image: { type: String, required: true },
        brand: { type: String, required: true },
      },
    ],
    subtotalLKR: { type: Number, required: true },
    deliveryFeeLKR: { type: Number, required: true, default: 650 },
    totalLKR: { type: Number, required: true },
    paymentMethod: {
      type: String,
      enum: ['cash_on_delivery', 'bank_transfer', 'online_card'],
      default: 'cash_on_delivery',
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'dispatched', 'delivered', 'cancelled'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

const Order: Model<IOrder> = mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);

export default Order;
