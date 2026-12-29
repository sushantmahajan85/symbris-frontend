'use client';
import { useEffect, useRef, type RefObject } from 'react';

// Shared behaviour of the mobile menu and the interest form: Escape closes, the page behind stops scrolling,
// focus moves in, and goes back to where it was on close.
export function useLayer(open: boolean, onClose: () => void, ref: RefObject<HTMLElement | null>, focusSelector: string) {
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; });
  useEffect(() => {
    if (!open) return;
    const returnTo = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close.current(); };
    const timer = setTimeout(() => ref.current?.querySelector<HTMLElement>(focusSelector)?.focus({ preventScroll: true }), 80);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      if (returnTo?.isConnected) returnTo.focus({ preventScroll: true });
    };
  }, [open, ref, focusSelector]);
}
