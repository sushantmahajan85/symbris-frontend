import { ArrowRight, Award, Gem, MessagesSquare, Newspaper, Presentation, TrendingUp, Users } from 'lucide-react';
import { EventGrid, EventTicker, Testimonials } from '@/components/Events';
import { Hero } from '@/components/Hero';
import { InterestButton } from '@/components/Interest';
import { Reveal } from '@/components/Reveal';
import { GOLD_BTN } from '@/lib/styles';

const WRAP = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
const H2 = 'font-display text-4xl font-bold text-white sm:text-5xl';

const SERVICES = [
  { icon: Presentation, title: 'Conferences & Summits', text: 'Ideas, insights and industry connections through impactful business platforms.' },
  { icon: Award, title: 'Awards & Recognition', text: 'Celebrating excellence, innovation, leadership and outstanding achievements.' },
  { icon: Newspaper, title: 'Media & Publications', text: 'Stories, perspectives and knowledge that amplify voices and industry developments.' },
  { icon: Users, title: 'Communities & Experiences', text: 'Curated gatherings and experiences that build connections and belonging.' }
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

      <section id="services" className="scroll-mt-24 py-20 sm:py-24">
        <div className={WRAP}>
          <Reveal className="grid gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 className={`${H2} leading-tight`}>Creating platforms.<br /><span className="grad-gold">Connecting people.</span></h2>
            <div>
              <p className="font-display text-xl font-semibold text-white">Experiences that bring ideas, industries and people together.</p>
              <p className="mt-3 text-lg leading-relaxed text-slate-400">SYMBRIS GLOBAL creates meaningful platforms through conferences, exhibitions, awards, media and curated experiences. We bring businesses, industry leaders, innovators, brands and communities together to exchange ideas, build relationships, celebrate achievements and unlock new opportunities.</p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
            {SERVICES.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} className="card-glow bg-ink-950 p-7 sm:p-9">
                <Icon className="h-9 w-9 text-brand-300" strokeWidth={1.9} aria-hidden />
                <span className="mt-5 block font-display text-3xl font-bold text-white">0{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-semibold text-white">{title}</h3>
                <p className="mt-2 text-slate-400">{text}</p>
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
    </main>
  );
}
