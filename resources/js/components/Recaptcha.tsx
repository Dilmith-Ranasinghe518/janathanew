import Script from 'next/script';

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

/** Loads Google reCAPTCHA v3 site-wide (only when the site key is configured). */
export function RecaptchaScript() {
  if (!SITE_KEY) return null;
  return (
    <Script
      src={`https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(SITE_KEY)}`}
      strategy="afterInteractive"
    />
  );
}

/**
 * Required disclosure: Google allows hiding the floating reCAPTCHA badge
 * only when this notice is shown near the protected form.
 */
export function RecaptchaNotice({ className = '' }: { className?: string }) {
  if (!SITE_KEY) return null;
  return (
    <p className={`text-[10px] leading-relaxed text-gray-400 ${className}`}>
      This site is protected by reCAPTCHA and the Google{' '}
      <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">
        Privacy Policy
      </a>{' '}
      and{' '}
      <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-600">
        Terms of Service
      </a>{' '}
      apply.
    </p>
  );
}
