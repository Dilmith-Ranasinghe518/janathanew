import { NextRequest, NextResponse } from 'next/server';
import { setSessionCookie, verifyAdminCredentials } from '@/lib/auth';
import { rateLimit, resetRateLimit } from '@/lib/rateLimit';
import { RECAPTCHA_FAILED_MESSAGE, getClientIp, verifyRecaptcha } from '@/lib/recaptcha';

// Brute-force protection: 5 attempts per visitor every 15 minutes
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

export async function POST(request: NextRequest) {
  const limitKey = `login:${getClientIp(request)}`;
  const limit = rateLimit(limitKey, MAX_ATTEMPTS, WINDOW_MS);
  if (!limit.allowed) {
    return NextResponse.json(
      { success: false, error: 'Too many login attempts. Please try again in 15 minutes.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    );
  }

  try {
    const body = await request.json();

    const captcha = await verifyRecaptcha(body?.recaptchaToken, 'portal_login', request);
    if (!captcha.ok) {
      console.warn('Portal login blocked by reCAPTCHA:', captcha.reason, captcha.score);
      return NextResponse.json({ success: false, error: RECAPTCHA_FAILED_MESSAGE }, { status: 403 });
    }

    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password.trim() : '';

    if (verifyAdminCredentials(username, password)) {
      resetRateLimit(limitKey);
      const response = NextResponse.json({
        success: true,
        message: 'Authentication successful',
        user: { username, role: 'Administrator' },
      });
      setSessionCookie(response, username);
      return response;
    }

    return NextResponse.json(
      { success: false, error: 'Invalid username or password. Please try again.' },
      { status: 401 }
    );
  } catch (error: unknown) {
    console.error('Portal login error:', error);
    return NextResponse.json({ success: false, error: 'Authentication service error' }, { status: 500 });
  }
}
