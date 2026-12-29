import { cache } from 'react';
import mongoose from 'mongoose';
import { escapeRegex } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import { initialVehicleModels } from '@/lib/seedData';
import Part, { type IPart } from '@/models/Part';
import VehicleModel from '@/models/VehicleModel';

export interface SeoPart {
  id: string;
  name: string;
  brand: string;
  category: string;
  vehicleModels: string[];
  description: string;
  specifications?: Record<string, string>;
  image: string;
  stock: number;
  isGenuine: boolean;
  warranty: string;
  updatedAt: Date | null;
}

export interface PublicPartCard {
  _id: string;
  name: string;
  brand: 'Perodua' | 'Proton' | 'Toyota' | 'Daihatsu';
  vehicleModels: string[];
  category: string;
  stock: number;
  image: string;
  description: string;
  isGenuine: boolean;
  warranty: string;
  isFeatured?: boolean;
  isVisible?: boolean;
}

export interface PublicModelItem {
  _id?: string;
  brand: 'Perodua' | 'Proton';
  name: string;
  slug: string;
  generationYears: string;
  popularPartsCount?: number;
  actualPartsCount?: number;
  description: string;
  image: string;
  accentColor?: string;
  isVisible?: boolean;
}

function toPublicCard(part: {
  _id: unknown;
  name: string;
  brand: string;
  vehicleModels?: string[];
  category: string;
  stock?: number;
  image: string;
  description?: string;
  isGenuine?: boolean;
  warranty?: string;
  isFeatured?: boolean;
  isVisible?: boolean;
}): PublicPartCard {
  return {
    _id: String(part._id),
    name: part.name,
    brand: (part.brand === 'Generic' ? 'Perodua' : part.brand) as PublicPartCard['brand'],
    vehicleModels: part.vehicleModels ?? [],
    category: part.category,
    stock: part.stock ?? 0,
    image: part.image,
    description: part.description ?? '',
    isGenuine: part.isGenuine !== false,
    warranty: part.warranty ?? '6 Months Genuine Warranty',
    isFeatured: Boolean(part.isFeatured),
    isVisible: part.isVisible !== false,
  };
}

function serializeSpecs(specs: unknown): Record<string, string> {
  if (!specs) return {};
  if (specs instanceof Map) {
    return Object.fromEntries(Array.from(specs.entries()).map(([k, v]) => [String(k), String(v)]));
  }
  if (typeof specs === 'object') {
    return Object.fromEntries(Object.entries(specs as Record<string, unknown>).map(([k, v]) => [k, String(v)]));
  }
  return {};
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
      specifications: serializeSpecs(part.specifications),
      image: part.image,
      stock: part.stock ?? 0,
      isGenuine: part.isGenuine !== false,
      warranty: part.warranty ?? '6 Months Genuine Warranty',
      updatedAt: part.updatedAt ?? null,
    };
  } catch (error) {
    console.error('SEO: failed to load part', id, error);
    return null;
  }
});

/** Loads a public part and up to 4 related public parts for SSR detail pages. */
export const getPublicPartWithRelated = cache(async (id: string) => {
  const part = await getPublicPart(id);
  if (!part) return null;

  try {
    await connectToDatabase();
    const excludedId = mongoose.Types.ObjectId.isValid(part.id)
      ? new mongoose.Types.ObjectId(part.id)
      : undefined;
    const relatedDocs = await Part.find({
      ...(excludedId ? { _id: { $ne: excludedId } } : {}),
      isVisible: { $ne: false },
      $or: [
        { vehicleModels: { $in: part.vehicleModels } },
        { category: part.category as IPart['category'] },
      ],
    })
      .limit(4)
      .lean();

    return {
      part: {
        _id: part.id,
        name: part.name,
        brand: (part.brand === 'Generic' ? 'Perodua' : part.brand) as PublicPartCard['brand'],
        vehicleModels: part.vehicleModels,
        category: part.category,
        stock: part.stock,
        image: part.image,
        description: part.description,
        specifications: part.specifications ?? {},
        isGenuine: part.isGenuine,
        warranty: part.warranty,
      },
      related: relatedDocs.map((doc) => toPublicCard(doc)),
    };
  } catch (error) {
    console.error('SEO: failed to load related parts', id, error);
    return {
      part: {
        _id: part.id,
        name: part.name,
        brand: (part.brand === 'Generic' ? 'Perodua' : part.brand) as PublicPartCard['brand'],
        vehicleModels: part.vehicleModels,
        category: part.category,
        stock: part.stock,
        image: part.image,
        description: part.description,
        specifications: part.specifications ?? {},
        isGenuine: part.isGenuine,
        warranty: part.warranty,
      },
      related: [],
    };
  }
});

/** Loads public parts for SSR pages (/ and /parts). */
export const getPublicParts = cache(async (limit = 100): Promise<PublicPartCard[]> => {
  try {
    await connectToDatabase();
    const parts = await Part.find({ isVisible: { $ne: false } })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
    return parts.map(toPublicCard);
  } catch (error) {
    console.error('SEO: failed to load public parts', error);
    return [];
  }
});

/** Loads visible vehicle models with fallback to seedData so SSR/static pages stay populated. */
export const getPublicModels = cache(async (): Promise<PublicModelItem[]> => {
  try {
    await connectToDatabase();
    const models = await VehicleModel.find({ isVisible: { $ne: false } })
      .sort({ brand: 1, name: 1 })
      .lean();

    if (models.length === 0) {
      return initialVehicleModels.map((m) => ({
        ...m,
        brand: m.brand as 'Perodua' | 'Proton',
        isVisible: true,
      }));
    }

    const partModels = await Part.find(
      { isVisible: { $ne: false } },
      { vehicleModels: 1 }
    ).lean();

    return models.map((m) => {
      const matcher = new RegExp(escapeRegex(m.name), 'i');
      const count = partModels.filter((p) =>
        p.vehicleModels?.some((vm) => matcher.test(vm))
      ).length;
      return {
        _id: String(m._id),
        brand: m.brand as 'Perodua' | 'Proton',
        name: m.name,
        slug: m.slug,
        generationYears: m.generationYears,
        popularPartsCount: m.popularPartsCount,
        actualPartsCount: count,
        description: m.description ?? '',
        image: m.image ?? '',
        accentColor: m.accentColor,
        isVisible: m.isVisible !== false,
      };
    });
  } catch (error) {
    console.error('SEO: failed to load vehicle models, using seed fallback', error);
    return initialVehicleModels.map((m) => ({
      ...m,
      brand: m.brand as 'Perodua' | 'Proton',
      isVisible: true,
    }));
  }
});

/** Finds a visible model by slug and loads all matching public parts. */
export const getPublicModelBySlug = cache(async (slug: string) => {
  const models = await getPublicModels();
  const model = models.find((m) => m.slug === slug);
  if (!model) return null;

  const target = model.name.toLowerCase().trim();
  const allParts = await getPublicParts(200);
  const matchingParts = allParts.filter((p) =>
    p.vehicleModels.some((v) => {
      const vm = v.toLowerCase().trim();
      if (vm === target || vm.includes(target) || target.includes(vm)) return true;
      const vTokens = vm.split(/[\/&,]+/).map((s) => s.trim());
      const tTokens = target.split(/[\/&,]+/).map((s) => s.trim());
      return vTokens.some((vp) => tTokens.some((tp) => vp === tp || vp.includes(tp) || tp.includes(vp)));
    })
  );

  return { model, parts: matchingParts };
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
