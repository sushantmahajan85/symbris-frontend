'use client';
import Link from 'next/link';
import { createContext, useContext, useId, useRef, useState, type ButtonHTMLAttributes, type FormEvent, type ReactNode } from 'react';
import { CircleCheck, X } from 'lucide-react';
import { PASSES, QUEENS_EVENT_ID, rupees } from '@/lib/queens';
import { useStore } from '@/lib/store';
import { useLayer } from '@/lib/use-layer';
import { Countdown } from '../Events';
import { Field, inputClass, useInterest } from '../Interest';

const Context = createContext<(passId?: string) => void>(() => {});
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isPhone = (v: string) => v.replace(/\D/g, '').length >= 10;
type Errors = Record<string, string | undefined>;

/** Shows the errors and moves to the first field that has one. Returns true when there are none. */
function check(form: HTMLFormElement, errors: Errors, setErrors: (e: Errors) => void) {
  setErrors(errors);
  const first = Object.keys(errors).find(k => errors[k]);
  if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
  return !first;
}

/** Holds the pass registration form. Open it from anywhere on the page with <BookButton>. */
export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [request, setRequest] = useState({ n: 0, passId: '' });
  const modal = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  useLayer(open, close, modal, 'input');
  const book = (passId = '') => { setRequest(r => ({ n: r.n + 1, passId })); setOpen(true); }; // a new n gives an empty form

  return (
    <Context.Provider value={book}>
      {children}
      <div ref={modal} className={`fade fixed inset-0 z-[80] grid place-items-end sm:place-items-center ${open ? '' : 'pointer-events-none opacity-0'}`} aria-hidden={!open} inert={!open} role="dialog" aria-modal="true" aria-labelledby="bookTitle">
        <div onClick={close} className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" />
        <div className={`drawer thin-scroll relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl border border-white/10 bg-ink-900 p-6 sm:rounded-3xl sm:p-8 ${open ? '' : 'translate-y-full'}`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="bookTitle" className="font-display text-2xl font-bold text-white">Book your Queen Pass</h2>
              <p className="mt-1 text-sm text-slate-400">Dilli Queens Season 1, 8 March 2027, Delhi NCR</p>
            </div>
            <button type="button" onClick={close} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/15 text-white" aria-label="Close"><X className="h-5 w-5" strokeWidth={1.9} aria-hidden /></button>
          </div>
          <div className="mt-6">{request.n > 0 && <BookingForm key={request.n} passId={request.passId} onClose={close} />}</div>
        </div>
      </div>
    </Context.Provider>
  );
}

export function BookButton({ pass, ...props }: { pass?: string } & ButtonHTMLAttributes<HTMLButtonElement>) {
  const book = useContext(Context);
  return <button type="button" {...props} onClick={() => book(pass)} />;
}

const SEND_BTN = 'min-h-[52px] rounded-2xl bg-gold-400 px-6 font-semibold text-ink-950 hover:bg-gold-300 disabled:opacity-60';

function BookingForm({ passId, onClose }: { passId: string; onClose(): void }) {
  const uid = useId();
  const { send } = useInterest();
  const paymentLink = useStore()?.event(QUEENS_EVENT_ID)?.paymentLink;
  const [pass, setPass] = useState(passId);
  const [qty, setQty] = useState(1);
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const chosen = PASSES.find(p => p.id === pass);
  const others = Array.from({ length: qty - 1 }, (_, i) => i + 2);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    const v = (k: string) => String(data.get(k) ?? '').trim();
    const found: Errors = {
      pass: chosen ? undefined : 'Choose a pass.',
      name: v('name').length > 1 ? undefined : 'Enter your name.',
      phone: isPhone(v('phone')) ? undefined : 'Enter a mobile number with at least 10 digits.',
      email: EMAIL.test(v('email')) ? undefined : 'Enter an email like name@example.com.',
      city: v('city') ? undefined : 'Enter your city.'
    };
    for (const n of others) {
      found[`name${n}`] = v(`name${n}`).length > 1 ? undefined : 'Enter the name of this Queen.';
      found[`phone${n}`] = isPhone(v(`phone${n}`)) ? undefined : 'Enter a mobile number with at least 10 digits.';
    }
    found.terms = data.get('terms') ? undefined : 'Accept the terms to continue.';
    if (!check(form, found, setErrors)) return;
    setBusy(true);
    const message = [`Pass: ${chosen!.name} x ${qty} (${rupees(chosen!.price * qty)})`, `City: ${v('city')}`, ...others.map(n => `Queen ${n}: ${v(`name${n}`)}, ${v(`phone${n}`)}`), 'Terms accepted: yes'].join('\n');
    const sent = await send({ subject: 'Pass booking', eventId: QUEENS_EVENT_ID, name: v('name'), email: v('email'), phone: v('phone'), message }, 'We have your registration.');
    setBusy(false);
    if (sent) setDone(true);
  }

  if (done) return (
    <div role="status">
      <CircleCheck className="h-12 w-12 text-gold-400" strokeWidth={1.6} aria-hidden />
      <p className="mt-4 font-display text-2xl font-bold text-white">We have your registration!</p>
      <p className="mt-2 leading-relaxed text-slate-400">{paymentLink ? 'Complete the payment to confirm your pass.' : 'Your pass is confirmed once it is paid for. Our team will contact you with the payment details.'}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        {paymentLink && <a href={paymentLink} target="_blank" rel="noopener" className={`${SEND_BTN} inline-flex items-center`}>Continue to payment</a>}
        <button type="button" onClick={onClose} className="min-h-[52px] rounded-2xl border border-white/25 px-6 font-semibold text-white hover:bg-white/10">Close</button>
      </div>
    </div>
  );

  const text = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Field id={uid + name} label={label} error={errors[name]}><input id={uid + name} name={name} aria-invalid={!!errors[name]} aria-describedby={errors[name] && `${uid + name}_e`} className={inputClass(!!errors[name])} {...props} /></Field>
  );
  return (
    <form className="grid gap-4 sm:grid-cols-2" noValidate onSubmit={submit}>
      {text('name', 'Full name', { autoComplete: 'name' })}
      {text('phone', 'Mobile number / WhatsApp', { type: 'tel', autoComplete: 'tel' })}
      {text('email', 'Email address', { type: 'email', autoComplete: 'email' })}
      {text('city', 'City', { autoComplete: 'address-level2' })}
      <Field id={uid + 'pass'} label="Your pass" error={errors.pass}>
        <select id={uid + 'pass'} name="pass" value={pass} onChange={e => setPass(e.target.value)} aria-invalid={!!errors.pass} className={inputClass(!!errors.pass)}>
          <option value="" disabled>Choose a pass</option>
          {PASSES.map(p => <option key={p.id} value={p.id}>{p.name}, {rupees(p.price)}</option>)}
        </select>
      </Field>
      <Field id={uid + 'qty'} label="Number of passes"><select id={uid + 'qty'} name="qty" value={qty} onChange={e => setQty(+e.target.value)} className={inputClass()}>{[1, 2, 3, 4, 5, 6].map(n => <option key={n}>{n}</option>)}</select></Field>
      {others.map(n => (
        <fieldset key={n} className="grid gap-4 border-t border-white/10 pt-4 sm:col-span-2 sm:grid-cols-2">
          <legend className="sr-only">Queen {n}</legend>
          {text(`name${n}`, `Queen ${n}: full name`)}
          {text(`phone${n}`, `Queen ${n}: mobile number`, { type: 'tel' })}
        </fieldset>
      ))}
      <div className="sm:col-span-2">
        <label className="flex min-h-[44px] items-center gap-3 text-sm text-slate-200">
          <input type="checkbox" name="terms" aria-invalid={!!errors.terms} className="h-5 w-5 shrink-0 accent-gold-400" />
          <span>I accept the <Link href="/terms" target="_blank" className="text-gold-300 underline">terms and conditions</Link>.</span>
        </label>
        {errors.terms && <p className="text-sm text-rose-300">{errors.terms}</p>}
      </div>
      {chosen && (
        <div className="flex items-end justify-between gap-4 border-t border-white/10 pt-4 sm:col-span-2">
          <p className="text-sm text-slate-400">{chosen.regular ? `Founding Queen rate for the first 30 paid bookings, then ${rupees(chosen.regular)} each.` : `${qty} × ${rupees(chosen.price)}`}</p>
          <p className="tnum shrink-0 font-display text-3xl font-bold text-white" aria-live="polite">{rupees(chosen.price * qty)}</p>
        </div>
      )}
      <button disabled={busy} className={`${SEND_BTN} sm:col-span-2`}>Register for this pass</button>
    </form>
  );
}

export function RampForm() {
  const uid = useId();
  const { send } = useInterest();
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, data = new FormData(form);
    const v = (k: string) => String(data.get(k) ?? '').trim();
    const found: Errors = {
      name: v('name').length > 1 ? undefined : 'Enter your name.',
      booking: v('booking') ? undefined : 'Enter the booking ID of your pass.',
      phone: isPhone(v('phone')) ? undefined : 'Enter a mobile number with at least 10 digits.',
      email: EMAIL.test(v('email')) ? undefined : 'Enter an email like name@example.com.',
      pass: v('pass') ? undefined : 'Choose your pass category.',
      intro: v('intro') ? undefined : 'Tell us a little about yourself.'
    };
    if (!check(form, found, setErrors)) return;
    setBusy(true);
    const sent = await send({ subject: 'Ramp Ki Rani', eventId: QUEENS_EVENT_ID, name: v('name'), email: v('email'), phone: v('phone'), message: `Booking ID: ${v('booking')}\nPass: ${v('pass')}\n${v('intro')}` }, 'Thank you. We have your Ramp Ki Rani request.');
    setBusy(false);
    if (sent) form.reset();
  }
  const text = (name: string, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <Field id={uid + name} label={label} error={errors[name]}><input id={uid + name} name={name} aria-invalid={!!errors[name]} aria-describedby={errors[name] && `${uid + name}_e`} className={inputClass(!!errors[name])} {...props} /></Field>
  );
  return (
    <form className="grid gap-4 sm:grid-cols-2" noValidate onSubmit={submit}>
      {text('name', 'Full name', { autoComplete: 'name' })}
      {text('booking', 'Booking ID')}
      {text('phone', 'Mobile number', { type: 'tel', autoComplete: 'tel' })}
      {text('email', 'Email', { type: 'email', autoComplete: 'email' })}
      <div className="sm:col-span-2">
        <Field id={uid + 'pass'} label="Pass category" error={errors.pass}>
          <select id={uid + 'pass'} name="pass" defaultValue="" aria-invalid={!!errors.pass} className={inputClass(!!errors.pass)}><option value="" disabled>Choose your pass</option>{PASSES.map(p => <option key={p.id}>{p.name}</option>)}</select>
        </Field>
      </div>
      <div className="sm:col-span-2"><Field id={uid + 'intro'} label="Short introduction" error={errors.intro}><textarea id={uid + 'intro'} name="intro" rows={3} aria-invalid={!!errors.intro} className={`${inputClass(!!errors.intro)} py-3`} /></Field></div>
      <button disabled={busy} className={`${SEND_BTN} sm:col-span-2`}>Register Your Interest</button>
    </form>
  );
}

/** The countdown needs the visitor's clock, so the server renders only its space. */
export function QueensCountdown() {
  return <div className="min-h-[88px]">{useStore() && <Countdown target="2027-03-08T09:00:00+05:30" className="gap-2" />}</div>;
}
