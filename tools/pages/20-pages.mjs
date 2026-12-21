import { ico, icon, arrow, pageHero, ctaBand } from '../partials.mjs';
import { img, readJSON, PRINTERS_PANEL, FEM_SVG } from './_shared.mjs';

// ---------- Služby (původní texty; MKP = nová sekce) ----------
const SECTIONS = [
  {
    id: 'print', icon: 'print', meta: 'Tisková plocha: 320 × 330 × 350 mm', title: '3D Tisk FDM/FFF',
    text: ['FDM/FFF (Fused Deposition Modeling / Fused Filament Fabrication) je aditivní technologie výroby spočívající v nanášení roztavených vrstev termoplastu. Disponuji třemi tiskárnami s odlišnými tiskovými objemy a parametry pro flexibilní zpracování zakázek od jednoho kusu po malé série. Nejnovější Snapmaker U1 má čtyři samostatné tiskové hlavy, které se během tisku automaticky střídají – díl tak může kombinovat až čtyři barvy nebo materiály, například rozpustné podpory z PVA.',
      'Výška vrstvy v rozsahu 0,05–0,5 mm umožňuje nastavit poměr kvality povrchu a rychlosti výroby dle charakteru zakázky. Snapmaker 2.0 A350T a Flashforge AD5X jsou vybaveny uzavřenou tiskovou komorou, která zajišťuje stabilní teplotní prostředí nezbytné pro tisk technických termoplastů a kompozitních materiálů s karbonovou nebo skelnou výztuží.'],
    list: ['Prototypy, funkční díly a technické komponenty', 'Designové objekty, dekorace a dárky', 'Tisk z podkladů zákazníka (STL, STEP, 3MF)', 'Rozpustné podpory (PVA) pro složité tvary', 'Vícebarevný a vícemateriálový tisk (až 4 barvy – 4 tiskové hlavy U1 nebo systém IFS)', 'Technické termoplasty a kompozity (ABS, ASA, PA, CF)'],
    tags: ['PLA', 'PLA-CF', 'PETG', 'PETG-CF', 'PCTG', 'ABS', 'ASA', 'PA', 'TPU', 'PVA'],
    price: 'cenik.html#tisk', svc: 'tisk',
    imgs: [['img/print-1.jpg', '3D tisk ukázka 1'], ['img/print-2.png', '3D tisk ukázka 2'], ['img/print-3.jpg', '3D tisk ukázka 3'], ['img/print-4.jpg', '3D tisk ukázka 4']],
  },
  {
    id: 'cad', icon: 'cad', meta: 'Software: Fusion 360 & ZW CAD Pro', title: 'CAD Konstrukce',
    text: ['Nabízím zpracování 3D CAD modelů, technických výkresů a konstrukčních řešení optimalizovaných pro konkrétní výrobní technologii. Pracuji v prostředí Autodesk Fusion 360 a ZW CAD Professional — nástroje s přímou vazbou na CAM a výstupní formáty pro aditivní i konvenční výrobu.',
      'Navrhnu model od skici nebo úpravu existující geometrie, optimalizuji ji s ohledem na DFM (Design for Manufacturability) a poskytuji kompletní technickou dokumentaci včetně 2D výkresů s tolerancemi.'],
    list: ['Tvorba 3D modelů od skici nebo referenčního dílu', 'Technické výkresy — 3D model + 2D dokumentace', 'Optimalizace geometrie pro výrobu (DFM)', 'Revize a úpravy existujících modelů', 'Ověření návrhu MKP analýzou (napětí, deformace)', 'Konzultace a technické poradenství', 'Export: STL, STEP, DWG, DXF, 3MF'],
    tags: ['Fusion 360', 'ZW CAD Pro', 'STL / STEP', 'DWG / DXF', '3MF'],
    price: 'cenik.html#cad', svc: 'cad',
    imgs: [['img/cad-4.png', 'CAD konstrukce ukázka 4 — technický výkres'], ['img/cad-1.jpg', 'CAD konstrukce ukázka 1'], ['img/cad-2.jpg', 'CAD konstrukce ukázka 2'], ['img/cad-3.jpg', 'CAD konstrukce ukázka 3']],
  },
  {
    id: 'laser', icon: 'laser', meta: 'Gravírovací plocha: 340 × 340 mm', title: 'Laserové gravírování',
    text: ['Laserová technologie umožňuje precizní gravírování s bodovým rozlišením až 0,02 × 0,02 mm. Disponuji dvěma druhy laserů (450 nm / 1064 nm). Výsledek je trvalý, odolný vůči mechanickému otěru a vhodný pro reprezentativní i průmyslové aplikace.',
      'Ideální pro personalizaci výrobků, firemní branding, označování, trofeje a výtvarné objekty. Zpracuji jak jednotlivé kusy, tak opakované série s konzistentní kvalitou na každém kusu.'],
    list: ['Personalizované dárky a předměty', 'Firemní branding a označování výrobků', 'Trofeje, plakety, jmenovky', 'Dekorativní a umělecké předměty', 'Gravírování loga, textu a vektorové grafiky'],
    tags: ['Dřevo', 'Kůže', 'Papír', 'Plast', 'Kovy'],
    price: 'cenik.html#laser', svc: 'laser',
    imgs: [['img/laser-2.jpg', 'Laserové gravírování ukázka 2'], ['img/laser-1.jpg', 'Laserové gravírování ukázka 1'], ['img/laser-3.jpg', 'Laserové gravírování ukázka 3']],
  },
];

function section(s, i) {
  return `<section class="section${i % 2 ? ' section--alt' : ''}" id="${s.id}">
  <div class="container split">
    <div class="reveal">
      <p class="eyebrow">${s.meta}</p>
      <h2 style="display:flex;align-items:center;gap:.8rem">${ico(s.icon)} ${s.title}</h2>
      <div class="prose" style="margin-top:1.25rem">${s.text.map((t) => `<p>${t}</p>`).join('')}</div>
      <ul class="checklist" style="margin-top:1.25rem">${s.list.map((l) => `<li>${l}</li>`).join('')}</ul>
      <div class="tags" style="margin-top:1.25rem">${s.tags.map((t) => `<span class="tag tag--accent">${t}</span>`).join('')}</div>
      <div class="btn-row" style="margin-top:1.75rem"><a href="${s.price}" class="btn btn-ghost">Orientační ceník</a><a href="poptavka.html?sluzba=${s.svc}" class="btn btn-primary">Nezávazná poptávka ${arrow()}</a></div>
    </div>
    <div class="img-grid reveal">${s.imgs.map(([src, alt]) => `<figure class="figure-img">${img(src, alt)}</figure>`).join('')}</div>
  </div>
</section>`;
}

const sluzby = {
  file: 'sluzby.html', path: '/sluzby.html', nav: 'sluzby', priority: 0.9,
  title: 'Služby — 3D tisk, CAD, gravírování & MKP | VectoFab',
  description: 'Zakázkový 3D tisk FDM, CAD konstruktérské činnosti, laserové gravírování, MKP analýzy a sušení filamentů. Vše pod jednou střechou a s osobním přístupem.',
  breadcrumbs: [['Služby', '/sluzby.html']],
  body: `
${pageHero({ crumbs: [['Služby']], eyebrow: 'Co nabízím', title: 'Nabídka služeb', lead: 'Zakázkový 3D tisk, CAD konstruktérské činnosti, laserové gravírování, MKP analýzy a sušení filamentů… To vše pod jednou střechou a s osobním přístupem.' })}

${SECTIONS.map(section).join('\n\n')}

<section class="section section--alt" id="mkp">
  <div class="container split split--center">
    <div class="reveal">
      <p class="eyebrow">Nová služba · metoda konečných prvků</p>
      <h2 style="display:flex;align-items:center;gap:.8rem">${ico('fem')} MKP / FEM analýzy</h2>
      <div class="prose" style="margin-top:1.25rem">
        <p>Pevnostní analýza metodou konečných prvků ukáže, jak se díl nebo konstrukce chová pod zatížením: kde vzniká nejvyšší napětí, jak velké jsou deformace a zda má návrh dostatečnou rezervu – ještě před výrobou.</p>
        <p>Analýzu lze objednat samostatně i jako ověření dílu, který pro vás navrhnu v CAD a vyrobím 3D tiskem. Výstupem je přehledný report s výsledky, kritickými místy a doporučením úprav.</p>
      </div>
      <ul class="checklist" style="margin-top:1.25rem"><li>Napětí dle von Misese a hlavní napětí</li><li>Deformace, posunutí a tuhost</li><li>Kritická místa a bezpečnost konstrukce</li><li>Porovnání variant a optimalizace geometrie</li></ul>
      <div class="btn-row" style="margin-top:1.75rem"><a href="mkp-analyza.html" class="btn btn-ghost">Více o MKP analýzách</a><a href="poptavka.html?sluzba=mkp" class="btn btn-primary">Poptat MKP analýzu ${arrow()}</a></div>
    </div>
    <div class="reveal">${FEM_SVG}</div>
  </div>
</section>

<section class="section" id="suseni">
  <div class="container split">
    <div class="reveal">
      <p class="eyebrow">Zařízení: SUNLU FilaDryer S4</p>
      <h2 style="display:flex;align-items:center;gap:.8rem">${ico('drop')} Sušení filamentů</h2>
      <div class="prose" style="margin-top:1.25rem">
        <p>Vlhkost absorbovaná do filamentu je jednou z nejčastějších příčin degradace kvality FDM/FFF tisku — projevuje se praskáním a bublením taveniny, oslabením mezivrstevných spojů a zhoršením mechanických a optických vlastností výtisku. Hygroskopické materiály jako PA, ABS nebo PETG jsou obzvláště náchylné.</p>
        <p>Disponuji sušičkou SUNLU FilaDryer S4, která udržuje filament při přesně nastavené teplotě a nízké relativní vlhkosti. Předsušení je standardní součástí každé zakázky při tisku technických materiálů a na vyžádání je dostupné i jako samostatná služba pro zákaznické filamenty.</p>
      </div>
      <ul class="checklist" style="margin-top:1.25rem"><li>Předsušení před tiskem — standardní součást zakázky</li><li>Sušení zákaznických filamentů jako samostatná služba</li><li>Teplota sušení nastavena dle specifikace výrobce</li><li>Vhodné pro standardní cívky 1,75 mm i 2,85 mm</li><li>Možnost tisku přímo ze sušičky (průběžné sušení)</li></ul>
      <div class="tags" style="margin-top:1.25rem">${['PLA', 'PETG', 'ABS', 'ASA', 'PA', 'TPU'].map((t) => `<span class="tag tag--accent">${t}</span>`).join('')}</div>
      <div class="btn-row" style="margin-top:1.75rem"><a href="cenik.html#suseni" class="btn btn-ghost">Orientační ceník</a><a href="poptavka.html" class="btn btn-primary">Nezávazná poptávka ${arrow()}</a></div>
    </div>
    <div class="reveal"><figure class="figure-img">${img('img/drying-1.jpg', 'Sušení filamentů — SUNLU FilaDryer S4')}</figure></div>
  </div>
</section>

<section class="section section--alt">
  <div class="container">
    <div class="section-head section-head--center reveal"><p class="eyebrow">Jak to funguje</p><h2>Postup zakázky</h2><p>Jednoduchý a transparentní proces od poptávky po doručení hotového výrobku.</p></div>
    <ol class="process process--4">
      ${[['Poptávka', 'Pošlete mi poptávku s popisem projektu. Čím více detailů, tím přesnější nabídku mohu připravit.'], ['Konzultace & nabídka', 'Probereme vaše požadavky, navrhnu optimální řešení a připravím cenovou nabídku včetně termínu.'], ['Výroba', 'Po schválení zahájím výrobu. V průběhu vás informuji o postupu a případně konzultuji detaily.'], ['Doručení', 'Hotový výrobek připravím k vyzvednutí nebo zajistím dopravu. Po doručení jsem k dispozici pro dotazy.']].map(([t, d], i) => `<li class="process-step reveal"><span class="step-no">0${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('\n      ')}
    </ol>
  </div>
</section>

${ctaBand({ title: 'Připraven na váš projekt', text: 'Ať je to prototyp, funkční díl, gravírovaný dárek, MKP analýza nebo technický výkres — rád vám pomohu.', primary: ['poptavka.html', 'Odeslat poptávku'], secondary: ['cenik.html', 'Zobrazit ceník'] })}`,
};

// ---------- Fotogalerie ----------
const CAT = { print: '3D Tisk', laser: 'Gravírování', cad: 'CAD', mkp: 'MKP analýza', ostatni: 'Ostatní' };
function fotogalerie() {
  const items = readJSON('data/gallery-manifest.json').files.map((f) => readJSON('data/gallery/' + f));
  return {
    file: 'fotogalerie.html', path: '/fotogalerie.html', nav: 'galerie', priority: 0.7, changefreq: 'weekly',
    title: 'Fotogalerie — ukázky realizovaných zakázek | VectoFab',
    description: 'Fotogalerie realizovaných zakázek VectoFab: 3D tisk, laserové gravírování a CAD modely. Načerpejte inspiraci pro váš vlastní projekt.',
    breadcrumbs: [['Fotogalerie', '/fotogalerie.html']],
    body: `
${pageHero({ crumbs: [['Fotogalerie']], eyebrow: 'Ukázky práce', title: 'Foto<span class="gradient-text">galerie</span>', lead: 'Každý projekt je jedinečný. Prohlédněte si ukázky realizovaných zakázek a načerpejte inspiraci pro váš vlastní projekt.' })}

<section class="section">
  <div class="container">
    <div class="gallery-filters" role="group" aria-label="Filtrování galerie">
      <button class="filter-btn active" type="button" data-filter="all" aria-pressed="true">Vše</button>
      <button class="filter-btn" type="button" data-filter="print" aria-pressed="false">3D Tisk</button>
      <button class="filter-btn" type="button" data-filter="cad" aria-pressed="false">CAD Modely</button>
      <button class="filter-btn" type="button" data-filter="laser" aria-pressed="false">Gravírování</button>
    </div>
    <div class="gallery-grid" data-cms="gallery-grid">
      ${items.map((it) => `<div class="gallery-item" data-category="${it.category || 'ostatni'}" tabindex="0" role="button" aria-label="Zvětšit: ${it.title}">${img(it.image, it.title)}<div class="gallery-overlay"><div class="gallery-overlay-tag">${CAT[it.category] || ''}</div><div class="gallery-overlay-title">${it.title}</div></div></div>`).join('\n      ')}
    </div>
    <div class="card reveal" style="text-align:center;margin-top:3rem;border-style:dashed">
      <h3>Galerii průběžně doplňuji</h3>
      <p style="max-width:420px;margin:.5rem auto 1.5rem">Reálné fotografie hotových zakázek přidávám průběžně. Ozvěte se mi přímo — ukázky rád pošlu.</p>
      <a href="poptavka.html" class="btn btn-primary">Mám zájem o zakázku</a>
    </div>
  </div>
</section>

${ctaBand({ title: 'Líbí se vám ukázky?', text: 'Každý projekt je vytvořen na míru. Pošlete mi poptávku a společně navrhneme řešení pro váš projekt.', primary: ['poptavka.html', 'Odeslat poptávku'], secondary: ['sluzby.html', 'Prohlédnout služby'] })}`,
  };
}

// ---------- O mně ----------
const VALUES = [
  ['target', 'Preciznost', 'Každý detail je důležitý. Přistupuji ke každé zakázce s maximální pečlivostí a důrazem na výsledek, který odpovídá zadání.'],
  ['user', 'Osobní přístup', 'Nekomunikuji přes prostředníky. Každý zákazník jedná přímo se mnou — to zaručuje rychlou odezvu a přesné pochopení požadavků.'],
  ['coin', 'Férové ceny', 'Transparentní ceník bez skrytých poplatků. Cena odpovídá kvalitě, komplexnosti a použitým materiálům. Žádná překvapení.'],
  ['chart', 'Neustálý rozvoj', 'Sleduji nové technologie a materiály, rozšiřuji schopnosti VectoFabu a hledám lepší řešení pro budoucí projekty.'],
  ['clock', 'Spolehlivost', 'Dodržuji dohodnuté termíny a pravidelně informuji o průběhu zakázky. Spolehlivost je pro mě stejně důležitá jako výsledná kvalita.'],
  ['check', 'Zákaznická spokojenost', 'Výsledek zakázky musí zákazníka skutečně uspokojit. V případě potřeby hledáme společně řešení, dokud nedosáhneme požadovaného výsledku.'],
];
function oMne() {
  const o = readJSON('data/o-mne.json');
  let last = null;
  const tl = o.timeline.map((t) => {
    let h = '';
    if (t.category && t.category !== last) { h += `<div class="timeline-category">${t.category}</div>`; last = t.category; }
    return h + `<div class="timeline-item"><div class="timeline-year">${t.year}</div><div class="timeline-title">${t.title}</div><div class="timeline-desc">${t.desc}</div></div>`;
  }).join('\n        ');
  return {
    file: 'o-mne.html', path: '/o-mne.html', nav: 'omne', priority: 0.8,
    title: 'O mně — Ing. Marek Petschenka | VectoFab',
    description: 'Ing. Marek Petschenka — inženýr, CAD konstruktér a operátor 3D tisku. Vzdělání, praxe a vybavení studia VectoFab, Věžnice u Jihlavy.',
    breadcrumbs: [['O mně', '/o-mne.html']],
    schema: [{ '@context': 'https://schema.org', '@type': 'Person', name: o.name, jobTitle: 'CAD konstruktér', alumniOf: { '@type': 'CollegeOrUniversity', name: 'Vysoká škola polytechnická Jihlava' }, worksFor: { '@type': 'Organization', name: 'VectoFab' } }],
    body: `
${pageHero({ crumbs: [['O mně']], eyebrow: 'Kdo jsem', title: 'O mně', lead: 'Inženýr, CAD konstruktér, výpočtář MKP a operátor 3D tisku.' })}

<section class="section">
  <div class="container split">
    <figure class="about-photo reveal">
      ${img(o.photo, o.name, { lazy: false })}
      <figcaption><strong>${o.name}</strong><span>${o.title}</span></figcaption>
    </figure>
    <div class="reveal">
      <p class="eyebrow">O mně</p>
      <h2>Technika na jednom místě</h2>
      <div class="about-bio" data-cms="about-bio" style="margin-top:1.25rem">${o.bio.map((p) => `<p>${p}</p>`).join('')}</div>
      <div class="skill-tags" data-cms="about-skills" style="margin-top:1.5rem">${o.skills.map((s) => `<span class="skill-tag">${s}</span>`).join('')}</div>
      <div class="btn-row" style="margin-top:2rem"><a href="kontakt.html" class="btn btn-primary">Kontaktovat mě ${arrow()}</a></div>
    </div>
  </div>
</section>

<section class="section section--alt brand-story">
  <div class="container split">
    <div class="brand-story-logo reveal"><img src="img/brand/vectofab-logo.svg" alt="Logo VectoFab" width="470" height="298" loading="lazy" decoding="async"></div>
    <div class="reveal">
      <p class="eyebrow">Rebranding</p>
      <h2>Z PRINT LAB je VectoFab</h2>
      <p class="lead" style="margin-top:1rem">PRINT LAB vznikl kolem 3D tisku. Dnes nabízím celou cestu od návrhu přes výpočet až po výrobu – a k tomu patří i nové jméno.</p>
      <dl class="brand-meaning">
        <div><dt><span class="text-blue">Vecto</span></dt><dd>Od vektoru – přesná geometrie v CAD a síly a napětí, které ověřuji MKP analýzou.</dd></div>
        <div><dt><span class="text-accent">Fab</span></dt><dd>Z anglického <em>fabrication</em> – vlastní výroba: 3D tisk a laserové gravírování.</dd></div>
      </dl>
      <p style="margin-top:1.25rem;color:var(--text-2)">Logo spojuje obě části: modrá trojúhelníková síť připomíná výpočetní síť MKP, bílé F představuje výrobu a oranžová linie uprostřed je tryska, která návrh mění ve skutečný díl. Lidé, přístup ani kvalita se nemění.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head section-head--center reveal"><p class="eyebrow">Moje hodnoty</p><h2>Na čem mi záleží…</h2></div>
    <div class="grid-3">
      ${VALUES.map(([i, t, d]) => `<div class="card reveal">${ico(i)}<h3 style="margin-top:1rem">${t}</h3><p>${d}</p></div>`).join('\n      ')}
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">
      <p class="eyebrow">Moje cesta</p>
      <h2 style="margin-bottom:2rem">Zkušenosti &amp; milníky</h2>
      <div class="timeline" data-cms="timeline-list">
        ${tl}
      </div>
    </div>
    <div class="reveal" style="position:sticky;top:calc(var(--header-h) + 24px)">
      <p class="eyebrow">Vybavení</p>
      <h2 style="margin-bottom:2rem">Moje tiskárny</h2>
      ${PRINTERS_PANEL}
    </div>
  </div>
</section>

${ctaBand({ title: 'Máte v plánu nějaký projekt?', text: 'Kontaktujte mě, rád se podívám na váš nápad a připravím nezávaznou nabídku.', primary: ['poptavka.html', 'Odeslat poptávku'], secondary: ['kontakt.html', 'Kontaktovat mě'] })}`,
  };
}

// ---------- 404 ----------
const notFound = {
  file: '404.html', path: '/404.html', nav: '', noindex: true,
  title: 'Stránka nenalezena | VectoFab',
  description: 'Požadovaná stránka neexistuje nebo byla přesunuta.',
  body: `
<section class="section error-page">
  <div class="container">
    <p class="error-code" aria-hidden="true">404</p>
    <h1 style="font-size:clamp(1.8rem,1.4rem + 2vw,2.6rem);margin-top:1rem">Stránka nenalezena</h1>
    <p class="lead" style="margin-top:1rem;max-width:36rem">Požadovaná stránka neexistuje nebo byla přesunuta. Pokračujte na úvodní stránku nebo do přehledu služeb.</p>
    <div class="btn-row" style="margin-top:2rem"><a href="/" class="btn btn-primary">Úvodní stránka ${arrow()}</a><a href="/sluzby.html" class="btn btn-ghost">Služby</a><a href="/kontakt.html" class="btn btn-ghost">Kontakt</a></div>
  </div>
</section>`,
};

export default () => [sluzby, fotogalerie(), oMne(), notFound];
