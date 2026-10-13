import { cache } from 'react';
import mongoose from 'mongoose';
import { connectToDatabase } from '@/lib/mongodb';
import Part from '@/models/Part';

export interface SeoPart {
  id: string;
  name: string;
  brand: string;
  category: string;
  vehicleModels: string[];
  description: string;
  image: string;
  stock: number;
  updatedAt: Date | null;
}

/** Loads a publicly visible part for metadata / structured data (deduplicated per request). */
export const getPublicPart = cache(async (id: string): Promise<SeoPart | null> => {
  try {
    await connectToDatabase();
    let part = mongoose.Types.ObjectId.isValid(id) ? await Part.findById(id).lean() : null;
    if (!part) part = await Part.findOne({ partNumber: id }).lean();
    if (!part || part.isVisible === false) return null;

    return {
      id: String(part._id),
      name: part.name,
      brand: part.brand,
      category: part.category,
      vehicleModels: part.vehicleModels ?? [],
      description: part.description ?? '',
      image: part.image,
      stock: part.stock ?? 0,
      updatedAt: part.updatedAt ?? null,
    };
  } catch (error) {
    console.error('SEO: failed to load part', id, error);
    return null;
  }
});

/** All publicly visible parts, for the sitemap. */
export async function getPublicPartsForSitemap(): Promise<{ id: string; updatedAt: Date | null }[]> {
  try {
    await connectToDatabase();
    const parts = await Part.find({ isVisible: { $ne: false } }, { _id: 1, updatedAt: 1 }).lean();
    return parts.map((p) => ({ id: String(p._id), updatedAt: p.updatedAt ?? null }));
  } catch (error) {
    console.error('SEO: failed to load parts for sitemap', error);
    return [];
  }
}
