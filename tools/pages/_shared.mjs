// Sdílené obsahové bloky mezi stránkami
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const SIZES = JSON.parse(readFileSync(join(ROOT, 'tools', 'image-sizes.json'), 'utf8'));

/** <img> s rozměry (prevence CLS) a lazy loadingem */
export function img(src, alt, { lazy = true, cls = '', sizes = '' } = {}) {
  const s = SIZES[src];
  const wh = s ? ` width="${s[0]}" height="${s[1]}"` : '';
  return `<img src="${src}" alt="${alt}"${wh}${lazy ? ' loading="lazy" decoding="async"' : ''}${cls ? ` class="${cls}"` : ''}${sizes ? ` sizes="${sizes}"` : ''}>`;
}

export function readJSON(rel) {
  return JSON.parse(readFileSync(join(ROOT, rel), 'utf8'));
}

/** Ilustrativní MKP vizualizace (L-konzola, napětí dle von Misese) */
export const FEM_SVG = `<figure class="fem-figure">
  <figcaption><span>Statická analýza · napětí dle von Misese</span><span>Ilustrativní vizualizace</span></figcaption>
  <svg class="fem-svg" viewBox="0 0 520 400" role="img" aria-labelledby="fem-title fem-desc">
    <title id="fem-title">Ilustrace MKP analýzy konzoly</title>
    <desc id="fem-desc">Konzola tvaru L vetknutá na levé straně a zatížená silou na pravém konci. Barevná mapa ukazuje koncentraci napětí ve vnitřním rohu, čárkovaně je vyznačen deformovaný tvar.</desc>
    <defs>
      <radialGradient id="vm" cx="196" cy="246" r="300" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#ef4444"/><stop offset=".12" stop-color="#f97316"/><stop offset=".25" stop-color="#facc15"/>
        <stop offset=".42" stop-color="#4ade80"/><stop offset=".62" stop-color="#22d3ee"/><stop offset="1" stop-color="#2563eb"/>
      </radialGradient>
      <linearGradient id="vmbar" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ef4444"/><stop offset=".2" stop-color="#f97316"/><stop offset=".4" stop-color="#facc15"/>
        <stop offset=".6" stop-color="#4ade80"/><stop offset=".8" stop-color="#22d3ee"/><stop offset="1" stop-color="#2563eb"/>
      </linearGradient>
      <pattern id="mesh" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M0 0H18V18H0ZM0 18L18 0" fill="none" stroke="#111844" stroke-opacity=".55" stroke-width=".7"/>
      </pattern>
      <clipPath id="part"><path d="M70 70H190V236Q190 250 204 250H450V330H70ZM104 140a26 26 0 1 0 52 0a26 26 0 1 0-52 0Z" clip-rule="evenodd"/></clipPath>
    </defs>
    <g stroke="#ffffff" stroke-opacity=".07" stroke-width="1">
      <path d="M0 40H520M0 120H520M0 200H520M0 280H520M0 360H520M40 0V400M120 0V400M200 0V400M280 0V400M360 0V400M440 0V400" opacity=".6"/>
    </g>
    <g class="fade" clip-path="url(#part)">
      <rect x="60" y="60" width="400" height="280" fill="url(#vm)" opacity=".92"/>
      <rect x="60" y="60" width="400" height="280" fill="url(#mesh)"/>
    </g>
    <path class="draw" d="M70 70H190V236Q190 250 204 250H450V330H70ZM104 140a26 26 0 1 0 52 0a26 26 0 1 0-52 0Z" fill="none" stroke="#ffffff" stroke-width="1.6"/>
    <g stroke="#c0cce8" stroke-width="1.2">
      <path d="M62 58V342"/>
      <path d="M62 70l-12 12M62 100l-12 12M62 130l-12 12M62 160l-12 12M62 190l-12 12M62 220l-12 12M62 250l-12 12M62 280l-12 12M62 310l-12 12"/>
    </g>
    <path class="fade-2" d="M70 70H190V236Q191 252 207 253L452 270L450 350L70 330" fill="none" stroke="#f97316" stroke-width="1.4" stroke-dasharray="6 5"/>
    <g class="fade-2" stroke="#ffffff" stroke-width="1.6" fill="#ffffff">
      <path d="M392 186V240M420 186V240M446 186V240"/>
      <path d="M387 234l5 12 5-12zM415 234l5 12 5-12zM441 234l5 12 5-12z" stroke="none"/>
      <text x="410" y="176" font-family="ui-monospace,Consolas,monospace" font-size="13" stroke="none">F</text>
    </g>
    <g class="fade-2">
      <circle class="pulse" cx="199" cy="245" r="9" fill="none" stroke="#fff" stroke-width="1.5"/>
      <path d="M206 238L250 196H330" fill="none" stroke="#ffffff" stroke-width="1"/>
      <rect x="250" y="178" width="96" height="22" rx="3" fill="#111844" stroke="#3a4785"/>
      <text x="260" y="193" font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#ffffff">max σ<tspan font-size="8" dy="3">vM</tspan></text>
    </g>
    <g font-family="ui-monospace,Consolas,monospace" font-size="11" fill="#9aa6c8">
      <path d="M70 352V376M450 352V376M70 368H450" stroke="#9aa6c8" stroke-width="1"/>
      <path d="M70 368l8-3v6zM450 368l-8-3v6z" fill="#9aa6c8"/>
      <rect x="236" y="360" width="48" height="16" fill="#111844"/>
      <text x="260" y="372" text-anchor="middle">L</text>
      <rect x="478" y="70" width="12" height="260" fill="url(#vmbar)" rx="2"/>
      <text x="472" y="58">σ vM</text>
      <text x="494" y="78" font-size="10">max</text>
      <text x="494" y="332" font-size="10">min</text>
    </g>
  </svg>
</figure>`;

export const PRINTERS_PANEL = `<div class="spec-panel" data-tabs>
  <div class="spec-tabs" role="tablist" aria-label="Výrobní zařízení">
    <button class="spec-tab" type="button" role="tab" id="tab-u1" aria-selected="true" aria-controls="panel-u1">Snapmaker U1 <span class="spec-new">Nové</span></button>
    <button class="spec-tab" type="button" role="tab" id="tab-snapmaker" aria-selected="false" aria-controls="panel-snapmaker" tabindex="-1">Snapmaker A350T</button>
    <button class="spec-tab" type="button" role="tab" id="tab-flashforge" aria-selected="false" aria-controls="panel-flashforge" tabindex="-1">Flashforge AD5X</button>
  </div>
  <div class="spec-body" role="tabpanel" id="panel-u1" aria-labelledby="tab-u1">
    <div class="spec-img-wrap"><img class="spec-img spec-img--contain" src="img/snapmaker-u1.jpg" alt="3D tiskárna Snapmaker U1 se čtyřmi výměnnými tiskovými hlavami" width="1200" height="675" loading="lazy" decoding="async"><span class="spec-img-badge">Nové</span></div>
    <dl class="spec-list">
      <div><dt>Tiskový prostor</dt><dd>270 × 270 × 270 mm</dd></div>
      <div><dt>Tiskové hlavy</dt><dd>4 samostatné, automatická výměna</dd></div>
      <div><dt>Rychlost / zrychlení</dt><dd>až 500 mm/s · 20 000 mm/s²</dd></div>
      <div><dt>Teplota trysky / podložky</dt><dd>max. 300 / 100 °C</dd></div>
      <div><dt>Vícebarevný tisk</dt><dd>až 4 barvy či materiály v jednom dílu</dd></div>
      <div><dt>Materiály</dt><dd>PLA, PETG, TPU, PVA, PCTG</dd></div>
    </dl>
  </div>
  <div class="spec-body" role="tabpanel" id="panel-snapmaker" aria-labelledby="tab-snapmaker" hidden>
    <img class="spec-img" src="img/snapmaker.jpg" alt="Modulární stroj Snapmaker 2.0 A350T pro 3D tisk a laserové gravírování" width="800" height="450" loading="lazy" decoding="async">
    <dl class="spec-list">
      <div><dt>Tiskový prostor</dt><dd>320 × 330 × 350 mm</dd></div>
      <div><dt>Výška vrstvy</dt><dd>0,05–0,5 mm</dd></div>
      <div><dt>Teplota trysky / podložky</dt><dd>max. 300 / 100 °C</dd></div>
      <div><dt>Vícebarevný tisk</dt><dd>2 barvy (dual extruder)</dd></div>
      <div><dt>Laserové moduly</dt><dd>1,6 W 450 nm · 2 W 1064 nm</dd></div>
    </dl>
  </div>
  <div class="spec-body" role="tabpanel" id="panel-flashforge" aria-labelledby="tab-flashforge" hidden>
    <img class="spec-img" src="img/flashforge.jpg" alt="3D tiskárna Flashforge AD5X" width="800" height="450" loading="lazy" decoding="async">
    <dl class="spec-list">
      <div><dt>Tiskový prostor</dt><dd>220 × 220 × 220 mm</dd></div>
      <div><dt>Výška vrstvy</dt><dd>0,05–0,35 mm</dd></div>
      <div><dt>Teplota trysky / podložky</dt><dd>max. 320 / 110 °C</dd></div>
      <div><dt>Vícebarevný tisk</dt><dd>až 4 barvy (systém IFS)</dd></div>
      <div><dt>Kinematika</dt><dd>CoreXY, až 600 mm/s</dd></div>
    </dl>
  </div>
</div>`;
