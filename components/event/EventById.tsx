'use client';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useStore } from '@/lib/store';
import { EventPage } from './EventPage';

export function EventById() {
  const id = useSearchParams().get('id') ?? '';
  const title = useStore()?.event(id)?.title;
  useEffect(() => { if (title) document.title = `${title} — Symbris Global`; }, [title]);
  return <EventPage key={id} id={id}><main id="main" className="min-h-screen" /></EventPage>;
}
