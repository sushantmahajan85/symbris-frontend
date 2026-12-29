// This page is off: only the landing page is live. To turn it on, delete the export line below and uncomment the rest.
export { PageOff as default } from '@/lib/page-off';

// import { Globe, Handshake, Layers, Sparkles, Users } from 'lucide-react';
// import { Action, Actions, Definitions, PageHero, Section } from '@/components/Page';
// import { pageMeta } from '@/lib/meta';
//
// const IMAGE = 'photo-1531058020387-3be344556be6';
// export const metadata = pageMeta('About Us', 'Symbris Global is an independent events and experiences company founded by Meetali Batra Joshi, connecting businesses, leaders and communities.', IMAGE);
//
// const REASONS = [
//   { icon: Globe, text: 'International perspective with a strong understanding of local markets.' },
//   { icon: Users, text: 'Experiences designed around people, businesses and communities.' },
//   { icon: Handshake, text: 'Opportunities for meaningful networking and collaboration.' },
//   { icon: Sparkles, text: 'A combination of professional event execution and creative thinking.' },
//   { icon: Layers, text: 'Multiple platforms serving different industries, audiences and interests.' }
// ];
//
// export default function About() {
//   return (
//     <main id="main">
//       <PageHero image={IMAGE} crumb="About Us" title={<>Our world. Our people. <span className="grad-gold">Our experiences.</span></>} intro="Symbris Global is a multi-dimensional events and experiences company focused on creating impactful platforms across business, technology, leadership, recognition and communities." />
//       <Section id="our-story" title="Our story">
//         <p>Symbris Global is an independent events and experiences company founded by Meetali Batra Joshi, bringing together businesses, industry leaders, innovators and communities through professionally curated conferences, exhibitions, awards, media platforms and experiential events.</p>
//         <p>Our approach combines strategic event planning, industry engagement, relationship building and creative experiences to bring people together across geographies and industries.</p>
//         <p>We believe every gathering has the potential to create an opportunity, every connection can lead to collaboration, and every experience can leave a lasting impact.</p>
//       </Section>
//       <Section id="vision" title="Vision & mission" dark>
//         <Definitions items={[
//           ['Our vision', 'To build a globally recognised events and experiences company that connects people, creates opportunities and develops meaningful platforms across business and communities.'],
//           ['Our mission', 'To create meaningful connections and memorable experiences through platforms that go beyond conventional events, from international business conferences and leadership summits to community gatherings and lifestyle experiences.']
//         ]} />
//       </Section>
//       <Section id="leadership" title="Leadership">
//         <div><h3 className="font-display text-2xl font-semibold text-white">Meetali Batra Joshi</h3><p className="text-base text-gold-300">Founder &amp; CEO, Symbris Global</p></div>
//         <p>Meetali Batra Joshi is an entrepreneur and events professional with experience in building international conference platforms, developing business relationships and bringing together leaders, professionals and organisations across industries.</p>
//         <p>Her entrepreneurial journey includes building DIGITALCONFEX, where she contributed to developing conference platforms and international industry engagements across multiple markets.</p>
//         <p>Through her experience in conference conceptualisation, speaker engagement, sponsorship development, business networking and event execution, Meetali has developed a strong understanding of what it takes to create valuable industry platforms.</p>
//         <p>With Symbris Global, she begins an independent entrepreneurial chapter, expanding her vision beyond conventional conferences into exhibitions, awards, media and community-led experiences.</p>
//         <blockquote className="border-l-2 border-gold-400 pl-5 font-display text-2xl font-semibold leading-snug text-white">Great events bring people together. Great experiences build lasting connections.</blockquote>
//       </Section>
//       <Section id="why" title="Why Symbris Global?" dark>
//         <ul className="divide-y divide-white/10 border-y border-white/10">
//           {REASONS.map(({ icon: Icon, text }) => <li key={text} className="flex gap-4 py-4"><Icon className="mt-1 h-5 w-5 shrink-0 text-gold-400" strokeWidth={1.9} aria-hidden /><span>{text}</span></li>)}
//         </ul>
//       </Section>
//       <Section id="collaborate" title="Let’s create something meaningful">
//         <p>Whether you are a business looking to participate in an international conference, a brand exploring sponsorship opportunities, an organisation planning an exhibition or a community seeking engaging experiences, Symbris Global welcomes opportunities to collaborate.</p>
//         <Actions><Action interest="General enquiry">Start a conversation</Action><Action href="/partner" ghost>Partner With Us</Action></Actions>
//       </Section>
//     </main>
//   );
// }
