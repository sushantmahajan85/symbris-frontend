'use client';
// Tickets bought in this browser with the demo checkout.
import Link from 'next/link';
import { useRef, useState, type FormEvent } from 'react';
import { Ticket } from 'lucide-react';
import { dateRange, eventUrl, useStore, type Order } from '@/lib/store';
import { useLayer } from '@/lib/use-layer';
import { useInterest } from './Interest';

const STATUS = {
  paid: ['Confirmed', 'bg-money-500/15 text-money-400'],
  refund_requested: ['Refund requested', 'bg-amber-400/15 text-amber-300'],
  refunded: ['Refunded', 'bg-slate-500/20 text-slate-300']
};

export function Tickets() {
  const store = useStore();
  const { toast } = useInterest();
  const orders = store?.myOrders() ?? [];
  const [refund, setRefund] = useState<{ open: boolean; order?: Order }>({ open: false });
  const dialog = useRef<HTMLDivElement>(null);
  const close = () => setRefund(r => ({ ...r, open: false })); // keeps the order, so its text stays while the dialog fades out
  useLayer(refund.open, close, dialog, 'select');

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    store!.requestRefund(refund.order!.id, String(new FormData(e.currentTarget).get('reason')));
    close();
    toast('Refund request sent to the Symbris Global team.');
  }

  return (
    <>
      <main id="main" className="relative min-h-[70vh] overflow-hidden pb-24 pt-40">
        <div className="absolute -right-24 top-0 h-96 w-96 rounded-full bg-brand-700/35 blur-3xl" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-5xl font-bold tracking-tight text-white">My <span className="grad-text">tickets</span></h1>
          <p className="mt-3 text-slate-400">Show the QR code at the gate. Need to cancel? Request a refund before the event starts.</p>
          <div className="mt-10 space-y-6">{orders.map(o => <TicketCard key={o.id} order={o} onRefund={() => setRefund({ open: true, order: o })} />)}</div>
          {store && !orders.length && (
            <div className="mt-10 rounded-3xl border border-dashed border-white/15 p-12 text-center">
              <Ticket className="mx-auto h-10 w-10 text-slate-500" strokeWidth={1.9} aria-hidden />
              <h2 className="mt-4 font-display text-xl font-semibold text-white">No tickets yet</h2>
              <p className="mt-2 text-slate-400">Tickets you buy in this demo show up here.</p>
              <Link href="/events" className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-accent-500 px-6 font-semibold text-ink-950">Find an event</Link>
            </div>
          )}
        </div>
      </main>
      <div ref={dialog} className={`fade fixed inset-0 z-[60] grid place-items-end sm:place-items-center ${refund.open ? '' : 'pointer-events-none opacity-0'}`} aria-hidden={!refund.open} inert={!refund.open} role="dialog" aria-modal="true" aria-labelledby="rfTitle">
        <div onClick={close} className="absolute inset-0 bg-ink-950/80 backdrop-blur-sm" />
        <form onSubmit={submit} className={`drawer relative w-full max-w-md rounded-t-3xl border border-white/10 bg-ink-900 p-6 sm:translate-y-0 sm:rounded-3xl ${refund.open ? '' : 'translate-y-full'}`}>
          <h2 id="rfTitle" className="font-display text-2xl font-bold text-white">Request a refund</h2>
          <p className="mt-2 text-sm text-slate-400">{refund.order && `Order ${refund.order.id} · ${store?.fmt(refund.order.total)} will be returned to your original payment method once approved.`}</p>
          <label htmlFor="rfReason" className="mt-5 block text-sm font-medium text-slate-200">Reason</label>
          <select id="rfReason" name="reason" className="mt-1.5 min-h-[48px] w-full rounded-xl border border-white/10 bg-white/5 px-4 text-white"><option>Can no longer attend</option><option>Bought the wrong ticket</option><option>Duplicate purchase</option><option>Other</option></select>
          <div className="mt-6 flex gap-2"><button type="button" onClick={close} className="min-h-[52px] flex-1 rounded-2xl border border-white/15 font-semibold text-white hover:bg-white/5">Keep ticket</button><button className="min-h-[52px] flex-1 rounded-2xl bg-rose-500 font-semibold text-white hover:bg-rose-400">Send request</button></div>
        </form>
      </div>
    </>
  );
}

function TicketCard({ order: o, onRefund }: { order: Order; onRefund(): void }) {
  const store = useStore()!;
  const ev = store.event(o.eventId), tier = ev?.tiers.find(t => t.id === o.tierId);
  if (!ev) return null;
  const [label, color] = STATUS[o.status];
  const declined = store.db().refunds.find(r => r.orderId === o.id)?.status === 'rejected';
  return (
    <article className="grid overflow-hidden rounded-[28px] border border-white/10 bg-ink-900 md:grid-cols-[1fr_auto]">
      <div className="relative p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${color}`}>{label}</span><span className="font-mono text-xs text-slate-400">{o.id}</span></div>
        <h2 className="mt-4 font-display text-2xl font-bold text-white"><Link href={eventUrl(ev)} className="hover:underline">{ev.title}</Link></h2>
        <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
          {[['Date', dateRange(ev)], ['Venue', ev.city], ['Ticket', `${o.qty} × ${tier?.name ?? 'Ticket'}`]].map(([k, v]) => <div key={k}><div className="text-xs uppercase tracking-wider text-slate-500">{k}</div><div className="mt-1 text-white">{v}</div></div>)}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-dashed border-white/15 pt-5 text-sm">
          <span className="text-slate-400">Paid <span className="font-mono text-white">{store.fmt(o.total)}</span> via {o.method.toUpperCase()}</span>
          {o.status === 'paid' && new Date(ev.start).getTime() > Date.now() && <button type="button" onClick={onRefund} className="ml-auto min-h-[44px] rounded-xl border border-white/15 px-4 font-semibold text-slate-200 hover:bg-white/5">Request refund</button>}
          {declined && <span className="ml-auto text-xs text-rose-300">Refund request declined by admin</span>}
          {o.status === 'refund_requested' && <span className="ml-auto text-xs text-amber-300">Under review by Symbris Global</span>}
        </div>
      </div>
      <div className="relative flex items-center justify-center border-t border-dashed border-white/15 bg-white/[0.03] p-6 md:border-l md:border-t-0">
        <span className="absolute -left-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 rounded-full bg-ink-950 md:block" aria-hidden />
        <div className={`h-40 w-40 rounded-2xl bg-white p-2 ${o.status === 'refunded' ? 'opacity-30 grayscale' : ''}`}><DemoQr seed={o.id} /></div>
      </div>
    </article>
  );
}

/** Decoration that looks like a QR code, drawn from the order id. It cannot be scanned. */
function DemoQr({ seed }: { seed: string }) {
  const n = 21, corners = [[0, 0], [n - 7, 0], [0, n - 7]], cells: [number, number][] = [];
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (corners.some(([cx, cy]) => x >= cx && x < cx + 7 && y >= cy && y < cy + 7)) continue;
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5; h >>>= 0;
    if (h % 2) cells.push([x, y]);
  }
  return (
    <svg viewBox="-1 -1 23 23" className="h-full w-full" role="img" aria-label={`Ticket QR code for ${seed}`} shapeRendering="crispEdges">
      <rect x="-1" y="-1" width="23" height="23" fill="#fff" />
      <g fill="#0D0818">
        {corners.map(([x, y]) => <g key={`${x},${y}`}><rect x={x} y={y} width="7" height="7" /><rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" /><rect x={x + 2} y={y + 2} width="3" height="3" /></g>)}
        {cells.map(([x, y]) => <rect key={`${x},${y}`} x={x} y={y} width="1" height="1" />)}
      </g>
    </svg>
  );
}
