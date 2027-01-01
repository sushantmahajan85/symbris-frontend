// Content of the Dilli Queens page (app/dilli-queens), from the client's document.
export const QUEENS_EVENT_ID = 'ev-queens';

export type Pass = { id: string; name: string; price: number; regular?: number; offer?: string; kind: string; text: string; perks: string[] };
const tribe = (id: string, text: string): Pass => ({
  id: id.toLowerCase(), name: `${id} Pass`, price: 2499, kind: 'Individual Antakshari participation pass', text,
  perks: ['All applicable Visitor Pass benefits', `Individual registration under ${id} category`, 'Eligibility for Antakshari team allocation', 'Opportunity to compete in the musical showdown']
});
// kind is the line under the price. The lowest price is also in public/assets/js/store.js (ev-queens), for the event cards. After the first 30 paid bookings,
// set the Visitor Pass price to 1999 in both places and remove regular and offer.
export const PASSES: Pass[] = [
  {
    id: 'visitor', name: 'Visitor Pass', price: 1499, regular: 1999, offer: 'Founding Queen Offer', kind: 'First 30 eligible paid bookings only',
    text: 'For Queens who want to enjoy the celebration, activities, shopping and connections.',
    perks: ['Event entry', 'Access to general entertainment and activities', 'Access to Queens Bazaar', 'Networking and social experiences', 'Eligibility for general games and applicable lucky draws', 'Refreshments/high tea, subject to final confirmation']
  },
  tribe('Deewane', 'For music lovers ready to bring their Bollywood energy to the stage.'),
  tribe('Parwane', 'For Queens who love music, friendly competition and the thrill of performing.'),
  tribe('Mastane', 'For the spirited performers who are ready to make the celebration unforgettable.')
];
export const PASS_NOTES = [
  'All passes are priced per individual.',
  'Deewane, Parwane and Mastane are individual category registrations, not five-person team packages.',
  'Each participant books separately and selects their preferred category.',
  'Registered participants will be organised into teams of five by the event team.',
  'The first 30 eligible, successful paid Visitor Pass bookings receive the Founding Queen rate. Thereafter, the Visitor Pass rate automatically becomes ₹1,999.'
];
export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');

export const EXPERIENCE = [
  { title: 'Bollywood Antakshari', text: 'Sing, compete and celebrate your favourite Bollywood melodies.', image: 'photo-1735891970203-4b243c90191e' },
  { title: 'Ramp Ki Rani', text: 'Walk the ramp, express your style and own the spotlight.', image: 'photo-1610048467807-0689a5f6c2a9' },
  { title: 'Games & Challenges', text: 'Enjoy fun activities, exciting challenges and prizes.', image: 'photo-1774438026931-341ecbc52fe0' },
  { title: 'Queens Connections', text: 'Meet new people, make friendships and build meaningful connections.', image: 'photo-1722061638629-5370bf9d23e7' },
  { title: 'Queens Bazaar', text: 'Discover fashion, jewellery, beauty, lifestyle and unique finds.', image: 'photo-1760786933951-ce3791011d1e' },
  { title: 'Memories & Surprises', text: 'Capture special moments, enjoy surprises and celebrate together.', image: 'photo-1544569975-8e155329f348' }
];

export const AGENDA = [
  ['Welcome to the Queens World', 'Guest arrival, registration and refreshments'],
  ['Opening Celebration', 'Welcome address and introduction to Dilli Queens'],
  ['Antakshari – Level 1', 'The first round of the musical showdown'],
  ['Antakshari – Level 2', 'Another round of music, fun and friendly competition'],
  ['Ramp Ki Rani', 'A celebration of confidence, style and personality'],
  ['Queens Games', 'Interactive games and audience participation'],
  ['Antakshari Grand Finale', 'The Level 1 and Level 2 winning teams compete'],
  ['Awards & Celebrations', 'Champion, runner-up and special title recognition'],
  ['High Tea & Networking', 'Connect, enjoy and create memories']
];

export const ANTAKSHARI_STEPS = [
  'Register individually under your preferred category.',
  'Participants will be organised into teams of five.',
  'Teams compete through two levels of Antakshari.',
  'The winning team from each level advances to the Grand Finale.',
  'The two finalist teams compete for the title of Antakshari Champions.'
];
export const RAMP_RULES = ['Complimentary participation for registered pass holders.', 'Limited participation slots.', 'Advance registration required.', 'Confirmation subject to availability.'];

export const FAQS = [
  ['Who can attend Dilli Queens?', 'Women who want to enjoy a fun-filled celebration of music, friendship, fashion, shopping and connections.'],
  ['Can I attend alone?', 'Absolutely! You are welcome to come solo and meet other Queens.'],
  ['What is the difference between the Visitor Pass and the Antakshari passes?', 'The Visitor Pass is for enjoying the event. Deewane, Parwane and Mastane are individual passes that also provide eligibility for Antakshari participation in the selected category.'],
  ['Do I need to purchase five passes to form an Antakshari team?', 'No. Each participant registers individually. The event team will organise registered participants into teams of five.'],
  ['Can I choose my Antakshari category?', 'Yes. You can select Deewane, Parwane or Mastane during registration, subject to category availability.'],
  ['Can I participate in Ramp Ki Rani?', 'Yes. You can enquire about participation. Slots and arrangements will be subject to availability.'],
  ['Can brands participate in Queens Bazaar?', 'Yes. Brands and businesses can enquire about exhibition spaces and partnership opportunities.'],
  ['Where will the event take place?', 'Dilli Queens Season 1 will take place in Delhi NCR on 8 March 2027. The venue will be announced.'],
  ['How can I book my pass?', 'Choose your preferred pass, complete the registration form and make the payment through the booking portal.']
];
