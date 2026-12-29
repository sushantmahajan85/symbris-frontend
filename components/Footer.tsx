'use client';
import Link from 'next/link';
import { Fragment, useEffect, useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { FOOTER } from '@/lib/nav';
import { useSite } from '@/lib/store';
import { InterestButton, useInterest } from './Interest';
import { Logo } from './Logo';

const SOCIAL = [['linkedin', 'LinkedIn'], ['instagram', 'Instagram'], ['facebook', 'Facebook']] as const;

export function Footer() {
  const site = useSite();
  const { openInterest } = useInterest();
  return (
    <>
      <footer className="relative border-t border-white/10 bg-ink-950">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_2.4fr]">
            <div>
              <Link href="/" className="logo-link inline-flex text-white" aria-label="Symbris Global home"><span className="block h-44 w-[164px]" aria-hidden><Logo uid="ft" /></span></Link>
              <p className="mt-4 font-display font-semibold text-gold-400">Beyond Events. Into Experiences.</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">Creating platforms, curating experiences and bringing people together through business events, celebrations, media and communities.</p>
              <p className="mt-4 text-xs text-slate-400">Conferences · Celebrations · Communities · Experiences</p>
            </div>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {FOOTER.map(([title, links]) => (
                <div key={title}>
                  <h2 className="font-display text-sm font-semibold text-white">{title}</h2>
                  <ul className="mt-3 text-sm text-slate-400">
                    {links.map(([label, href, subject]) => <li key={label}><Link className="inline-block py-1.5 hover:text-white" href={href} onClick={subject ? e => { e.preventDefault(); openInterest(subject); } : undefined}>{label}</Link></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 grid gap-6 rounded-3xl border border-white/10 bg-ink-900 p-6 sm:p-8 lg:grid-cols-2 lg:items-center">
            <div><h2 className="font-display text-xl font-semibold text-white">Ideas, Events &amp; Experiences — Delivered to Your Inbox</h2><p className="mt-2 text-sm text-slate-400">Get updates on upcoming conferences, awards, experiences, community events and opportunities.</p></div>
            <Newsletter />
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 pb-24 pt-6 text-sm text-slate-400 sm:flex-row sm:px-6 lg:px-8">
            <span>© 2027 SYMBRIS GLOBAL. All rights reserved.</span>
            <span>{SOCIAL.filter(([key]) => site?.social[key]).map(([key, label], i) => <Fragment key={key}>{i > 0 && <span aria-hidden> · </span>}<a className="hover:text-white" href={site!.social[key]} target="_blank" rel="noopener">{label}</a></Fragment>)}</span>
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

/** tawk.to live chat. It loads once for the whole visit, so on phones it always sits high enough to clear the ticket bar of event pages. Without an ID in site-config.js, a button that opens the interest form takes its place. */
function Chat() {
  const site = useSite();
  useEffect(() => {
    if (!site?.tawk.propertyId || document.getElementById('tawk')) return;
    window.Tawk_API = { ...window.Tawk_API, customStyle: { zIndex: 65, visibility: { desktop: { position: 'br', xOffset: 20, yOffset: 20 }, mobile: { position: 'br', xOffset: 12, yOffset: 92 } } } };
    window.Tawk_LoadStart = new Date();
    const s = document.createElement('script');
    s.id = 'tawk'; s.async = true; s.crossOrigin = 'anonymous';
    s.src = `https://embed.tawk.to/${site.tawk.propertyId}/${site.tawk.widgetId || 'default'}`;
    document.head.appendChild(s);
  }, [site]);
  if (!site || site.tawk.propertyId) return null;
  return <InterestButton subject="General enquiry" className="chat-btn fixed right-4 z-40 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-brand-600 px-5 font-semibold text-white shadow-glow hover:bg-brand-500"><MessageCircle className="h-5 w-5" strokeWidth={1.9} aria-hidden />Chat</InterestButton>;
}
