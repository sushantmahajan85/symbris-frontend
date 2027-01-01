/* Site settings the client can change without touching the page code. Empty values are safe: the site falls back to the contact page. */
window.SITE = {
  isLocal: ['localhost', '127.0.0.1', '[::1]', ''].includes(location.hostname),
  // Live chat: create a free account on tawk.to, then copy both IDs from the widget code
  // https://embed.tawk.to/PROPERTY_ID/WIDGET_ID
  tawk: { propertyId: '6b29e330584828440c466ace', widgetId: '1kadputlj' },
  // Where forms are sent on the live site (a backend URL, or a form service such as Formspree). It receives a JSON POST.
  // Empty: forms work only on localhost, and the live site tells visitors that the form is not connected yet.
  formEndpoint: '',
  social: { linkedin: '', instagram: '', facebook: '' },
  contact: { email: '', phone: '', address: '' },
  founderLinkedin: 'https://www.linkedin.com/in/meetali-batra-joshi-1b131a33/',
  // Real recommendations only: { quote: '', name: '', role: '', photo: '/assets/img/people/name.jpg' }. photo is optional.
  // While this is empty, Past experiences shows a link to founderLinkedin instead.
  testimonials: []
};
