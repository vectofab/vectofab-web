# VectoFab — web

Webová prezentace technického studia **VectoFab** (Ing. Marek Petschenka, IČO 08839204):
CAD konstrukce, MKP/FEM analýzy, 3D tisk a laserové gravírování.

Do 11/2026 web vystupoval pod značkou PrintLab — viz [REBRANDING_REPORT.md](REBRANDING_REPORT.md).

## Technologie

| Vrstva | Technologie |
|---|---|
| Frontend | Statické HTML5, CSS3, vanilla JS (bez frameworku a bez npm závislostí) |
| Generátor stránek | `tools/build.mjs` (Node.js ≥ 18, bez závislostí) |
| Hosting | Netlify (`publish = "."`) |
| Formuláře | Poptávka → Netlify Forms (s přílohami) · Kontakt → Web3Forms |
| CMS | Decap CMS + Netlify Identity (`/admin/`) |

## Struktura

```
index.html, o-mne.html, sluzby.html, mkp-analyza.html, fotogalerie.html,
cenik.html, poptavka.html, kontakt.html, gdpr.html, 404.html
                         ← GENEROVANÉ soubory, neupravujte ručně
css/style.css            design system (tokeny, komponenty, responzivita)
js/main.js               menu, formuláře + validace, přílohy, záložky, mapa
js/cms-loader.js         načítání obsahu z data/*.json (CMS)
data/                    obsah editovaný přes CMS (hero, o studiu, ceník, galerie, recenze)
img/brand/               logo, ikony, OG obrázek
tools/site.config.mjs    SITE_URL (doména), kontaktní údaje, verze assetů
tools/partials.mjs       <head>, hlavička, patička, SEO, CSP, schema.org
tools/pages/*.mjs        obsah jednotlivých stránek
tools/build.mjs          generátor HTML + sitemap.xml + robots.txt + manifest galerie
```

## Úprava obsahu

- **Texty v CMS** (hero, O mně, ceník, galerie, recenze): `/admin/` — změny se projeví bez buildu.
- **Struktura a texty stránek**: upravte `tools/pages/*.mjs` a spusťte:

```powershell
node tools/build.mjs
```

- **Změna CSS/JS**: zvyšte `ASSET_VERSION` v `tools/site.config.mjs` a spusťte build (cache busting).

## Lokální náhled

```powershell
py -m http.server 5510
```

## Přechod na vlastní doménu

1. Netlify → Domain management → přidat doménu a nastavit ji jako **Primary domain** (Netlify pak přesměruje `*.netlify.app`).
2. V `tools/site.config.mjs` změnit `SITE_URL` (nebo jednorázově `$env:SITE_URL='https://www.vectofab.cz'; node tools/build.mjs`).
3. Spustit build → aktualizují se canonical URL, Open Graph, schema.org, `sitemap.xml`, `robots.txt`.
4. Google Search Console: přidat novou doménu, odeslat sitemapu, u staré použít „Změna adresy“.

Podrobnosti v [REBRANDING_REPORT.md](REBRANDING_REPORT.md).
