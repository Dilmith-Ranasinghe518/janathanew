'use client';

// Browser helper: gets a reCAPTCHA v3 token for an action. Returns '' when reCAPTCHA isn't configured.

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

interface GreCaptcha {
  ready: (cb: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
}

declare global {
  interface Window {
    grecaptcha?: GreCaptcha;
  }
}

function waitForGrecaptcha(timeoutMs = 8000): Promise<GreCaptcha> {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const check = () => {
      if (window.grecaptcha?.execute) return resolve(window.grecaptcha);
      if (Date.now() - started > timeoutMs) return reject(new Error('reCAPTCHA failed to load'));
      setTimeout(check, 100);
    };
    check();
  });
}

export async function getRecaptchaToken(action: string): Promise<string> {
  if (!SITE_KEY) return '';
  const grecaptcha = await waitForGrecaptcha();
  await new Promise<void>((resolve) => grecaptcha.ready(resolve));
  return grecaptcha.execute(SITE_KEY, { action });
}
