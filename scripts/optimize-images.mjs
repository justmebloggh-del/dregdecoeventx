// One-off: converts public/images/* to slugged, resized WebP and rewrites source references.
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const DIR = 'public/images';
const MAX_W = 1800;
const slug = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/\s+/g, '-').replace(/-+\./g, '.').replace(/[^a-z0-9.\-]/g, '').replace(/-+/g, '-');
const used = new Set();
const map = {};

for (const f of fs.readdirSync(DIR).sort()) {
  const ext = path.extname(f).toLowerCase();
  if (!['.jpg', '.jpeg', '.png'].includes(ext)) continue;
  let base = slug(path.basename(f, path.extname(f)).trim()).replace(/-$/, '');
  let name = base, i = 2;
  while (used.has(name)) name = `${base}-${i++}`;
  used.add(name);
  const out = `${name}.webp`;
  const info = await sharp(path.join(DIR, f)).rotate().resize({ width: MAX_W, withoutEnlargement: true })
    .webp({ quality: 78 }).toFile(path.join(DIR, out));
  map[`/images/${f}`] = `/images/${out}`;
  console.log(f, '->', out, (info.size / 1024).toFixed(0) + 'KB');
}
fs.writeFileSync('scripts/image-map.json', JSON.stringify(map, null, 2));
