'use client';
// Page of one event. All content comes from the store (Admin > Events).
import Link from 'next/link';
import { useEffect, useState, type ReactNode } from 'react';
import { Award, BadgeCheck, BriefcaseBusiness, CalendarDays, Check, CirclePause, Cpu, HeartPulse, Laugh, MapPin, Mic, CalendarCheck, Music2, Navigation, Newspaper, PenTool, Plus, Presentation, Rocket, Share2, ShieldCheck, Sparkles, Store as Shop, Ticket, Trophy, Users, type LucideIcon } from 'lucide-react';
import { dateRange, priceLabel, useStore, type Speaker, type SymbrisEvent, type Tier } from '@/lib/store';
import { GHOST_BTN, GOLD_BTN } from '@/lib/styles';
import { Countdown } from '../Events';
import { InterestButton, useInterest } from '../Interest';
import { Reveal } from '../Reveal';
import { Checkout, type CheckoutState } from './Checkout';
import { Photo } from './Photo';
import { Schedule } from './Schedule';

const CATEGORY_ICON: Record<string, LucideIcon> = {
  Technology: Cpu, Music: Music2, Business: BriefcaseBusiness, Startup: Rocket, Design: PenTool, Health: HeartPulse, Comedy: Laugh, Sports: Trophy,
  'Conferences, Expos & Summits': Presentation, 'Exhibitions & Expos': Shop, 'Awards & Recognition': Award, 'Media & Publications': Newspaper, 'Communities & Experiences': Users
};
const WRAP = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
const H2 = 'font-display text-4xl font-bold text-white sm:text-5xl';
const ORANGE = 'bg-accent-500 font-semibold text-ink-950 hover:bg-accent-400';

/** children is shown in the server render, before the browser has the store. */
export function EventPage({ id, children }: { id: string; children: ReactNode }) {
  const store = useStore();
  if (!store) return children;
  const ev = store.event(id);
  return ev && ev.status !== 'draft' ? <EventDetails ev={ev} /> : <NotFound />;
}

function NotFound() {
  return (
    <main id="main">
      <div className="mx-auto max-w-xl px-4 py-56 text-center">
        <h1 className="font-display text-4xl font-bold text-white">Event not found</h1>
        <p className="mt-3 text-slate-400">It may have been removed or is not published yet.</p>
        <Link href="/events" className="mt-8 inline-flex min-h-[48px] items-center rounded-xl bg-brand-600 px-6 font-semibold text-white">See all events</Link>
      </div>
    </main>
  );
}

function EventDetails({ ev }: { ev: SymbrisEvent }) {
  const store = useStore()!;
  const { openInterest, toast } = useInterest();
  const [checkout, setCheckout] = useState<CheckoutState>({ open: false, step: 1, tierId: '', qty: 1, error: '' });
  const org = store.organizer(ev.organizerId);
  const speakers = ev.speakers.map(id => store.speaker(id)).filter((s): s is Speaker => !!s);
  const price = priceLabel(ev);
  const onSale = ev.status === 'published' && ev.salesOpen;
  const CategoryIcon = CATEGORY_ICON[ev.category] ?? Sparkles;

  // Lifts the chat button above the ticket bar on phones (see .chat-btn in symbris.css)
  useEffect(() => {
    document.body.dataset.eventPage = '';
    return () => { delete document.body.dataset.eventPage; };
  }, []);

  // A payment link (Admin > Events) sends buyers to that page. Without one, the demo checkout opens.
  function buy(tierId: string) {
    if (ev.paymentLink) { window.open(ev.paymentLink, '_blank', 'noopener'); return; }
    if (!window.SITE?.isLocal) { openInterest('Register', ev.id); return; } // the demo checkout takes no real money, so visitors never see it
    if (!onSale) { toast('Ticket sales are paused for this event.', true); return; }
    setCheckout({ open: true, step: 1, tierId, qty: 1, error: '' });
  }
  async function share() {
    try {
      if (navigator.share) await navigator.share({ title: ev.title, url: location.href });
      else { await navigator.clipboard.writeText(location.href); toast('Link copied to clipboard'); }
    } catch { /* cancelled */ }
  }
  // Goes to the payment page when there are no prices but there is a link, else to the tickets section
  const buyLink = (className: string, label: string) => !price && ev.paymentLink
    ? <a href={ev.paymentLink} target="_blank" rel="noopener" className={className}>{label}</a>
    : <a href="#tickets" className={className}>{label}</a>;
  const canBuy = price || ev.paymentLink;

  return (
    <>
      <main id="main" className="pb-24 lg:pb-0">
        <section className="relative isolate overflow-hidden pt-32 xl:pt-36">
          <img src={ev.image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" onError={e => { e.currentTarget.style.display = 'none'; }} />
          <div className="hero-overlay absolute inset-0 -z-10" />
          <div className={`${WRAP} pb-14 pt-8 lg:pb-20 lg:pt-16`}>
            <nav aria-label="Breadcrumb" className="text-sm text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span> <Link href="/events" className="hover:text-white">Events</Link> <span aria-hidden>/</span> <span className="text-white">{ev.title}</span></nav>
            <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur"><CategoryIcon className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden />{ev.category} · {ev.city}</span>
                  {ev.managedBy === 'platform' && !org?.platform && <span className="inline-flex items-center gap-1.5 rounded-full bg-money-500/15 px-3 py-1 text-xs font-semibold text-money-400"><ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden />Managed by Symbris Global</span>}
                </div>
                <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">{ev.title}</h1>
                {ev.occasion && <p className="mt-3 font-display text-xl text-gold-300">{ev.occasion}</p>}
                <p className="mt-5 max-w-2xl text-lg text-slate-300">{ev.tagline}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <InterestButton subject="Register" eventId={ev.id} className={`${GOLD_BTN} px-7`}>Register</InterestButton>
                  <InterestButton subject="Express interest" eventId={ev.id} className={`${GHOST_BTN} px-6`}>Express Interest</InterestButton>
                  {canBuy && buyLink(`btn-shine inline-flex min-h-[52px] items-center gap-2 rounded-2xl px-7 ${ORANGE}`, 'Buy Ticket')}
                  <button type="button" onClick={share} className="inline-flex min-h-[52px] items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-6 font-semibold text-white backdrop-blur hover:bg-white/10"><Share2 className="h-5 w-5" strokeWidth={1.9} aria-hidden />Share</button>
                </div>
              </div>
              <div className="lg:col-span-5">{!ev.dateLabel && <Countdown target={ev.start + 'T09:00:00+05:30'} className="gap-2 sm:gap-3" />}</div>
            </div>
          </div>
          <div className="wave-divider" />
        </section>

        <SectionNav />

        <section id="about" className="scroll-mt-36 py-20">
          <div className={`${WRAP} grid gap-12 lg:grid-cols-12`}>
            <Reveal className="lg:col-span-7">
              <h2 className={`mt-3 ${H2}`}>What to expect</h2>
              <p className="mt-6 text-lg leading-relaxed text-slate-300">{ev.about}</p>
              {org && (
                <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-ink-900 p-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-fuchsia-600 font-display font-bold text-white">{org.name.split(' ').map(w => w[0]).join('').slice(0, 2)}</span>
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-slate-400">Organised by</div>
                    <div className="font-semibold text-white">{org.name}</div>
                    <div className="text-xs text-slate-400">{ev.managedBy !== 'platform' ? 'Tickets sold by Symbris Global' : org.platform ? 'Events and experiences company' : 'Event operations by Symbris Global'}</div>
                  </div>
                  {org.kyc === 'verified' && !org.platform && <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-money-500/15 px-2.5 py-1 text-xs font-semibold text-money-400"><BadgeCheck className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden />Verified</span>}
                </div>
              )}
            </Reveal>
            <Reveal className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <Fact icon={MapPin} label="Where" main={ev.venue} detail={ev.address} />
              <Fact icon={CalendarDays} label="When" main={dateRange(ev)} detail={whenDetail(ev)} />
            </Reveal>
          </div>
        </section>

        <Schedule ev={ev} />

        <section id="speakers" className="scroll-mt-36 py-20">
          <div className={WRAP}>
            <Reveal><h2 className={`mt-3 ${H2}`}>Meet our speakers</h2></Reveal>
            {speakers.length ? (
              <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">{speakers.map(s => <SpeakerCard key={s.id} speaker={s} note={`Speaking at ${ev.title}`} />)}</div>
            ) : (
              <>
                <p className="mt-6 max-w-2xl text-lg text-slate-400">Speakers will be announced here.</p>
                <InterestButton subject="Speaking opportunity" eventId={ev.id} className="mt-6 inline-flex min-h-[48px] items-center rounded-xl border border-white/20 px-5 font-semibold text-white hover:bg-white/5">Speak at this event</InterestButton>
              </>
            )}
          </div>
        </section>

        <section id="sponsors" className="scroll-mt-36 border-t border-white/10 py-20">
          <div className={WRAP}>
            <h2 className={H2}>Sponsors &amp; partners</h2>
            <div className="mt-8">
              {ev.sponsors?.length ? (
                <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {ev.sponsors.map(s => (
                    <li key={s.name + s.type} className="flex min-h-[120px] flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-ink-900 p-4 text-center">
                      {s.logo ? <Photo src={s.logo} alt={s.name} className="max-h-14 max-w-full object-contain" /> : <span className="font-display text-lg font-semibold text-white">{s.name}</span>}
                      <span className="text-sm text-slate-400">{s.type}</span>
                    </li>
                  ))}
                </ul>
              ) : <p className="max-w-2xl text-lg text-slate-400">Sponsors and partners will be announced here.</p>}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <InterestButton subject="Sponsorship" eventId={ev.id} className={`${GOLD_BTN} px-7`}>Become a Sponsor</InterestButton>
              <InterestButton subject="Exhibition" eventId={ev.id} className={`${GHOST_BTN} px-6`}>Exhibit</InterestButton>
            </div>
          </div>
        </section>

        <section id="tickets" className="relative scroll-mt-36 overflow-hidden bg-ink-900 py-20">
          <div className="absolute left-1/2 top-0 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-700/25 blur-3xl" aria-hidden />
          <div className={`relative ${WRAP}`}>
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className={`mt-3 ${H2}`}>Choose your pass</h2>
              {ev.tiers.length > 0 && <p className="mt-4 text-slate-400">Prices include entry. A small convenience fee and GST are added at checkout.</p>}
            </Reveal>
            {ev.tiers.length > 0 ? (
              <>
                {!onSale && <div className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-rose-200"><CirclePause className="h-5 w-5 shrink-0" strokeWidth={1.9} aria-hidden />Ticket sales for this event are paused by the organiser. Check back soon.</div>}
                <div className={`mt-12 grid gap-6 ${ev.tiers.length === 1 ? 'mx-auto max-w-md' : 'lg:grid-cols-3'}`}>
                  {ev.tiers.map(t => <TierCard key={t.id} tier={t} left={t.qty - store.tierSold(ev, t.id)} onSale={onSale} badge={ev.tiers.length > 1} price={store.fmt(t.price)} onBuy={() => buy(t.id)} />)}
                </div>
              </>
            ) : (
              <div className="mt-8 text-center">
                {ev.paymentLink ? <a href={ev.paymentLink} target="_blank" rel="noopener" className={`inline-flex min-h-[52px] items-center rounded-2xl px-7 ${ORANGE}`}>Buy Ticket</a> : (
                  <>
                    <p className="text-lg text-slate-300">Ticket prices will be announced soon.</p>
                    <InterestButton subject="Express interest" eventId={ev.id} className="mt-6 inline-flex min-h-[52px] items-center rounded-2xl bg-gold-400 px-7 font-semibold text-ink-950 hover:bg-gold-300">Express Interest</InterestButton>
                  </>
                )}
              </div>
            )}
          </div>
        </section>

        <section id="venue" className="scroll-mt-36 py-20">
          <div className={`${WRAP} grid gap-10 lg:grid-cols-2 lg:items-center`}>
            <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[32px] border border-white/10 bg-ink-800">
              <div className="dot-grid absolute inset-0 opacity-60" />
              <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden><path d="M-10 210 C 80 160, 140 240, 220 180 S 360 120, 420 150" stroke="#3B2B5E" strokeWidth="18" fill="none" /><path d="M60 -10 L 140 320" stroke="#2A1D45" strokeWidth="12" /><path d="M300 -10 L 250 320" stroke="#2A1D45" strokeWidth="10" /><path d="M-10 90 L 420 60" stroke="#2A1D45" strokeWidth="8" /></svg>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full"><span className="grid h-14 w-14 rotate-45 place-items-center rounded-full rounded-br-none bg-accent-500 shadow-cta"><Ticket className="h-6 w-6 -rotate-45 text-ink-950" strokeWidth={1.9} aria-hidden /></span></div>
            </Reveal>
            <Reveal>
              <h2 className="mt-3 font-display text-4xl font-bold text-white">{ev.venue}</h2>
              <p className="mt-3 text-lg text-slate-400">{ev.address}</p>
              <a href={mapUrl(ev)} target="_blank" rel="noopener" className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 px-5 font-semibold text-white hover:bg-white/5"><Navigation className="h-4 w-4" strokeWidth={1.9} aria-hidden />Get directions</a>
            </Reveal>
          </div>
        </section>

        <section id="faq" className="scroll-mt-36 bg-ink-900 py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal as="h2" className="text-center font-display text-4xl font-bold text-white">Frequently asked questions</Reveal>
            <div className="mt-10 space-y-3">
              {faqs(store.settings).map(([q, a]) => (
                <Reveal key={q} as="details" className="group rounded-2xl border border-white/10 bg-ink-950/60 open:border-brand-400/40">
                  <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display font-semibold text-white">{q}<Plus className="h-5 w-5 shrink-0 text-brand-300 transition group-open:rotate-45" strokeWidth={1.9} aria-hidden /></summary>
                  <p className="px-5 pb-5 leading-relaxed text-slate-400">{a}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ticket bar on phones */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink-900/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div><div className="text-xs text-slate-400">{canBuy ? 'Tickets from' : 'Ticket prices'}</div><div className="tnum font-display text-lg font-bold text-white">{price ?? 'To be announced'}</div></div>
          {canBuy ? buyLink(`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-6 ${ORANGE}`, 'Get tickets')
            : <InterestButton subject="Express interest" eventId={ev.id} className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-accent-500 px-6 font-semibold text-ink-950">Notify me</InterestButton>}
        </div>
      </div>
      {ev.tiers.length > 0 && <Checkout ev={ev} state={checkout} setState={setCheckout} />}
    </>
  );
}

function whenDetail(ev: SymbrisEvent) {
  if (ev.dateLabel) return 'Exact date to be announced';
  const days = Math.max(1, ev.schedule.length), weekday = (d: string) => new Date(d).toLocaleDateString('en-IN', { weekday: 'long' });
  return days > 1 ? `${days} days · ${weekday(ev.start)} to ${weekday(ev.end)}` : `1 day · ${weekday(ev.start)}`;
}
const mapUrl = (ev: SymbrisEvent) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((/to be announced/i.test(ev.venue) ? '' : ev.venue + ' ') + ev.city);

const faqs = (s: { convenienceFeePct: number; gstOnFeePct: number }) => [
  ['Who receives my payment?', 'Symbris Global collects ticket payments for its events.'],
  ['Can I get a refund?', 'Contact our team with your ticket reference and we will help you.'],
  ['What fees are added?', `A ${s.convenienceFeePct}% convenience fee plus ${s.gstOnFeePct}% GST on that fee. You see the exact total before you pay.`],
  ['Do I need to print my ticket?', 'No — show the QR code on your phone at the entry gate.'],
  ['Are group discounts available?', 'For 10+ tickets, contact our team and we will set up a group invoice for your company.']
];

function Fact({ icon: Icon, label, main, detail }: { icon: LucideIcon; label: string; main: string; detail: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-ink-900 p-6">
      <div className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-accent-400"><Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden />{label}</div>
      <p className="mt-3 font-display text-xl font-semibold text-white">{main}</p>
      <p className="mt-1 text-slate-400">{detail}</p>
    </div>
  );
}

const SECTIONS = [['about', 'About'], ['schedule', 'Schedule'], ['speakers', 'Speakers'], ['sponsors', 'Partners'], ['tickets', 'Tickets'], ['venue', 'Venue'], ['faq', 'FAQ']];

/** Sticky links to the sections. The one in the middle of the screen is highlighted. */
function SectionNav() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    SECTIONS.forEach(([id]) => io.observe(document.getElementById(id)!));
    return () => io.disconnect();
  }, []);
  return (
    <nav className="sticky top-[88px] z-30 border-b border-white/10 bg-ink-950/85 backdrop-blur-xl" aria-label="Event sections">
      <div className="no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
        {SECTIONS.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id || undefined} className={`shrink-0 border-b-2 px-4 py-4 text-sm font-medium hover:text-white ${active === id ? 'border-accent-400 text-white' : 'border-transparent text-slate-300'}`}>{label}</a>)}
      </div>
    </nav>
  );
}

function SpeakerCard({ speaker: s, note }: { speaker: Speaker; note: string }) {
  return (
    <Reveal as="figure" className="spk-card group" data-tilt>
      <div className="spk-media petal">
        <Photo src={s.photo} alt={s.name} />
        <span className="spk-ring" />
        <span className="spk-badge glass grid h-9 w-9 place-items-center rounded-full text-gold-300" aria-hidden><Mic className="h-4 w-4" strokeWidth={1.9} /></span>
        <figcaption className="spk-cap glass">
          <div className="font-display font-semibold leading-tight text-white">{s.name}</div>
          <div className="mt-0.5 text-xs text-slate-300">{s.role} · <span className="text-gold-300">{s.company}</span></div>
          <div className="spk-more"><span><span className="mt-2 flex items-center gap-1.5 border-t border-white/10 pt-2 text-[11px] text-slate-300"><CalendarCheck className="h-3.5 w-3.5 shrink-0 text-brand-300" strokeWidth={1.9} aria-hidden /><span className="truncate">{note}</span></span></span></div>
        </figcaption>
      </div>
    </Reveal>
  );
}

function TierCard({ tier: t, left, onSale, badge, price, onBuy }: { tier: Tier; left: number; onSale: boolean; badge: boolean; price: string; onBuy(): void }) {
  const soldOut = left <= 0;
  return (
    <Reveal className={`tier-card card-glow relative flex flex-col rounded-[28px] border p-7 ${t.popular ? 'grad-border border-transparent bg-gradient-to-b from-brand-700/40 to-ink-950 shadow-glow' : 'border-white/10 bg-ink-950/70'}`}>
      {t.popular && badge && <span className="absolute -top-3 left-7 rounded-full bg-accent-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink-950">Most popular</span>}
      <h3 className="font-display text-xl font-semibold text-white">{t.name}</h3>
      <div className="tnum mt-4 font-display text-5xl font-bold text-white">{price}</div>
      <p className={`mt-1 text-sm ${left < 50 ? 'text-accent-400' : 'text-slate-400'}`}>{soldOut ? 'Sold out' : left < 50 ? `Only ${left} left` : 'Available'}</p>
      <p className="mt-6 text-sm font-semibold text-slate-200">What’s included</p>
      <ul className="mt-3 flex-1 space-y-2.5 text-sm text-slate-300">{t.perks.map(p => <li key={p} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-money-400" strokeWidth={1.9} aria-hidden />{p}</li>)}</ul>
      <button type="button" onClick={onBuy} disabled={!onSale || soldOut} className={`mt-8 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-2xl font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${t.popular ? 'bg-accent-500 text-ink-950 hover:bg-accent-400' : 'border border-white/15 text-white hover:bg-white/5'}`}>{!onSale ? 'Sales paused' : soldOut ? 'Sold out' : 'Buy Ticket'}</button>
    </Reveal>
  );
}
