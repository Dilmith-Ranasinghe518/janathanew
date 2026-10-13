import { NextRequest } from 'next/server';

// Server-side Google reCAPTCHA v3 verification.
// Configure RECAPTCHA_SECRET_KEY (server) and NEXT_PUBLIC_RECAPTCHA_SITE_KEY (browser) in the environment.

const VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';
const DEFAULT_MIN_SCORE = 0.5;

let warnedNotConfigured = false;

export function getClientIp(request: NextRequest) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

interface VerifyResult {
  ok: boolean;
  reason?: string;
  score?: number;
}

/**
 * Verifies a reCAPTCHA v3 token for the expected action.
 * If the secret key isn't configured yet, verification is skipped (with a warning) so the site keeps working.
 */
export async function verifyRecaptcha(
  token: unknown,
  expectedAction: string,
  request: NextRequest
): Promise<VerifyResult> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    if (!warnedNotConfigured) {
      console.warn('reCAPTCHA is not configured (RECAPTCHA_SECRET_KEY missing) – skipping verification.');
      warnedNotConfigured = true;
    }
    return { ok: true, reason: 'not-configured' };
  }

  if (typeof token !== 'string' || token.length < 20 || token.length > 4000) {
    return { ok: false, reason: 'missing-token' };
  }

  try {
    const params = new URLSearchParams({ secret, response: token });
    const ip = getClientIp(request);
    if (ip !== 'unknown') params.set('remoteip', ip);

    const res = await fetch(VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params,
      cache: 'no-store',
    });
    const data: { success: boolean; score?: number; action?: string; 'error-codes'?: string[] } = await res.json();

    if (!data.success) return { ok: false, reason: (data['error-codes'] || []).join(',') || 'invalid-token' };
    if (data.action !== expectedAction) return { ok: false, reason: 'action-mismatch', score: data.score };

    const minScore = Number(process.env.RECAPTCHA_MIN_SCORE) || DEFAULT_MIN_SCORE;
    if (typeof data.score === 'number' && data.score < minScore) {
      return { ok: false, reason: 'low-score', score: data.score };
    }

    return { ok: true, score: data.score };
  } catch (error) {
    console.error('reCAPTCHA verification request failed:', error);
    return { ok: false, reason: 'verification-error' };
  }
}

export const RECAPTCHA_FAILED_MESSAGE =
  'We could not verify your request. Please refresh the page and try again, or contact us on WhatsApp.';
