// Content for the local landing pages (rendered by pages/LocationPage.tsx).
export interface LocationPageContent {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  intro: string;
  image: string;
  sections: { heading: string; text: string }[];
  serviceIds: string[];
  projectIds: string[];
  faqs: { q: string; a: string }[];
}

export const LOCATION_PAGES: LocationPageContent[] = [
  {
    path: '/wedding-decorator-hull',
    title: 'Wedding Decorator in Hull: Decor, Staging & Styling',
    description: 'Wedding decoration in Hull from ODREG: throne staging, backdrops, floral arches, table styling and on-day coordination. Based on Manvers Street. Book a consultation.',
    eyebrow: 'Kingston upon Hull',
    heading: 'Wedding Decorator in Hull',
    intro: 'ODREG is based at 15 Manvers Street, Hull. We design and set up wedding decor, from a single statement backdrop to a fully styled ceremony and reception.',
    image: '/images/eventdeco.webp',
    sections: [
      { heading: 'What we set up', text: 'Stage and throne settings, backdrops and draping, floral arches, lighting design and table centrepieces. You can hire decor with styling, or have us plan the whole day around it.' },
      { heading: 'White weddings, traditional ceremonies or both', text: 'Our team works with Ghanaian traditional rites, church and civil ceremonies and modern receptions, so one decorator can carry your colours through every part of the celebration.' },
      { heading: 'How to start', text: 'Send us your date, venue (or the area you are looking in), guest numbers and any photos of styles you like. We will use them to talk through ideas and budget with you.' },
    ],
    serviceIds: ['decoration', 'floristry', 'wedding-planning', 'coordination'],
    projectIds: ['anniversary-gala-hull'],
    faqs: [
      { q: 'Can you decorate if we have not booked a venue yet?', a: 'Yes. Our planning service includes venue sourcing and negotiation.' },
      { q: 'Can you handle the day itself as well as the decor?', a: 'Yes. We offer on-day coordination, including timelines, supplier management and guest flow.' },
    ],
  },
  {
    path: '/ghanaian-wedding-planner-uk',
    title: 'Ghanaian Wedding Planner in the UK',
    description: 'Planning a Ghanaian wedding in the UK? ODREG helps with the traditional ceremony and white wedding: kente styling, decor, protocol and coordination.',
    eyebrow: 'United Kingdom',
    heading: 'Ghanaian Wedding Planner in the UK',
    intro: 'A Ghanaian wedding often means two ceremonies, two families and a long list of details. We help you plan both, from our base in Hull.',
    image: '/images/traditional-marriage-rites3.webp',
    sections: [
      { heading: 'The traditional ceremony', text: 'The knocking and marriage rites have their own order, roles and dress. We help you plan the programme, seating for elders, kente styling and the setting for the families.' },
      { heading: 'The white wedding and reception', text: 'We plan the church or civil ceremony and the reception, including decor, supplier management, timeline and on-day coordination.' },
      { heading: 'Family in both countries', text: 'If part of your celebration is in Ghana, we can plan it alongside the UK event so that both follow one design and one plan.' },
    ],
    serviceIds: ['wedding-planning', 'decoration', 'catering-liaison', 'protocol'],
    projectIds: ['ivory-gold-wedding'],
    faqs: [
      { q: 'Do you manage both the traditional and white wedding?', a: 'Yes, whether they take place in the same location or across the UK and Ghana.' },
      { q: 'Can you help with Ghanaian food?', a: 'Yes. We work with caterers to coordinate menus, tastings and dietary requirements, including traditional Ghanaian dishes.' },
    ],
  },
  {
    path: '/event-decorator-accra',
    title: 'Event Decorator & Planner in Accra, Ghana',
    description: 'Event decoration and planning in Accra from ODREG: weddings, traditional ceremonies and corporate events, with UK-based planning for families abroad.',
    eyebrow: 'Accra, Ghana',
    heading: 'Event Decorator in Accra',
    intro: 'We plan and decorate weddings, traditional ceremonies and corporate events in Accra, including for families and organisations planning from the UK.',
    image: '/images/the-blue-and-gold-royal-union.webp',
    sections: [
      { heading: 'Weddings and traditional ceremonies', text: 'Throne staging, kente backdrops, floral styling and coordination for marriage rites, outdoorings and receptions.' },
      { heading: 'Corporate events', text: 'Award evenings, launches, conferences and executive gatherings, with staging, protocol and catering coordination.' },
      { heading: 'Planning from abroad', text: 'Speak to us on either our UK or Ghana number. Tell us who is on the ground in Accra and who makes decisions, and we will plan around that.' },
    ],
    serviceIds: ['decoration', 'event-planning', 'corporate-events', 'protocol'],
    projectIds: ['royal-throne-union', 'tech-summit-ghana'],
    faqs: [
      { q: 'Can we plan an Accra event while living in the UK?', a: 'Yes. Our team works across the UK and Ghana.' },
      { q: 'Do you offer heritage tours for visiting guests?', a: 'Yes, cultural and heritage tours are arranged in collaboration with TORGAG.' },
    ],
  },
];
