import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import VehicleModel from '@/models/VehicleModel';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;
    await connectToDatabase();
    const { id } = await params;
    const body = await request.json();

    const updated = await VehicleModel.findByIdAndUpdate(
      id,
      { $set: body },
      {
        new: true,
        runValidators: false,
        strict: false,
      }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Vehicle model not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: updated },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        },
      }
    );
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Failed to update vehicle model';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;
    await connectToDatabase();
    const { id } = await params;

    const deleted = await VehicleModel.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, error: 'Vehicle model not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Vehicle model deleted successfully',
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Failed to delete vehicle model';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
