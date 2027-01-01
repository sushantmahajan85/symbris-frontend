'use client';
import Link from 'next/link';
import { createContext, useCallback, useContext, useId, useRef, useState, type ButtonHTMLAttributes, type ComponentProps, type FormEvent, type ReactNode } from 'react';
import { CircleAlert, CircleCheck, X } from 'lucide-react';
import { useEvents, type Enquiry } from '@/lib/store';
import { useLayer } from '@/lib/use-layer';

type Toast = { id: number; msg: string; error: boolean; leaving?: boolean };
type Api = { openInterest(subject: string, eventId?: string): void; send(data: Enquiry, thanks: string): Promise<boolean>; toast(msg: string, error?: boolean): void };
const Context = createContext<Api | null>(null);
export const useInterest = () => useContext(Context)!;

const SUBJECTS = ['Register', 'Express interest', 'Plan an event', 'Corporate Events', 'Event Management', 'Event Production', 'Weddings & Celebrations', 'Private Parties', 'Networking Experiences', 'Event partnership', 'Outsourced consultation', 'Sales support', 'Bespoke event', 'Sponsorship', 'Exhibition', 'Strategic partnership', 'Media partnership', 'Speaking opportunity', 'Award nomination', 'Jury', 'Community membership', 'Careers', 'General enquiry'];

/** Holds the one interest form and the toasts. Open the form from anywhere with <InterestButton>. */
export function InterestProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [request, setRequest] = useState({ n: 0, subject: 'Express interest', eventId: '' });
  const [toasts, setToasts] = useState<Toast[]>([]);
  const nextToast = useRef(0);
  const modal = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  useLayer(open, close, modal, 'input');

  const toast = useCallback((msg: string, error = false) => {
    const id = nextToast.current++;
    setToasts(t => [...t, { id, msg, error }]);
    setTimeout(() => setToasts(t => t.map(x => (x.id === id ? { ...x, leaving: true } : x))), 3200);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3500);
  }, []);

  const openInterest = useCallback((subject: string, eventId = '') => {
    setRequest(r => ({ n: r.n + 1, subject, eventId })); // a new n gives a fresh, empty form
    setOpen(true);
  }, []);

  // Sends to SITE.formEndpoint. Never says "sent" on the live site unless the server accepted it.
  const send = useCallback(async (data: Enquiry, thanks: string) => {
    const site = window.SITE, store = window.Store;
    if (!site || !store || (!site.formEndpoint && !site.isLocal)) { toast('This form is not connected yet. Please try again later.', true); return false; }
    if (site.formEndpoint) {
      try {
        const r = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error(String(r.status));
      } catch { toast('Your details were not sent. Check your connection and try again.', true); return false; }
    }
    store.addEnquiry(data);
    toast(thanks);
    return true;
  }, [toast]);

  return (
    <Context.Provider value={{ openInterest, send, toast }}>
      {children}
      <div ref={modal} className={`fade fixed inset-0 z-[80] grid place-items-end sm:place-items-center ${open ? '' : 'pointer-events-none opacity-0'}`} aria-hidden={!open} inert={!open} role="dialog" aria-modal="true" aria-labelledby="interestTitle">
        <div onClick={close} className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" />
        <div className={`drawer thin-scroll relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900 p-6 sm:rounded-3xl sm:p-8 ${open ? '' : 'translate-y-full'}`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="interestTitle" className="font-display text-2xl font-bold text-white">{request.subject === 'Express interest' ? 'Express your interest' : request.subject}</h2>
              <p className="mt-1 text-sm text-slate-400">Tell us what you have in mind and how to reach you.</p>
            </div>
            <button type="button" onClick={close} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10" aria-label="Close"><X className="h-5 w-5" strokeWidth={1.9} aria-hidden /></button>
          </div>
          <div className="mt-6">{request.n > 0 && <InterestForm key={request.n} subject={request.subject} eventId={request.eventId} onSent={close} />}</div>
        </div>
      </div>
      <div className="fixed bottom-20 right-4 z-[90] flex flex-col gap-2" role="status" aria-live="polite">
        {toasts.map(t => (
          <div key={t.id} className="toast-enter flex max-w-sm items-start gap-3 rounded-xl border border-white/10 bg-ink-800 px-4 py-3 text-sm text-white shadow-glow" style={t.leaving ? { animation: 'none', opacity: 0, transition: 'opacity .3s' } : undefined}>
            {t.error ? <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" strokeWidth={1.9} aria-hidden /> : <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-money-400" strokeWidth={1.9} aria-hidden />}
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </Context.Provider>
  );
}

const INPUT = 'mt-1.5 min-h-[48px] w-full rounded-xl border bg-ink-800 px-4 text-white placeholder:text-slate-400 focus:border-brand-400';
export const inputClass = (invalid = false) => `${INPUT} ${invalid ? 'border-rose-400' : 'border-white/10'}`;

export function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-slate-200">{label}</label>
      {children}
      {error && <p id={`${id}_e`} className="mt-1 text-sm text-rose-300">{error}</p>}
    </div>
  );
}

/** The form itself. Used in the dialog above, and directly on pages such as Contact. compact is the short, one-column form in the banner. */
export function InterestForm({ subject, eventId = '', compact = false, onSent }: { subject: string; eventId?: string; compact?: boolean; onSent?(): void }) {
  const uid = useId();
  const events = useEvents();
  const { send } = useInterest();
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    const v = (k: string) => String(data.get(k) ?? '').trim();
    const found = {
      name: v('name').length > 1 ? undefined : 'Enter your name.',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')) ? undefined : 'Enter an email like name@example.com.'
    };
    setErrors(found);
    if (found.name || found.email) { (form.elements.namedItem(found.name ? 'name' : 'email') as HTMLInputElement).focus(); return; }
    setBusy(true);
    const sent = await send({ subject: v('subject'), eventId: v('event'), name: v('name'), email: v('email'), phone: v('phone'), org: v('org'), message: v('message') }, 'Thank you. We have your details.');
    setBusy(false);
    if (sent) { form.reset(); onSent?.(); }
  }

  return (
    <form className={compact ? 'grid gap-3' : 'grid gap-4 sm:grid-cols-2'} noValidate onSubmit={submit}>
      <Field id={`${uid}_name`} label="Full name" error={errors.name}><input id={`${uid}_name`} name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby={errors.name && `${uid}_name_e`} className={inputClass(!!errors.name)} /></Field>
      <Field id={`${uid}_email`} label="Email" error={errors.email}><input id={`${uid}_email`} name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby={errors.email && `${uid}_email_e`} className={inputClass(!!errors.email)} /></Field>
      <Field id={`${uid}_phone`} label="Phone (optional)"><input id={`${uid}_phone`} name="phone" type="tel" autoComplete="tel" className={inputClass()} /></Field>
      {!compact && <Field id={`${uid}_org`} label="Organisation (optional)"><input id={`${uid}_org`} name="org" autoComplete="organization" className={inputClass()} /></Field>}
      <Field id={`${uid}_subject`} label="I’m interested in"><select id={`${uid}_subject`} name="subject" defaultValue={subject} className={inputClass()}>{SUBJECTS.map(s => <option key={s}>{s}</option>)}</select></Field>
      {!compact && <Field id={`${uid}_event`} label="Event"><select id={`${uid}_event`} name="event" defaultValue={eventId} className={inputClass()}><option value="">Not about one event</option>{events.map(e => <option key={e.id} value={e.id}>{e.title}</option>)}</select></Field>}
      {!compact && <div className="sm:col-span-2"><Field id={`${uid}_msg`} label="Message (optional)"><textarea id={`${uid}_msg`} name="message" rows={3} className={`${inputClass()} py-3`} /></Field></div>}
      <button disabled={busy} className={`min-h-[52px] rounded-2xl bg-gold-400 font-semibold text-ink-950 hover:bg-gold-300 ${compact ? 'mt-1' : 'sm:col-span-2'}`}>{compact ? 'Show Interest' : 'Send'}</button>
    </form>
  );
}

/** A button that opens the interest form with this subject (and event). */
export function InterestButton({ subject, eventId, ...props }: { subject: string; eventId?: string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const { openInterest } = useInterest();
  return <button type="button" {...props} onClick={() => openInterest(subject, eventId)} />;
}

/** A menu or footer link. With a subject it opens the interest form instead of going to href. */
export function NavAnchor({ subject, onClick, ...props }: { subject?: string } & ComponentProps<typeof Link>) {
  const { openInterest } = useInterest();
  return <Link {...props} onClick={e => { onClick?.(e); if (subject) { e.preventDefault(); openInterest(subject); } }} />;
}
