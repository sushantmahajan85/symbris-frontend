'use client';
import Link from 'next/link';
import { createElement, useEffect, useRef, type ElementType, type HTMLAttributes } from 'react';

// One observer for the whole page, so items that come into view together are staggered in page order.
let observer: IntersectionObserver | null = null;
const getObserver = () => observer ??= new IntersectionObserver(entries => {
  entries.filter(e => e.isIntersecting).map(e => e.target as HTMLElement)
    .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    .forEach((el, i) => {
      el.style.setProperty('--d', Math.min(i, 7) * 85 + 'ms');
      el.classList.add('in');
      el.addEventListener('animationend', function done(e) {
        if (e.target !== el) return;
        el.classList.add('done');
        el.removeEventListener('animationend', done);
      });
      observer!.unobserve(el);
    });
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

type Props = HTMLAttributes<HTMLElement> & { as?: ElementType; href?: string; 'data-tilt'?: boolean };

/** Fades its element in when it scrolls into view (.reveal in symbris.css). With href it is a link. */
export function Reveal({ as, className = '', ...props }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!, io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
  return createElement(as ?? (props.href ? Link : 'div'), { ...props, ref, className: `reveal ${className}` });
}
