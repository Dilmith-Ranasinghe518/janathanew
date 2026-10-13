import { NextRequest, NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// Lets the portal check on load whether the admin session cookie is still valid
export async function GET(request: NextRequest) {
  const session = getAdminSession(request);
  return NextResponse.json({ authenticated: session !== null, user: session });
}
