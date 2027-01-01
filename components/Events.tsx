'use client';
// Everything on the landing page that comes from the event store.
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import { unsplash } from '@/lib/meta';
import { EVENT_PAGE } from '@/lib/nav';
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
      <p className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold text-gold-300">Upcoming featured event{ev.season && <span className="rounded-full border border-gold-400/50 px-3 py-1 text-xs">{ev.season}</span>}</p>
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
        <InterestButton subject="Express interest" eventId={ev.id} className={`${GOLD_BTN} px-2 text-[15px] sm:text-base xl:text-[15px]`}>Express Interest</InterestButton>
        {EVENT_PAGE[ev.id]
          ? <Link href={EVENT_PAGE[ev.id]} className={`${GHOST_BTN} px-2 text-[15px] sm:text-base xl:text-[15px]`}>View Event</Link>
          : <InterestButton subject="Register" eventId={ev.id} className={`${GHOST_BTN} px-2 text-[15px] sm:text-base xl:text-[15px]`}>Register</InterestButton>}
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
          <div key={unit} className="petal grad-border flex min-w-0 flex-col items-center justify-center bg-gradient-to-br from-brand-600/90 to-fuchsia-700/80 px-1 py-3 sm:py-4">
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
              <Link key={e.id} href={EVENT_PAGE[e.id] ?? '#upcoming'} tabIndex={i > 0 ? -1 : undefined} className="flex shrink-0 items-center gap-3 pr-14 text-slate-300 hover:text-white">
                <span className="h-2 w-2 rounded-full bg-gold-400" /><strong className="font-display font-semibold text-white">{e.title}</strong>
                {e.season && <span>{e.season}</span>}{e.occasion && <span>{e.occasion}</span>}<span>{dateRange(e)}, {e.city}</span>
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
  const title = <span className="ev-title-line">{ev.title}</span>, hit = 'text-left after:absolute after:inset-0 after:z-[4] after:rounded-[28px] focus:outline-none'; // covers the whole card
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
        <h3 className="mt-1 font-display text-2xl font-semibold leading-snug text-white">{EVENT_PAGE[ev.id] ? <Link href={EVENT_PAGE[ev.id]} className={hit}>{title}</Link> : <InterestButton subject="Register" eventId={ev.id} className={hit}>{title}</InterestButton>}</h3>
        {(ev.season || ev.occasion) && <p className="text-sm text-slate-300">{[ev.season, ev.occasion].filter(Boolean).join(', ')}</p>}
        <p className="mt-2 text-sm text-slate-400">{dateRange(ev)}, {ev.city}</p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="text-sm text-slate-300">{price ? <>From <span className="tnum font-display text-2xl font-bold text-white">{price}</span></> : 'Prices to be announced'}</div>
          <span className="ev-go grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 text-white" aria-hidden><ArrowRight className="h-5 w-5" strokeWidth={1.9} /></span>
        </div>
      </div>
    </Reveal>
  );
}

/** Past experiences: client recommendations from site-config.js. Until there are any, a panel leads to the ones on the founder's LinkedIn profile. */
export function Testimonials() {
  const site = useSite();
  const quotes = site?.testimonials ?? [];
  const heading = (
    <div>
      <h2 className="font-display text-4xl font-bold text-white sm:text-5xl">Past <span className="grad-gold">experiences</span></h2>
      <p className="mt-3 font-display text-2xl font-semibold text-white">What our clients say</p>
    </div>
  );
  const link = (className: string) => <a href={site?.founderLinkedin} target="_blank" rel="noopener" className={className}>Read the recommendations on LinkedIn <ArrowUpRight className="h-5 w-5 shrink-0" strokeWidth={1.9} aria-hidden /></a>;

  if (!quotes.length) return (
    <Reveal className="relative isolate grid overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-brand-700/50 via-ink-900 to-ink-900 lg:grid-cols-[1.15fr_1fr]">
      <div className="p-6 sm:p-10 lg:py-14 lg:pl-14">
        <Quote className="mb-6 h-12 w-12 fill-gold-400 text-gold-400" strokeWidth={1} aria-hidden />
        {heading}
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">Read what clients and colleagues say about working with our founder, Meetali Batra Joshi.</p>
        <div className="mt-8">{link(`${GOLD_BTN} px-6 py-3`)}</div>
      </div>
      <div className="relative order-first min-h-[220px] sm:min-h-[300px] lg:order-none">
        <Image src={unsplash('photo-1475721027785-f74eccf877e2', 1200)} alt="A microphone on stage with guests in the background" fill sizes="(min-width: 1024px) 580px, 100vw" quality={70} className="object-cover [mask-image:linear-gradient(180deg,#000_55%,transparent)] lg:[mask-image:linear-gradient(90deg,transparent,#000_45%)]" />
      </div>
    </Reveal>
  );

  // A wide first card fills the row that the number of quotes would leave short.
  const wide = `${quotes.length % 2 ? 'md:col-span-2' : ''} ${['lg:col-span-1', 'lg:col-span-3', 'lg:col-span-2'][quotes.length % 3]}`;
  return (
    <>
      <Reveal className="flex flex-wrap items-end justify-between gap-6">{heading}{link(`${GHOST_BTN} px-6 py-3`)}</Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {quotes.map((q, i) => (
          <Reveal as="figure" key={q.name + q.quote} className={`card-glow flex flex-col rounded-3xl border border-white/10 p-6 sm:p-8 ${i ? 'bg-ink-900' : `bg-gradient-to-br from-brand-700/50 to-ink-900 ${wide}`}`}>
            <Quote className="mb-4 h-8 w-8 fill-gold-400 text-gold-400" strokeWidth={1} aria-hidden />
            <blockquote className={`max-w-3xl whitespace-pre-line leading-relaxed text-slate-200 ${i ? '' : 'text-lg'}`}>{q.quote}</blockquote>
            <figcaption className="mt-auto flex items-center gap-4 pt-6 text-sm text-slate-400">
              {q.photo
                ? <img src={q.photo} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-full object-cover" />
                : <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-brand-700 font-display text-xl font-bold text-white" aria-hidden>{q.name[0]}</span>}
              <span><span className="block font-display text-base font-semibold text-white">{q.name}</span>{q.role}</span>
            </figcaption>
          </Reveal>
        ))}
      </div>
    </>
  );
}
