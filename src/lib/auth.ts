import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';

// Admin session: a signed, HttpOnly cookie checked on the server for every protected API call.

export const SESSION_COOKIE = 'jms_portal_session';
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error('SESSION_SECRET must be set (at least 32 characters) in the environment.');
  }
  return secret;
}

function sign(payload: string) {
  return createHmac('sha256', getSecret()).update(payload).digest('base64url');
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  // Compare against itself on length mismatch so timing doesn't reveal the length
  if (bufA.length !== bufB.length) {
    timingSafeEqual(bufA, bufA);
    return false;
  }
  return timingSafeEqual(bufA, bufB);
}

/** Checks the submitted credentials against ADMIN_USERNAME / ADMIN_PASSWORD (constant-time). */
export function verifyAdminCredentials(username: string, password: string): boolean {
  const validUsername = process.env.ADMIN_USERNAME;
  const validPassword = process.env.ADMIN_PASSWORD;
  if (!validUsername || !validPassword) {
    console.error('ADMIN_USERNAME / ADMIN_PASSWORD are not configured.');
    return false;
  }
  const userOk = safeEqual(username, validUsername);
  const passOk = safeEqual(password, validPassword);
  return userOk && passOk;
}

function createSessionToken(username: string) {
  const expires = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ u: username, exp: expires })).toString('base64url');
  return `${payload}.${sign(payload)}`;
}

function readSession(token: string | undefined): { username: string } | null {
  if (!token) return null;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;
  try {
    if (!safeEqual(signature, sign(payload))) return null;
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { u: string; exp: number };
    if (typeof data.exp !== 'number' || data.exp < Math.floor(Date.now() / 1000)) return null;
    return { username: data.u };
  } catch {
    return null;
  }
}

export function getAdminSession(request: NextRequest) {
  return readSession(request.cookies.get(SESSION_COOKIE)?.value);
}

export function isAdmin(request: NextRequest) {
  return getAdminSession(request) !== null;
}

/** Returns a 401 response when the request has no valid admin session, otherwise null. */
export function requireAdmin(request: NextRequest): NextResponse | null {
  if (isAdmin(request)) return null;
  return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
}

export function setSessionCookie(response: NextResponse, username: string) {
  response.cookies.set(SESSION_COOKIE, createSessionToken(username), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });
}

export function clearSessionCookie(response: NextResponse) {
  response.cookies.set(SESSION_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 0,
  });
}

/** Escapes user input before using it inside a MongoDB $regex (prevents regex injection / ReDoS). */
export function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
