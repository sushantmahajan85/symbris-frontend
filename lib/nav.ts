export type MenuItem = { label: string; href: string; full?: string; subs: [label: string, href: string][] };

// Only the landing page and the legal pages are live, so the menu and footer point to landing page sections.
export const MENU: MenuItem[] = [
  { label: 'Home', href: '/', subs: [] },
  { label: 'Explore', href: '/#explore', subs: [] },
  { label: 'Services', href: '/#services', subs: [] },
  { label: 'Partner With Us', href: '/#work-with-us', subs: [] },
  { label: 'Upcoming Events', href: '/#upcoming', subs: [] },
  { label: 'Past Experiences', href: '/#past-experiences', subs: [] }
];
// Full menu, for when the other pages are turned on:
// export const MENU: MenuItem[] = [
//   { label: 'Home', href: '/', subs: [] },
//   { label: 'About Us', href: '/about', subs: [['Our Story', '#our-story'], ['Vision & Mission', '#vision'], ['Leadership', '#leadership'], ['Why Symbris', '#why']] },
//   { label: 'Events', href: '/events', subs: [['Upcoming Events', '#upcoming'], ['Conferences', '#conferences'], ['Expos', '#expos'], ['Summits', '#summits'], ['Past Events', '#past']] },
//   { label: 'Awards', href: '/awards', full: 'Awards & Recognition', subs: [['Award Programmes', '#programmes'], ['Nominate', '#nominate'], ['Jury', '#jury'], ['Award Categories', '#categories']] },
//   { label: 'Media', href: '/media', full: 'Media & Publications', subs: [['Magazine & Publications', '#publications'], ['Media Coverage', '#coverage'], ['Interviews', '#interviews'], ['Reports', '#reports']] },
//   { label: 'Communities', href: '/communities', full: 'Communities & Experiential Events', subs: [['Communities', '#communities'], ['Delhi NCR Queens', '/delhi-ncr-queens'], ['Upcoming Experiences', '#upcoming'], ['Become a Member', '#member']] },
//   { label: 'Partner With Us', href: '/partner', subs: [['Sponsorship', '#sponsorship'], ['Exhibition', '#exhibition'], ['Strategic Partnerships', '#strategic'], ['Media Partnerships', '#media-partners']] },
//   { label: 'Insights', href: '/insights', subs: [['Articles', '#articles'], ['Industry Trends', '#trends'], ['Event Highlights', '#highlights'], ['Press Releases', '#press']] },
//   { label: 'Contact Us', href: '/contact', subs: [['General Enquiry', '#enquiry'], ['Office Details', '#office'], ['Social Media', '#social']] }
// ];
export const subUrl = (href: string, sub: string) => (sub.startsWith('#') ? href + sub : sub);

// Kept short: Explore, Our Services and Work With Us are sections of the landing page. The legal links sit in the bottom bar.
// A third value opens the interest form with that subject.
export const FOOTER: [title: string, links: [label: string, href: string, subject?: string][]][] = [
  ['Company', [['About Us', '/#about'], ['Our Services', '/#services'], ['Our Events', '/#upcoming']]],
  ['Get in Touch', [['Contact Us', '/#contact'], ['Partner With Us', '/#work-with-us'], ['Careers', '/#contact', 'Careers']]]
];
// Full footer, for when the other pages are turned on:
// export const FOOTER: [title: string, links: [label: string, href: string, subject?: string][]][] = [
//   ['Explore', [['About Us', '/about'], ['Our Events', '/events'], ['Conferences & Summits', '/events#conferences'], ['Awards & Recognition', '/awards'], ['Media & Publications', '/media'], ['Communities & Experiences', '/communities']]],
//   ['Our Services', [['Corporate Events', '/partner#services'], ['Event Management', '/partner#services'], ['Event Production', '/partner#services'], ['Weddings & Celebrations', '/partner#services'], ['Private Parties', '/partner#services'], ['Networking Experiences', '/partner#services']]],
//   ['Work With Us', [['Organise an Event', '/contact#enquiry', 'Plan an event'], ['Event Partnership', '/contact#enquiry', 'Event partnership'], ['Become a Sponsor', '/partner#sponsorship'], ['Exhibition Opportunities', '/partner#exhibition'], ['Media Partnerships', '/partner#media-partners'], ['Brand Collaborations', '/partner#strategic']]],
//   ['Get in Touch', [['Contact Us', '/contact'], ['Submit an Enquiry', '/contact#enquiry', 'General enquiry'], ['Partner With Us', '/partner'], ['Careers', '/contact#careers'], ['Privacy Policy', '/privacy'], ['Terms & Conditions', '/terms']]]
// ];

// Event pages belong to a menu item of their own section.
const PARENT: Record<string, string> = { '/delhi-ncr-queens': '/communities', '/markai-summit': '/events', '/lexai-summit': '/events', '/event': '/events' };
export const activeMenu = (path: string) => PARENT[path] ?? path;
