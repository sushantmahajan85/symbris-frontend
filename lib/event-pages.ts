// Search-engine text of the events that have their own address. Everything else on those pages comes from the store.
// Events added in the admin open at /event?id=… instead.
type EventPageInfo = { id: string; name: string; title: string; summary: string; description: string; image: string; startDate: string; place: string; country: string; price?: string };

export const EVENT_PAGES: Record<string, EventPageInfo> = {
  'delhi-ncr-queens': {
    id: 'ev-queens', name: 'Delhi NCR Queens', title: 'Delhi NCR Queens, 8 March 2027', summary: 'International Women’s Day, 8 March 2027, Delhi NCR. From ₹3,999.',
    description: 'Delhi NCR Queens is a community-led experience bringing women together for meaningful connections, friendships, leadership and celebrations.',
    image: 'photo-1573497491208-6b1acb260507', startDate: '2027-03-08', place: 'Delhi NCR', country: 'IN', price: '3999'
  },
  'markai-summit': {
    id: 'ev-markai', name: 'MarkAI Summit', title: 'MarkAI Summit, Kuala Lumpur, 25 June 2027', summary: '25 June 2027, Kuala Lumpur, Malaysia.',
    description: 'MarkAI Summit by Symbris Global takes place in Kuala Lumpur, Malaysia on 25 June 2027. Express your interest to attend, speak, sponsor or exhibit.',
    image: 'photo-1596422846543-75c6fc197f07', startDate: '2027-06-25', place: 'Kuala Lumpur', country: 'MY'
  },
  'lexai-summit': {
    id: 'ev-lexai', name: 'LexAI Summit', title: 'LexAI Summit, Dubai, November 2027', summary: 'November 2027, Dubai, UAE.',
    description: 'LexAI Summit by Symbris Global takes place in Dubai, UAE in November 2027. Express your interest to attend, speak, sponsor or exhibit.',
    image: 'photo-1512453979798-5ea266f8880c', startDate: '2027-11', place: 'Dubai', country: 'AE'
  }
};
