import 'server-only';
import nodemailer, { type SendMailOptions, type Transporter } from 'nodemailer';
import { SITE_NAME, SITE_URL } from '@/lib/site';

export interface InquiryEmailPayload {
  id?: string;
  name: string;
  phone: string;
  vehicleMake: string;
  vehicleModel: string;
  year?: string;
  partRequired: string;
  chassisNumber?: string;
  message?: string;
}

const DEFAULT_RECIPIENT = 'janathamotors@gmail.com';
const RETRY_DELAYS_MS = [1000, 3000];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function singleLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function toWhatsAppDigits(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('0') && digits.length === 10) {
    return `94${digits.slice(1)}`;
  }
  return digits;
}

async function sendWithRetry(
  transporter: Transporter,
  mail: SendMailOptions
): Promise<boolean> {
  for (let attempt = 0; attempt <= RETRY_DELAYS_MS.length; attempt++) {
    try {
      await transporter.sendMail(mail);
      return true;
    } catch (error) {
      console.error(`[inquiry] email failed (attempt ${attempt + 1}):`, error);
      if (attempt < RETRY_DELAYS_MS.length) {
        await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
      }
    }
  }
  return false;
}

/**
 * Emails new spare-part inquiries to janathamotors@gmail.com (or INQUIRY_NOTIFY_TO).
 * Defaults to Gmail SMTP (smtp.gmail.com:465) using SMTP_USER + SMTP_PASS (Gmail App Password),
 * and can be overridden with SMTP_HOST / SMTP_PORT / SMTP_SECURE / SMTP_FROM_EMAIL.
 */
export async function sendInquiryNotification(payload: InquiryEmailPayload): Promise<boolean> {
  if (process.env.INQUIRY_EMAIL_ENABLED !== 'true') {
    return false;
  }

  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpUser = process.env.SMTP_USER?.trim() || DEFAULT_RECIPIENT;
  const smtpHost = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 465;
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : smtpPort === 465;

  if (!smtpPass || !smtpUser || !smtpHost) {
    console.warn('[inquiry] SMTP_PASS is not set; skipping email notification.');
    return false;
  }

  const recipients = (process.env.INQUIRY_NOTIFY_TO || DEFAULT_RECIPIENT)
    .split(',')
    .map((addr) => addr.trim())
    .filter(Boolean);

  if (recipients.length === 0) return false;

  const fromEmail = process.env.SMTP_FROM_EMAIL?.trim() || `"${SITE_NAME} Website" <${smtpUser}>`;

  const vehicleLabel = singleLine(
    `${payload.vehicleMake} ${payload.vehicleModel}${payload.year ? ` (${payload.year})` : ''}`
  );
  const subject = singleLine(`New Part Inquiry: ${payload.partRequired} — ${vehicleLabel}`);

  const colomboTime = new Intl.DateTimeFormat('en-LK', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Colombo',
  }).format(new Date());

  const waDigits = toWhatsAppDigits(payload.phone);
  const waText = encodeURIComponent(
    `Hi ${payload.name}, thank you for contacting Janatha Motors regarding ${payload.partRequired} for your ${vehicleLabel}.`
  );
  const waHref = waDigits ? `https://wa.me/${waDigits}?text=${waText}` : '';

  const textLines = [
    `New Spare Part Inquiry — ${SITE_NAME}`,
    `Received: ${colomboTime} (Colombo)`,
    '',
    `Customer Name: ${payload.name}`,
    `Phone / WhatsApp: ${payload.phone}`,
    `Vehicle: ${vehicleLabel}`,
    `Chassis Number: ${payload.chassisNumber || 'Not provided'}`,
    `Part Required: ${payload.partRequired}`,
    `Notes / Message: ${payload.message || 'None'}`,
    '',
    `Manage in Admin Portal: ${SITE_URL}/jms-inter-portal`,
  ];

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px; overflow: hidden;">
      <div style="background: #0b0e14; color: #ffffff; padding: 20px 24px; border-bottom: 3px solid #e51d24;">
        <div style="font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #ff6b6b; font-weight: 700;">New Spare Part Inquiry</div>
        <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 800; color: #ffffff;">${escapeHtml(payload.partRequired)}</h2>
        <div style="margin-top: 4px; font-size: 13px; color: #d1d5db;">${escapeHtml(vehicleLabel)} · ${escapeHtml(colomboTime)}</div>
      </div>

      <div style="padding: 24px; color: #111827; font-size: 14px; line-height: 1.6;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; color: #6b7280; width: 150px; font-weight: 600;">Customer Name</td>
            <td style="padding: 8px 0; font-weight: 700; color: #111827;">${escapeHtml(payload.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b7280; font-weight: 600; border-top: 1px solid #f3f4f6;">Phone / WhatsApp</td>
            <td style="padding: 8px 0; font-weight: 700; border-top: 1px solid #f3f4f6;">
              <a href="tel:${escapeHtml(payload.phone.replace(/\s+/g, ''))}" style="color: #e51d24; text-decoration: none;">${escapeHtml(payload.phone)}</a>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b7280; font-weight: 600; border-top: 1px solid #f3f4f6;">Vehicle</td>
            <td style="padding: 8px 0; border-top: 1px solid #f3f4f6;">${escapeHtml(vehicleLabel)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b7280; font-weight: 600; border-top: 1px solid #f3f4f6;">Chassis Number</td>
            <td style="padding: 8px 0; font-family: ui-monospace, monospace; border-top: 1px solid #f3f4f6;">${escapeHtml(payload.chassisNumber || 'Not provided')}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b7280; font-weight: 600; border-top: 1px solid #f3f4f6;">Part Required</td>
            <td style="padding: 8px 0; font-weight: 700; border-top: 1px solid #f3f4f6;">${escapeHtml(payload.partRequired)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; color: #6b7280; font-weight: 600; border-top: 1px solid #f3f4f6; vertical-align: top;">Message</td>
            <td style="padding: 8px 0; border-top: 1px solid #f3f4f6; white-space: pre-wrap;">${escapeHtml(payload.message || 'No additional notes')}</td>
          </tr>
        </table>

        <div style="margin-top: 22px; padding-top: 18px; border-top: 1px solid #e5e7eb;">
          ${
            waHref
              ? `<a href="${waHref}" style="display: inline-block; background: #25d366; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 13px; padding: 10px 16px; border-radius: 8px; margin-right: 10px;">Reply on WhatsApp</a>`
              : ''
          }
          <a href="${SITE_URL}/jms-inter-portal" style="display: inline-block; background: #111827; color: #ffffff; text-decoration: none; font-weight: 700; font-size: 13px; padding: 10px 16px; border-radius: 8px;">Open Admin Portal</a>
        </div>
      </div>
    </div>
  `;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: { user: smtpUser, pass: smtpPass },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });

  try {
    return await sendWithRetry(transporter, {
      from: fromEmail,
      to: recipients,
      subject,
      text: textLines.join('\n'),
      html,
    });
  } finally {
    transporter.close();
  }
}
