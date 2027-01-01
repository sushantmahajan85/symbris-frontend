import type { ReactNode } from 'react';
import Image from 'next/image';
import { ArrowRight, Check, Coffee, Crown, DoorOpen, Gamepad2, Gift, HeartHandshake, Medal, Mic, Music, PartyPopper, Plus, ShoppingBag, Trophy } from 'lucide-react';
import { InterestButton } from '@/components/Interest';
import { PageHero, Section } from '@/components/Page';
import { BookButton, BookingProvider, QueensCountdown, RampForm } from '@/components/queens/Booking';
import { BookingBar } from '@/components/queens/BookingBar';
import { Reveal } from '@/components/Reveal';
import { pageMeta, unsplash } from '@/lib/meta';
import { AGENDA, ANTAKSHARI_STEPS, EXPERIENCE, FAQS, PASSES, PASS_NOTES, QUEENS_EVENT_ID, RAMP_RULES, rupees } from '@/lib/queens';
import { GHOST_BTN, GOLD_BTN } from '@/lib/styles';

const HERO = 'photo-1756483571539-0785b86baa38';
const description = 'Dilli Queens Season 1 by Symbris Global: a Women’s Day celebration in Delhi NCR on 8 March 2027, with Bollywood Antakshari, ramp walk, games, shopping and high tea. Passes from ₹1,499.';
export const metadata = pageMeta('Dilli Queens Season 1, 8 March 2027', description, HERO);

const JSON_LD = {
  '@context': 'https://schema.org', '@type': 'Event', name: 'Dilli Queens Season 1', description, image: unsplash(HERO, 1200), startDate: '2027-03-08',
  eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  organizer: { '@type': 'Organization', name: 'Symbris Global' },
  location: { '@type': 'Place', name: 'Delhi NCR', address: { '@type': 'PostalAddress', addressLocality: 'Delhi NCR', addressCountry: 'IN' } },
  offers: PASSES.map(p => ({ '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'INR' }))
};

// Same banner, headings and bands as the other sub pages (components/Page.tsx).
const WRAP = 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8';
const SECTION = 'scroll-mt-24 py-16 sm:py-20';
const H2 = 'font-display text-3xl font-bold leading-tight text-white sm:text-4xl';
const SPLIT = 'grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16';
const H3 = 'font-display text-2xl font-semibold text-white';
const LEAD = 'font-display text-xl font-semibold text-gold-300';
const TEXT = 'text-lg leading-relaxed text-slate-400';
const EXPERIENCE_ICON = [Mic, Crown, Gamepad2, HeartHandshake, ShoppingBag, Gift];
const FACTS = [['When', '8 March 2027'], ['Where', 'Delhi NCR'], ['Venue', 'To be announced'], ['Presented by', 'SYMBRIS GLOBAL']];
const AGENDA_ICON = [DoorOpen, PartyPopper, Mic, Music, Crown, Gamepad2, Trophy, Medal, Coffee];
const AWARDS = [
  { icon: Medal, title: 'Level 1 winning team' },
  { icon: Medal, title: 'Level 2 winning team' },
  { icon: Trophy, title: 'Grand Finale Champion' },
  { icon: Trophy, title: 'Grand Finale Runner-up' }
];

function Photo({ image, alt, className }: { image: string; alt: string; className: string }) {
  return <div className={`relative overflow-hidden rounded-[28px] border border-white/10 bg-ink-700 ${className}`}><Image src={unsplash(image, 1200)} alt={alt} fill sizes="(min-width: 1024px) 600px, 100vw" quality={70} className="object-cover" /></div>;
}
const Rows = ({ children }: { children: ReactNode }) => <ol className="divide-y divide-white/10 border-y border-white/10">{children}</ol>;

const AskUs = () => (
  <>
    <h3 className="font-display text-xl font-semibold text-white">Still have a question?</h3>
    <p className="mt-1.5 text-slate-300">Send it to us and our team will get back to you.</p>
    <InterestButton subject="General enquiry" eventId={QUEENS_EVENT_ID} className={`${GHOST_BTN} mt-5 px-6`}>Ask us</InterestButton>
  </>
);

export default function DilliQueens() {
  return (
    <BookingProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      <main id="main">
        <PageHero
          image={HERO}
          imageClass="object-center"
          portrait
          parent={['Communities', '/#communities']}
          crumb="Dilli Queens"
          title={<>Dilli Queens <span className="grad-gold whitespace-nowrap">Season 1</span></>}
          intro={<>
            <span className="block font-display text-2xl font-semibold text-white">Every Queen Deserves Her Moment!</span>
            <span className="mt-4 block">A celebration of friendship, music, laughter, fashion and unforgettable connections.</span>
            <span className="mt-3 block">Join us for a special Women’s Day celebration filled with entertainment, Bollywood Antakshari, ramp walk, games, shopping, high tea and exciting surprises.</span>
          </>}
        >
          <BookButton className={`${GOLD_BTN} px-7`}>Book Your Queen Pass</BookButton>
          <a href="#experience" className={`${GHOST_BTN} px-6`}>Explore the Experience</a>
        </PageHero>

        <section aria-label="Event details" className="border-y border-white/10 bg-ink-900">
          <div className={`${WRAP} grid items-center gap-6 py-6 lg:grid-cols-[1fr_400px] lg:gap-12`}>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {FACTS.map(([term, text]) => <div key={term}><dt className="text-sm text-slate-400">{term}</dt><dd className="mt-1 font-display text-lg font-semibold leading-snug text-white">{text}</dd></div>)}
            </dl>
            <QueensCountdown />
          </div>
        </section>

        <Section id="seasons" title={<><span className="mb-3 block font-sans text-sm font-semibold text-gold-300">SEASONS OF CELEBRATION</span>Every Season. <span className="grad-gold">A New Reason to Celebrate!</span></>}>
          <p>Dilli Queens is more than an event — it is a celebration of women, friendship, music, dance, fashion, culture and unforgettable experiences.</p>
          <p>Bringing together women from across Delhi NCR, Dilli Queens creates exciting seasonal experiences filled with entertainment, interactive activities, community connections, exclusive brand experiences and fabulous surprises.</p>
          <p>From Bollywood Antakshari and glamorous ramp walks to festive celebrations, games, shopping and lifestyle experiences, every season brings something new for our Queens.</p>
          <p className={LEAD}>One Community. Multiple Seasons. Endless Celebrations!</p>
        </Section>

        <section id="about" className={`${SECTION} bg-ink-900`}>
          <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
            <Reveal><Photo image="photo-1774438028452-dd7357ee9329" alt="Women in silk sarees and sunglasses laughing together" className="aspect-[5/4]" /></Reveal>
            <Reveal>
              <h2 className={H2}>More Than a Celebration. <span className="grad-gold">A Community of Queens!</span></h2>
              <p className={`mt-5 ${TEXT}`}>Dilli Queens, an initiative by Symbris Global, brings women together for an exciting celebration of music, entertainment, games, fashion, shopping and meaningful connections.</p>
              <p className={`mt-4 ${TEXT}`}>Whether you come with friends or arrive solo, get ready for an experience where everyone belongs and every Queen shines!</p>
              <p className="mt-8 border-l-2 border-gold-400 pl-5 font-display text-2xl font-semibold leading-snug text-white">Celebrate yourself. Connect with others. Create memories.</p>
            </Reveal>
          </div>
        </section>

        <section id="experience" className={SECTION}>
          <div className={WRAP}>
            <Reveal as="h2" className={H2}>The Queens <span className="grad-gold">Experience</span></Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {EXPERIENCE.map(({ title, text, image }, i) => {
                const Icon = EXPERIENCE_ICON[i];
                return (
                  <Reveal key={title} as="article" className="ev-card card-glow" data-tilt>
                    <div className="ev-media">
                      <Image src={unsplash(image, 800)} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" quality={70} className="ev-img object-[50%_30%]" />
                      <div className="ev-shade" />
                    </div>
                    <div className="spot" />
                    <div className="relative z-[2] flex items-start gap-4 p-5">
                      <span className="sector-icon shrink-0"><Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden /></span>
                      <div><h3 className={H3}>{title}</h3><p className="mt-1.5 leading-relaxed text-slate-300">{text}</p></div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section id="agenda" className={`${SECTION} bg-ink-900`}>
          <div className={WRAP}>
            <Reveal className="flex flex-wrap items-end justify-between gap-x-12 gap-y-3">
              <h2 className={H2}>Event <span className="grad-gold">agenda</span></h2>
              <p className="max-w-md text-slate-400">Proposed agenda. Final timings and sequence subject to venue and event arrangements.</p>
            </Reveal>
            <Reveal className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-white/10">
              <ol className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
                {AGENDA.map(([title, text], i) => {
                  const Icon = AGENDA_ICON[i];
                  return (
                    <li key={title} className="flex items-start gap-4 bg-ink-950 p-4 transition-colors sm:last:col-span-2 lg:last:col-span-1 hover:bg-ink-800 sm:p-5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-brand-600/20 text-brand-300"><Icon className="h-5 w-5" strokeWidth={1.9} aria-hidden /></span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-lg font-semibold leading-snug text-white">{title}</h3>
                        <p className="mt-0.5 text-[15px] leading-snug text-slate-400">{text}</p>
                      </div>
                      <span className="tnum font-display text-sm font-bold leading-6 text-gold-300" aria-hidden>{i + 1}</span>
                    </li>
                  );
                })}
              </ol>
            </Reveal>
          </div>
        </section>

        <section id="passes" className={SECTION}>
          <div className={WRAP}>
            <Reveal className="grid gap-6 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="text-sm font-semibold text-gold-300">CHOOSE YOUR QUEEN PASS</p>
                <h2 className={`${H2} mt-3`}>Your Celebration. Your Experience. <span className="grad-gold">Your Pass!</span></h2>
              </div>
              <p className={`self-end ${TEXT}`}>We have created four pass options so every Queen can choose how she wants to enjoy Dilli Queens.</p>
            </Reveal>
            <div className="mt-14 grid gap-x-5 gap-y-8 md:grid-cols-2 xl:grid-cols-4">
              {PASSES.map(p => (
                <Reveal as="article" key={p.id} className={`tier-card card-glow relative flex flex-col rounded-[28px] border p-6 ${p.offer ? 'grad-border border-transparent bg-gradient-to-b from-brand-700/60 to-ink-900 shadow-glow' : 'border-white/10 bg-ink-900'}`}>
                  {p.offer && <span className="absolute -top-3 left-6 rounded-full bg-gold-400 px-3 py-1 text-xs font-bold text-ink-950">{p.offer}</span>}
                  <h3 className={H3}>{p.name}</h3>
                  <p className="tnum mt-3 font-display text-5xl font-bold text-white">{rupees(p.price)}</p>
                  <p className="mt-2 text-sm font-medium text-gold-300 xl:min-h-[40px]">{p.regular && `Regular price: ${rupees(p.regular)} · `}{p.kind}</p>
                  <p className="mt-4 leading-relaxed text-slate-300 xl:min-h-[104px]">{p.text}</p>
                  <ul className="mb-7 mt-5 space-y-2.5 border-t border-white/10 pt-5 text-[15px] text-slate-300">{p.perks.map(x => <li key={x} className="flex gap-2.5"><Check className="mt-1 h-4 w-4 shrink-0 text-gold-400" strokeWidth={1.9} aria-hidden />{x}</li>)}</ul>
                  <BookButton pass={p.id} className={`${p.offer ? GOLD_BTN : GHOST_BTN} mt-auto px-4`}>Book {p.name}</BookButton>
                </Reveal>
              ))}
            </div>
            <Reveal className="mt-14 grid gap-5 lg:grid-cols-[1fr_2.4fr] lg:gap-12">
              <h3 className={H3}>Pass booking instructions</h3>
              <ul className="list-disc space-y-2 pl-5 leading-relaxed text-slate-400 marker:text-gold-400">{PASS_NOTES.map(n => <li key={n}>{n}</li>)}</ul>
            </Reveal>
          </div>
        </section>

        <section id="antakshari" className={`${SECTION} bg-ink-900`}>
          <div className={WRAP}>
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <p className="text-sm font-semibold text-gold-300">BOLLYWOOD ANTAKSHARI</p>
                <h2 className={`${H2} mt-3`}>Three Tribes. Two Levels. <span className="grad-gold">One Ultimate Champion!</span></h2>
                <p className={`mt-5 ${TEXT}`}>Get ready for the musical showdown of Dilli Queens!</p>
                <h3 className="mt-7 font-display text-xl font-semibold text-white">Choose your tribe:</h3>
                <div className="mt-2 divide-y divide-white/10 border-y border-white/10">
                  {['Deewane', 'Parwane', 'Mastane'].map(t => (
                    <BookButton key={t} pass={t.toLowerCase()} className="group flex w-full items-center gap-4 py-4 text-left">
                      <Mic className="h-6 w-6 shrink-0 text-gold-400" strokeWidth={1.9} aria-hidden />
                      <span className="flex-1 font-display text-2xl font-semibold text-white">{t}</span>
                      <ArrowRight className="h-5 w-5 shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-white" strokeWidth={1.9} aria-hidden />
                    </BookButton>
                  ))}
                </div>
                <BookButton className={`${GOLD_BTN} mt-8 px-7`}>Join the Antakshari Showdown</BookButton>
              </Reveal>
              <Reveal><Photo image="photo-1735891970203-4b243c90191e" alt="A woman with large silver earrings singing into a microphone on stage" className="aspect-[5/4] lg:aspect-square" /></Reveal>
            </div>
            <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <h3 className={`${H3} mb-5`}>How it works</h3>
                <Rows>{ANTAKSHARI_STEPS.map((s, i) => <li key={s} className="flex gap-4 py-4 text-slate-300"><span className="tnum w-5 shrink-0 font-display font-bold text-gold-300" aria-hidden>{i + 1}</span>{s}</li>)}</Rows>
              </Reveal>
              <Reveal>
                <h3 className={`${H3} mb-5`}>Recognition and awards</h3>
                <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10">
                  {AWARDS.map(({ icon: Icon, title }) => <li key={title} className="stat-cell bg-ink-950 p-5 sm:p-6"><Icon className="h-7 w-7 text-brand-400" strokeWidth={1.9} aria-hidden /><span className="mt-4 block font-display text-lg font-semibold leading-snug text-white">{title}</span></li>)}
                </ul>
                <p className="mt-5 leading-relaxed text-slate-400">Every member of the winning and runner-up teams will receive individual recognition/gifts as per the final award plan.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="ramp-ki-rani" className={SECTION}>
          <div className={`${WRAP} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
            <Reveal>
              <h2 className={H2}>Ramp Ki <span className="grad-gold">Rani</span></h2>
              <p className={`mt-3 ${LEAD}`}>Your Style. Your Confidence. Your Moment.</p>
              <p className={`mt-5 ${TEXT}`}>Ready to own the ramp? Step into the spotlight and celebrate your individuality at Dilli Queens.</p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:items-center">
                <Photo image="photo-1610313416458-8e435d6f7ed2" alt="A model in a pink and gold silk saree on the ramp" className="aspect-[4/5]" />
                <div>
                  <ul className="space-y-4 text-slate-300">{RAMP_RULES.map(r => <li key={r} className="flex gap-3"><Crown className="mt-1 h-5 w-5 shrink-0 text-gold-400" strokeWidth={1.9} aria-hidden />{r}</li>)}</ul>
                  <p className="mt-6 border-t border-white/10 pt-5 font-semibold text-gold-300">No additional participation fee</p>
                </div>
              </div>
            </Reveal>
            <Reveal className="self-center rounded-3xl border border-white/10 bg-ink-900 p-5 sm:p-8">
              <h3 className={H3}>Register your interest</h3>
              <p className="mb-5 mt-1 text-slate-400">For registered pass holders. Keep your booking ID ready.</p>
              <RampForm />
            </Reveal>
          </div>
        </section>

        <section id="partners" className={`${SECTION} bg-ink-900`}>
          <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-2 lg:gap-16`}>
            <Reveal>
              <p className="text-sm font-semibold text-gold-300">QUEENS BAZAAR &amp; BRAND PARTNERSHIPS</p>
              <h2 className={`${H2} mt-3`}>Discover. Shop. <span className="grad-gold">Connect. Celebrate!</span></h2>
              <p className={`mt-5 ${TEXT}`}>Explore a curated marketplace featuring fashion, jewellery, beauty, wellness, lifestyle, gifting and women-led businesses. Discover exciting brands, shop unique products and connect with businesses that inspire.</p>
              <div id="sponsorship" className="scroll-mt-32">
                <h3 className={`${H3} mt-9`}>Brand &amp; Sponsorship Opportunities</h3>
                <p className={`mt-3 ${TEXT}`}>Become part of Dilli Queens through title, powered-by, celebration, Antakshari, fashion, beauty &amp; wellness, gifting, hospitality, photography and media partnerships.</p>
                <p className={`mt-3 ${TEXT}`}>Enjoy brand visibility through event promotions, social media, on-ground branding, product showcases, sampling and audience engagement.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <InterestButton subject="Sponsorship" eventId={QUEENS_EVENT_ID} className={`${GOLD_BTN} px-7`}>Become a Sponsor</InterestButton>
                  <InterestButton subject="Exhibition" eventId={QUEENS_EVENT_ID} className={`${GHOST_BTN} px-6 py-2`}>Explore Exhibition &amp; Brand Partnerships</InterestButton>
                </div>
              </div>
            </Reveal>
            <Reveal><Photo image="photo-1760786933951-ce3791011d1e" alt="A market stall with red and gold bangles and a gold necklace" className="aspect-[5/4] lg:aspect-[4/5]" /></Reveal>
          </div>
        </section>

        <section id="faq" className={SECTION}>
          <div className={`${WRAP} ${SPLIT}`}>
            <Reveal className="self-start lg:sticky lg:top-32">
              <p className="text-sm font-semibold text-gold-300">FAQs</p>
              <h2 className={`${H2} mt-3`}>Questions, <span className="grad-gold">answered</span></h2>
              <p className="mt-4 max-w-md text-lg leading-relaxed text-slate-400">Passes, Antakshari teams, the ramp and the venue.</p>
              <div className="mt-8 hidden rounded-3xl border border-white/10 bg-gradient-to-br from-brand-700/50 to-ink-900 p-6 lg:block"><AskUs /></div>
            </Reveal>
            <div>
              <Reveal className="divide-y divide-white/10 overflow-hidden rounded-3xl border border-white/10 bg-ink-900">
                {FAQS.map(([q, a], i) => (
                  <details key={q} name="faq" open={i === 0} className="faq group transition-colors open:bg-brand-600/10">
                    <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-lg font-semibold leading-snug text-white transition-colors hover:text-gold-300 group-open:text-gold-300 sm:px-7">
                      {q}
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-slate-300 transition duration-300 group-open:rotate-45 group-open:border-gold-400 group-open:bg-gold-400 group-open:text-ink-950"><Plus className="h-4 w-4" strokeWidth={2} aria-hidden /></span>
                    </summary>
                    <p className="max-w-2xl px-5 pb-6 leading-relaxed text-slate-300 sm:px-7">{a}</p>
                  </details>
                ))}
              </Reveal>
              <div className="mt-5 rounded-3xl border border-white/10 bg-gradient-to-br from-brand-700/50 to-ink-900 p-6 lg:hidden"><AskUs /></div>
            </div>
          </div>
        </section>

        <Section id="contact" dark title={<>The Queen in You <span className="grad-gold">Deserves to Be Celebrated!</span></>}>
          <p className="font-display text-xl font-semibold text-white">Come for the fun. Stay for the friendships. Leave with memories.</p>
          <p>Join Dilli Queens – Season 1 and make this Women’s Day unforgettable.</p>
          <p className="text-base font-semibold text-gold-300">8 March 2027 | Delhi NCR</p>
          <div className="flex flex-wrap gap-3 pt-3">
            <BookButton className={`${GOLD_BTN} px-7`}>Book Your Queen Pass</BookButton>
            <InterestButton subject="Event partnership" eventId={QUEENS_EVENT_ID} className={`${GHOST_BTN} px-7`}>Partner With Us</InterestButton>
          </div>
        </Section>
      </main>
      <BookingBar />
    </BookingProvider>
  );
}
