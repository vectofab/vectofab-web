// Vygeneruje data/gallery-manifest.json ze všech souborů v data/gallery/.
// Spouští se i při každém deployi na Netlify (viz netlify.toml → [build].command),
// takže položky galerie přidané přes administraci (Decap CMS) se zobrazí automaticky.
// Pořadí: nejnovější (dle pole "date") první, ostatní podle názvu souboru.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export function writeGalleryManifest(root) {
  const dir = join(root, 'data', 'gallery');
  const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
  const meta = files.map((f) => {
    let date = '';
    try { date = JSON.parse(readFileSync(join(dir, f), 'utf8')).date || ''; } catch { /* poškozený soubor přeskočíme v loaderu */ }
    return { f, date };
  });
  meta.sort((a, b) => (b.date || '').localeCompare(a.date || '') || a.f.localeCompare(b.f));
  writeFileSync(join(root, 'data', 'gallery-manifest.json'), JSON.stringify({ files: meta.map((m) => m.f) }, null, 2) + '\n', 'utf8');
  console.log(`  ✓ data/gallery-manifest.json (${files.length} položek)`);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  writeGalleryManifest(join(dirname(fileURLToPath(import.meta.url)), '..'));
}
