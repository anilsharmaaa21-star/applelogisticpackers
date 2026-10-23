'use client';

import { useActionState } from 'react';
import { requestCallback, type CallbackState } from '@/app/actions';
import { emailLead } from '@/lib/web3forms';
import { PHONE_PATTERN } from '@/lib/forms';
import { WhatsAppGlyph } from './Icon';
import { useJsFlag } from './useJsFlag';

const initialState: CallbackState = { status: 'idle' };

/** Validates on the server, then emails the lead from the browser (see lib/web3forms.ts). */
async function submit(prev: CallbackState, formData: FormData): Promise<CallbackState> {
  const state = await requestCallback(prev, formData);
  if (state.status !== 'success' || !state.email) return state;
  const emailed = await emailLead(state.email);
  return { ...state, email: undefined, delivered: state.delivered || emailed };
}

export function CallbackForm() {
  const [state, formAction, pending] = useActionState(submit, initialState);
  const jsFlag = useJsFlag();

  if (state.status === 'success') {
    return (
      <div className="cb-done" role="status">
        {state.delivered ? (
          <p>Thanks! Our team will call you back shortly.</p>
        ) : (
          <>
            <p>One last step: send your number to us on WhatsApp.</p>
            <a className="btn btn-wa" href={state.waUrl} target="_blank" rel="noopener">
              <WhatsAppGlyph className="ico-fill" />
              Send on WhatsApp
            </a>
          </>
        )}
      </div>
    );
  }

  const error = state.status === 'error' ? state.message : undefined;

  return (
    <div>
      <form className="cb-form" action={formAction} aria-label="Request a callback">
        <label className="sr-only" htmlFor="cb-phone">
          Your phone number
        </label>
        <input
          id="cb-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="Your phone number"
          required
          pattern={PHONE_PATTERN}
          title="10-digit mobile number"
          maxLength={20}
          defaultValue={state.status === 'error' ? state.phone : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'cb-err' : undefined}
        />
        <input type="hidden" name="js" ref={jsFlag} />
        <input className="hp" name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button className="btn btn-y" type="submit" disabled={pending}>
          {pending ? 'Sending…' : 'Call Me Back'}
        </button>
      </form>
      {error && (
        <p className="cb-err" id="cb-err" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
