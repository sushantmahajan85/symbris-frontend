import { ArrowRight, Building2, Clapperboard, ClipboardList, Gem, Handshake, Heart, MessagesSquare, PartyPopper, TrendingUp } from 'lucide-react';
import { EventGrid, EventTicker, Testimonials } from '@/components/Events';
import { ExplorePanels } from '@/components/Explore';
import { Hero } from '@/components/Hero';
import { InterestButton } from '@/components/Interest';
import { FormCard } from '@/components/Page';
import { Reveal } from '@/components/Reveal';
import { GOLD_BTN } from '@/lib/styles';

const WRAP = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
const H2 = 'font-display text-4xl font-bold text-white sm:text-5xl';

const ABOUT = [
  ['Our vision', 'To build a globally recognised events and experiences company that connects people, creates opportunities and develops meaningful platforms across business and communities.'],
  ['Our mission', 'To create meaningful connections and memorable experiences through platforms that go beyond conventional events, from international business conferences and leadership summits to community gatherings and lifestyle experiences.']
];
// Each title is also a subject of the interest form (SUBJECTS in Interest.tsx).
const SERVICES = [
  { icon: Building2, title: 'Corporate Events', text: 'Conferences, summits and company gatherings.' },
  { icon: ClipboardList, title: 'Event Management', text: 'Planning and coordination from first idea to closing day.' },
  { icon: Clapperboard, title: 'Event Production', text: 'Production and on-site execution.' },
  { icon: Heart, title: 'Weddings & Celebrations', text: 'Destination weddings and milestone celebrations.' },
  { icon: PartyPopper, title: 'Private Parties', text: 'Private gatherings planned around you.' },
  { icon: Handshake, title: 'Networking Experiences', text: 'High-tea networking and curated meet-ups.' }
];
const PARTNERSHIP = [
  { icon: MessagesSquare, subject: 'Outsourced consultation', title: 'Outsourced consultation', text: 'Planning advice from our team, for your event.' },
  { icon: TrendingUp, subject: 'Sales support', title: 'Sales support', text: 'Help with sponsorship, exhibition and delegate sales.' },
  { icon: Gem, subject: 'Bespoke event', title: 'Bespoke events', text: 'Destination weddings, milestone celebrations and high-tea networking.' }
];
const PAST = [
  ['Conference platforms', 'Our founder helped build conference platforms and international industry engagements across multiple markets at DIGITALCONFEX.'],
  ['Speakers and sponsors', 'Hands-on experience in conference conceptualisation, speaker engagement and sponsorship development.'],
  ['Networking and delivery', 'Business networking and event execution that bring leaders, professionals and organisations together.']
];

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <EventTicker />

      <section id="explore" className="scroll-mt-24 py-20 sm:py-24">
        <div className={WRAP}>
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 className={`${H2} leading-tight`}>Explore <span className="grad-gold">Symbris Global</span></h2>
            <div>
              <p className="font-display text-xl font-semibold text-white">Creating platforms. Connecting people.</p>
              <p className="mt-3 text-lg leading-relaxed text-slate-400">SYMBRIS GLOBAL creates meaningful platforms through conferences, exhibitions, awards, media and curated experiences. We bring businesses, industry leaders, innovators, brands and communities together to exchange ideas, build relationships, celebrate achievements and unlock new opportunities.</p>
            </div>
          </Reveal>
          <ExplorePanels />
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-ink-900 py-20 sm:py-24">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <Reveal>
            <h2 className={`${H2} leading-tight`}>Our world. Our people. <span className="grad-gold">Our experiences.</span></h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-400">Symbris Global is an independent events and experiences company founded by Meetali Batra Joshi, bringing together businesses, industry leaders, innovators and communities through professionally curated conferences, exhibitions, awards, media platforms and experiential events.</p>
            <blockquote className="mt-8 border-l-2 border-gold-400 pl-5">
              <p className="font-display text-2xl font-semibold leading-snug text-white">Great events bring people together. Great experiences build lasting connections.</p>
              <footer className="mt-3 text-gold-300">Meetali Batra Joshi, Founder &amp; CEO</footer>
            </blockquote>
          </Reveal>
          <Reveal className="divide-y divide-white/10 self-center border-y border-white/10">
            {ABOUT.map(([title, text]) => <div key={title} className="py-6"><h3 className="font-display text-xl font-semibold text-white">{title}</h3><p className="mt-2 text-slate-400">{text}</p></div>)}
          </Reveal>
        </div>
      </section>

      <section id="services" className="relative isolate scroll-mt-24 overflow-hidden py-20 sm:py-24">
        <div className="orb orb-a -z-10" aria-hidden /><div className="orb orb-b -z-10" aria-hidden />
        <div className={WRAP}>
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 className={`${H2} leading-tight`}>Our <span className="grad-gold">services</span></h2>
            <div>
              <p className="font-display text-xl font-semibold text-white">Experiences that bring ideas, industries and people together.</p>
              <p className="mt-3 text-lg leading-relaxed text-slate-400">Choose what you are planning and tell us about it.</p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, text }) => (
              <Reveal key={title} data-reveal="zoom">
                <InterestButton subject={title} className="sector-card card-glow h-full w-full text-left">
                  <span className="sector-fill" /><Icon className="sector-wm" strokeWidth={1} aria-hidden />
                  <span className="sector-icon"><Icon className="draw h-7 w-7" strokeWidth={1.9} aria-hidden /></span>
                  <ArrowRight className="sector-arrow h-5 w-5" strokeWidth={1.9} aria-hidden />
                  <span className="relative z-[1]"><span className="block font-display text-xl font-semibold text-white">{title}</span><span className="mt-1.5 block text-slate-300">{text}</span></span>
                </InterestButton>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="work-with-us" className="scroll-mt-24 bg-ink-900 py-20 sm:py-24">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <Reveal>
            <h2 className={`${H2} leading-tight`}>Already have an event idea or an event business?</h2>
            <p className="mt-5 font-display text-xl font-semibold text-gold-300">We can be your event partner behind the scenes.</p>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">SYMBRIS GLOBAL can collaborate with independent organisers, agencies, associations and businesses as an end-to-end event partner, production partner or execution team. We can work under your brand, alongside your team, or as your appointed event management partner.</p>
            <div className="mt-8"><InterestButton subject="Event partnership" className={`${GOLD_BTN} px-7`}>Discuss an Event Partnership</InterestButton></div>
          </Reveal>
          <Reveal className="divide-y divide-white/10 self-center border-y border-white/10">
            {PARTNERSHIP.map(({ icon: Icon, subject, title, text }) => (
              <InterestButton key={title} subject={subject} className="group flex w-full items-center gap-4 py-5 text-left">
                <Icon className="h-7 w-7 shrink-0 text-gold-400" strokeWidth={1.9} aria-hidden />
                <span className="flex-1"><span className="block font-display text-xl font-semibold text-white">{title}</span><span className="mt-1 block text-slate-400">{text}</span></span>
                <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-white" strokeWidth={1.9} aria-hidden />
              </InterestButton>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="upcoming" className="scroll-mt-24 py-20 sm:py-24">
        <div className={WRAP}>
          <Reveal as="h2" className={H2}>Upcoming events</Reveal>
          <EventGrid show="home" className="mt-10" />
        </div>
      </section>

      <section id="past-experiences" className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24">
        <div className={WRAP}>
          <Reveal as="h2" className={H2}>Past experiences</Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {PAST.map(([title, text]) => <Reveal key={title} className="border-t border-gold-400/50 pt-5"><h3 className="font-display text-xl font-semibold text-white">{title}</h3><p className="mt-2 text-slate-400">{text}</p></Reveal>)}
          </div>
          <Testimonials />
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 bg-ink-900 py-20 sm:py-24">
        <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
          <Reveal>
            <h2 className={`${H2} leading-tight`}>Let’s create <span className="grad-gold">something meaningful.</span></h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-400">Whether you are a business looking to participate in an international conference, a brand exploring sponsorship opportunities, an organisation planning an exhibition or a community seeking engaging experiences, Symbris Global welcomes opportunities to collaborate.</p>
            <p className="mt-4 text-lg leading-relaxed text-slate-400">Tell us what you need and we will get back to you.</p>
          </Reveal>
          <Reveal><FormCard subject="General enquiry" /></Reveal>
        </div>
      </section>
    </main>
  );
}
