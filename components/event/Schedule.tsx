'use client';
import { useRef, useState, type KeyboardEvent } from 'react';
import { useStore, type Speaker, type SymbrisEvent } from '@/lib/store';
import { Reveal } from '../Reveal';
import { Photo } from './Photo';

export function Schedule({ ev }: { ev: SymbrisEvent }) {
  const store = useStore()!;
  const [day, setDay] = useState(1);
  const [topic, setTopic] = useState('');
  const tabs = useRef<HTMLDivElement>(null);
  const days = ev.schedule.length;
  const topics = [...new Set(ev.schedule.flatMap(d => d.sessions.map(s => s.topic)).filter((t): t is string => !!t))];
  const sessions = (ev.schedule.find(d => d.day === day) ?? ev.schedule[0])?.sessions.filter(s => !topic || !s.topic || s.topic === topic) ?? [];

  function onKeyDown(e: KeyboardEvent) {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const next = Math.min(days, Math.max(1, day + (e.key === 'ArrowRight' ? 1 : -1)));
    setDay(next);
    (tabs.current?.children[next - 1] as HTMLElement | undefined)?.focus();
  }

  return (
    <section id="schedule" className="scroll-mt-36 bg-ink-900 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div><h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">Scheduled sessions</h2></div>
          {days > 0 && (
            <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter by topic">
              {['', ...topics].map(t => <button key={t} type="button" onClick={() => setTopic(t)} aria-pressed={t === topic} className={`min-h-[40px] shrink-0 rounded-full border px-4 text-sm font-medium transition ${t === topic ? 'border-accent-400 bg-accent-500 text-ink-950' : 'border-white/10 text-slate-300 hover:text-white'}`}>{t || 'All topics'}</button>)}
            </div>
          )}
        </Reveal>
        {days === 0 ? <p className="mt-8 max-w-2xl text-lg text-slate-400">The programme will be announced here.</p> : (
          <>
            <div ref={tabs} onKeyDown={onKeyDown} className="no-scrollbar mt-8 flex gap-2 overflow-x-auto" role="tablist" aria-label="Event days">
              {ev.schedule.map(d => (
                <button key={d.day} type="button" role="tab" aria-selected={d.day === day} onClick={() => setDay(d.day)} className={`petal min-h-[64px] shrink-0 border px-5 py-2 text-left transition ${d.day === day ? 'border-brand-400 bg-brand-600 text-white shadow-glow' : 'border-white/10 bg-white/5 text-slate-300 hover:text-white'}`}>
                  <div className="font-display text-lg font-bold">Day {d.day}</div>
                  <div className="text-xs opacity-80">{new Date(d.date).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}</div>
                </button>
              ))}
            </div>
            <ol className="mt-6 divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-ink-950/60">
              {sessions.map(s => {
                const speakers = s.speakers.map(id => store.speaker(id)).filter((p): p is Speaker => !!p);
                return (
                  <li key={s.from + s.title} className={`grid gap-3 p-5 transition hover:bg-white/[0.03] sm:grid-cols-[140px_1fr_auto] sm:items-center sm:p-6 ${s.topic ? '' : 'bg-white/[0.02]'}`}>
                    <div className="tnum font-mono text-sm font-medium text-brand-300">{s.from} – {s.to}</div>
                    <div>
                      <h3 className={`font-display text-lg font-semibold ${s.topic ? 'text-white' : 'text-slate-400'}`}>{s.title}</h3>
                      {speakers.length > 0 && <p className="mt-1 text-sm text-slate-400">By {speakers.map((p, i) => <span key={p.id}>{i > 0 && ', '}<span className="text-slate-200">{p.name}</span> · {p.role}, {p.company}</span>)}</p>}
                    </div>
                    <div className="flex items-center gap-3">
                      {speakers.map(p => <span key={p.id} className="h-10 w-10 overflow-hidden rounded-full border-2 border-ink-900 bg-ink-700"><Photo src={p.photo} alt="" className="h-full w-full object-cover" /></span>)}
                      {s.topic && <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-300">{s.topic}</span>}
                    </div>
                  </li>
                );
              })}
            </ol>
          </>
        )}
      </div>
    </section>
  );
}
