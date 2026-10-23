import { SITE } from './site';

/**
 * Web3Forms emails every lead to the inbox registered for this key
 * (applelogisticspackers@gmail.com). The key is a public form ID, not a secret:
 * on the free plan Web3Forms only accepts submissions from the visitor's browser,
 * so it has to ship to the client. Lock it down in the Web3Forms dashboard by
 * allowing only applelogisticspackers.in. Override per environment with
 * NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'd24dc261-dc73-4d0a-8990-c587c5191e3d';

const ENDPOINT = 'https://api.web3forms.com/submit';

/** A validated lead from the Server Action: email subject plus the fields to list in the email. */
export type LeadEmail = { subject: string; fields: Record<string, string> };

/** Sends a lead to Web3Forms from the browser. Returns whether it was accepted. */
export async function emailLead({ subject, fields }: LeadEmail) {
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({
        access_key: ACCESS_KEY,
        subject,
        from_name: `${SITE.name} website`,
        ...fields,
        Page: window.location.href,
        botcheck: false,
      }),
      signal: AbortSignal.timeout(10000),
    });
    const data: { success?: boolean } = await res.json().catch(() => ({}));
    return res.ok && data.success === true;
  } catch {
    return false;
  }
}
