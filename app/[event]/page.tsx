// This page is off: only the landing page is live. To turn it on, delete the export line below and uncomment the rest.
export { PageOff as default } from '@/lib/page-off';

// import type { Metadata } from 'next';
// import { EventPage } from '@/components/event/EventPage';
// import { EVENT_PAGES } from '@/lib/event-pages';
// import { pageMeta, unsplash } from '@/lib/meta';
//
// type Props = { params: Promise<{ event: string }> };
//
// export const dynamicParams = false; // any other address is a 404
// export const generateStaticParams = () => Object.keys(EVENT_PAGES).map(event => ({ event }));
//
// export async function generateMetadata({ params }: Props): Promise<Metadata> {
//   const info = EVENT_PAGES[(await params).event];
//   return pageMeta(info.title, info.description, info.image);
// }
//
// export default async function Page({ params }: Props) {
//   const info = EVENT_PAGES[(await params).event];
//   const jsonLd = {
//     '@context': 'https://schema.org', '@type': 'Event', name: info.name, description: info.description, image: unsplash(info.image, 1200),
//     eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
//     organizer: { '@type': 'Organization', name: 'Symbris Global' }, startDate: info.startDate,
//     location: { '@type': 'Place', name: info.place, address: { '@type': 'PostalAddress', addressLocality: info.place, addressCountry: info.country } },
//     ...(info.price && { offers: { '@type': 'Offer', price: info.price, priceCurrency: 'INR' } })
//   };
//   return (
//     <>
//       <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
//       <EventPage key={info.id} id={info.id}>
//         {/* Plain text for search engines, until the browser has the event store */}
//         <main id="main">
//           <div className="mx-auto max-w-7xl px-4 pb-24 pt-44 sm:px-6 lg:px-8">
//             <h1 className="font-display text-5xl font-bold text-white">{info.name}</h1>
//             <p className="mt-4 text-lg text-slate-300">{info.summary}</p>
//             <p className="mt-4 max-w-2xl text-lg text-slate-400">{info.description}</p>
//           </div>
//         </main>
//       </EventPage>
//     </>
//   );
// }
