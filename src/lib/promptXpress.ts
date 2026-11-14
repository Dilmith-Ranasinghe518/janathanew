// Prompt Xpress courier API client (https://api.promptxpress.net).
// Status lookups are public; if PROMPTXPRESS_USER_ID / PROMPTXPRESS_PASSWORD are set, requests also send a
// bearer token (cached until shortly before it expires) in case the API starts requiring it.

const API_BASE = 'https://api.promptxpress.net';
const REQUEST_TIMEOUT_MS = 10_000;

export interface TrackingEvent {
  status: string;
  branchName: string;
  statusDate: string | null;
}

export type TrackingResult =
  | { found: true; trackingNo: string; events: TrackingEvent[] }
  | { found: false; trackingNo: string };

/** Tracking numbers look like "SP16745374" / "MC02548754": letters and digits only. */
export function normaliseTrackingNo(input: unknown): string | null {
  if (typeof input !== 'string') return null;
  const value = input.trim().toUpperCase().replace(/\s+/g, '');
  return /^[A-Z0-9]{6,20}$/.test(value) ? value : null;
}

let cachedToken: { value: string; expiresAt: number } | null = null;

function jwtExpiry(token: string): number {
  try {
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64url').toString('utf8'));
    return typeof payload.exp === 'number' ? payload.exp * 1000 : Date.now() + 25 * 60 * 1000;
  } catch {
    return Date.now() + 25 * 60 * 1000;
  }
}

async function getAccessToken(): Promise<string | null> {
  const userId = process.env.PROMPTXPRESS_USER_ID;
  const password = process.env.PROMPTXPRESS_PASSWORD;
  if (!userId || !password) return null;

  // Reuse the token until one minute before it expires
  if (cachedToken && cachedToken.expiresAt - 60_000 > Date.now()) return cachedToken.value;

  const res = await fetch(`${API_BASE}/login/authenticate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, password }),
    cache: 'no-store',
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) {
    console.error('Prompt Xpress authentication failed:', res.status);
    return null;
  }
  const data: { accessToken?: string } = await res.json();
  if (!data.accessToken) return null;
  cachedToken = { value: data.accessToken, expiresAt: jwtExpiry(data.accessToken) };
  return data.accessToken;
}

// Prompt Xpress returns local Sri Lanka timestamps without an offset (e.g. "2026-11-13T18:31:37.373").
// Attach +05:30 so they aren't misread as UTC or as the viewer's own time zone.
function toSriLankaIso(value: unknown): string | null {
  if (typeof value !== 'string' || !value.trim()) return null;
  const trimmed = value.trim();
  const hasZone = /([zZ]|[+-]\d{2}:?\d{2})$/.test(trimmed);
  const iso = hasZone ? trimmed : `${trimmed}+05:30`;
  return Number.isNaN(Date.parse(iso)) ? trimmed : iso;
}

// Tidy known spelling mistakes in courier status text
function tidyStatus(status: string) {
  return status.replace(/\brecieved\b/gi, (m) => (m[0] === 'R' ? 'Received' : 'received'));
}

function toEvent(raw: Record<string, unknown>): TrackingEvent | null {
  const status = typeof raw.status === 'string' ? tidyStatus(raw.status.trim()) : '';
  if (!status) return null;
  return {
    status,
    branchName: typeof raw.branchName === 'string' ? raw.branchName.trim() : '',
    statusDate: toSriLankaIso(raw.statusDate),
  };
}

/** Full status history for a consignment, newest first. */
export async function getTrackingHistory(trackingNo: string): Promise<TrackingResult> {
  const token = await getAccessToken().catch((error) => {
    console.error('Prompt Xpress token request error:', error);
    return null;
  });

  const res = await fetch(`${API_BASE}/packagestatus/getpackagestatusAll/${encodeURIComponent(trackingNo)}`, {
    headers: { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    // Statuses change slowly; a short cache keeps repeated lookups fast and polite to the courier API
    next: { revalidate: 60 },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (res.status === 404) return { found: false, trackingNo };
  if (!res.ok) throw new Error(`Prompt Xpress responded with ${res.status}`);

  const body: unknown = await res.json();
  const list = Array.isArray(body) ? body : body && typeof body === 'object' ? [body] : [];
  const events = list
    .filter((item): item is Record<string, unknown> => !!item && typeof item === 'object')
    .map(toEvent)
    .filter((event): event is TrackingEvent => event !== null)
    .sort((a, b) => (Date.parse(b.statusDate ?? '') || 0) - (Date.parse(a.statusDate ?? '') || 0));

  return events.length ? { found: true, trackingNo, events } : { found: false, trackingNo };
}
