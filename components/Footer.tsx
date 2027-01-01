'use client';
import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { FOOTER } from '@/lib/nav';
import { useSite } from '@/lib/store';
import { InterestButton, NavAnchor, useInterest } from './Interest';
import { Logo } from './Logo';

const ICON = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', strokeLinejoin: 'round', className: 'h-5 w-5', 'aria-hidden': true } as const;
const SOCIAL = [
  ['linkedin', 'LinkedIn', <svg key="i" {...ICON}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><path d="M2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></svg>],
  ['instagram', 'Instagram', <svg key="i" {...ICON}><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>],
  ['facebook', 'Facebook', <svg key="i" {...ICON}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>]
] as const;
const SOCIAL_BTN = 'grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-slate-300';

export function Footer() {
  const site = useSite();
  return (
    <>
      <footer className="relative border-t border-white/10 bg-ink-950">
        <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_2.6fr] lg:gap-14">
            <div className="flex items-start gap-5 lg:block">
              <Link href="/" className="logo-link inline-flex shrink-0 text-white" aria-label="Symbris Global home"><span className="block h-28 w-[104px]" aria-hidden><Logo uid="ft" /></span></Link>
              <div className="lg:mt-4">
                <p className="font-display font-semibold leading-snug text-gold-400">Beyond Events. Into Experiences.</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">Creating platforms, curating experiences and bringing people together through business events, celebrations, media and communities.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
              {FOOTER.map(([title, links]) => (
                <div key={title}>
                  <h2 className="font-display font-semibold text-white">{title}</h2>
                  <ul className="mt-2 text-sm text-slate-400">
                    {links.map(([label, href, subject]) => <li key={label}><NavAnchor className="inline-block py-1.5 hover:text-white" href={href} subject={subject}>{label}</NavAnchor></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div id="stay-connected" className="mt-10 grid scroll-mt-32 items-center gap-5 border-t border-white/10 py-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <h2 className="font-display text-xl font-semibold text-white">Stay connected</h2>
              <p className="mt-1 font-semibold text-gold-300">Ideas, Events &amp; Experiences — Delivered to Your Inbox</p>
              <p className="mt-1 text-sm text-slate-400">Get updates on upcoming conferences, awards, experiences, community events and opportunities.</p>
            </div>
            <Newsletter />
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-x-6 gap-y-3 px-4 pb-24 pt-5 text-center text-sm text-slate-400 sm:px-6 lg:flex-row lg:justify-between lg:pb-5 lg:pr-28 lg:pl-8">
            <span>© 2027 SYMBRIS GLOBAL. All rights reserved.</span>
            <span>Conferences · Celebrations · Communities · Experiences</span>
            {/* An icon becomes a link once its address is set in site-config.js */}
            <span id="social" className="flex gap-2">
              {SOCIAL.map(([key, label, icon]) => site?.social[key]
                ? <a key={key} href={site.social[key]} target="_blank" rel="noopener" aria-label={label} className={`${SOCIAL_BTN} transition-colors hover:border-gold-400/50 hover:text-gold-300`}>{icon}</a>
                : <span key={key} role="img" aria-label={label} title={label} className={SOCIAL_BTN}>{icon}</span>)}
            </span>
          </div>
        </div>
      </footer>
      <Chat />
    </>
  );
}

function Newsletter() {
  const { send } = useInterest();
  const [busy, setBusy] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, email = String(new FormData(form).get('email')).trim();
    setBusy(true);
    if (await send({ subject: 'Newsletter', name: '', email }, 'You’re on the list.')) form.reset();
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
      <label htmlFor="nl" className="sr-only">Your email address</label>
      <input id="nl" name="email" type="email" autoComplete="email" required placeholder="Your email address" className="min-h-[48px] w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white placeholder:text-slate-400 focus:border-brand-400" />
      <button disabled={busy} className="min-h-[48px] rounded-xl bg-brand-600 px-6 font-semibold text-white hover:bg-brand-500">Subscribe</button>
    </form>
  );
}

/** tawk.to live chat. It loads after the first screen, because its greeting would cover the form and buttons of the banner. It loads once for the whole visit, so on phones it always sits high enough to clear the ticket bar of event pages. Without an ID in site-config.js, a button that opens the interest form takes its place. */
function Chat() {
  const site = useSite();
  useEffect(() => {
    if (!site?.tawk.propertyId || document.getElementById('tawk')) return;
    const load = () => {
      window.Tawk_API = { ...window.Tawk_API, customStyle: { zIndex: 65, visibility: { desktop: { position: 'br', xOffset: 20, yOffset: 20 }, mobile: { position: 'br', xOffset: 12, yOffset: 92 } } } };
      window.Tawk_LoadStart = new Date();
      const s = document.createElement('script');
      s.id = 'tawk'; s.async = true; s.crossOrigin = 'anonymous';
      s.src = `https://embed.tawk.to/${site.tawk.propertyId}/${site.tawk.widgetId || 'default'}`;
      document.head.appendChild(s);
    };
    const onScroll = () => { if (scrollY > innerHeight * 0.7) { removeEventListener('scroll', onScroll); load(); } };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [site]);
  if (!site || site.tawk.propertyId) return null;
  return <InterestButton subject="General enquiry" className="chat-btn fixed right-4 z-40 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-brand-600 px-5 font-semibold text-white shadow-glow hover:bg-brand-500"><MessageCircle className="h-5 w-5" strokeWidth={1.9} aria-hidden />Chat</InterestButton>;
}
