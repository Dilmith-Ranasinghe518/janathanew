import { NextRequest, NextResponse } from 'next/server';
import { getTrackingHistory, normaliseTrackingNo } from '@/lib/promptXpress';
import { rateLimit } from '@/lib/rateLimit';
import { RECAPTCHA_FAILED_MESSAGE, getClientIp, verifyRecaptcha } from '@/lib/recaptcha';

export const dynamic = 'force-dynamic';

// Looks up a Prompt Xpress consignment for the /tracking page
export async function POST(request: NextRequest) {
  // 30 lookups per visitor every 10 minutes
  const limit = rateLimit(`tracking:${getClientIp(request)}`, 30, 10 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      { success: false, error: 'Too many tracking lookups. Please wait a few minutes and try again.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  try {
    const body = await request.json();

    const trackingNo = normaliseTrackingNo(body?.trackingNo);
    if (!trackingNo) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid tracking number (letters and numbers only).' },
        { status: 400 }
      );
    }

    const captcha = await verifyRecaptcha(body?.recaptchaToken, 'tracking', request);
    if (!captcha.ok) {
      console.warn('Tracking lookup blocked by reCAPTCHA:', captcha.reason, captcha.score);
      return NextResponse.json({ success: false, error: RECAPTCHA_FAILED_MESSAGE }, { status: 403 });
    }

    const result = await getTrackingHistory(trackingNo);
    if (!result.found) {
      return NextResponse.json(
        {
          success: false,
          notFound: true,
          trackingNo,
          error: 'No delivery found for this tracking number yet. Please check the number, or try again later if it was just dispatched.',
        },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, trackingNo, events: result.events });
  } catch (error) {
    console.error('Tracking lookup failed:', error);
    return NextResponse.json(
      { success: false, error: 'The courier tracking service is not responding right now. Please try again shortly.' },
      { status: 502 }
    );
  }
}
