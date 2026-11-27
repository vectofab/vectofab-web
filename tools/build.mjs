// =========================================================
//  VectoFab — generátor statických stránek (bez závislostí)
//  Použití:   node tools/build.mjs
//  Výstup:    *.html v kořeni, sitemap.xml, robots.txt,
//             data/gallery-manifest.json
//  Stránky:   tools/pages/*.mjs  ·  sdílené části: tools/partials.mjs
// =========================================================
import { readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { layout, abs } from './partials.mjs';
import { SITE_URL } from './site.config.mjs';
import { writeGalleryManifest } from './gallery-manifest.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const pagesDir = join(ROOT, 'tools', 'pages');

writeGalleryManifest(ROOT); // před stránkami – fotogalerie.html z něj čte
const pages = [];
for (const f of readdirSync(pagesDir).filter((f) => f.endsWith('.mjs') && !f.startsWith('_')).sort()) {
  const mod = await import(pathToFileURL(join(pagesDir, f)).href);
  const out = typeof mod.default === 'function' ? await mod.default(ROOT) : mod.default;
  (Array.isArray(out) ? out : [out]).forEach((p) => pages.push(p));
}

for (const p of pages) {
  writeFileSync(join(ROOT, p.file), layout(p), 'utf8');
  console.log('  ✓', p.file);
}

// sitemap.xml
const today = new Date().toISOString().slice(0, 10);
const urls = pages.filter((p) => !p.noindex).sort((a, b) => (b.priority || 0.5) - (a.priority || 0.5));
writeFileSync(join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${today}</lastmod><changefreq>${p.changefreq || 'monthly'}</changefreq><priority>${(p.priority || 0.5).toFixed(1)}</priority></url>`).join('\n')}
</urlset>
`, 'utf8');

// robots.txt
writeFileSync(join(ROOT, 'robots.txt'), `User-agent: *
Disallow: /admin/
Disallow: /tools/

Sitemap: ${SITE_URL}/sitemap.xml
`, 'utf8');

console.log(`Hotovo: ${pages.length} stránek · SITE_URL = ${SITE_URL}`);
