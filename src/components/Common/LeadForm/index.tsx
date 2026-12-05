'use client';

import { FormEvent, useId, useRef, useState } from 'react';
import { styled } from 'styled-components';

type LeadFormProps = {
  type: 'contact' | 'quote' | 'demo';
  service?: string;
  app?: keyof typeof appNames;
};

const whatsapp = 'https://wa.me/919989315222';
const api = process.env.NEXT_PUBLIC_LEAD_API?.trim().replace(/\/+$/, '');
const titles = { contact: 'Send an enquiry', quote: 'Get a quote', demo: 'Book a free demo' };
const appNames = { aura: 'AURA', nita: 'NITA', mynifs: 'MyNIFS', vachas: 'Vachas' };

export default function LeadForm({ type, service, app }: LeadFormProps) {
  const titleId = useId();
  const busy = useRef(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback' | 'invalid'>('idle');
  const [draft, setDraft] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get('name')).trim();
    const phone = String(fields.get('phone')).trim();
    const company = String(fields.get('company')).trim();
    const city = String(fields.get('city')).trim();
    const message = String(fields.get('message')).trim();
    const website = String(fields.get('website')).trim();
    const selectedApp = app || (fields.get('app') as keyof typeof appNames | null);
    if (website) {
      form.reset();
      setStatus('sent');
      return;
    }
    const mobile = phone.replace(/\D/g, '').replace(/^(?:(?:00)?91|0)(?=\d{10}$)/, '');
    if (!name || !company || !city || !message || !/^[6-9]\d{9}$/.test(mobile) || !/^[+\d ()-]+$/.test(phone)) {
      setStatus('invalid');
      return;
    }
    busy.current = true;
    setStatus('sending');

    try {
      if (!api) throw new Error('Lead API unavailable');
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 8000);
      try {
        const response = await fetch(`${api}/api/lead`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            type, service, app: selectedApp || undefined, name, phone: mobile, company, city, message, website,
            source_page: window.location.pathname.replace(/\/$/, '') || '/',
          }),
        });
        if (!response.ok) throw new Error('Lead request failed');
      } finally {
        window.clearTimeout(timeout);
      }
      form.reset();
      setStatus('sent');
    } catch {
      const subject = [titles[type], selectedApp && `App: ${appNames[selectedApp]}`, service && `Service: ${service}`].filter(Boolean);
      setDraft(`${whatsapp}?text=${encodeURIComponent([
        'Hi IFESM,', ...subject, '', `Name: ${name}`, `Phone: ${phone}`,
        `Company: ${company}`, `City: ${city}`, '', message,
      ].join('\n'))}`);
      setStatus('fallback');
    } finally {
      busy.current = false;
    }
  }

  return (
    <Form method="post" onSubmit={submit} aria-labelledby={titleId} onChange={() => {
      if (status !== 'idle' && status !== 'sending') setStatus('idle');
    }}>
      <h2 id={titleId}>{titles[type]}</h2>
      <fieldset disabled={status === 'sending'}>
        {type === 'demo' && !app && (
          <label className="wide">App
            <select name="app" required defaultValue="">
              <option value="" disabled>Choose an app</option>
              {Object.entries(appNames).map(([slug, name]) => (
                <option key={slug} value={slug}>{name}{slug === 'aura' ? ' · In partnership with SAFVR' : ''}</option>
              ))}
            </select>
          </label>
        )}
        <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="Indian mobile number" required maxLength={25} /></label>
        <label>Company<input name="company" autoComplete="organization" required maxLength={120} /></label>
        <label>City<input name="city" autoComplete="address-level2" required maxLength={100} /></label>
        <label className="wide">Message<textarea name="message" rows={4} required maxLength={600} /></label>
        <div className="trap" aria-hidden="true">
          <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
      </fieldset>
      <button type="submit" disabled={status === 'sending' || status === 'fallback' || status === 'sent'}>
        {status === 'sending' ? 'Sending…' : type === 'demo' ? 'Request demo' : type === 'quote' ? 'Request quote' : 'Send enquiry'}
      </button>
      <div role="status">
        {status === 'sent' && <p>Thanks. Your enquiry has been received.</p>}
        {status === 'invalid' && <p>Complete each field and enter a valid Indian mobile number.</p>}
        {status === 'fallback' && (
          <p>Continue on WhatsApp to review and send your prefilled enquiry. <a href={draft} target="_blank" rel="noopener noreferrer">Open WhatsApp ↗</a></p>
        )}
      </div>
    </Form>
  );
}

const Form = styled.form`
  min-width: 0;
  display: grid;
  gap: 1.25rem;
  padding: clamp(1.15rem, 4vw, 2.5rem);
  border: 1px solid var(--line);
  border-top: 3px solid var(--green);
  background: var(--surface);
  color: var(--white);
  scroll-margin-top: 1rem;

  h2 { font-size: clamp(1.65rem, 4vw, 2.75rem); line-height: 1.07; }
  fieldset { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; border: 0; min-width: 0; }
  label { display: grid; gap: .4rem; min-width: 0; font-size: .9rem; font-weight: 700; }
  .wide { grid-column: 1 / -1; }
  .trap { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  input, textarea, select {
    width: 100%; min-height: 48px; border: 1px solid #aa9d92; border-radius: .25rem;
    padding: .68rem .75rem; background: var(--Background); color: inherit; font: inherit; font-size: 1rem;
  }
  textarea { resize: vertical; }
  button, a { min-height: 46px; display: inline-flex; align-items: center; }
  button {
    justify-self: start; padding: .6rem 1.2rem; border: 0; border-radius: .25rem;
    background: var(--green); color: #fff; font: inherit; font-weight: 700; cursor: pointer;
  }
  button:hover:enabled { background: var(--emerald); }
  button:disabled { opacity: .62; cursor: default; }
  a { color: var(--emerald); text-decoration: underline; font-weight: 700; }
  [role='status']:empty { display: none; }
  @media (max-width: 560px) { fieldset { grid-template-columns: 1fr; } }
`;
