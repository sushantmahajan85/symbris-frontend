'use client';
import { useEffect } from 'react';

const VARS = ['--rx', '--ry', '--px', '--py'];

/** Mouse effects for the page: 3D tilt on [data-tilt] and the glow that follows the cursor on .card-glow. */
export function PointerEffects() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let active: HTMLElement | null = null, raf = 0, last: PointerEvent;
    const reset = () => {
      active?.classList.remove('is-tilting');
      VARS.forEach(v => active?.style.removeProperty(v));
      active = null;
    };
    const paint = () => {
      raf = 0;
      const el = last.target instanceof Element ? last.target.closest<HTMLElement>('[data-tilt], .card-glow') : null;
      if (active !== el) reset();
      active = el;
      if (!el) return;
      const r = el.getBoundingClientRect(), x = (last.clientX - r.left) / r.width, y = (last.clientY - r.top) / r.height;
      const set = (k: string, v: string) => el.style.setProperty(k, v);
      set('--mx', (x * 100).toFixed(1) + '%'); set('--my', (y * 100).toFixed(1) + '%');
      if (!el.hasAttribute('data-tilt')) return;
      el.classList.add('is-tilting');
      set('--ry', ((x - 0.5) * 9).toFixed(2) + 'deg'); set('--rx', ((0.5 - y) * 9).toFixed(2) + 'deg');
      set('--px', ((x - 0.5) * 2).toFixed(3)); set('--py', ((y - 0.5) * 2).toFixed(3));
    };
    const onMove = (e: PointerEvent) => { last = e; raf ||= requestAnimationFrame(paint); };
    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', reset);
    };
  }, []);
  return null;
}
