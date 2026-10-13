import { NextRequest, NextResponse } from 'next/server';
import { setSessionCookie, verifyAdminCredentials } from '@/lib/auth';

// Basic brute-force protection: max attempts per IP within the window (in-memory, per server instance)
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map<string, { count: number; firstAt: number }>();

function clientIp(request: NextRequest) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request: NextRequest) {
  const ip = clientIp(request);
  const now = Date.now();
  const record = attempts.get(ip);

  if (record && now - record.firstAt < WINDOW_MS && record.count >= MAX_ATTEMPTS) {
    return NextResponse.json(
      { success: false, error: 'Too many login attempts. Please try again in 15 minutes.' },
      { status: 429 }
    );
  }

  try {
    const body = await request.json();
    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password.trim() : '';

    if (verifyAdminCredentials(username, password)) {
      attempts.delete(ip);
      const response = NextResponse.json({
        success: true,
        message: 'Authentication successful',
        user: { username, role: 'Administrator' },
      });
      setSessionCookie(response, username);
      return response;
    }

    const fresh = !record || now - record.firstAt >= WINDOW_MS;
    attempts.set(ip, fresh ? { count: 1, firstAt: now } : { count: record.count + 1, firstAt: record.firstAt });

    return NextResponse.json(
      { success: false, error: 'Invalid username or password. Please try again.' },
      { status: 401 }
    );
  } catch (error: unknown) {
    console.error('Portal login error:', error);
    return NextResponse.json({ success: false, error: 'Authentication service error' }, { status: 500 });
  }
}
