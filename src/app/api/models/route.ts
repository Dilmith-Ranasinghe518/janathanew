import { NextRequest, NextResponse } from 'next/server';
import { escapeRegex, isAdmin, requireAdmin } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import VehicleModel from '@/models/VehicleModel';
import Part from '@/models/Part';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const brand = searchParams.get('brand');
    // Hidden items are only returned to a logged-in admin
    const includeHidden =
      (searchParams.get('includeHidden') === 'true' || searchParams.get('portal') === 'true') && isAdmin(request);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filter: Record<string, any> = {};

    // Filter hidden models on public requests
    if (!includeHidden) {
      filter.isVisible = { $ne: false };
    }

    if (brand && brand !== 'all') {
      filter.brand = { $regex: new RegExp(`^${escapeRegex(brand)}$`, 'i') };
    }

    const models = await VehicleModel.find(filter).sort({ brand: 1, name: 1 }).lean();

    // Dynamically calculate actual visible parts available for each model
    const modelsWithCount = await Promise.all(
      models.map(async (m) => {
        const count = await Part.countDocuments({
          vehicleModels: { $regex: new RegExp(escapeRegex(m.name), 'i') },
          isVisible: { $ne: false },
        });
        return {
          ...m,
          actualPartsCount: count,
        };
      })
    );

    return NextResponse.json(
      {
        success: true,
        data: modelsWithCount,
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        },
      }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch vehicle models';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;
    await connectToDatabase();
    const body = await request.json();

    if (!body.name || !body.brand || !body.generationYears) {
      return NextResponse.json(
        { success: false, error: 'Name, brand, and generation years are required.' },
        { status: 400 }
      );
    }

    const slug = body.slug || body.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const newModel = await VehicleModel.create({
      ...body,
      slug,
    });

    return NextResponse.json({ success: true, data: newModel }, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to create vehicle model';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
