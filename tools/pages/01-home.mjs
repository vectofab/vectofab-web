import { ico, icon, arrow, SERVICES, LOGO_WHITE, orgSchema, websiteSchema } from '../partials.mjs';
import { PRINTERS_PANEL } from './_shared.mjs';

// Pořadí a texty služeb: 3D tisk, CAD, laser (původní texty) + MKP (nová služba)
const CARDS = {
  tisk: { text: 'Tisk prototypů, funkčních dílů, designových objektů i technických komponent.<br>Široká škála materiálů: ABS, ASA, PA (Nylon), PETG, PETG-CF, PLA, PLA-CF, TPU.<br>Přesnost tisku ± 0,2 mm.', tags: ['PLA / PLA-CF', 'PETG / PETG-CF', 'ABS / ASA', 'PA (Nylon)', 'TPU'] },
  cad: { text: 'Technické výkresy, 3D modely a konstrukční řešení. Práce ve Fusion 360 a ZW CAD. Podpora formátů STL, STEP, DWG, DXF. Návrh na přání ověřím MKP analýzou.', tags: ['Fusion 360', 'ZW CAD', 'STEP/STL'] },
  laser: { text: 'Detailní gravírování na dřevo, kov, plast a kůži. Dekorativní prvky, personalizované dárky, firemní branding a označování výrobků. Plocha až 340 × 340 mm.', tags: ['Dřevo', 'Kov', 'Plast', 'Kůže'] },
  mkp: { text: 'Pevnostní analýza metodou konečných prvků. Výpočet napětí, deformací a tuhosti dílu – kritická místa odhalíte dřív, než díl vyrobíte.', tags: ['Von Mises', 'Deformace', 'Tuhost'], badge: 'Nová služba' },
};

const HERO_CARDS = [
  // 4 karty = 4 služby, pravidelně po obvodu kruhu (45°, 135°, 225°, 315°)
  ['card-top-left', 'print', '3D tisk', 'až 600 mm/s'],
  ['card-top-right', 'cad', 'CAD konstrukce', 'Fusion 360 · ZW CAD'],
  ['card-bottom-right', 'laser', 'Gravírování', '340 × 340 mm'],
  ['card-bottom-left', 'fem', 'MKP simulace', 'Napětí · deformace'],
];

export default function () {
  const body = `
<div class="rebrand-bar" role="note" aria-label="Oznámení o rebrandingu">
  <div class="container rebrand-inner">
    <span class="rebrand-tag"><span class="rebrand-dot" aria-hidden="true"></span>Rebranding</span>
    <p><strong>PRINT LAB se mění na VectoFab.</strong> Web je v procesu přestavby – obsah postupně doplňuji a rozšiřuji o MKP analýzy. Děkuji za pochopení.</p>
  </div>
  <div class="rebrand-progress" aria-hidden="true"></div>
</div>
<section class="hero hero--classic">
  <div class="hero-orbs" aria-hidden="true"><span class="hero-orb hero-orb-1"></span><span class="hero-orb hero-orb-2"></span><span class="hero-orb hero-orb-3"></span></div>
  <div class="container hero-inner">
    <div class="hero-text">
      <div class="hero-badge"><span class="badge-dot"></span><span class="nowrap">CAD</span><span class="badge-sep" aria-hidden="true">·</span><span class="nowrap">3D tisk</span><span class="badge-sep" aria-hidden="true">·</span><span class="nowrap">Laser</span><span class="badge-sep" aria-hidden="true">·</span><span class="nowrap">MKP simulace</span></div>
      <h1><span class="hero-line" data-cms="hero-headline1">Od nápadu</span> <span class="gradient-text" data-cms="hero-headline2">k hotovému výrobku</span></h1>
      <p class="hero-lead" data-cms="hero-description">3D tisk, CAD konstrukce, laserové gravírování a MKP analýzy na míru. Rychle, přesně s osobním přístupem.</p>
      <div class="btn-row">
        <a href="poptavka.html" class="btn btn-primary btn-lg"><span data-cms="cta-primary">Nezávazná poptávka</span> ${arrow()}</a>
        <a href="sluzby.html" class="btn btn-ghost btn-lg"><span data-cms="cta-secondary">Prohlédnout služby</span> ${arrow()}</a>
      </div>
      <dl class="hero-facts">
        <div class="hero-fact"><dd class="hero-stat-num"><span data-counter data-target="7" data-suffix="+">7+</span></dd><dt>Let zkušeností</dt></div>
        <div class="hero-fact"><dd class="hero-stat-num">100%</dd><dt>Spokojenost zákazníků</dt></div>
        <div class="hero-fact"><dd class="hero-stat-num">CoreXY</dd><dt>FDM 3D tisk (600 mm/s)</dt></div>
      </dl>
    </div>
    <div class="hero-visual">
      <div class="hero-logo-wrap">
        <div class="hero-ring" aria-hidden="true"></div>
        <div class="hero-ring hero-ring-2" aria-hidden="true"></div>
        <div class="hero-ring hero-ring-3" aria-hidden="true"></div>
        ${LOGO_WHITE('hero-logo-img')}
        ${HERO_CARDS.map(([pos, ic, label, value]) => `<div class="hero-3d-card ${pos}"><div class="card-icon">${icon(ic)}</div><div><div class="card-label">${label}</div><div class="card-value">${value}</div></div></div>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>

<section class="stats-strip">
  <div class="container stats-grid">
    <div class="stat-item reveal"><div class="stat-number">320×330×350 mm</div><div class="stat-label">Max. tisková plocha</div></div>
    <div class="stat-item reveal"><div class="stat-number"><span class="text-accent">až </span><span data-counter data-target="600" data-suffix=" mm/s">600 mm/s</span></div><div class="stat-label">Rychlost tisku</div></div>
    <div class="stat-item reveal"><div class="stat-number"><span data-counter data-target="4" data-suffix="">4</span><span class="text-accent"> barvy</span></div><div class="stat-label">Vícebarevný tisk (IFS)</div></div>
  </div>
</section>

<section class="section" id="sluzby">
  <div class="container">
    <div class="section-head section-head--center reveal">
      <p class="eyebrow">Nabídka služeb</p>
      <h2>Komplexní výrobní služby</h2>
      <p>Od technického návrhu přes 3D tisk až po laserové gravírování a MKP analýzy.<br>Vše pod jednou střechou.</p>
    </div>
    <div class="grid-4">
      ${SERVICES.map((s) => {
        const c = CARDS[s.key];
        return `<article class="card card--link service-card${c.badge ? ' service-card--featured' : ''} reveal">
        ${ico(s.icon)}
        ${c.badge ? `<span class="card-badge">${c.badge}</span>` : ''}
        <h3><a href="${s.href}" class="stretched">${s.name}</a></h3>
        <p>${c.text}</p>
        <div class="tags">${c.tags.map((t) => `<span class="tag tag--accent">${t}</span>`).join('')}</div>
        <span class="link-arrow" aria-hidden="true">Zjistit více ${arrow()}</span>
      </article>`;
      }).join('\n      ')}
    </div>
  </div>
</section>

<section class="section section--alt">
  <div class="container split">
    <div class="reveal">
      <p class="eyebrow">Proč vybrat VectoFab</p>
      <h2>Technická přesnost<br><span class="gradient-text">s lidským přístupem</span></h2>
      <p class="lead" style="margin:1rem 0 2rem">Každý projekt je jedinečný. Přistupuji k němu osobitě a s plným nasazením — od konzultace přes návrh a MKP ověření až po finální výrobek.<br>Menší zakázky jsou vítány stejně jako větší projekty.</p>
      <div class="feature-list">
        <div class="feature">${ico('check')}<div><h3>Individuální přístup</h3><p>Každou zakázku posuzuji samostatně dle vašich potřeb.</p></div></div>
        <div class="feature">${ico('clock')}<div><h3>Rychlé dodací lhůty</h3><p>Výrobní proces optimalizuji pro nejkratší možnou dobu.</p></div></div>
        <div class="feature">${ico('coin')}<div><h3>Férové ceny</h3><p>Transparentní ceník, žádné skryté poplatky.</p></div></div>
        <div class="feature">${ico('phone')}<div><h3>Komunikace na prvním místě</h3><p>Rychlá odezva a průběžné aktualizace stavu zakázky.</p></div></div>
      </div>
    </div>
    <div class="reveal">
      ${PRINTERS_PANEL}
    </div>
  </div>
</section>

<section class="section" data-cms="reviews-section" hidden>
  <div class="container">
    <div class="section-head section-head--center reveal">
      <p class="eyebrow">Reference</p>
      <h2>Co říkají <span class="gradient-text">zákazníci</span></h2>
      <p>Zpětná vazba od lidí, pro které jsem už něco vyrobil.</p>
    </div>
    <div class="reviews-grid" data-cms="reviews-grid"></div>
  </div>
</section>

<section class="section section--tight">
  <div class="container">
    <div class="cta-band reveal">
      <div>
        <h2>Máte v plánu nějaký projekt?<br><span class="gradient-text">Pojďme ho realizovat!</span></h2>
        <p>Kontaktujte mě, rád se podívám na váš nápad a připravím nezávaznou nabídku.<br>Komunikace, spolehlivost a preciznost jsou mojí prioritou.</p>
      </div>
      <div class="btn-row">
        <a href="poptavka.html" class="btn btn-primary btn-lg">${icon('chat')} Odeslat poptávku</a>
        <a href="cenik.html" class="btn btn-ghost btn-lg">${icon('layers')} Orientační ceník služeb</a>
      </div>
    </div>
  </div>
</section>`;

  return {
    file: 'index.html', path: '/', nav: 'home', priority: 1.0,
    title: 'VectoFab — 3D tisk, CAD, gravírování & MKP | Marek Petschenka',
    ogTitle: 'VectoFab — 3D tisk, gravírování, CAD & MKP analýzy',
    description: 'VectoFab — 3D tisk, laserové gravírování, CAD konstrukce a MKP analýzy. Proměňte svůj nápad v realitu. Ing. Marek Petschenka, Věžnice u Jihlavy.',
    schema: [orgSchema(), websiteSchema()],
    body,
  };
}
