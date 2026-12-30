'use client';
// Everything on the landing page that comes from the event store.
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { dateRange, priceLabel, useEvents, useSite, useStore, type SymbrisEvent } from '@/lib/store';
import { GHOST_BTN, GOLD_BTN } from '@/lib/styles';
import { InterestButton } from './Interest';
import { Reveal } from './Reveal';

/** The event with the star in Admin > Events, or the next one. */
export function FeaturedEvent() {
  const events = useEvents();
  const ev = events.find(e => e.featured) ?? events[0];
  if (!ev) return null;
  const price = priceLabel(ev);
  return (
    <div className="grad-border card-glow relative rounded-[32px] bg-ink-900/85 p-5 backdrop-blur-xl sm:p-8">
      <p className="text-sm font-semibold text-gold-300">Upcoming featured event</p>
      <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{ev.title}</h2>
      <p className="mt-1 font-display text-lg text-gold-300">{ev.tagline}</p>
      <p className="mt-3 hidden leading-relaxed text-slate-300 sm:block">{ev.about}</p>
      {!ev.dateLabel && <Countdown target={ev.start + 'T09:00:00+05:30'} />}
      <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-4 text-sm">
        <div><dt className="text-slate-400">Where</dt><dd className="mt-1 font-semibold text-white">{ev.city}</dd></div>
        <div><dt className="text-slate-400">When</dt><dd className="mt-1 font-semibold text-white">{dateRange(ev)}</dd></div>
        <div><dt className="text-slate-400">From</dt><dd className="tnum mt-1 font-semibold text-white">{price ?? 'To be announced'}</dd></div>
      </dl>
      <div className="mt-6 grid grid-cols-2 gap-3">
        <InterestButton subject="Express interest" eventId={ev.id} className={`${GOLD_BTN} px-2 text-[15px] sm:px-4 sm:text-base`}>Express Interest</InterestButton>
        {/* The event pages are off, so event links open the interest form. With the pages on: <Link href={eventUrl(ev)}> */}
        <InterestButton subject="Register" eventId={ev.id} className={`${GHOST_BTN} px-2 text-[15px] sm:px-4 sm:text-base`}>Register</InterestButton>
      </div>
    </div>
  );
}

const UNITS = [['days', 864e5], ['hours', 36e5], ['minutes', 6e4], ['seconds', 1e3]] as const;

export function Countdown({ target, className = 'mt-6 gap-2' }: { target: string; className?: string }) {
  const [now, setNow] = useState(() => Date.now()); // only rendered in the browser, so the clock cannot mismatch
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const timer = setInterval(() => { setNow(Date.now()); setStarted(true); }, 1000);
    return () => clearInterval(timer);
  }, []);
  let left = Math.max(0, new Date(target).getTime() - now);
  return (
    <div className={`grid grid-cols-4 ${className}`} aria-label="Countdown to the event">
      {UNITS.map(([unit, ms]) => {
        const value = String(Math.floor(left / ms)).padStart(2, '0');
        left %= ms;
        return (
          <div key={unit} className="petal grad-border flex min-w-0 flex-col items-center justify-center bg-gradient-to-br from-brand-600/90 to-fuchsia-700/80 px-1 py-3 sm:min-w-[84px] sm:px-3 sm:py-4">
            {/* the key replays the tick animation when the number changes */}
            <span key={value} className={`tnum inline-block font-display text-2xl font-bold text-white sm:text-4xl${started ? ' tick' : ''}`}>{value}</span>
            <span className="mt-1 text-[10px] font-medium uppercase sm:text-[11px] sm:tracking-wider text-brand-100">{unit}</span>
          </div>
        );
      })}
    </div>
  );
}

/** Moving strip. The list repeats to fill wide screens, and the second half makes the loop seamless. */
export function EventTicker() {
  const events = useEvents();
  const copies = events.length ? Math.ceil(9 / events.length) * 2 : 0;
  return (
    <section aria-label="Upcoming events" className="marquee overflow-hidden border-y border-white/10 bg-ink-900 py-5">
      <div className="marquee-track">
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} className="flex shrink-0" aria-hidden={i > 0 || undefined}>
            {events.map(e => (
              <Link key={e.id} href="#upcoming" tabIndex={i > 0 ? -1 : undefined} className="flex shrink-0 items-center gap-3 pr-14 text-slate-300 hover:text-white">
                <span className="h-2 w-2 rounded-full bg-gold-400" /><strong className="font-display font-semibold text-white">{e.title}</strong>
                {e.occasion && <span>{e.occasion}</span>}<span>{dateRange(e)}, {e.city}</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

const LISTS = {
  upcoming: (e: SymbrisEvent[]) => e,
  home: (e: SymbrisEvent[]) => e.slice(0, 6),
  summits: (e: SymbrisEvent[]) => e.filter(x => x.format === 'summit'),
  communities: (e: SymbrisEvent[]) => e.filter(x => x.category === 'Communities & Experiences')
};

/** Event cards. empty is the text shown when the list has no events. */
export function EventGrid({ show, empty, className = 'mt-8' }: { show: keyof typeof LISTS | 'past'; empty?: string; className?: string }) {
  const store = useStore();
  const events = !store ? [] : show === 'past' ? store.pastEvents() : LISTS[show](store.publicEvents());
  return (
    <div className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {events.map(ev => <EventCard key={ev.id} ev={ev} />)}
      {store && !events.length && empty && <p className="col-span-full max-w-2xl text-lg text-slate-400">{empty}</p>}
    </div>
  );
}

function EventCard({ ev }: { ev: SymbrisEvent }) {
  const [broken, setBroken] = useState(false);
  const d = new Date(ev.start), part = (o: Intl.DateTimeFormatOptions) => d.toLocaleString('en-IN', o), price = priceLabel(ev);
  return (
    <Reveal as="article" className="ev-card card-glow group" data-tilt>
      <div className="ev-media">
        {/* plain img: the admin can set any image address, or an uploaded data: image */}
        <img src={broken ? undefined : ev.thumb} alt="" loading="lazy" decoding="async" onError={() => setBroken(true)} className={`ev-img${broken ? ' img-fallback' : ''}`} />
        <div className="ev-shade" />
        <div className="ev-date glass">
          {ev.dateLabel ? (
            <><span className="block font-display text-xl font-bold leading-none text-white">{part({ month: 'short' })}</span><span className="mt-1 block text-xs font-semibold text-slate-200">{d.getFullYear()}</span></>
          ) : (
            <><span className="block text-xs font-semibold text-gold-300">{part({ weekday: 'short' })}</span><span className="block font-display text-[26px] font-bold leading-none text-white">{d.getDate()}</span><span className="mt-0.5 block text-xs font-semibold text-slate-200">{part({ month: 'short' })}</span></>
          )}
        </div>
      </div>
      <div className="spot" />
      <div className="relative z-[2] flex flex-1 flex-col px-5 pb-5 pt-4">
        <p className="text-sm font-medium text-gold-300">{ev.category}</p>
        <h3 className="mt-1 font-display text-2xl font-semibold leading-snug text-white"><InterestButton subject="Register" eventId={ev.id} className="text-left after:absolute after:inset-0 after:z-[4] after:rounded-[28px] focus:outline-none"><span className="ev-title-line">{ev.title}</span></InterestButton></h3>
        {ev.occasion && <p className="text-sm text-slate-300">{ev.occasion}</p>}
        <p className="mt-2 text-sm text-slate-400">{dateRange(ev)}, {ev.city}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="text-sm text-slate-300">{price ? <>From <span className="tnum font-display text-2xl font-bold text-white">{price}</span></> : 'Prices to be announced'}</div>
          <span className="ev-go grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-white" aria-hidden><ArrowRight className="h-5 w-5" strokeWidth={1.9} /></span>
        </div>
      </div>
    </Reveal>
  );
}

/** Hidden until site-config.js has real client quotes. */
export function Testimonials() {
  const quotes = useSite()?.testimonials;
  if (!quotes?.length) return null;
  return (
    <div className="mt-16">
      <h2 className="font-display text-3xl font-bold text-white">What our clients say</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {quotes.map(q => (
          <figure key={q.name + q.quote} className="rounded-3xl border border-white/10 bg-ink-900 p-7">
            <blockquote className="text-lg leading-relaxed text-slate-200">“{q.quote}”</blockquote>
            <figcaption className="mt-4 text-sm text-slate-400"><span className="font-semibold text-white">{q.name}</span>, {q.role}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
