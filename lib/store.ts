'use client';
// Typed access to window.Store and window.SITE, which public/assets/js/store.js and site-config.js create.
// Both live in the browser only, so the server render sees no events and no settings.
import { useSyncExternalStore } from 'react';

export type Tier = { id: string; name: string; price: number; qty: number; perks: string[]; popular?: boolean };
export type Speaker = { id: string; name: string; role: string; company: string; photo: string };
export type Session = { from: string; to: string; title: string; topic: string | null; speakers: string[] };
export type SymbrisEvent = {
  id: string; slug?: string; title: string; season?: string; occasion?: string; tagline: string; about: string; category: string; format?: string;
  city: string; venue: string; address: string; start: string; end: string; dateLabel: string; featured: boolean; image: string; thumb: string;
  status: 'draft' | 'pending' | 'published' | 'completed'; salesOpen: boolean; managedBy: 'platform' | 'organizer'; organizerId: string; paymentLink: string;
  tiers: Tier[]; speakers: string[]; schedule: { day: number; date: string; sessions: Session[] }[]; sponsors?: { name: string; type: string; logo?: string }[];
};
export type Method = 'upi' | 'card' | 'netbanking' | 'wallet';
export type Order = { id: string; eventId: string; tierId: string; qty: number; total: number; method: string; status: 'paid' | 'refund_requested' | 'refunded' };
export type Enquiry = { subject: string; name: string; email: string; eventId?: string; phone?: string; org?: string; message?: string };
type StoreApi = {
  settings: { convenienceFeePct: number; gstOnFeePct: number; methods: Record<Method, boolean> };
  publicEvents(): SymbrisEvent[];
  pastEvents(): SymbrisEvent[];
  event(id: string): SymbrisEvent | undefined;
  organizer(id: string): { name: string; kyc: string; platform?: boolean } | undefined;
  speaker(id: string): Speaker | undefined;
  eventUrl(ev: SymbrisEvent): string;
  minPrice(ev: SymbrisEvent): number | null;
  tierSold(ev: SymbrisEvent, tierId: string): number;
  quote(ev: SymbrisEvent, tierId: string, qty: number): { subtotal: number; fee: number; gst: number; total: number };
  placeOrder(o: { eventId: string; tierId: string; qty: number; method: Method; buyer: { name: string; email: string } }): Order;
  myOrders(): Order[];
  requestRefund(orderId: string, reason: string): void;
  db(): { refunds: { orderId: string; status: string }[] };
  fmt(n: number): string;
  addEnquiry(q: Enquiry): void;
  onChange(fn: () => void): void;
};
export type Site = {
  isLocal: boolean;
  tawk: { propertyId: string; widgetId: string };
  formEndpoint: string;
  social: Record<'linkedin' | 'instagram' | 'facebook', string>;
  contact: { email: string; phone: string; address: string };
  founderLinkedin: string;
  testimonials: { quote: string; name: string; role: string; photo?: string }[];
};
declare global {
  interface Window { Store?: StoreApi; SITE?: Site; Tawk_API?: Record<string, unknown>; Tawk_LoadStart?: Date }
}

let version = 1;
let connected = false;
const listeners = new Set<() => void>();

// Store.onChange has no "off", so connect once. It also fires when another tab (such as the admin) saves.
function subscribe(fn: () => void) {
  if (!connected && window.Store) {
    connected = true;
    window.Store.onChange(() => { version++; listeners.forEach(l => l()); });
  }
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

/** The store, or null in the server render. The component renders again whenever the store changes. */
export function useStore() {
  const ready = useSyncExternalStore(subscribe, () => version, () => 0) > 0;
  return ready ? window.Store ?? null : null;
}
export const useEvents = () => useStore()?.publicEvents() ?? [];
export const useSite = () => useSyncExternalStore(() => () => {}, () => window.SITE ?? null, () => null);

export const eventUrl = (ev: SymbrisEvent) => '/' + window.Store!.eventUrl(ev).replace('.html', '');
export function priceLabel(ev: SymbrisEvent) {
  const price = window.Store!.minPrice(ev);
  return price == null ? null : window.Store!.fmt(price);
}

export function dateRange(ev: SymbrisEvent) {
  if (ev.dateLabel) return ev.dateLabel;
  const s = new Date(ev.start), e = new Date(ev.end);
  if (ev.start === ev.end) return s.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  const month = (d: Date) => d.toLocaleString('en-IN', { month: 'short' });
  return `${s.getDate()}${s.getMonth() === e.getMonth() ? '' : ' ' + month(s)}–${e.getDate()} ${month(e)} ${e.getFullYear()}`;
}
