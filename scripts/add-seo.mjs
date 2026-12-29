import fs from 'fs';
const R = (f) => fs.readFileSync(f, 'utf8');
const W = (f, s) => fs.writeFileSync(f, s);

// [file, component line regex, insertion anchor ('component' | regex of a line to insert after), hook code]
const jobs = [
  ['HomePage', 'component', `useSEO({
    title: 'ODREG Decor & Eventx Services | Event Management & Decoration in Ghana & the UK',
    description: 'Luxury wedding decoration, corporate event management, conferences and traditional ceremonies in Hull, the UK and Accra, Ghana. Book a free consultation with ODREG.',
    path: '/',
  });`],
  ['AboutPage', 'component', `useSEO({
    title: 'About Us',
    description: 'Meet the ODREG Decor & Eventx team: a UK and Ghana based event management and decoration company known for precision planning, cultural expertise and flawless execution.',
    path: '/about',
    jsonLd: breadcrumbs([{ name: 'About', path: '/about' }]),
  });`],
  ['WeddingsPage', 'component', `useSEO({
    title: 'Luxury Wedding Planning & Decoration in Hull, UK and Ghana',
    description: 'Full-service wedding planning, decor and coordination for traditional, white and cross-cultural weddings in Hull, the UK and Accra. See our work and book a consultation.',
    path: '/weddings',
    image: '/images/the-blue-and-gold-royal-union.webp',
    jsonLd: breadcrumbs([{ name: 'Weddings', path: '/weddings' }]),
  });`],
  ['CorporatePage', 'component', `useSEO({
    title: 'Corporate Event & Conference Management, UK and Ghana',
    description: 'Conferences, galas, award nights and product launches managed end to end by ODREG, with stage management, protocol and decor across the UK and Ghana.',
    path: '/corporate',
    image: '/images/international-awards-night2.webp',
    jsonLd: breadcrumbs([{ name: 'Corporate Events', path: '/corporate' }]),
  });`],
  ['ServicesListPage', 'component', `useSEO({
    title: 'Event Management, Decoration & Protocol Services',
    description: 'Event planning, decoration, coordination, protocol, wedding planning, corporate events and tour management from ODREG in Hull, the UK and Ghana.',
    path: '/services',
    jsonLd: breadcrumbs([{ name: 'Services', path: '/services' }]),
  });`],
  ['PortfolioListPage', 'component', `useSEO({
    title: 'Event Portfolio & Case Studies',
    description: 'Browse weddings, galas and cultural celebrations produced by ODREG in Accra, Hull and across the UK and Ghana.',
    path: '/portfolio',
    jsonLd: breadcrumbs([{ name: 'Portfolio', path: '/portfolio' }]),
  });`],
  ['GalleryPage', 'component', `useSEO({
    title: 'Event Decor Photo Gallery',
    description: 'Photos from ODREG weddings, corporate events, traditional ceremonies and decor installations in Ghana and the UK.',
    path: '/gallery',
    jsonLd: breadcrumbs([{ name: 'Gallery', path: '/gallery' }]),
  });`],
  ['BlogPage', 'component', `useSEO({
    title: 'Event Planning Blog: Wedding, Decor & Corporate Tips',
    description: 'Guides and ideas on planning Ghanaian weddings in the UK, luxury decor, table settings, corporate event trends and heritage tours.',
    path: '/blog',
    jsonLd: breadcrumbs([{ name: 'Blog', path: '/blog' }]),
  });`],
  ['BookConsultPage', 'component', `useSEO({
    title: 'Book a Free Event Consultation',
    description: 'Tell us about your wedding, corporate event or celebration and book a consultation with the ODREG team in Hull, the UK or Ghana.',
    path: '/book',
    jsonLd: breadcrumbs([{ name: 'Book a Consultation', path: '/book' }]),
  });`],
  ['ContactPage', 'component', `useSEO({
    title: 'Contact Us',
    description: 'Contact ODREG Decor & Eventx Services: 15 Manvers Street, Kingston upon Hull HU3 1BB. Call +44 7442 852561 (UK) or +233 20 235 0250 (Ghana), or message us on WhatsApp.',
    path: '/contact',
    jsonLd: breadcrumbs([{ name: 'Contact', path: '/contact' }]),
  });`],
  ['ConsultPage', 'component', `useSEO({
    title: 'AI Event Consultant',
    description: 'Ask our AI Eventx consultant for event planning and decoration ideas, then book a human consultation with ODREG.',
    path: '/consult',
  });`],
  ['AdminInboxPage', 'component', `useSEO({ title: 'Admin', description: 'Admin', path: '/admin', noindex: true });`],
  ['ServiceDetail', /const service = SERVICES\.find/, `useSEO({
    title: service ? service.title : 'Service Not Found',
    description: service ? service.description : 'This service could not be found.',
    path: \`/services/\${id}\`,
    image: service?.image,
    noindex: !service,
    jsonLd: service ? [
      { '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.description, provider: { '@id': 'https://www.odregdeco.com/#organization' }, areaServed: ['United Kingdom', 'Ghana'] },
      breadcrumbs([{ name: 'Services', path: '/services' }, { name: service.title, path: \`/services/\${id}\` }]),
    ] : undefined,
  });`],
  ['PortfolioDetail', /const project = PORTFOLIO\.find/, `useSEO({
    title: project ? \`\${project.title}, \${project.location}\` : 'Project Not Found',
    description: project ? project.description : 'This project could not be found.',
    path: \`/portfolio/\${id}\`,
    image: project?.images[0],
    noindex: !project,
    jsonLd: project ? breadcrumbs([{ name: 'Portfolio', path: '/portfolio' }, { name: project.title, path: \`/portfolio/\${id}\` }]) : undefined,
  });`],
  ['BlogPostPage', /const post = getBlogPostBySlug/, `useSEO({
    title: post ? post.title : 'Article Not Found',
    description: post ? post.excerpt : 'This article could not be found.',
    path: \`/blog/\${id}\`,
    image: post?.image,
    type: 'article',
    noindex: !post,
    publishedTime: post?.date,
    jsonLd: post ? [
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt, image: \`https://www.odregdeco.com\${post.image}\`, datePublished: post.date, dateModified: post.date, author: { '@type': 'Person', name: post.author }, publisher: { '@id': 'https://www.odregdeco.com/#organization' }, mainEntityOfPage: \`https://www.odregdeco.com/blog/\${post.slug}\` },
      breadcrumbs([{ name: 'Blog', path: '/blog' }, { name: post.title, path: \`/blog/\${post.slug}\` }]),
    ] : undefined,
  });`],
];

for (const [name, anchor, code] of jobs) {
  const f = `pages/${name}.tsx`;
  let s = R(f);
  if (s.includes('useSEO(')) continue;
  const needsBc = code.includes('breadcrumbs(');
  s = s.replace(/^(import React[^\n]*\n)/, `$1import { useSEO${needsBc ? ', breadcrumbs' : ''} } from '../seo';\n`);
  const lines = s.split('\n');
  const idx = anchor === 'component'
    ? lines.findIndex((l) => l.startsWith(`const ${name}: React.FC`))
    : lines.findIndex((l) => anchor.test(l));
  if (idx < 0) { console.log('NO ANCHOR', name); continue; }
  lines.splice(idx + 1, 0, '', ...code.split('\n').map((l) => '  ' + l.replace(/^  /, '')), '');
  W(f, lines.join('\n'));
  console.log('ok', name);
}
