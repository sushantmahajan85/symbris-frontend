'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { GOLD_BTN, GHOST_BTN } from '@/lib/styles';
import { FeaturedEvent } from './Events';
import { InterestButton, InterestForm } from './Interest';

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=70`;
const SLIDES = [
  { dot: 'Symbris Global', image: photo('photo-1531058020387-3be344556be6') },
  { dot: 'Our Events', image: photo('photo-1501281668745-f7f57925c3b4'), title: 'Our Events', href: '#upcoming', text: 'Conferences, expos, summits and community experiences by Symbris Global.' },
  { dot: 'Conferences', image: photo('photo-1540575467063-178a50c2df87'), title: 'Conferences, Expos & Summits', href: '#conferences', text: 'International conferences, corporate summits, industry forums and leadership gatherings that connect decision-makers, experts, innovators and business communities.' },
  { dot: 'Awards', image: photo('photo-1492684223066-81342ee5ff30'), title: 'Awards & Recognition', href: '#awards', text: 'Celebrating outstanding achievements, emerging talent, leadership excellence and innovation through curated industry recognition platforms.' },
  { dot: 'Media', image: photo('photo-1504711434969-e33886168f5c'), title: 'Media & Publications', href: '#media', text: 'Media and editorial platforms that amplify industry voices, share insights and highlight achievements across business and professional communities.' },
  { dot: 'Communities', image: photo('photo-1517457373958-b7bdd4587205'), title: 'Communities & Experiential Events', href: '#communities', text: 'Social, networking, lifestyle and community experiences that encourage meaningful relationships, shared interests and memorable connections.' }
];

export function Hero() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(true);
  const hover = useRef(false);
  const touchX = useRef(0);
  const show = (i: number) => { setAt((i + SLIDES.length) % SLIDES.length); setPlaying(false); };

  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => { if (!hover.current && !document.hidden) setAt(n => (n + 1) % SLIDES.length); }, 6000);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <section id="hero" className="relative isolate overflow-hidden pb-14 lg:pt-36 xl:pt-44" aria-label="Symbris Global highlights">
      <div className="hero-photo slide-bgs absolute inset-0 -z-20" aria-hidden>
        {SLIDES.map((s, i) => <Image key={s.dot} src={s.image} alt="" fill sizes="100vw" quality={70} preload={i === 0} className={`slide-bg object-cover${i === at ? ' on' : ''}`} />)}
      </div>
      <div className="hero-photo hero-overlay absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-[1440px] items-center gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8 xl:grid-cols-[1.2fr_1fr_.8fr] 2xl:gap-8">
        {/* Below lg this fills the first screen: photo on top, text and buttons at the bottom */}
        <div className="hero-screen min-w-0 md:col-span-2 xl:col-span-1">
          <div className="hero-rise slides items-end lg:items-center" onPointerEnter={e => { hover.current = e.pointerType === 'mouse'; }} onPointerLeave={() => { hover.current = false; }}
            onTouchStart={e => { touchX.current = e.touches[0].clientX; }} onTouchEnd={e => { const dx = e.changedTouches[0].clientX - touchX.current; if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1)); }}>
            {SLIDES.map((s, i) => (
              <div key={s.dot} className={`slide${i === at ? ' on' : ''}`} aria-hidden={i !== at}>
                {s.title ? (
                  <>
                    <p className="font-display text-4xl font-bold leading-tight text-white sm:text-6xl xl:text-5xl">{s.title}</p>
                    <p className="mt-3 max-w-xl leading-relaxed text-slate-300 lg:mt-6 lg:text-lg">{s.text}</p>
                    <Link href={s.href} className="mt-1 lg:mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-gold-300 hover:text-gold-200">Learn more <ArrowRight className="h-4 w-4" strokeWidth={1.9} aria-hidden /></Link>
                  </>
                ) : (
                  <>
                    <h1 className="font-display text-[clamp(2rem,11vw,2.7rem)] font-bold leading-[1.04] text-white sm:text-6xl xl:text-[3.1rem] 2xl:text-[3.6rem]">Beyond Events.<br /><span className="grad-gold">Into Experiences.</span></h1>
                    <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-300 lg:mt-6">Connecting People. Building Communities. Creating Global Experiences.</p>
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="hero-rise mt-5 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap lg:mt-8" style={{ '--i': 1 } as CSSProperties}>
            <Link href="#upcoming" className={`${GOLD_BTN} col-span-2 px-7`}>Explore Our Events</Link>
            <Link href="#work-with-us" className={`${GHOST_BTN} px-2 text-[15px] sm:px-6 sm:text-base`}>Partner With Us</Link>
            <InterestButton subject="Plan an event" className={`${GHOST_BTN} px-2 text-[15px] sm:px-6 sm:text-base`}>Plan Your Event</InterestButton>
          </div>
          <div className="hero-rise mt-3 flex items-center gap-1.5 lg:mt-6 lg:gap-1" style={{ '--i': 2 } as CSSProperties}>
            {SLIDES.map((s, i) => (
              <button key={s.dot} type="button" onClick={() => show(i)} aria-label={`Show ${s.dot}`} aria-current={i === at} className="grid h-11 flex-1 place-items-center lg:w-8 lg:flex-none">
                {/* a bar that fills while its slide plays; from lg up a dot */}
                <span className={`h-1 w-full overflow-hidden rounded-full bg-white/25 lg:h-2 lg:transition-all ${i === at ? 'lg:w-6 lg:bg-gold-400' : 'lg:w-2 lg:bg-white/40'}`}>{i === at && <span className={`block h-full rounded-full bg-gold-400 lg:hidden${playing ? ' hero-fill' : ''}`} />}</span>
              </button>
            ))}
            <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause banner' : 'Play banner'} className="ml-2 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/20 text-white">{playing ? <Pause className="h-4 w-4" strokeWidth={1.9} aria-hidden /> : <Play className="h-4 w-4" strokeWidth={1.9} aria-hidden />}</button>
          </div>
        </div>
        <div className="enter min-w-0 self-stretch xl:self-center" style={{ '--i': 3 } as CSSProperties}><FeaturedEvent /></div>
        <div id="show-interest" className="enter min-w-0 scroll-mt-28 self-stretch rounded-[32px] border border-white/10 bg-ink-900/85 p-5 backdrop-blur-xl sm:p-6 xl:self-center" style={{ '--i': 4 } as CSSProperties}>
          <h2 className="font-display text-2xl font-bold text-white">Show Interest</h2>
          <p className="mb-4 mt-1 text-sm text-slate-300">Tell us what you need and we will get back to you.</p>
          <InterestForm subject="Express interest" compact />
        </div>
      </div>
    </section>
  );
}
