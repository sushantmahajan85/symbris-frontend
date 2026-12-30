'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { unsplash } from '@/lib/meta';
import { InterestButton } from './Interest';
import { Reveal } from './Reveal';

// A panel goes to a section (href) or opens the interest form (subject).
type Panel = { title: string; text: string; image: string; action: string } & ({ href: string; subject?: never } | { subject: string; href?: never });
const PANELS: Panel[] = [
  { title: 'About Us', text: 'An independent events and experiences company connecting businesses, leaders and communities.', image: 'photo-1531058020387-3be344556be6', action: 'Read about us', href: '#about' },
  { title: 'Our Events', text: 'Conferences, expos, summits and community experiences by Symbris Global.', image: 'photo-1501281668745-f7f57925c3b4', action: 'See upcoming events', href: '#upcoming' },
  { title: 'Conferences & Summits', text: 'Ideas, insights and industry connections through impactful business platforms.', image: 'photo-1540575467063-178a50c2df87', action: 'See the summits', href: '#upcoming' },
  { title: 'Awards & Recognition', text: 'Celebrating excellence, innovation, leadership and outstanding achievements.', image: 'photo-1492684223066-81342ee5ff30', action: 'Nominate for an award', subject: 'Award nomination' },
  { title: 'Media & Publications', text: 'Stories, perspectives and knowledge that amplify voices and industry developments.', image: 'photo-1504711434969-e33886168f5c', action: 'Become a media partner', subject: 'Media partnership' },
  { title: 'Communities & Experiences', text: 'Curated gatherings and experiences that build connections and belonging.', image: 'photo-1517457373958-b7bdd4587205', action: 'Join a community', subject: 'Community membership' }
];

/** Photo panels. On wide screens the one under the cursor or focus opens and the others fold; below that they are cards. */
export function ExplorePanels() {
  const [at, setAt] = useState(0);
  return (
    <div className="xp mt-12">
      {PANELS.map((p, i) => {
        const inner = (
          <>
            <Image src={unsplash(p.image, 1200)} alt="" fill sizes="(min-width: 1024px) 700px, (min-width: 640px) 50vw, 100vw" quality={70} className="xp-img object-cover" />
            <span className="xp-shade" />
            <span className="xp-side font-display text-lg font-semibold text-white" aria-hidden>{p.title}</span>
            <span className="xp-body">
              <span className="block font-display text-2xl font-bold leading-tight text-white xl:text-3xl">{p.title}</span>
              <span className="mt-2 block text-slate-300">{p.text}</span>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold text-gold-300">{p.action} <ArrowRight className="xp-arrow h-4 w-4" strokeWidth={1.9} aria-hidden /></span>
            </span>
          </>
        );
        return (
          // The open panel is marked with data-on: a changing className would wipe the classes Reveal adds.
          <Reveal key={p.title} className="xp-panel card-glow" data-on={i === at} onPointerEnter={() => setAt(i)} onFocus={() => setAt(i)}>
            {p.href !== undefined ? <Link href={p.href} className="xp-hit">{inner}</Link> : <InterestButton subject={p.subject} className="xp-hit">{inner}</InterestButton>}
          </Reveal>
        );
      })}
    </div>
  );
}
