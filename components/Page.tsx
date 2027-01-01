// Building blocks of the text pages: banner, sections, buttons and definition lists.
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { unsplash } from '@/lib/meta';
import { GHOST_BTN, GOLD_BTN } from '@/lib/styles';
import { InterestButton, InterestForm } from './Interest';

const WRAP = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';

/** parent is the page between Home and this one in the breadcrumb. portrait puts a tall photo beside the text on wide screens, not behind it. */
export function PageHero({ image, imageClass = '', portrait, parent, crumb, title, intro, children }: { image: string; imageClass?: string; portrait?: boolean; parent?: [label: string, href: string]; crumb: string; title: ReactNode; intro: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-40 xl:pt-48">
      <div className={`absolute inset-0 -z-20 ${portrait ? 'lg:left-[46%] lg:[mask-image:linear-gradient(90deg,transparent,#000_40%)]' : ''}`}>
        <Image src={unsplash(image)} alt="" fill sizes="100vw" quality={70} preload className={`object-cover ${imageClass}`} />
      </div>
      <div className={`hero-overlay absolute inset-0 -z-10 ${portrait ? 'lg:opacity-60' : ''}`} />
      <div className={WRAP}>
        <nav aria-label="Breadcrumb" className="text-sm text-slate-300"><Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span> {parent && <><Link href={parent[1]} className="hover:text-white">{parent[0]}</Link> <span aria-hidden>/</span> </>}<span className="text-white">{crumb}</span></nav>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-tight text-white sm:text-6xl">{title}</h1>
        <p className={`mt-5 max-w-2xl text-lg leading-relaxed text-slate-300 ${portrait ? 'lg:max-w-lg xl:max-w-xl' : ''}`}>{intro}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}

type SectionProps = { id: string; title: ReactNode; dark?: boolean; children: ReactNode };
const band = (dark?: boolean) => `scroll-mt-24 py-16 sm:py-20${dark ? ' bg-ink-900' : ''}`;

/** Heading on the left, text on the right. dark gives the lighter band used on every second section. */
export function Section({ id, title, dark, children }: SectionProps) {
  return (
    <section id={id} className={band(dark)}>
      <div className={`${WRAP} grid gap-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16`}>
        <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{title}</h2>
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-slate-300">{children}</div>
      </div>
    </section>
  );
}

/** Heading on top, full-width content below (event cards). */
export function WideSection({ id, title, dark, children }: SectionProps) {
  return (
    <section id={id} className={band(dark)}>
      <div className={WRAP}>
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export const Actions = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap gap-3 pt-3">{children}</div>;

/** A button that goes to a page (href) or opens the interest form (interest). ghost is the outlined look. */
export function Action({ href, interest, ghost, children }: { ghost?: boolean; children: ReactNode } & ({ href: string; interest?: never } | { interest: string; href?: never })) {
  const className = ghost ? `${GHOST_BTN} px-6` : `${GOLD_BTN} px-7`;
  return href !== undefined ? <Link href={href} className={className}>{children}</Link> : <InterestButton subject={interest!} className={className}>{children}</InterestButton>;
}

export const FormCard = ({ subject }: { subject: string }) => <div className="rounded-3xl border border-white/10 bg-ink-900 p-5 sm:p-8"><InterestForm subject={subject} /></div>;

export function Definitions({ items }: { items: [term: string, text: ReactNode][] }) {
  return (
    <dl className="divide-y divide-white/10 border-y border-white/10">
      {items.map(([term, text]) => <div key={term} className="py-5"><dt className="font-display text-xl font-semibold text-white">{term}</dt><dd className="mt-1 text-base text-slate-400">{text}</dd></div>)}
    </dl>
  );
}

export function LegalPage({ title }: { title: string }) {
  return (
    <main id="main">
      <section className="mx-auto min-h-[60vh] max-w-3xl px-4 pb-20 pt-44 sm:px-6">
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-300">The final text is being prepared and will be published here before launch. For any question, <Link href="/#contact" className="text-gold-300 underline">contact us</Link>.</p>
      </section>
    </main>
  );
}
