'use server';

import { redirect } from 'next/navigation';
import { MOVE_TYPES, SITE } from '@/lib/site';
import type { LeadEmail } from '@/lib/web3forms';
import { whatsappUrl } from '@/lib/whatsapp';

type QuoteField = 'name' | 'phone' | 'date' | 'from' | 'to';

export type QuoteValues = {
  name: string;
  phone: string;
  type: string;
  date: string;
  from: string;
  to: string;
  message: string;
};

export type QuoteState =
  | { status: 'idle' }
  | { status: 'error'; message: string; errors: Partial<Record<QuoteField, string>>; values: QuoteValues }
  | { status: 'success'; name: string; phone: string; waUrl: string; delivered: boolean; email?: LeadEmail };

export type CallbackState =
  | { status: 'idle' }
  | { status: 'error'; message: string; phone: string }
  | { status: 'success'; waUrl: string; delivered: boolean; email?: LeadEmail };

const text = (formData: FormData, key: string, max: number) =>
  String(formData.get(key) ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);

/** Accepts 10-digit Indian mobile numbers with optional +91 / 0 prefix. Returns `+91XXXXXXXXXX` or null. */
function normalisePhone(raw: string) {
  let digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? `+91${digits}` : null;
}

/*
 * Leads are emailed through Web3Forms by the browser once the action returns
 * `email` (its free plan rejects server-side submissions), so the action only
 * validates and shapes the lead. Spam caught by the honeypot never gets `email`.
 */

/**
 * The client forms set `js=1` after hydration. Without it the form was posted by
 * a browser without JavaScript, which can't show in-place state on a prerendered
 * page, so we answer with a redirect instead (303 per Next.js).
 */
function finishWithoutJs(formData: FormData, delivered: boolean, waUrl: string) {
  if (formData.get('js') === '1') return;
  redirect(delivered ? '/thank-you' : waUrl);
}

/** Today's date in India (YYYY-MM-DD), so "no past dates" matches the customer's calendar. */
const todayInIndia = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());

/**
 * Forwards a lead to LEAD_WEBHOOK_URL when configured (Google Sheets Apps Script,
 * Zapier, Make, a CRM…). Returns whether the lead reached the team.
 */
async function deliverLead(lead: Record<string, string>) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return false;
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...lead, source: SITE.url, submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(6000),
    });
    return res.ok;
  } catch (err) {
    console.error('Lead delivery failed', err);
    return false;
  }
}

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  const allowedTypes: readonly string[] = MOVE_TYPES.map((t) => t.value);
  const values: QuoteValues = {
    name: text(formData, 'name', 60),
    phone: text(formData, 'phone', 20),
    type: text(formData, 'type', 40),
    date: text(formData, 'date', 10),
    from: text(formData, 'from', 80),
    to: text(formData, 'to', 80),
    message: text(formData, 'message', 500),
  };
  if (!allowedTypes.includes(values.type)) values.type = MOVE_TYPES[0].value;

  // Honeypot: real visitors never see or fill this field.
  if (text(formData, 'company', 100)) {
    return { status: 'success', name: values.name, phone: values.phone, waUrl: whatsappUrl(), delivered: true };
  }

  const errors: Partial<Record<QuoteField, string>> = {};
  const phone = normalisePhone(values.phone);
  if (values.name.length < 2) errors.name = 'Please enter your name.';
  if (!phone) errors.phone = 'Please enter a valid 10-digit mobile number.';
  if (values.from.length < 2) errors.from = 'Where are you moving from?';
  if (values.to.length < 2) errors.to = 'Where are you moving to?';
  if (values.date && (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || values.date < todayInIndia())) {
    errors.date = 'Please choose today or a future date.';
  }
  if (Object.keys(errors).length > 0 || !phone) {
    return { status: 'error', message: 'Please check the highlighted fields.', errors, values };
  }

  const summary = [
    'New moving enquiry (website)',
    `Name: ${values.name}`,
    `Phone: ${phone}`,
    `Move: ${values.type}`,
    `Date: ${values.date || 'Flexible'}`,
    `From: ${values.from}`,
    `To: ${values.to}`,
    values.message && `Notes: ${values.message}`,
  ]
    .filter(Boolean)
    .join('\n');

  const delivered = await deliverLead({ kind: 'quote', ...values, phone });
  const waUrl = whatsappUrl(summary);
  finishWithoutJs(formData, delivered, waUrl);
  const email: LeadEmail = {
    subject: `New moving enquiry: ${values.name}, ${values.from} to ${values.to}`,
    fields: {
      Name: values.name,
      Phone: phone,
      'Move type': values.type,
      'Move date': values.date || 'Flexible',
      'Moving from': values.from,
      'Moving to': values.to,
      ...(values.message && { Notes: values.message }),
    },
  };
  return { status: 'success', name: values.name, phone, waUrl, delivered, email };
}

export async function requestCallback(_prev: CallbackState, formData: FormData): Promise<CallbackState> {
  const raw = text(formData, 'phone', 20);
  if (text(formData, 'company', 100)) return { status: 'success', waUrl: whatsappUrl(), delivered: true };

  const phone = normalisePhone(raw);
  if (!phone) return { status: 'error', message: 'Please enter a valid 10-digit mobile number.', phone: raw };

  const delivered = await deliverLead({ kind: 'callback', phone });
  const waUrl = whatsappUrl(`Please call me back about a move. My number: ${phone}`);
  finishWithoutJs(formData, delivered, waUrl);
  const email: LeadEmail = { subject: `Callback request: ${phone}`, fields: { Phone: phone, Request: 'Please call me back' } };
  return { status: 'success', waUrl, delivered, email };
}
