'use client';
// Demo checkout: no real money moves. It opens on localhost only (see buy() in EventPage).
import Link from 'next/link';
import { useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { ArrowRight, CreditCard, Info, Landmark, Lock, Minus, PartyPopper, Plus, QrCode, Smartphone, Wallet, X, type LucideIcon } from 'lucide-react';
import { dateRange, useStore, type Method, type Order, type SymbrisEvent, type Tier } from '@/lib/store';
import { useLayer } from '@/lib/use-layer';

export type CheckoutState = { open: boolean; step: 1 | 2 | 3; tierId: string; qty: number; error: string; order?: Order };

const METHODS: [Method, string, LucideIcon][] = [['upi', 'UPI', Smartphone], ['card', 'Card', CreditCard], ['netbanking', 'Net banking', Landmark], ['wallet', 'Wallet', Wallet]];
const INPUT = 'mt-1.5 min-h-[48px] w-full rounded-xl border bg-white/5 px-4 text-white focus:border-brand-400';
const QTY_BTN = 'grid h-11 w-11 place-items-center rounded-xl border border-white/15 text-white hover:bg-white/10';
const validName = (v: string) => v.trim().length > 1;
const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export function Checkout({ ev, state, setState }: { ev: SymbrisEvent; state: CheckoutState; setState: Dispatch<SetStateAction<CheckoutState>> }) {
  const store = useStore()!;
  const panel = useRef<HTMLDivElement>(null), nameRef = useRef<HTMLInputElement>(null), emailRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bad, setBad] = useState({ name: false, email: false });
  const [chosen, setChosen] = useState<Method>('upi');
  const [busy, setBusy] = useState(false);
  const update = (patch: Partial<CheckoutState>) => setState(s => ({ ...s, ...patch }));
  const close = () => update({ open: false });
  useLayer(state.open, close, panel, 'button');

  const { step } = state, { settings } = store;
  const left = (t: Tier) => t.qty - store.tierSold(ev, t.id);
  const tier = ev.tiers.find(t => t.id === state.tierId) ?? ev.tiers[0];
  const max = Math.min(10, left(tier));
  const qty = Math.max(1, Math.min(state.qty, max));
  const quote = store.quote(ev, tier.id, qty);
  const methods = METHODS.filter(([key]) => settings.methods[key]);
  const method = methods.some(([key]) => key === chosen) ? chosen : methods[0]?.[0];

  function next() {
    if (step === 1) { update({ step: 2 }); setTimeout(() => nameRef.current?.focus(), 50); return; }
    const wrong = { name: !validName(name), email: !validEmail(email) };
    setBad(wrong);
    if (wrong.name || wrong.email) { (wrong.name ? nameRef : emailRef).current?.focus(); return; }
    setBusy(true);
    setTimeout(() => {
      try {
        const order = store.placeOrder({ eventId: ev.id, tierId: tier.id, qty, method, buyer: { name: name.trim(), email: email.trim() } });
        update({ step: 3, order, error: '' });
      } catch (err) { update({ error: (err as Error).message }); }
      setBusy(false);
    }, 1100);
  }

  return (
    <div ref={panel} className={`fade fixed inset-0 z-[60] ${state.open ? '' : 'pointer-events-none opacity-0'}`} aria-hidden={!state.open} inert={!state.open} role="dialog" aria-modal="true" aria-labelledby="coTitle">
      <div onClick={close} className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" />
      <div className={`drawer absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-ink-900 ${state.open ? '' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div><h2 id="coTitle" className="font-display text-xl font-bold text-white">Checkout</h2><p className="text-xs text-slate-400">{step === 3 ? 'Confirmed' : `Step ${step} of 2 · ${step === 1 ? 'Tickets' : 'Details & payment'}`}</p></div>
          <button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10" aria-label="Close checkout"><X className="h-5 w-5" strokeWidth={1.9} aria-hidden /></button>
        </div>
        <div className="thin-scroll flex-1 overflow-y-auto px-6 py-5">
          {step === 1 && (
            <div>
              <p className="text-sm text-slate-400">{ev.title} · {dateRange(ev)}</p>
              <fieldset className="mt-4 space-y-3">
                <legend className="sr-only">Ticket type</legend>
                {ev.tiers.map(t => {
                  const soldOut = left(t) <= 0, on = t.id === tier.id;
                  return (
                    <label key={t.id} className={`flex min-h-[64px] cursor-pointer items-center justify-between gap-3 rounded-2xl border p-4 transition ${on ? 'border-brand-400 bg-brand-600/15' : 'border-white/10 bg-white/5 hover:border-white/25'} ${soldOut ? 'pointer-events-none opacity-40' : ''}`}>
                      <span className="flex items-center gap-3">
                        <input type="radio" name="tier" value={t.id} checked={on} disabled={soldOut} onChange={() => update({ tierId: t.id })} className="h-5 w-5 accent-violet-500" />
                        <span><span className="block font-semibold text-white">{t.name}</span><span className="text-xs text-slate-400">{soldOut ? 'Sold out' : 'Available'}</span></span>
                      </span>
                      <span className="tnum font-mono font-medium text-white">{store.fmt(t.price)}</span>
                    </label>
                  );
                })}
              </fieldset>
              <div className="mt-6 flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
                <span id="qtyLabel" className="font-medium text-white">Quantity</span>
                <div className="flex items-center gap-2" role="group" aria-labelledby="qtyLabel">
                  <button type="button" onClick={() => update({ qty: qty - 1 })} disabled={qty <= 1} className={QTY_BTN} aria-label="Decrease quantity"><Minus className="h-4 w-4" strokeWidth={1.9} aria-hidden /></button>
                  <output className="tnum w-10 text-center font-display text-xl font-bold text-white" aria-live="polite">{qty}</output>
                  <button type="button" onClick={() => update({ qty: qty + 1 })} disabled={qty >= max} className={QTY_BTN} aria-label="Increase quantity"><Plus className="h-4 w-4" strokeWidth={1.9} aria-hidden /></button>
                </div>
              </div>
            </div>
          )}
          {step === 2 && (
            <form className="space-y-4" noValidate onSubmit={e => { e.preventDefault(); if (!busy) next(); }}>
              <div>
                <label htmlFor="bName" className="text-sm font-medium text-slate-200">Full name</label>
                <input ref={nameRef} id="bName" autoComplete="name" required value={name} onChange={e => setName(e.target.value)} onBlur={() => { if (name) setBad(b => ({ ...b, name: !validName(name) })); }} aria-invalid={bad.name} aria-describedby={bad.name ? 'bName_e' : undefined} className={`${INPUT} ${bad.name ? 'border-rose-400' : 'border-white/10'}`} />
                {bad.name && <p id="bName_e" className="mt-1 text-xs text-rose-400">Please enter the attendee’s name.</p>}
              </div>
              <div>
                <label htmlFor="bEmail" className="text-sm font-medium text-slate-200">Email</label>
                <input ref={emailRef} id="bEmail" type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} aria-invalid={bad.email} aria-describedby="bEmail_e" className={`${INPUT} ${bad.email ? 'border-rose-400' : 'border-white/10'}`} />
                <p id="bEmail_e" className={`mt-1 text-xs ${bad.email ? 'text-rose-400' : 'text-slate-500'}`}>{bad.email ? 'Enter a valid email like name@example.com.' : 'Your QR ticket and GST invoice are sent here.'}</p>
              </div>
              <fieldset>
                <legend className="text-sm font-medium text-slate-200">Payment method</legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {methods.map(([key, label, Icon]) => (
                    <label key={key} className={`relative flex min-h-[52px] cursor-pointer items-center gap-2 rounded-xl border px-3 text-sm font-medium transition ${key === method ? 'border-brand-400 bg-brand-600/15 text-white' : 'border-white/10 bg-white/5 text-slate-300'}`}>
                      <input type="radio" name="method" value={key} checked={key === method} onChange={() => setChosen(key)} className="sr-only" /><Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden />{label}
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="flex gap-3 rounded-xl border border-brand-400/25 bg-brand-600/10 p-3 text-xs leading-relaxed text-brand-100"><Info className="h-4 w-4 shrink-0 text-brand-300" strokeWidth={1.9} aria-hidden /><span>Demo mode — no real money moves. The order is recorded and appears in the admin panel.</span></div>
              {state.error && <p className="rounded-xl bg-rose-500/10 p-3 text-sm text-rose-300" role="alert">{state.error}</p>}
            </form>
          )}
          {step === 3 && state.order && (
            <div className="text-center">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-money-500/15 text-money-400"><PartyPopper className="h-8 w-8" strokeWidth={1.9} aria-hidden /></span>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">You’re going!</h3>
              <p className="mt-2 text-slate-400">Order <span className="font-mono text-white">{state.order.id}</span> confirmed.</p>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-left text-sm">
                <div className="flex justify-between"><span className="text-slate-400">Ticket</span><span className="text-white">{state.order.qty} × {tier.name}</span></div>
                <div className="mt-1 flex justify-between"><span className="text-slate-400">Paid</span><span className="font-mono text-white">{store.fmt(state.order.total)}</span></div>
              </div>
              <Link href="/tickets" className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-accent-500 font-semibold text-ink-950 hover:bg-accent-400"><QrCode className="h-5 w-5" strokeWidth={1.9} aria-hidden />View my tickets</Link>
            </div>
          )}
        </div>
        {step !== 3 && (
          <div className="border-t border-white/10 bg-ink-950/60 px-6 py-5">
            <dl className="space-y-1.5 text-sm">
              {[['Subtotal', quote.subtotal], [`Convenience fee (${settings.convenienceFeePct}%)`, quote.fee], [`GST on fee (${settings.gstOnFeePct}%)`, quote.gst]].map(([label, n]) => <div key={label} className="flex justify-between"><dt className="text-slate-400">{label}</dt><dd className="tnum font-mono text-white">{store.fmt(n as number)}</dd></div>)}
              <div className="flex justify-between border-t border-white/10 pt-2 text-base"><dt className="font-semibold text-white">Total</dt><dd className="tnum font-display text-xl font-bold text-white">{store.fmt(quote.total)}</dd></div>
            </dl>
            <div className="mt-4 flex gap-2">
              {step === 2 && <button type="button" onClick={() => update({ step: 1 })} disabled={busy} className="min-h-[52px] rounded-2xl border border-white/15 px-5 font-semibold text-white hover:bg-white/5">Back</button>}
              <button type="button" onClick={next} disabled={busy} className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-2xl bg-accent-500 font-semibold text-ink-950 transition hover:bg-accent-400 disabled:cursor-not-allowed disabled:opacity-60">
                {busy ? <><Spinner /> Processing payment…</> : step === 1 ? <>Continue <ArrowRight className="h-5 w-5" strokeWidth={1.9} aria-hidden /></> : <><Lock className="h-4 w-4" strokeWidth={1.9} aria-hidden /> Pay {store.fmt(quote.total)}</>}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const Spinner = () => <svg className="spin h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden><circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".25" strokeWidth="3" /><path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>;
