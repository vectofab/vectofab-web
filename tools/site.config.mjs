// =========================================================
//  VectoFab — centrální konfigurace webu
//  Přechod na vlastní doménu: změňte SITE_URL a spusťte
//    node tools/build.mjs
//  (nebo jednorázově: SITE_URL=https://www.vectofab.cz node tools/build.mjs)
// =========================================================
export const SITE_URL = (process.env.SITE_URL || 'https://print-lab.netlify.app').replace(/\/$/, '');

export const BRAND = {
  name: 'VectoFab',
  tagline: 'Konstrukce, simulace a digitální výroba',
  owner: 'Ing. Marek Petschenka',
  ico: '08839204',
  phone: '+420 603 319 742',
  phoneHref: '+420603319742',
  // e-mail se do HTML nevypisuje (ochrana před spamboty) — skládá ho js/main.js
  email: 'info@vectofab.cz',
  street: 'Věžnice 25',
  postal: '588 27',
  city: 'Jamné u Jihlavy',
  region: 'Kraj Vysočina',
  geo: { lat: 49.4497, lng: 15.6203 },
};

// Verze assetů (cache busting) — zvýšit při změně CSS/JS
export const ASSET_VERSION = '13';
