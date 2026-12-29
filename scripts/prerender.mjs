// Runs after `vite build`: writes one HTML file per page with its own title, description,
// canonical URL and share tags, plus 404.html so unknown addresses return a real 404.
import fs from 'node:fs';
import path from 'node:path';
import { createServer } from 'vite';

const vite = await createServer({ configFile: false, logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] }, server: { middlewareMode: true, hmr: false } });
const { ALL_PATHS, NOT_FOUND, pageMeta } = await vite.ssrLoadModule('/seoRoutes.ts');
const { SITE_URL, DEFAULT_IMAGE, absolute, formatTitle } = await vite.ssrLoadModule('/seo.ts');
await vite.close();

const template = fs.readFileSync('dist/index.html', 'utf8');
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Fails the build if a tag is missing from index.html, so pages can't silently keep home page values.
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`);
  return html.replace(pattern, (_, before, after) => `${before}${value}${after}`);
};

const render = ({ title, description, path: route, image, type = 'website', noindex, jsonLd }) => {
  const fullTitle = escape(formatTitle(title, route));
  const desc = escape(description);
  const url = `${SITE_URL}${route}`;
  const img = escape(absolute(image || DEFAULT_IMAGE));
  let html = swap(template, /(<title>)[^<]*(<\/title>)/, fullTitle);
  const meta = (key, value) => { html = swap(html, new RegExp(`(<meta (?:name|property)="${key}" content=")[^"]*(")`), value); };
  meta('description', desc);
  meta('robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
  meta('og:type', type);
  meta('og:url', url);
  meta('og:title', fullTitle);
  meta('og:description', desc);
  meta('og:image', img);
  meta('twitter:url', url);
  meta('twitter:title', fullTitle);
  meta('twitter:description', desc);
  meta('twitter:image', img);
  html = swap(html, /(<link rel="canonical" href=")[^"]*(")/, url);
  if (jsonLd) {
    const json = JSON.stringify(jsonLd).replace(/</g, '\\u003c');
    html = html.replace('</head>', () => `<script type="application/ld+json" id="page-jsonld">${json}</script>\n</head>`);
  }
  return html;
};

for (const route of ALL_PATHS) {
  const file = path.join('dist', route, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(pageMeta(route)));
}
fs.writeFileSync('dist/404.html', render(NOT_FOUND));
console.log(`prerender: ${ALL_PATHS.length} pages + 404.html`);
