import { notFound } from 'next/navigation';

/** Stands in for a page that is turned off, so its address answers 404. */
export function PageOff(): never {
  notFound();
}
