// Generates public/sitemap.xml from constants.tsx (run automatically before build).
import fs from 'fs';
const SITE = 'https://www.odregdeco.com';
const src = fs.readFileSync('constants.tsx', 'utf8');
const section = (name) => {
  const m = src.match(new RegExp(`export const ${name}[^=]*=\\s*\\[([\\s\\S]*?)\\n\\];`));
  return m ? m[1] : '';
};
const ids = (name, key) => [...section(name).matchAll(new RegExp(`\\n    ${key}:\\s*"([^"]+)"`, 'g'))].map((m) => m[1]);
const blog = [...section('BLOG_POSTS').matchAll(/slug:\s*"([^"]+)"[\s\S]*?date:\s*"([^"]+)"/g)].map((m) => ({ id: m[1], date: m[2] }));
const today = new Date().toISOString().slice(0, 10);

const pages = [
  ['/', 'weekly', 1.0], ['/services', 'monthly', 0.9], ['/weddings', 'monthly', 0.9], ['/corporate', 'monthly', 0.9],
  ['/book', 'monthly', 0.9], ['/about', 'monthly', 0.8], ['/portfolio', 'weekly', 0.8], ['/contact', 'monthly', 0.8],
  ['/gallery', 'weekly', 0.7], ['/blog', 'weekly', 0.7],
  ['/wedding-decorator-hull', 'monthly', 0.8], ['/ghanaian-wedding-planner-uk', 'monthly', 0.8], ['/event-decorator-accra', 'monthly', 0.8],
  ...ids('SERVICES', 'id').map((i) => [`/services/${i}`, 'monthly', 0.7]),
  ...ids('PORTFOLIO', 'id').map((i) => [`/portfolio/${i}`, 'monthly', 0.6]),
  ...blog.map((b) => [`/blog/${b.id}`, 'monthly', 0.6, b.date]),
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  pages.map(([p, f, pr, d]) => `  <url>\n    <loc>${SITE}${p}</loc>\n    <lastmod>${d || today}</lastmod>\n    <changefreq>${f}</changefreq>\n    <priority>${pr.toFixed(1)}</priority>\n  </url>`).join('\n') + '\n</urlset>\n';
fs.writeFileSync('public/sitemap.xml', xml);
console.log(`sitemap: ${pages.length} URLs`);
