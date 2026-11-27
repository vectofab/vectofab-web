import { ico, icon, pageHero, ctaBand } from '../partials.mjs';
import { readJSON } from './_shared.mjs';

const TYPE = { standard: 'Standard', technicky: 'Technický', flexibilni: 'Flexibilní' };
const badge = (t, label) => `<span class="material-type is-${t}">${label || TYPE[t] || t}</span>`;
const row = (name, type, price, note, label) => `<tr><td><span class="material-name">${name}</span></td><td>${badge(type, label)}</td><td>${price == null ? '<span class="price-val">individuálně</span>' : `<span class="price-val">od ${price} Kč</span> <span class="price-unit">/ h</span>`}</td><td>${note}</td></tr>`;
const table = (cols, rows, attr = '') => `<div class="table-scroll"><table class="pricing-table"><thead><tr>${cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead><tbody${attr}>${rows.join('')}</tbody></table></div>`;
const block = (id, ic, title, sub, content) => `<div class="pricing-block reveal" id="${id}"><div class="pricing-block-head">${ico(ic)}<div><h2 style="font-size:1.3rem">${title}</h2><p>${sub}</p></div></div>${content}</div>`;

export default function () {
  const p3d = readJSON('data/cenik-3d.json').items;
  const pgr = readJSON('data/cenik-gravir.json').items;
  const body = `
${pageHero({ crumbs: [['Ceník']], eyebrow: 'Transparentní ceny', title: 'Ceník <span class="gradient-text">služeb</span>', lead: 'Orientační ceny pro rychlou představu. Finální cena závisí na konkrétním projektu — vždy připravím přesnou individuální nabídku.' })}

<section class="section">
  <div class="container">
    <div class="notice reveal">${icon('info')}<p><strong>Upozornění:</strong> Ceník je orientační a slouží k základnímu přehledu. Výsledná cena závisí na materiálu, složitosti modelu, době výroby, požadavcích na povrchovou úpravu a termínu dodání. <strong>Vždy připravím nezávaznou individuální nabídku.</strong> Kontaktujte mě pro přesné nacenění vašeho projektu.</p></div>

    <div class="price-calculator reveal" data-cms="price-calculator" style="margin-top:2rem">
      <div class="pricing-block-head" style="margin:0">${ico('chart')}<div><h2 style="font-size:1.2rem">Kalkulačka orientační ceny</h2><p>3D tisk — materiál × odhadovaná doba tisku</p></div></div>
      <div class="calc-row">
        <div class="field"><label for="calcMaterial">Materiál</label><select id="calcMaterial">${p3d.map((m, i) => `<option value="${i}">${m.name} (od ${m.price_from} Kč/h)</option>`).join('')}</select></div>
        <div class="field"><label for="calcHours">Doba tisku (h)</label><input type="number" id="calcHours" min="0.5" step="0.5" inputmode="decimal" placeholder="např. 5"></div>
      </div>
      <div class="calc-result" id="calcResult" aria-live="polite">Zadejte odhadovanou dobu tisku v hodinách.</div>
      <p class="calc-disclaimer">Orientační výpočet nezohledňuje spotřebu materiálu, složitost modelu ani povrchovou úpravu. Přesnou cenu vždy potvrdím v individuální nabídce.</p>
    </div>

    ${block('tisk', 'print', '3D Tisk — FDM', 'Cena za hodinu tisku · tisk z modelu zákazníka', table(['Materiál', 'Typ', 'Cena / h', 'Poznámka'], p3d.map((m) => row(m.name, m.type, m.price_from, m.description)), ' data-cms="cenik-3d-table"'))}

    ${block('cad', 'cad', 'CAD Konstrukce', 'Cena za hodinu práce', table(['Typ práce', 'Složitost', 'Cena / h', 'Popis'], [
      row('Tvorba CAD modelu', 'standard', 300, 'Jednoduché těleso, základní geometrie', 'Jednoduchý'),
      row('Tvorba CAD modelu', 'technicky', 400, 'Více prvků, sestavy, parametrické modely', 'Středně složitý'),
      row('Tvorba CAD modelu', 'technicky', 500, 'Komplexní geometrie, velké sestavy', 'Složitý'),
      row('Technické výkresy', 'flexibilni', 500, 'Kompletní technická dokumentace', '3D + 2D doku.'),
      row('Konzultace &amp; poradenství', 'standard', 150, 'Technické poradenství a konzultace', 'Poradenství'),
    ]))}

    ${block('laser', 'laser', 'Laserové gravírování', 'Cena za hodinu gravírování', table(['Materiál', 'Kategorie', 'Cena / h', 'Max. plocha'], pgr.map((m) => row(m.name, m.type, m.price_from, m.area)), ' data-cms="cenik-gravir-table"'))}

    ${block('mkp', 'fem', 'MKP / FEM analýzy', 'Cena podle rozsahu úlohy', table(['Typ úlohy', 'Rozsah', 'Cena', 'Popis'], [
      row('Statická pevnostní analýza', 'technicky', null, 'Napětí, deformace, kritická místa, report', 'Standard'),
      row('Porovnání variant / optimalizace', 'technicky', null, 'Více výpočtů, doporučení úprav geometrie', 'Rozšířený'),
      row('Složitější úlohy', 'technicky', null, 'Kontakty, nelinearity, stabilita, teplo – po posouzení', 'Individuální'),
    ]) + `<p class="muted" style="font-size:.85rem;margin-top:.75rem">Cenu MKP analýzy stanovuji po posouzení podkladů – závisí na složitosti geometrie, počtu zátěžných stavů a rozsahu reportu. <a href="mkp-analyza.html" style="color:var(--accent-text)">Více o MKP analýzách</a></p>`)}

    ${block('suseni', 'drop', 'Sušení filamentů', 'Cena za hodinu sušení · SUNLU FilaDryer S4', table(['Materiál', 'Typ', 'Cena / h', 'Poznámka'], [
      row('PLA', 'standard', 5, '45–55 °C, 4–6 h'), row('ABS', 'technicky', 5, '65–80 °C, 4–8 h'), row('PETG', 'standard', 5, '65 °C, 4–6 h'),
      row('TPU', 'flexibilni', 5, '45–55 °C, 4–6 h'), row('PA (Nylon)', 'technicky', 5, '70–80 °C, 8–12 h'), row('PC', 'technicky', 5, '80–90 °C, 6–10 h'),
    ]))}

    <div class="grid-3" style="margin-top:3rem">
      <div class="card reveal" style="text-align:center">${ico('doc')}<h3 style="margin-top:1rem">Individuální nabídka</h3><p>Pro každý projekt připravím přesnou cenovou nabídku s termínem dodání.</p></div>
      <div class="card reveal" style="text-align:center">${ico('layers')}<h3 style="margin-top:1rem">Cena materiálu</h3><p>Ceny hodinové práce nezahrnují materiál. Ten je oceněn dle aktuálních nákladů.</p></div>
      <div class="card reveal" style="text-align:center">${ico('check')}<h3 style="margin-top:1rem">Bez skrytých poplatků</h3><p>Finální cena odpovídá nabídce. Transparentní fakturace bez překvapení.</p></div>
    </div>
  </div>
</section>

${ctaBand({ title: 'Potřebujete přesnou <span class="gradient-text">cenovou nabídku?</span>', text: 'Pošlete mi poptávku s popisem projektu a připravím vám nezávaznou nabídku s termínem realizace.', primary: ['poptavka.html', 'Odeslat poptávku'], secondary: ['kontakt.html', 'Přímý kontakt'] })}`;

  return {
    file: 'cenik.html', path: '/cenik.html', nav: 'cenik', priority: 0.8,
    title: 'Ceník — 3D tisk, CAD, gravírování & MKP | VectoFab',
    description: 'Orientační ceník služeb VectoFab: 3D tisk od 70 Kč/h, CAD konstrukce od 300 Kč/h, laserové gravírování od 600 Kč/h, MKP analýzy individuálně. Kalkulačka ceny.',
    breadcrumbs: [['Ceník', '/cenik.html']],
    body,
  };
}
