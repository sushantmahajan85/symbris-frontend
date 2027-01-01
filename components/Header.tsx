'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { activeMenu, MENU, subUrl } from '@/lib/nav';
import { useLayer } from '@/lib/use-layer';
import { NavAnchor } from './Interest';
import { Logo } from './Logo';

export function Header() {
  const path = usePathname();
  const active = activeMenu(path);
  const tickets = path === '/dilli-queens' ? '#passes' : '/#upcoming'; // an event page sells its own passes
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  useLayer(open, close, menu, 'button');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(scrollY > 40);
      const h = document.documentElement.scrollHeight - innerHeight;
      progress.current?.style.setProperty('--p', h > 0 ? (scrollY / h).toFixed(4) : '0');
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-ink-950">Skip to content</a>
      <div ref={progress} id="scrollProg" className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-gradient-to-r from-brand-500 via-fuchsia-500 to-gold-400" aria-hidden />
      <header id="topbar" className={`fixed inset-x-0 top-0 z-50${scrolled ? ' scrolled' : ''}`}>
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6">
          <div className="bar-in mt-3 flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-ink-900/90 px-4 backdrop-blur-xl sm:px-5">
            <Link href="/" className="logo-link flex shrink-0 items-center text-white" aria-label="Symbris Global home"><span className="bar-logo block" aria-hidden><Logo uid="hd" animate /></span></Link>
            <nav className="hidden items-center xl:flex" aria-label="Primary">
              {MENU.map(({ label, href, full, subs }) => (
                <div key={label} className="nav-item group relative">
                  <Link href={href} aria-current={href === active ? 'page' : undefined} className={`relative flex items-center gap-1 whitespace-nowrap rounded-lg px-2.5 py-3 text-sm font-medium transition-colors ${href === active ? 'text-gold-300' : 'text-slate-300 hover:text-white'}`}>
                    {label}{subs.length > 0 && <ChevronDown className="h-3.5 w-3.5 opacity-60 transition group-hover:rotate-180" strokeWidth={1.9} aria-hidden />}
                  </Link>
                  {subs.length > 0 && (
                    <div className="nav-drop absolute left-0 top-full z-10 min-w-[230px] rounded-2xl border border-white/10 bg-ink-900 p-2 shadow-glow">
                      {full && <p className="px-3 pb-1 pt-2 text-xs font-semibold text-gold-300">{full}</p>}
                      {subs.map(([l, h, subject]) => <NavAnchor key={l} href={subUrl(href, h)} subject={subject} className="block rounded-lg px-3 py-2.5 text-sm text-slate-300 hover:bg-white/5 hover:text-white">{l}</NavAnchor>)}
                    </div>
                  )}
                </div>
              ))}
            </nav>
            <div className="flex shrink-0 items-center gap-2">
              <Link href={tickets} className="btn-shine hidden min-h-[44px] items-center gap-2 rounded-xl bg-accent-500 px-5 text-sm font-semibold text-ink-950 shadow-cta hover:bg-accent-400 sm:inline-flex">Get tickets <ArrowRight className="h-4 w-4" strokeWidth={1.9} aria-hidden /></Link>
              <button type="button" onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 text-white xl:hidden" aria-label="Open menu" aria-expanded={open} aria-controls="mobileMenu"><Menu className="h-5 w-5" strokeWidth={1.9} aria-hidden /></button>
            </div>
          </div>
        </div>
      </header>
      <div ref={menu} id="mobileMenu" className={`fade fixed inset-0 z-[70] xl:hidden ${open ? '' : 'pointer-events-none opacity-0'}`} aria-hidden={!open} inert={!open}>
        <div onClick={close} className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" />
        <nav className={`drawer thin-scroll absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l border-white/10 bg-ink-900 p-5 ${open ? '' : 'translate-x-full'}`} aria-label="Mobile">
          <div className="mb-3 flex items-center justify-between"><span className="font-display text-lg font-bold text-white">Menu</span><button type="button" onClick={close} className="grid h-11 w-11 place-items-center rounded-xl border border-white/10" aria-label="Close menu"><X className="h-5 w-5" strokeWidth={1.9} aria-hidden /></button></div>
          {MENU.map(({ label, href, full, subs }) => subs.length > 0 ? (
            <details key={label} className="group border-b border-white/5">
              <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between rounded-xl px-3 font-medium text-slate-200">{full ?? label}<ChevronDown className="h-4 w-4 transition group-open:rotate-180" strokeWidth={1.9} aria-hidden /></summary>
              <div className="pb-2 pl-3">
                <Link href={href} onClick={close} className="flex min-h-[44px] items-center px-3 text-sm text-gold-300">Overview</Link>
                {subs.map(([l, h, subject]) => <NavAnchor key={l} href={subUrl(href, h)} subject={subject} onClick={close} className="flex min-h-[44px] items-center px-3 text-sm text-slate-300">{l}</NavAnchor>)}
              </div>
            </details>
          ) : <Link key={label} href={href} onClick={close} className="flex min-h-[48px] items-center border-b border-white/5 px-3 font-medium text-slate-200">{label}</Link>)}
          <Link href={tickets} onClick={close} className="mt-6 inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-xl bg-accent-500 font-semibold text-ink-950">Get tickets</Link>
        </nav>
      </div>
    </>
  );
}
