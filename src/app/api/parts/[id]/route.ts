import { NextRequest, NextResponse } from 'next/server';
import { isAdmin, requireAdmin } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Part from '@/models/Part';
import mongoose from 'mongoose';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectToDatabase();
    const { id } = await params;

    const { searchParams } = new URL(request.url);
    const includeHidden =
      (searchParams.get('includeHidden') === 'true' || searchParams.get('portal') === 'true') && isAdmin(request);

    let part = null;
    if (mongoose.Types.ObjectId.isValid(id)) {
      part = await Part.findById(id).lean();
    }

    if (!part) {
      part = await Part.findOne({ partNumber: id }).lean();
    }

    if (!part || (part.isVisible === false && !includeHidden)) {
      return NextResponse.json({ success: false, error: 'Part not found' }, { status: 404 });
    }

    // Also get related parts for same vehicle model or category (excluding hidden)
    const relatedParts = await Part.find({
      _id: { $ne: part._id },
      isVisible: { $ne: false },
      $or: [
        { vehicleModels: { $in: part.vehicleModels } },
        { category: part.category },
      ],
    })
      .limit(4)
      .lean();

    return NextResponse.json(
      {
        success: true,
        data: part,
        related: relatedParts,
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        },
      }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch part';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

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

    const updated = await Part.findByIdAndUpdate(
      id,
      { $set: body },
      { new: true, runValidators: false, strict: false }
    );
    if (!updated) {
      return NextResponse.json({ success: false, error: 'Part not found' }, { status: 404 });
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
    const message = error instanceof Error ? error.message : 'Failed to update part';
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

    const deleted = await Part.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: 'Part not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Part deleted successfully' });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to delete part';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
