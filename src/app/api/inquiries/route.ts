import { after, NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { sendInquiryNotification } from '@/lib/email';
import { rateLimit } from '@/lib/rateLimit';
import { RECAPTCHA_FAILED_MESSAGE, getClientIp, verifyRecaptcha } from '@/lib/recaptcha';
import { connectToDatabase } from '@/lib/mongodb';
import Inquiry from '@/models/Inquiry';

export const maxDuration = 60;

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

// Max length per field; anything longer is rejected
const FIELD_LIMITS = {
  name: 80,
  phone: 20,
  vehicleMake: 40,
  vehicleModel: 60,
  year: 10,
  partRequired: 200,
  chassisNumber: 40,
  message: 1500,
} as const;

type InquiryField = keyof typeof FIELD_LIMITS;
const REQUIRED_FIELDS: InquiryField[] = ['name', 'phone', 'vehicleMake', 'vehicleModel', 'partRequired'];

export async function POST(request: NextRequest) {
  try {
    // 5 inquiries per visitor every 10 minutes
    const limit = rateLimit(`inquiry:${getClientIp(request)}`, 5, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { success: false, error: 'Too many inquiries sent. Please wait a few minutes or contact us on WhatsApp.' },
        { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
      );
    }

    const body = await request.json();

    const captcha = await verifyRecaptcha(body?.recaptchaToken, 'inquiry', request);
    if (!captcha.ok) {
      console.warn('Inquiry blocked by reCAPTCHA:', captcha.reason, captcha.score);
      return NextResponse.json({ success: false, error: RECAPTCHA_FAILED_MESSAGE }, { status: 403 });
    }

    // Accept only known string fields, trimmed and length-checked
    const clean: Partial<Record<InquiryField, string>> = {};
    for (const field of Object.keys(FIELD_LIMITS) as InquiryField[]) {
      const value = body?.[field];
      if (value === undefined || value === null || value === '') continue;
      if (typeof value !== 'string') {
        return NextResponse.json({ success: false, error: `Invalid ${field}.` }, { status: 400 });
      }
      const trimmed = value.trim();
      if (trimmed.length > FIELD_LIMITS[field]) {
        return NextResponse.json({ success: false, error: `${field} is too long.` }, { status: 400 });
      }
      if (trimmed) clean[field] = trimmed;
    }

    if (REQUIRED_FIELDS.some((field) => !clean[field])) {
      return NextResponse.json(
        { success: false, error: 'Please fill in all required inquiry fields.' },
        { status: 400 }
      );
    }

    if (!/^[0-9+\-()\s]{7,20}$/.test(clean.phone!)) {
      return NextResponse.json({ success: false, error: 'Please enter a valid phone number.' }, { status: 400 });
    }

    await connectToDatabase();
    const created = await Inquiry.create({ ...clean, status: 'new' });

    if (process.env.INQUIRY_EMAIL_ENABLED === 'true') {
      after(async () => {
        await sendInquiryNotification({
          id: String(created._id),
          name: clean.name!,
          phone: clean.phone!,
          vehicleMake: clean.vehicleMake!,
          vehicleModel: clean.vehicleModel!,
          year: clean.year,
          partRequired: clean.partRequired!,
          chassisNumber: clean.chassisNumber,
          message: clean.message,
        });
      });
    }

    return NextResponse.json(
      { success: true, message: 'Inquiry received. Our technical team will reach out shortly.' },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('Failed to submit inquiry:', error);
    return NextResponse.json({ success: false, error: 'Failed to submit inquiry' }, { status: 500 });
  }
}
