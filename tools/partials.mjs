// Sdílené části stránek: <head>, hlavička, patička, ikony, SEO.
import { createHash } from 'node:crypto';
import { SITE_URL, BRAND, ASSET_VERSION } from './site.config.mjs';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const abs = (p) => SITE_URL + (p.startsWith('/') ? p : '/' + p);

// ---------- Ikony (stroke, 24×24) ----------
const P = {
  cad: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  fem: '<path d="M3 20L12 4l9 16z"/><path d="M7.5 12h9M12 20l-4.5-8M12 20l4.5-8"/>',
  print: '<path d="M12 2L2 7l10 5 10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
  laser: '<path d="M12 2v9"/><path d="M8 2h8"/><circle cx="12" cy="16" r="3"/><path d="M4 21h16"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/>',
  pin: '<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',
  alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  layers: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  ruler: '<path d="M21.3 8.7l-6-6a1 1 0 0 0-1.4 0L2.7 13.9a1 1 0 0 0 0 1.4l6 6a1 1 0 0 0 1.4 0L21.3 10a1 1 0 0 0 0-1.4z"/><path d="M7.5 10.5l2 2M10.5 7.5l2 2M13.5 4.5l2 2M4.5 13.5l2 2"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  close: '<path d="M18 6L6 18M6 6l12 12"/>',
  bolt: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  coin: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  drop: '<path d="M12 2.7l5.7 5.6a8 8 0 1 1-11.3 0z"/>',
  file: '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M13 2v7h7"/>',
};
export const icon = (name, cls = '') =>
  `<svg${cls ? ` class="${cls}"` : ''} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name]}</svg>`;
export const ico = (name) => `<span class="ico">${icon(name)}</span>`;
export const arrow = () => icon('arrow', 'arrow');

export const SYMBOL = `<img class="brand-logo" src="/img/brand/vectofab-symbol.webp" alt="" width="312" height="239">`;
export const WORDMARK = `<img class="brand-wordmark" src="/img/brand/vectofab-wordmark.webp" alt="VectoFab" width="457" height="45">`;
export const LOGO_WHITE = (cls) => `<img class="${cls}" src="/img/brand/vectofab-symbol.webp" alt="" width="312" height="239">`;

// ---------- Navigace ----------
export const SERVICES = [
  { key: 'tisk', href: 'sluzby.html#print', name: '3D tisk (FDM, FFF)', short: 'Prototypy, funkční díly, designové objekty', icon: 'print' },
  { key: 'cad', href: 'sluzby.html#cad', name: 'CAD konstrukce', short: '3D modely, technické výkresy', icon: 'cad' },
  { key: 'laser', href: 'sluzby.html#laser', name: 'Laserové gravírování', short: 'Dřevo, kov, plast, kůže', icon: 'laser' },
  { key: 'mkp', href: 'mkp-analyza.html', name: 'MKP / FEM analýzy', short: 'Napětí, deformace, tuhost', icon: 'fem' },
];
const NAV = [
  { key: 'home', href: '', name: 'Úvod' },
  { key: 'omne', href: 'o-mne.html', name: 'O mně' },
  { key: 'sluzby', href: 'sluzby.html', name: 'Služby', sub: true },
  { key: 'galerie', href: 'fotogalerie.html', name: 'Fotogalerie' },
  { key: 'cenik', href: 'cenik.html', name: 'Ceník' },
  { key: 'poptavka', href: 'poptavka.html', name: 'Poptávka' },
];

export function header(active) {
  const isSvc = active === 'sluzby' || SERVICES.some((s) => s.key === active);
  const items = NAV.map((n) => {
    const cur = n.key === active ? ' aria-current="page"' : '';
    if (!n.sub) return `<li><a class="nav-link" href="/${n.href}"${cur}>${n.name}</a></li>`;
    const sub = SERVICES.map((s) => `<li><a href="/${s.href}"${s.key === active ? ' aria-current="page"' : ''}>${ico(s.icon)}<span><strong>${s.name}</strong><small>${s.short}</small></span></a></li>`).join('');
    return `<li class="nav-item"><a class="nav-link${isSvc ? ' is-active' : ''}" href="/${n.href}"${cur}>${n.name}${icon('chevron', 'nav-caret')}</a><ul class="nav-sub">${sub}</ul></li>`;
  }).join('\n          ');
  return `<a class="skip-link" href="#obsah">Přeskočit na obsah</a>
<header class="site-header">
  <div class="container header-inner">
    <a href="/" class="brand" aria-label="VectoFab – úvodní stránka">
      ${SYMBOL}
      <span class="brand-text">${WORDMARK}<span class="brand-sub" data-cms="site-subtitle">ING. MAREK PETSCHENKA | ENGINEERING &amp; PROTOTYPING</span></span>
    </a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="hlavni-navigace" aria-label="Otevřít menu"><span></span></button>
    <nav class="nav" id="hlavni-navigace" aria-label="Hlavní navigace">
      <ul class="nav-list">
          ${items}
      </ul>
      <a href="/kontakt.html" class="btn btn-primary btn-sm nav-cta"${active === 'kontakt' ? ' aria-current="page"' : ''}>Kontakt</a>
    </nav>
  </div>
</header>`;
}

export function footer() {
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="/" class="footer-logo" aria-label="VectoFab – úvodní stránka"><img src="/img/brand/vectofab-logo.webp" alt="VectoFab" width="457" height="291" loading="lazy" decoding="async"></a>
        <p>3D tisk, CAD konstrukce, laserové gravírování a MKP analýzy na míru.<br>Kvalita, přesnost a individuální přístup ke každé zakázce.</p>
      </div>
      <div class="footer-col">
        <h2>Navigace</h2>
        <ul>
          ${NAV.map((n) => `<li><a href="/${n.href}">${n.name}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div class="footer-col">
        <h2>Služby</h2>
        <ul>
          ${SERVICES.map((s) => `<li><a href="/${s.href}">${s.name}</a></li>`).join('\n          ')}
        </ul>
      </div>
      <div class="footer-col">
        <h2>Kontakt</h2>
        <ul class="footer-contact">
          <li><small>Telefon</small><a href="tel:${BRAND.phoneHref}">${BRAND.phone}</a></li>
          <li><small>E-mail</small><a href="/kontakt.html" data-email-link><span data-email-text>napište mi</span></a></li>
          <li><small>Adresa</small>${BRAND.street}, ${BRAND.postal} ${BRAND.city}</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© ${year} VectoFab — ${BRAND.owner} · IČO: ${BRAND.ico} · <a href="/gdpr.html">Zpracování osobních údajů</a></p>
    </div>
  </div>
</footer>`;
}

// ---------- Inline skript pro třídu .js (hash v CSP) ----------
const INLINE_JS = "document.documentElement.classList.replace('no-js','js')";
const INLINE_HASH = createHash('sha256').update(INLINE_JS).digest('base64');

function csp() {
  return [
    "default-src 'self'",
    `script-src 'self' 'sha256-${INLINE_HASH}' https://identity.netlify.com`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https:",
    "font-src 'self'",
    "connect-src 'self' https://api.web3forms.com",
    "frame-src 'self' https://www.google.com https://maps.google.com",
    "form-action 'self' https://api.web3forms.com",
    "base-uri 'self'",
    "object-src 'none'",
  ].join('; ');
}

// ---------- <head> ----------
export function head(page) {
  const url = abs(page.path);
  const title = page.title;
  const og = abs(page.ogImage || '/img/brand/og-image.jpg');
  const ld = (page.schema || []).filter(Boolean);
  if (page.breadcrumbs) {
    ld.push({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [['Úvod', '/'], ...page.breadcrumbs].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(p) })),
    });
  }
  return `<!DOCTYPE html>
<html lang="cs" class="no-js">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <script>${INLINE_JS}</script>
  <meta http-equiv="Content-Security-Policy" content="${csp()}">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(page.description)}">
  ${page.noindex ? '<meta name="robots" content="noindex, follow">' : '<meta name="robots" content="index, follow, max-image-preview:large">'}
  ${page.noindex ? '' : `<link rel="canonical" href="${url}">`}
  <meta name="author" content="VectoFab – ${BRAND.owner}">
  <meta name="theme-color" content="#0d0f12">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="VectoFab">
  <meta property="og:locale" content="cs_CZ">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(page.ogTitle || title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:image" content="${og}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Logo VectoFab">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.ico" sizes="48x48">
  <link rel="icon" href="/favicon.png" type="image/png">
  <link rel="apple-touch-icon" href="/img/brand/apple-touch-icon.png">
  <link rel="manifest" href="/manifest.json">
  <link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/space-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/css/style.css?v=${ASSET_VERSION}">
  ${page.preload || ''}
${ld.map((o) => `  <script type="application/ld+json">${JSON.stringify(o)}</script>`).join('\n')}
</head>`;
}

export function pageHero({ crumbs, eyebrow, title, lead, code, actions = '' }) {
  const bc = crumbs
    ? `<nav class="breadcrumb" aria-label="Drobečková navigace"><a href="/">Úvod</a>${crumbs.map(([n, h], i) => `<span class="sep" aria-hidden="true">/</span>${i === crumbs.length - 1 ? `<span aria-current="page">${n}</span>` : `<a href="${h}">${n}</a>`}`).join('')}</nav>`
    : '';
  return `<section class="page-hero">
  <div class="container page-hero-inner">
    <div class="page-hero-text">
      ${bc}
      ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
      <h1>${title}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
      ${actions ? `<div class="btn-row">${actions}</div>` : ''}
    </div>
    <div class="page-header-logo" aria-hidden="true"><div class="ph-ring"></div><div class="ph-ring ph-ring-2"></div><div class="ph-ring ph-ring-3"></div>${LOGO_WHITE('ph-logo-img')}</div>
  </div>
</section>`;
}

export function ctaBand({ title, text, primary = ['poptavka.html', 'Odeslat poptávku'], secondary = ['kontakt.html', 'Kontaktovat mě'] }) {
  return `<section class="section section--tight">
  <div class="container">
    <div class="cta-band reveal">
      <div>
        <h2>${title}</h2>
        <p>${text}</p>
      </div>
      <div class="btn-row">
        <a href="${primary[0]}" class="btn btn-primary btn-lg">${primary[1]} ${arrow()}</a>
        ${secondary ? `<a href="${secondary[0]}" class="btn btn-ghost btn-lg">${secondary[1]}</a>` : ''}
      </div>
    </div>
  </div>
</section>`;
}

export function layout(page) {
  return `${head(page)}
<body>
<div class="scroll-progress" aria-hidden="true"></div>
${header(page.nav)}
<main id="obsah">
${page.body}
</main>
${footer()}
<script src="/js/main.js?v=${ASSET_VERSION}" defer></script>
<script src="/js/cms-loader.js?v=${ASSET_VERSION}" defer></script>
</body>
</html>
`;
}

// ---------- Schema.org ----------
export const ORG_ID = () => abs('/#organizace');
export function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': ORG_ID(),
    name: 'VectoFab',
    slogan: BRAND.tagline,
    description: 'Technické studio pro CAD konstrukci, MKP/FEM analýzy, 3D tisk FDM a laserové gravírování.',
    url: abs('/'),
    logo: abs('/img/brand/icon-512.png'),
    image: abs('/img/brand/og-image.jpg'),
    telephone: BRAND.phoneHref,
    email: BRAND.email,
    founder: { '@type': 'Person', name: BRAND.owner },
    address: { '@type': 'PostalAddress', streetAddress: BRAND.street, addressLocality: BRAND.city, postalCode: BRAND.postal, addressRegion: BRAND.region, addressCountry: 'CZ' },
    geo: { '@type': 'GeoCoordinates', latitude: BRAND.geo.lat, longitude: BRAND.geo.lng },
    areaServed: { '@type': 'Country', name: 'Česká republika' },
    priceRange: 'Kč',
    currenciesAccepted: 'CZK',
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '17:00' },
    knowsAbout: ['CAD konstrukce', '3D modelování', 'Metoda konečných prvků', 'Analýza napětí', 'Analýza deformací', '3D tisk FDM', 'Laserové gravírování', 'Prototypová výroba'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog', name: 'Služby VectoFab',
      itemListElement: SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: abs('/' + s.href) } })),
    },
  };
}
export function websiteSchema() {
  return { '@context': 'https://schema.org', '@type': 'WebSite', '@id': abs('/#web'), url: abs('/'), name: 'VectoFab', inLanguage: 'cs-CZ', publisher: { '@id': ORG_ID() } };
}
export function serviceSchema({ name, path, description, serviceType }) {
  return {
    '@context': 'https://schema.org', '@type': 'Service', name, serviceType: serviceType || name, description, url: abs(path),
    provider: { '@id': ORG_ID(), '@type': 'ProfessionalService', name: 'VectoFab' },
    areaServed: { '@type': 'Country', name: 'Česká republika' },
  };
}
