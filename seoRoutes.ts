// Single source of each page's title, description and address. Used by the pages
// in the browser and by scripts/prerender.mjs at build time.
import { BLOG_POSTS, PORTFOLIO, SERVICES, getBlogPostBySlug } from './constants';
import { breadcrumbs, type SEOProps } from './seo';
import { LOCATION_PAGES } from './locations';

export const NOT_FOUND: SEOProps = {
    title: 'Page Not Found',
    description: 'The page you are looking for could not be found.',
    path: '/404',
    noindex: true,
  };

const STATIC_PAGES: SEOProps[] = [
  {
    title: 'About Us',
    description: 'Meet the ODREG Decor & Eventx team: a UK and Ghana based event management and decoration company known for precision planning, cultural expertise and flawless execution.',
    path: '/about',
    jsonLd: breadcrumbs([{ name: 'About', path: '/about' }]),
  },
  { title: 'Admin', description: 'Admin', path: '/admin', noindex: true },
  {
    title: 'Event Planning Blog: Wedding, Decor & Corporate Tips',
    description: 'Guides and ideas on planning Ghanaian weddings in the UK, luxury decor, table settings, corporate event trends and heritage tours.',
    path: '/blog',
    jsonLd: breadcrumbs([{ name: 'Blog', path: '/blog' }]),
  },
  {
    title: 'Book a Free Event Consultation',
    description: 'Tell us about your wedding, corporate event or celebration and book a consultation with the ODREG team in Hull, the UK or Ghana.',
    path: '/book',
    jsonLd: breadcrumbs([{ name: 'Book a Consultation', path: '/book' }]),
  },
  {
    title: 'AI Event Consultant',
    description: 'Ask our AI Eventx consultant for event planning and decoration ideas, then book a human consultation with ODREG.',
    path: '/consult',
  },
  {
    title: 'Contact Us',
    description: 'Contact ODREG Decor & Eventx Services: 15 Manvers Street, Kingston upon Hull HU3 1BB. Call +44 7442 852561 (UK) or +233 20 235 0250 (Ghana), or message us on WhatsApp.',
    path: '/contact',
    jsonLd: breadcrumbs([{ name: 'Contact', path: '/contact' }]),
  },
  {
    title: 'Corporate Event & Conference Management, UK and Ghana',
    description: 'Conferences, galas, award nights and product launches managed end to end by ODREG, with stage management, protocol and decor across the UK and Ghana.',
    path: '/corporate',
    image: '/images/international-awards-night2.webp',
    jsonLd: breadcrumbs([{ name: 'Corporate Events', path: '/corporate' }]),
  },
  {
    title: 'Event Decor Photo Gallery',
    description: 'Photos from ODREG weddings, corporate events, traditional ceremonies and decor installations in Ghana and the UK.',
    path: '/gallery',
    jsonLd: breadcrumbs([{ name: 'Gallery', path: '/gallery' }]),
  },
  {
    title: 'ODREG Decor & Eventx Services | Event Management & Decoration in Ghana & the UK',
    description: 'Luxury wedding decoration, corporate event management, conferences and traditional ceremonies in Hull, the UK and Accra, Ghana. Book a free consultation with ODREG.',
    path: '/',
  },
  {
    title: 'Event Portfolio & Case Studies',
    description: 'Browse weddings, galas and cultural celebrations produced by ODREG in Accra, Hull and across the UK and Ghana.',
    path: '/portfolio',
    jsonLd: breadcrumbs([{ name: 'Portfolio', path: '/portfolio' }]),
  },
  {
    title: 'Event Management, Decoration & Protocol Services',
    description: 'Event planning, decoration, coordination, protocol, wedding planning, corporate events and tour management from ODREG in Hull, the UK and Ghana.',
    path: '/services',
    jsonLd: breadcrumbs([{ name: 'Services', path: '/services' }]),
  },
  {
    title: 'Luxury Wedding Planning & Decoration in Hull, UK and Ghana',
    description: 'Full-service wedding planning, decor and coordination for traditional, white and cross-cultural weddings in Hull, the UK and Accra. See our work and book a consultation.',
    path: '/weddings',
    image: '/images/the-blue-and-gold-royal-union.webp',
    jsonLd: breadcrumbs([{ name: 'Weddings', path: '/weddings' }]),
  },
];

const blogPostPageMeta = (id: string): SEOProps => {
  const post = getBlogPostBySlug(id);
  return {
    title: post ? post.title : 'Article Not Found',
    description: post ? post.excerpt : 'This article could not be found.',
    path: `/blog/${id}`,
    image: post?.image,
    type: 'article',
    noindex: !post,
    publishedTime: post?.date,
    jsonLd: post ? [
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt, image: `https://www.odregdeco.com${post.image}`, datePublished: post.date, dateModified: post.date, author: { '@type': 'Person', name: post.author }, publisher: { '@id': 'https://www.odregdeco.com/#organization' }, mainEntityOfPage: `https://www.odregdeco.com/blog/${post.slug}` },
      breadcrumbs([{ name: 'Blog', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }]),
    ] : undefined,
  };
};

const portfolioDetailMeta = (id: string): SEOProps => {
  const project = PORTFOLIO.find((p) => p.id === id);
  return {
    title: project ? `${project.title}, ${project.location}` : 'Project Not Found',
    description: project ? project.description : 'This project could not be found.',
    path: `/portfolio/${id}`,
    image: project?.images[0],
    noindex: !project,
    jsonLd: project ? breadcrumbs([{ name: 'Portfolio', path: '/portfolio' }, { name: project.title, path: `/portfolio/${id}` }]) : undefined,
  };
};

const serviceDetailMeta = (id: string): SEOProps => {
  const service = SERVICES.find((s) => s.id === id);
  return {
    title: service ? service.title : 'Service Not Found',
    description: service ? service.description : 'This service could not be found.',
    path: `/services/${id}`,
    image: service?.image,
    noindex: !service,
    jsonLd: service ? [
      { '@context': 'https://schema.org', '@type': 'Service', name: service.title, description: service.description, provider: { '@id': 'https://www.odregdeco.com/#organization' }, areaServed: ['United Kingdom', 'Ghana'] },
      breadcrumbs([{ name: 'Services', path: '/services' }, { name: service.title, path: `/services/${id}` }]),
    ] : undefined,
  };
};

STATIC_PAGES.push(...LOCATION_PAGES.map((p) => ({
  title: p.title,
  description: p.description,
  path: p.path,
  image: p.image,
  jsonLd: breadcrumbs([{ name: p.heading, path: p.path }]),
})));

export function pageMeta(path: string): SEOProps {
  const page = STATIC_PAGES.find((p) => p.path === path);
  if (page) return page;
  const [, section, id] = path.split('/');
  if (section === 'blog') return blogPostPageMeta(id);
  if (section === 'portfolio') return portfolioDetailMeta(id);
  if (section === 'services') return serviceDetailMeta(id);
  return NOT_FOUND;
}

export const ALL_PATHS: string[] = [
  ...STATIC_PAGES.map((p) => p.path),
  ...SERVICES.map((s) => `/services/${s.id}`),
  ...PORTFOLIO.map((p) => `/portfolio/${p.id}`),
  ...BLOG_POSTS.map((b) => `/blog/${b.slug}`),
];
