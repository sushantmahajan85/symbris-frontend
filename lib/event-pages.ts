// Search-engine text of the events that have their own address. Everything else on those pages comes from the store.
// Dilli Queens has its own page in app/dilli-queens.
// Events added in the admin open at /event?id=… instead.
type EventPageInfo = { id: string; name: string; title: string; summary: string; description: string; image: string; startDate: string; place: string; country: string; price?: string };

export const EVENT_PAGES: Record<string, EventPageInfo> = {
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
