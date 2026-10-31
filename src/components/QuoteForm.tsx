'use client';

import { useActionState, useEffect, useRef, type ReactNode } from 'react';
import { submitQuote, type QuoteState } from '@/app/actions';
import { emailLead } from '@/lib/web3forms';
import { PHONE_PATTERN } from '@/lib/forms';
import { MOVE_TYPES, SITE, type MoveType } from '@/lib/site';
import { Icon, WhatsAppGlyph, type IconName } from './Icon';
import { useJsFlag } from './useJsFlag';

const initialState: QuoteState = { status: 'idle' };

/** Validates on the server, then emails the lead from the browser (see lib/web3forms.ts). */
async function submit(prev: QuoteState, formData: FormData): Promise<QuoteState> {
  const state = await submitQuote(prev, formData);
  if (state.status !== 'success' || !state.email) return state;
  const emailed = await emailLead(state.email);
  return { ...state, email: undefined, delivered: state.delivered || emailed };
}

function Field({
  id,
  label,
  icon,
  error,
  children,
}: {
  id: string;
  label: string;
  icon?: IconName;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className={error ? 'field has-error' : 'field'}>
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      {children}
      {icon && <Icon name={icon} />}
      {error && (
        <p className="field-err" id={`${id}-err`}>
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Quote form powered by a Server Action. Works without JavaScript (progressive
 * enhancement); with JavaScript it submits in place and shows a pending state.
 * `defaultType` pre-selects the move type, e.g. on a service page.
 */
export function QuoteForm({
  defaultType = MOVE_TYPES[0].value,
  defaultFrom,
  defaultTo,
}: {
  defaultType?: MoveType;
  defaultFrom?: string;
  defaultTo?: string;
}) {
  const [state, formAction, pending] = useActionState(submit, initialState);
  const dateRef = useRef<HTMLInputElement>(null);
  const jsFlag = useJsFlag();

  // Block past dates in the picker. Set after mount so server and client HTML match.
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = new Date().toLocaleDateString('en-CA');
  }, [state.status]);

  if (state.status === 'success') {
    return (
      <div className="quote quote-done" id="quote" role="status">
        <Icon name="check-circle" className="done-ico" />
        {state.delivered ? (
          <>
            <h2>Thank you, {state.name}!</h2>
            <p>
              Your request has reached our team. We&apos;ll call you on <strong>{state.phone}</strong> to plan your move
              and share a free estimate.
            </p>
            <a className="btn btn-wa" href={state.waUrl} target="_blank" rel="noopener">
              <WhatsAppGlyph className="ico-fill" />
              Also send on WhatsApp
            </a>
          </>
        ) : (
          <>
            <h2>Almost done, {state.name}!</h2>
            <p>Tap below to send your request to our team on WhatsApp. Your details are already filled in.</p>
            <a className="btn btn-wa" href={state.waUrl} target="_blank" rel="noopener">
              <WhatsAppGlyph className="ico-fill" />
              Send on WhatsApp
            </a>
          </>
        )}
        <a className="done-call" href={SITE.phone.href}>
          <Icon name="phone" />
          Prefer a call? {SITE.phone.display}
        </a>
      </div>
    );
  }

  const errors = state.status === 'error' ? state.errors : {};
  const values = state.status === 'error' ? state.values : undefined;
  const invalid = (key: keyof typeof errors, id: string) =>
    errors[key] ? { 'aria-invalid': true as const, 'aria-describedby': `${id}-err` } : {};

  return (
    <form className="quote" id="quote" action={formAction} aria-labelledby="quote-title">
      <h2 id="quote-title">Request a free moving estimate</h2>
      <p className="note">Takes 30 seconds. No hidden charges.</p>

      {state.status === 'error' && (
        <p className="form-err" role="alert">
          {state.message}
        </p>
      )}

      <div className="f-grid">
        <Field id="q-name" label="Full name" icon="user" error={errors.name}>
          <input
            id="q-name"
            name="name"
            type="text"
            placeholder="Full name*"
            autoComplete="name"
            required
            minLength={2}
            maxLength={60}
            defaultValue={values?.name}
            {...invalid('name', 'q-name')}
          />
        </Field>
        <Field id="q-phone" label="Phone number" icon="phone" error={errors.phone}>
          <input
            id="q-phone"
            name="phone"
            type="tel"
            placeholder="Phone number*"
            autoComplete="tel"
            inputMode="tel"
            required
            pattern={PHONE_PATTERN}
            title="10-digit mobile number"
            maxLength={20}
            defaultValue={values?.phone}
            {...invalid('phone', 'q-phone')}
          />
        </Field>
        <div className="f-2">
          <Field id="q-type" label="Move type" icon="chev">
            <select id="q-type" name="type" defaultValue={values?.type ?? defaultType}>
              {MOVE_TYPES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </Field>
          <Field id="q-date" label="Preferred move date" icon="cal" error={errors.date}>
            <input
              id="q-date"
              name="date"
              type="date"
              ref={dateRef}
              defaultValue={values?.date}
              {...invalid('date', 'q-date')}
            />
          </Field>
        </div>
        <Field id="q-from" label="Moving from" icon="pin" error={errors.from}>
          <input
            id="q-from"
            name="from"
            type="text"
            placeholder="Moving from (city / area)*"
            autoComplete="address-level2"
            required
            maxLength={80}
            defaultValue={values?.from ?? defaultFrom}
            {...invalid('from', 'q-from')}
          />
        </Field>
        <Field id="q-to" label="Moving to" icon="flag" error={errors.to}>
          <input
            id="q-to"
            name="to"
            type="text"
            placeholder="Moving to (city / area)*"
            required
            maxLength={80}
            defaultValue={values?.to ?? defaultTo}
            {...invalid('to', 'q-to')}
          />
        </Field>
        <Field id="q-msg" label="Additional details">
          <textarea
            id="q-msg"
            name="message"
            placeholder="Anything we should know? (optional)"
            maxLength={500}
            defaultValue={values?.message}
          />
        </Field>
        <input type="hidden" name="js" ref={jsFlag} />
        <div className="hp" aria-hidden="true">
          <label htmlFor="q-company">Company</label>
          <input id="q-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <button className="btn btn-y" type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Get My Free Quote'}
      </button>
      <div className="f-trust">
        <span>
          <Icon name="check" />
          Free pre-move survey
        </span>
        <span>
          <Icon name="check" />
          Transit insurance
        </span>
      </div>
    </form>
  );
}
