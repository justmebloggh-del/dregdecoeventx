import { useEffect } from 'react';

export const SITE_URL = 'https://www.odregdeco.com';
export const SITE_NAME = 'ODREG Decor & Eventx Services';
export const DEFAULT_IMAGE = `${SITE_URL}/images/og-image.jpg`;

export interface SEOProps {
  title: string;
  description: string;
  /** Path beginning with "/", e.g. "/weddings". Used for canonical and og:url. */
  path: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  /** One or more schema.org JSON-LD objects specific to the page. */
  jsonLd?: object | object[];
  publishedTime?: string;
}

export const formatTitle = (title: string, path: string) => (path === '/' ? title : `${title} | ${SITE_NAME}`);

export const absolute = (url: string) => (url.startsWith('http') ? url : `${SITE_URL}${url.startsWith('/') ? '' : '/'}${url}`);

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE_URL}${it.path === '/' ? '/' : it.path}`,
  })),
});

/** Sets per-page title, description, canonical, Open Graph, Twitter and JSON-LD. */
export function useSEO({ title, description, path, image, type = 'website', noindex, jsonLd, publishedTime }: SEOProps) {
  const ld = jsonLd ? JSON.stringify(jsonLd) : '';
  useEffect(() => {
    const fullTitle = formatTitle(title, path);
    const url = `${SITE_URL}${path === '/' ? '/' : path}`;
    const img = absolute(image || DEFAULT_IMAGE);

    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:image', img);
    setMeta('name', 'twitter:url', url);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', img);
    if (publishedTime) setMeta('property', 'article:published_time', publishedTime);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const old = document.getElementById('page-jsonld');
    if (old) old.remove();
    if (ld) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.id = 'page-jsonld';
      s.text = ld;
      document.head.appendChild(s);
    }
    return () => { document.getElementById('page-jsonld')?.remove(); };
  }, [title, description, path, image, type, noindex, ld, publishedTime]);
}
