import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import VehicleModel from '@/models/VehicleModel';
import Part from '@/models/Part';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const brand = searchParams.get('brand');

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filter: Record<string, any> = {};
    if (brand) {
      filter.brand = { $regex: new RegExp(`^${brand}$`, 'i') };
    }

    const models = await VehicleModel.find(filter).sort({ brand: 1, name: 1 }).lean();

    // Dynamically calculate actual parts available for each model
    const modelsWithCount = await Promise.all(
      models.map(async (m) => {
        const count = await Part.countDocuments({
          vehicleModels: { $regex: new RegExp(m.name, 'i') },
        });
        return {
          ...m,
          actualPartsCount: count || m.popularPartsCount || 10,
        };
      })
    );

    return NextResponse.json({
      success: true,
      data: modelsWithCount,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch vehicle models';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
