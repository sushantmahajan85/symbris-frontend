// A third value opens the interest form with that subject (SUBJECTS in Interest.tsx) instead of following the link.
export type NavLink = [label: string, href: string, subject?: string];
export type MenuItem = { label: string; href: string; full?: string; subs: NavLink[] };

// Only the landing page, Dilli Queens and the legal pages are live, so the menu and footer point to landing page sections or open the interest form.
export const MENU: MenuItem[] = [
  { label: 'Home', href: '/', subs: [] },
  { label: 'About Us', href: '/#about', subs: [['Our Story', '/#about'], ['Vision & Mission', '/#vision'], ['Leadership', '/#leadership'], ['Why Symbris', '/#explore']] },
  { label: 'Events', href: '/#upcoming', subs: [['Conferences', '/#conferences'], ['Expos', '/#conferences'], ['Summits', '/#conferences'], ['Upcoming Events', '/#upcoming'], ['Past Events', '/#past-experiences']] },
  { label: 'Awards', href: '/#awards', full: 'Awards & Recognition', subs: [['Award Programmes', '/#awards'], ['Nominate', '/#contact', 'Award nomination'], ['Jury', '/#contact', 'Jury'], ['Award Categories', '/#awards']] },
  { label: 'Media', href: '/#media', full: 'Media & Publications', subs: [['Magazine & Publications', '/#media'], ['Media Coverage', '/#media'], ['Interviews', '/#media'], ['Reports', '/#media']] },
  { label: 'Communities', href: '/#communities', full: 'Communities & Experiential Events', subs: [['Communities', '/#communities'], ['Dilli Queens', '/dilli-queens'], ['Upcoming Experiences', '/#upcoming'], ['Become a Member', '/#contact', 'Community membership']] },
  { label: 'Partner With Us', href: '/#work-with-us', subs: [['Sponsorship', '/#contact', 'Sponsorship'], ['Exhibition', '/#contact', 'Exhibition'], ['Strategic Partnerships', '/#contact', 'Strategic partnership'], ['Media Partnerships', '/#contact', 'Media partnership']] },
  // No articles are published yet, so these go to the newsletter.
  { label: 'Insights', href: '/#stay-connected', subs: [['Articles', '/#stay-connected'], ['Industry Trends', '/#stay-connected'], ['Event Highlights', '/#past-experiences'], ['Press Releases', '/#stay-connected']] },
  { label: 'Contact Us', href: '/#contact', subs: [['General Enquiry', '/#contact', 'General enquiry'], ['Office Details', '/#contact'], ['Social Media', '/#social']] }
];
// Full menu, for when the other pages are turned on:
// export const MENU: MenuItem[] = [
//   { label: 'Home', href: '/', subs: [] },
//   { label: 'About Us', href: '/about', subs: [['Our Story', '#our-story'], ['Vision & Mission', '#vision'], ['Leadership', '#leadership'], ['Why Symbris', '#why']] },
//   { label: 'Events', href: '/events', subs: [['Upcoming Events', '#upcoming'], ['Conferences', '#conferences'], ['Expos', '#expos'], ['Summits', '#summits'], ['Past Events', '#past']] },
//   { label: 'Awards', href: '/awards', full: 'Awards & Recognition', subs: [['Award Programmes', '#programmes'], ['Nominate', '#nominate'], ['Jury', '#jury'], ['Award Categories', '#categories']] },
//   { label: 'Media', href: '/media', full: 'Media & Publications', subs: [['Magazine & Publications', '#publications'], ['Media Coverage', '#coverage'], ['Interviews', '#interviews'], ['Reports', '#reports']] },
//   { label: 'Communities', href: '/communities', full: 'Communities & Experiential Events', subs: [['Communities', '#communities'], ['Dilli Queens', '/dilli-queens'], ['Upcoming Experiences', '#upcoming'], ['Become a Member', '#member']] },
//   { label: 'Partner With Us', href: '/partner', subs: [['Sponsorship', '#sponsorship'], ['Exhibition', '#exhibition'], ['Strategic Partnerships', '#strategic'], ['Media Partnerships', '#media-partners']] },
//   { label: 'Insights', href: '/insights', subs: [['Articles', '#articles'], ['Industry Trends', '#trends'], ['Event Highlights', '#highlights'], ['Press Releases', '#press']] },
//   { label: 'Contact Us', href: '/contact', subs: [['General Enquiry', '#enquiry'], ['Office Details', '#office'], ['Social Media', '#social']] }
// ];
export const subUrl = (href: string, sub: string) => (sub.startsWith('#') ? href + sub : sub);

export const FOOTER: [title: string, links: NavLink[]][] = [
  ['Explore', [['About Us', '/#about'], ['Our Events', '/#upcoming'], ['Conferences, Expos & Summits', '/#conferences'], ['Awards & Recognition', '/#awards'], ['Media & Publications', '/#media'], ['Communities & Experiences', '/#communities']]],
  ['Our Services', ['Corporate Events', 'Event Management', 'Event Production', 'Weddings & Celebrations', 'Private Parties', 'Networking Experiences'].map((s): NavLink => [s, '/#services', s])],
  ['Work With Us', [['Organise an Event', '/#contact', 'Plan an event'], ['Event Partnership', '/#contact', 'Event partnership'], ['Become a Sponsor', '/#contact', 'Sponsorship'], ['Exhibition Opportunities', '/#contact', 'Exhibition'], ['Media Partnerships', '/#contact', 'Media partnership'], ['Brand Collaborations', '/#contact', 'Strategic partnership']]],
  ['Get in Touch', [['Contact Us', '/#contact'], ['Submit an Enquiry', '/#contact', 'General enquiry'], ['Partner With Us', '/#work-with-us'], ['Careers', '/#contact', 'Careers'], ['Privacy Policy', '/privacy'], ['Terms & Conditions', '/terms']]]
];
// Full footer, for when the other pages are turned on:
// export const FOOTER: [title: string, links: [label: string, href: string, subject?: string][]][] = [
//   ['Explore', [['About Us', '/about'], ['Our Events', '/events'], ['Conferences, Expos & Summits', '/events#conferences'], ['Awards & Recognition', '/awards'], ['Media & Publications', '/media'], ['Communities & Experiences', '/communities']]],
//   ['Our Services', [['Corporate Events', '/partner#services'], ['Event Management', '/partner#services'], ['Event Production', '/partner#services'], ['Weddings & Celebrations', '/partner#services'], ['Private Parties', '/partner#services'], ['Networking Experiences', '/partner#services']]],
//   ['Work With Us', [['Organise an Event', '/contact#enquiry', 'Plan an event'], ['Event Partnership', '/contact#enquiry', 'Event partnership'], ['Become a Sponsor', '/partner#sponsorship'], ['Exhibition Opportunities', '/partner#exhibition'], ['Media Partnerships', '/partner#media-partners'], ['Brand Collaborations', '/partner#strategic']]],
//   ['Get in Touch', [['Contact Us', '/contact'], ['Submit an Enquiry', '/contact#enquiry', 'General enquiry'], ['Partner With Us', '/partner'], ['Careers', '/contact#careers'], ['Privacy Policy', '/privacy'], ['Terms & Conditions', '/terms']]]
// ];

// Event pages belong to a menu item of their own section.
const PARENT: Record<string, string> = { '/dilli-queens': '/#communities', '/markai-summit': '/events', '/lexai-summit': '/events', '/event': '/events' };
export const activeMenu = (path: string) => PARENT[path] ?? path;

// Events whose own page is live. Cards and buttons of the other events open the interest form.
export const EVENT_PAGE: Record<string, string> = { 'ev-queens': '/dilli-queens' };
