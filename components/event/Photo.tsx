'use client';
import { useState } from 'react';

/** An image set in the admin (any address, or an uploaded data: image). Shows a gradient if it does not load. */
export function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [broken, setBroken] = useState(false);
  const bad = broken || !src;
  return <img src={bad ? undefined : src} alt={alt} loading="lazy" decoding="async" onError={() => setBroken(true)} className={`${className}${bad ? ' img-fallback' : ''}`} />;
}
