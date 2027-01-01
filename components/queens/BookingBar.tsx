'use client';
import { useEffect } from 'react';
import { PASSES, rupees } from '@/lib/queens';
import { BookButton } from './Booking';

/** Price and booking button, always at the bottom of the screen on phones and tablets. */
export function BookingBar() {
  useEffect(() => {
    document.body.dataset.eventPage = ''; // lifts the chat button above the bar
    return () => { delete document.body.dataset.eventPage; };
  }, []);
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t border-white/10 bg-ink-900/95 p-3 backdrop-blur lg:hidden">
      <p className="text-xs text-slate-300">Passes from<span className="tnum block font-display text-lg font-bold text-white">{rupees(Math.min(...PASSES.map(p => p.price)))}</span></p>
      <BookButton className="min-h-[48px] rounded-xl bg-gold-400 px-5 font-semibold text-ink-950">Book Your Queen Pass</BookButton>
    </div>
  );
}
