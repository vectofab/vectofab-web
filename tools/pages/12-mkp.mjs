import { ico, icon, arrow, pageHero, ctaBand, serviceSchema } from '../partials.mjs';
import { FEM_SVG } from './_shared.mjs';

const STANDARD = ['Lineární statická analýza', 'Napětí dle von Misese a hlavní napětí', 'Deformace a posunutí', 'Reakce ve vazbách', 'Tuhost a bezpečnost konstrukce', 'Kritická místa', 'Porovnání variant', 'Optimalizace geometrie'];
const ON_REQUEST = ['Kontaktní úlohy (sestavy, spoje)', 'Nelineární materiál', 'Stabilita – vzpěr (buckling)', 'Modální analýza', 'Tepelné úlohy'];
const WORKFLOW = [
  ['Podklady', 'Převezmu model, výkres a popis funkce dílu.'],
  ['Kontrola geometrie', 'Opravím a zjednoduším model, případně ho vytvořím z výkresu.'],
  ['Materiál', 'Nastavím materiálové vlastnosti z normy nebo listu výrobce.'],
  ['Okrajové podmínky', 'Uložení dílu odpovídající skutečnému upevnění.'],
  ['Zatížení', 'Síly, momenty a tlaky – hodnoty s vámi odsouhlasím.'],
  ['Výpočtový model', 'Volba typu analýzy a vhodných zjednodušení.'],
  ['Síť', 'Síť konečných prvků zjemněná v kritických oblastech.'],
  ['Kvalita sítě', 'Kontrola prvků a citlivosti výsledků na síť.'],
  ['Výpočet', 'Numerické řešení všech zátěžných stavů.'],
  ['Validace', 'Kontrola rovnováhy, konvergence a věrohodnosti.'],
  ['Interpretace', 'Porovnání s mezními hodnotami, odlišení singularit.'],
  ['Report', 'Přehledné PDF s výsledky a doporučením.'],
];
const INPUTS = [
  ['STEP (.step, .stp)', 'Preferovaný formát – přímo použitelný pro výpočet'],
  ['IGES (.igs)', 'Použitelný, někdy vyžaduje opravu ploch'],
  ['STL, OBJ, 3MF', 'Síťový model – nutná přestavba na objemový, delší příprava'],
  ['DXF, DWG, PDF', 'Výkres – 3D model podle něj vytvořím'],
  ['Fotografie + rozměry', 'U dílů bez dokumentace'],
];
const REPORT = ['Popis úlohy a výpočtového modelu', 'Materiál, uložení a zatížení', 'Síť konečných prvků', 'Barevné mapy napětí a deformací', 'Kritická místa a bezpečnost', 'Doporučení úprav a limity výpočtu'];
const FAQ = [
  ['Kolik stojí MKP analýza?', 'Záleží na složitosti geometrie, počtu zátěžných stavů a rozsahu reportu. Po zaslání podkladů vám pošlu nabídku s cenou a termínem.'],
  ['Co když díl nevyhoví?', 'Navrhnu úpravu geometrie nebo materiálu, ověřím ji dalším výpočtem a upravený model vám předám.'],
  ['Spočítáte i díl z 3D tisku?', 'Ano. Vlastnosti tištěných dílů ale závisí na orientaci vrstev, proto počítám konzervativně a u důležitých dílů doporučím ověřit prototyp zkouškou.'],
  ['Je výsledek použitelný pro úřady?', 'Ne. Analýza je technický podklad pro konstrukční rozhodnutí, nenahrazuje autorizované statické posouzení ani certifikaci.'],
];

export default function () {
  const path = '/mkp-analyza.html';
  const description = 'MKP / FEM analýzy: napětí dle von Misese, deformace, tuhost, porovnání variant a optimalizace geometrie. Ing. Marek Petschenka, VectoFab.';
  const body = `
${pageHero({
  crumbs: [['Služby', 'sluzby.html'], ['MKP / FEM analýzy']],
  eyebrow: 'Nová služba',
  title: 'MKP / FEM <span class="gradient-text">analýzy</span>',
  lead: 'Metodou konečných prvků zjistím, jak se váš díl chová pod zatížením – kde vzniká nejvyšší napětí, jak velké jsou deformace a zda má návrh dostatečnou rezervu. Ještě před výrobou.',
  actions: `<a href="poptavka.html?sluzba=mkp" class="btn btn-primary btn-lg">Poslat model k analýze ${arrow()}</a><a href="#postup" class="btn btn-ghost btn-lg">Jak analýza probíhá</a>`,
})}

<section class="section">
  <div class="container split split--center">
    <div class="reveal">
      <p class="eyebrow">K čemu slouží</p>
      <h2>Ověřený návrh dřív, než vznikne první kus</h2>
      <ul class="checklist" style="margin-top:1.5rem">
        <li>Před výrobou drahého nebo kusového dílu</li>
        <li>Když díl v provozu praská nebo se deformuje</li>
        <li>Při výběru mezi konstrukčními variantami</li>
        <li>Při odlehčení dílu bez ztráty tuhosti</li>
        <li>U funkčních dílů z 3D tisku</li>
      </ul>
      <p class="muted" style="margin-top:1.5rem;font-size:.92rem">Pevnostním analýzám se věnuji od studia – diplomová práce <em>Pevnostní analýza humerální dlahy druhé generace</em> (VŠPJ, 2025).</p>
    </div>
    <div class="reveal">${FEM_SVG}</div>
  </div>
</section>

<section class="section section--alt">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">Rozsah</p><h2>Typy analýz</h2></div>
    <div class="grid-2">
      <div class="card reveal"><h3>Standardně</h3><ul class="checklist" style="margin-top:1rem">${STANDARD.map((s) => `<li>${s}</li>`).join('')}</ul></div>
      <div class="card reveal"><h3>Po posouzení zadání</h3><ul class="checklist" style="margin-top:1rem">${ON_REQUEST.map((s) => `<li>${s}</li>`).join('')}</ul>
        <p class="muted" style="margin-top:1.25rem;font-size:.9rem">Pokud úloha přesahuje mé možnosti, řeknu vám to předem.</p></div>
    </div>
  </div>
</section>

<section class="section" id="postup">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">Postup</p><h2>Jak analýza probíhá</h2></div>
    <ol class="workflow reveal">
      ${WORKFLOW.map(([t, d]) => `<li><strong>${t}</strong><span>${d}</span></li>`).join('\n      ')}
    </ol>
  </div>
</section>

<section class="section section--alt">
  <div class="container grid-2">
    <div class="reveal">
      <h2 style="font-size:1.5rem;margin-bottom:1.25rem">Co od vás potřebuji</h2>
      <div class="table-scroll"><table class="data-table" style="min-width:0"><caption class="sr-only">Vstupní podklady</caption><thead><tr><th scope="col">Podklad</th><th scope="col">Poznámka</th></tr></thead><tbody>${INPUTS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table></div>
      <p class="muted" style="margin-top:1rem;font-size:.92rem">Dále materiál, zatížení, způsob uložení a účel analýzy. Nevíte vše? Chybějící předpoklady navrhnu a v reportu je uvedu.</p>
    </div>
    <div class="reveal">
      <h2 style="font-size:1.5rem;margin-bottom:1.25rem">Co ode mě dostanete</h2>
      <div class="card"><ul class="checklist">${REPORT.map((r) => `<li>${r}</li>`).join('')}</ul></div>
      <p class="muted" style="margin-top:1rem;font-size:.92rem">Report v PDF, na vyžádání i upravený model ve formátu STEP.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="container grid-2">
    <div class="reveal">
      <h2 style="font-size:1.5rem;margin-bottom:1.25rem">Limity analýzy</h2>
      <div class="notice">${icon('alert')}<p>Analýza <strong>není autorizovaným statickým posouzením</strong> stavebních konstrukcí (zák. č. 360/1992 Sb.) a nenahrazuje certifikaci ani předepsané zkoušky. Výsledky platí pro zadaný materiál, zatížení a uložení. U bezpečnostně kritických dílů, dílů z 3D tisku a při cyklickém zatížení doporučuji ověření zkouškou.</p></div>
    </div>
    <div class="reveal">
      <h2 style="font-size:1.5rem;margin-bottom:1.25rem">Časté dotazy</h2>
      <div class="faq">
        ${FAQ.map(([q, a]) => `<details><summary>${q}</summary><div><p>${a}</p></div></details>`).join('\n        ')}
      </div>
    </div>
  </div>
</section>

${ctaBand({
  title: 'Pošlete mi model k analýze',
  text: 'Přiložte model nebo výkres a napište, jak je díl zatížen a uložen. Ozvu se s návrhem rozsahu, cenou a termínem.',
  primary: ['poptavka.html?sluzba=mkp', 'Poptat MKP analýzu'],
  secondary: ['kontakt.html', 'Konzultovat zadání'],
})}`;

  return {
    file: 'mkp-analyza.html', path, nav: 'mkp', priority: 0.9,
    title: 'MKP / FEM analýzy — napětí, deformace, tuhost | VectoFab',
    description,
    breadcrumbs: [['Služby', '/sluzby.html'], ['MKP / FEM analýzy', path]],
    schema: [
      serviceSchema({ name: 'MKP / FEM analýzy', serviceType: 'Pevnostní analýza metodou konečných prvků', path, description }),
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
    body,
  };
}
