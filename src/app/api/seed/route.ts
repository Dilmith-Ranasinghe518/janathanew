import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Part from '@/models/Part';
import VehicleModel from '@/models/VehicleModel';
import { initialParts, initialVehicleModels } from '@/lib/seedData';

export async function GET(request: NextRequest) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;
    await connectToDatabase();
    const count = await Part.countDocuments();
    if (count === 0) {
      await Part.insertMany(initialParts);
      await VehicleModel.insertMany(initialVehicleModels);
      return NextResponse.json({ success: true, message: 'Database initialized and seeded.' });
    }
    return NextResponse.json({ success: true, message: `Database already populated with ${count} parts.` });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to seed database';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;
    await connectToDatabase();
    await Part.deleteMany({});
    await VehicleModel.deleteMany({});
    await Part.insertMany(initialParts);
    await VehicleModel.insertMany(initialVehicleModels);
    return NextResponse.json({
      success: true,
      message: `Database re-seeded successfully with ${initialParts.length} parts and ${initialVehicleModels.length} models.`,
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to reseed database';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
