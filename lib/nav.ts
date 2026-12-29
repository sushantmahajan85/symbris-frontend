export type MenuItem = { label: string; href: string; full?: string; subs: [label: string, href: string][] };

// Only the landing page is live, so the menu and footer point to its sections.
export const MENU: MenuItem[] = [
  { label: 'Home', href: '/', subs: [] },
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

// A third value opens the interest form with that subject.
export const FOOTER: [title: string, links: [label: string, href: string, subject?: string][]][] = [
  ['Explore', [['Our Events', '/#upcoming'], ['Conferences & Summits', '/#services'], ['Awards & Recognition', '/#services'], ['Media & Publications', '/#services'], ['Communities & Experiences', '/#services'], ['Past Experiences', '/#past-experiences']]],
  ['Our Services', ['Corporate Events', 'Event Management', 'Event Production', 'Weddings & Celebrations', 'Private Parties', 'Networking Experiences'].map(label => [label, '/#work-with-us', 'Plan an event'])],
  ['Work With Us', [['Organise an Event', '/#work-with-us', 'Plan an event'], ['Event Partnership', '/#work-with-us', 'Event partnership'], ['Become a Sponsor', '/#work-with-us', 'Sponsorship'], ['Exhibition Opportunities', '/#work-with-us', 'Exhibition'], ['Media Partnerships', '/#work-with-us', 'Media partnership'], ['Brand Collaborations', '/#work-with-us', 'Strategic partnership']]],
  ['Get in Touch', [['Submit an Enquiry', '/#work-with-us', 'General enquiry'], ['Partner With Us', '/#work-with-us'], ['Careers', '/#work-with-us', 'Careers']]]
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
