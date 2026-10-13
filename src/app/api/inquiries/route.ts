import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { connectToDatabase } from '@/lib/mongodb';
import Inquiry from '@/models/Inquiry';

export async function GET(request: NextRequest) {
  try {
    const denied = requireAdmin(request);
    if (denied) return denied;
    await connectToDatabase();
    const inquiries = await Inquiry.find({}).sort({ createdAt: -1 }).limit(100).lean();
    return NextResponse.json({ success: true, data: inquiries });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to fetch inquiries';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();
    const body = await request.json();

    const { name, phone, vehicleMake, vehicleModel, year, partRequired, chassisNumber, message } = body;

    if (!name || !phone || !vehicleMake || !vehicleModel || !partRequired) {
      return NextResponse.json(
        { success: false, error: 'Please fill in all required inquiry fields.' },
        { status: 400 }
      );
    }

    const inquiry = await Inquiry.create({
      name,
      phone,
      vehicleMake,
      vehicleModel,
      year,
      partRequired,
      chassisNumber,
      message,
      status: 'new',
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Inquiry received. Our technical team will reach out shortly.',
        data: inquiry,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Failed to submit inquiry';
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
