declare global {
  interface Window {
    __APP__?: { recaptchaSiteKey?: string | null };
  }
}

/** Public settings from Laravel's .env (see resources/views/app.blade.php). */
export const RECAPTCHA_SITE_KEY =
  (typeof window === 'undefined' ? null : window.__APP__?.recaptchaSiteKey) || null;
