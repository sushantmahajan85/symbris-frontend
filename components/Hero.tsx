'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { GOLD_BTN, GHOST_BTN } from '@/lib/styles';
import { FeaturedEvent } from './Events';
import { InterestButton } from './Interest';

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=70`;
const CONFERENCE = photo('photo-1540575467063-178a50c2df87');
const SLIDES = [
  { dot: 'Symbris Global', image: CONFERENCE },
  { dot: 'Conferences', image: CONFERENCE, title: 'Conferences & Summits', href: '#services', text: 'International conferences, corporate summits, industry forums and leadership gatherings that connect decision-makers, experts, innovators and business communities.' },
  { dot: 'Awards', image: photo('photo-1492684223066-81342ee5ff30'), title: 'Awards & Recognition', href: '#services', text: 'Celebrating outstanding achievements, emerging talent, leadership excellence and innovation through curated industry recognition platforms.' },
  { dot: 'Media', image: photo('photo-1504711434969-e33886168f5c'), title: 'Media & Publications', href: '#services', text: 'Media and editorial platforms that amplify industry voices, share insights and highlight achievements across business and professional communities.' },
  { dot: 'Communities', image: photo('photo-1517457373958-b7bdd4587205'), title: 'Communities & Experiential Events', href: '#services', text: 'Social, networking, lifestyle and community experiences that encourage meaningful relationships, shared interests and memorable connections.' }
];

export function Hero() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(true);
  const hover = useRef(false);

  useEffect(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => { if (!hover.current && !document.hidden) setAt(n => (n + 1) % SLIDES.length); }, 6000);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <section id="hero" className="relative isolate overflow-hidden pb-14 pt-36 xl:pt-44" aria-label="Symbris Global highlights">
      <div className="slide-bgs absolute inset-0 -z-20" aria-hidden>
        {SLIDES.map((s, i) => <Image key={s.dot} src={s.image} alt="" fill sizes="100vw" quality={70} preload={i === 0} className={`slide-bg object-cover${i === at ? ' on' : ''}`} />)}
      </div>
      <div className="hero-overlay absolute inset-0 -z-10" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="min-w-0 lg:col-span-7">
          <div className="slides items-center" onMouseEnter={() => { hover.current = true; }} onMouseLeave={() => { hover.current = false; }}>
            {SLIDES.map((s, i) => (
              <div key={s.dot} className={`slide${i === at ? ' on' : ''}`} aria-hidden={i !== at}>
                {s.title ? (
                  <>
                    <p className="font-display text-4xl font-bold text-white sm:text-6xl">{s.title}</p>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">{s.text}</p>
                    <Link href={s.href} className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-gold-300 hover:text-gold-200">Learn more <ArrowRight className="h-4 w-4" strokeWidth={1.9} aria-hidden /></Link>
                  </>
                ) : (
                  <>
                    <h1 className="font-display text-[2.7rem] font-bold leading-[1.04] text-white sm:text-6xl xl:text-[4.4rem]">Beyond Events.<br /><span className="grad-gold">Into Experiences.</span></h1>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">Connecting People. Building Communities. Creating Global Experiences.</p>
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#upcoming" className={`${GOLD_BTN} px-7`}>Explore Our Events</Link>
            <Link href="#work-with-us" className={`${GHOST_BTN} px-6`}>Partner With Us</Link>
            <InterestButton subject="Plan an event" className={`${GHOST_BTN} px-6`}>Plan Your Event</InterestButton>
          </div>
          <div className="mt-6 flex items-center gap-1">
            {SLIDES.map((s, i) => (
              <button key={s.dot} type="button" onClick={() => { setAt(i); setPlaying(false); }} aria-label={`Show ${s.dot}`} aria-current={i === at} className="grid h-11 w-8 place-items-center"><span className={`h-2 rounded-full transition-all ${i === at ? 'w-6 bg-gold-400' : 'w-2 bg-white/40'}`} /></button>
            ))}
            <button type="button" onClick={() => setPlaying(p => !p)} aria-label={playing ? 'Pause banner' : 'Play banner'} className="ml-2 grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white">{playing ? <Pause className="h-4 w-4" strokeWidth={1.9} aria-hidden /> : <Play className="h-4 w-4" strokeWidth={1.9} aria-hidden />}</button>
          </div>
        </div>
        <div className="enter min-w-0 lg:col-span-5" style={{ '--i': 3 } as CSSProperties}><FeaturedEvent /></div>
      </div>
    </section>
  );
}
