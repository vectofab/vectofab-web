import { icon, ico, pageHero } from '../partials.mjs';
import { BRAND } from '../site.config.mjs';

const opt = (pairs, placeholder) => (placeholder ? `<option value="">${placeholder}</option>` : '') + pairs.map(([v, l]) => `<option value="${v}">${l}</option>`).join('');
const err = (id) => `<p class="field-error" id="${id}-err" aria-live="polite"></p>`;
const consent = `<label class="check"><input type="checkbox" name="souhlas" id="souhlas" value="ano" required aria-describedby="souhlas-err"><span>Beru na vědomí <a href="gdpr.html" target="_blank" rel="noopener">informace o zpracování osobních údajů</a> za účelem vyřízení mé zprávy. <span class="req" aria-hidden="true">*</span></span></label>${err('souhlas')}`;
const contactRows = `<div class="contact-list">
        <a class="contact-row" href="tel:${BRAND.phoneHref}">${ico('phone')}<div><small>Telefon</small><span>${BRAND.phone}</span></div></a>
        <a class="contact-row" href="kontakt.html" data-email-link>${ico('mail')}<div><small>E-mail</small><span data-email-text>e-mail</span></div></a>
      </div>`;

const SERVICES = [['tisk', '3D Tisk (FDM)'], ['cad', 'CAD Konstrukce'], ['laser', 'Laserové gravírování'], ['mkp', 'MKP / FEM analýza'], ['cad-tisk', 'CAD + 3D Tisk'], ['kombinace', 'Kombinace služeb'], ['jine', 'Jiné']];

const poptavka = {
  file: 'poptavka.html', path: '/poptavka.html', nav: 'poptavka', priority: 0.9, changefreq: 'yearly',
  title: 'Nezávazná poptávka — 3D tisk, CAD, gravírování, MKP | VectoFab',
  description: 'Popište svůj projekt a do 24 hodin vám připravím bezplatnou cenovou nabídku s termínem realizace. 3D tisk, CAD konstrukce, laserové gravírování, MKP analýzy.',
  breadcrumbs: [['Poptávka', '/poptavka.html']],
  body: `
${pageHero({ crumbs: [['Poptávka']], eyebrow: 'Začít projekt', title: 'Nezávazná <span class="gradient-text">poptávka</span>', lead: 'Popište svůj projekt a do 24 hodin vám připravím bezplatnou cenovou nabídku s termínem realizace.' })}

<section class="section">
  <div class="container split">
    <aside class="stack">
      <h2 style="font-size:1.35rem">Jak to funguje?</h2>
      <p class="muted" style="margin-top:.5rem">Vyplňte formulář s popisem vašeho projektu. Čím více detailů uvedete, tím přesnější nabídku mohu připravit.</p>
      <ol class="process" style="grid-template-columns:1fr;row-gap:1.25rem;margin-top:1.25rem">
        <li class="process-step"><span class="step-no">01</span><h3>Vyplňte poptávkový formulář</h3></li>
        <li class="process-step"><span class="step-no">02</span><h3>Obdržíte cenovou nabídku</h3><p>do 24 hodin</p></li>
        <li class="process-step"><span class="step-no">03</span><h3>Konzultace a schválení detailů</h3></li>
        <li class="process-step"><span class="step-no">04</span><h3>Zahájení výroby a doručení</h3></li>
      </ol>
      <h3 style="margin-top:2rem;font-size:1rem">Nebo mě kontaktujte přímo:</h3>
      ${contactRows}
    </aside>

    <div class="form-card">
      <h2>Poptávkový formulář</h2>
      <p>Vyplňte prosím co nejvíce informací o vašem projektu.</p>
      <form id="poptavkaForm" class="form js-validate" name="poptavka" method="POST" action="/poptavka.html?odeslano=1" data-netlify="true" netlify-honeypot="botcheck" enctype="multipart/form-data" novalidate>
        <input type="hidden" name="form-name" value="poptavka">
        <p class="hp-field" aria-hidden="true"><label>Nevyplňujte <input type="text" name="botcheck" tabindex="-1" autocomplete="off"></label></p>

        <fieldset>
          <legend>Projekt</legend>
          <div class="form-row">
            <div class="field">
              <label for="service">Typ služby <span class="req" aria-hidden="true">*</span></label>
              <select id="service" name="sluzba" required aria-describedby="service-err">${opt(SERVICES, 'Vyberte službu…')}</select>
              ${err('service')}
            </div>
            <div class="field">
              <label for="project_type">Typ projektu <span class="opt">(nepovinné)</span></label>
              <select id="project_type" name="typ_projektu">${opt([['novy-dil', 'Nový díl / výrobek'], ['prototyp', 'Prototyp'], ['nahradni-dil', 'Náhradní díl'], ['serie', 'Malá série'], ['overeni', 'Ověření konstrukce'], ['personalizace', 'Personalizace / dárek'], ['jine', 'Jiné']], 'Vyberte…')}</select>
            </div>
          </div>
          <div class="field">
            <label for="description">Popis projektu <span class="req" aria-hidden="true">*</span></label>
            <textarea id="description" name="popis" rows="6" required minlength="20" aria-describedby="description-hint description-err" placeholder="Popište co potřebujete vyrobit, rozměry, účel použití, počet kusů a jakékoliv jiné relevantní informace..."></textarea>
            <p class="field-hint" id="description-hint">Alespoň 20 znaků. U MKP analýzy uveďte zatížení a způsob uložení dílu.</p>
            ${err('description')}
          </div>
          <div class="form-row form-row--3">
            <div class="field">
              <label for="dimensions">Rozměry <span class="opt">(přibližně)</span></label>
              <input type="text" id="dimensions" name="rozmery" placeholder="např. 120 × 40 × 30 mm">
            </div>
            <div class="field">
              <label for="material">Preferovaný materiál</label>
              <input type="text" id="material" name="material" list="materials" placeholder="např. PETG, ocel S235">
              <datalist id="materials"><option value="PLA"><option value="PETG"><option value="ABS"><option value="ASA"><option value="PA (nylon)"><option value="TPU"><option value="PLA-CF"><option value="PETG-CF"><option value="Dřevo"><option value="Kůže"><option value="Ocel"><option value="Hliník"><option value="Nevím – poraďte"></datalist>
            </div>
            <div class="field">
              <label for="quantity">Počet kusů</label>
              <input type="number" id="quantity" name="pocet_kusu" min="1" step="1" inputmode="numeric" placeholder="1">
            </div>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="deadline">Termín dodání</label>
              <select id="deadline" name="termin">${opt([['urgent', 'Urgentně (do 3 dnů)'], ['tyden', 'Do týdne'], ['dva-tydny', 'Do 2 týdnů'], ['mesic', 'Do měsíce'], ['flex', 'Flexibilní termín']], 'Kdy to potřebujete?')}</select>
            </div>
            <div class="field">
              <label for="budget">Orientační rozpočet</label>
              <select id="budget" name="rozpocet">${opt([['do-500', 'Do 500 Kč'], ['500-2000', '500 – 2 000 Kč'], ['2000-10000', '2 000 – 10 000 Kč'], ['nad-10000', 'Nad 10 000 Kč'], ['neuvedeno', 'Nechci uvádět']], 'Váš rozpočet (nepovinné)...')}</select>
            </div>
          </div>

          <!-- Netlify Forms rozpozná přílohy jen z type="file" polí přítomných v HTML při nasazení.
               Viditelný výběr (#attachments) JS při odeslání rozdělí do attachment_1..5. -->
          <div hidden>
            <input type="file" name="attachment_1"><input type="file" name="attachment_2"><input type="file" name="attachment_3"><input type="file" name="attachment_4"><input type="file" name="attachment_5">
          </div>
          <div class="field">
            <span class="label" id="attachments-label">Přílohy <span class="opt">(nepovinné, max. 5 souborů, celkem 7 MB)</span></span>
            <div class="file-upload-zone" id="fileUploadZone">
              <input type="file" id="attachments" multiple aria-labelledby="attachments-label" aria-describedby="attachments-hint" accept=".step,.stp,.iges,.igs,.stl,.obj,.3mf,.dxf,.dwg,.pdf,.svg,.jpg,.jpeg,.png">
              ${icon('upload')}
              <p class="file-upload-text"><strong>Přetáhněte soubory sem</strong> nebo klikněte pro výběr</p>
              <p class="file-upload-hint" id="attachments-hint">STEP · IGES · STL · OBJ · 3MF · DXF · DWG · PDF · SVG · JPG · PNG</p>
              <p class="file-upload-warning" id="fileUploadWarning" hidden></p>
            </div>
            <div class="file-list" id="fileList"></div>
            <p class="field-hint">Větší soubory pošlete odkazem (např. Úschovna, Google Drive) v popisu zadání.</p>
          </div>
        </fieldset>

        <fieldset>
          <legend>Kontaktní údaje</legend>
          <div class="form-row">
            <div class="field">
              <label for="name">Jméno a příjmení <span class="req" aria-hidden="true">*</span></label>
              <input type="text" id="name" name="jmeno" autocomplete="name" required aria-describedby="name-err">
              ${err('name')}
            </div>
            <div class="field">
              <label for="company">Firma <span class="opt">(nepovinné)</span></label>
              <input type="text" id="company" name="firma" autocomplete="organization">
            </div>
          </div>
          <div class="form-row">
            <div class="field">
              <label for="email">E-mail <span class="req" aria-hidden="true">*</span></label>
              <input type="email" id="email" name="email" autocomplete="email" required aria-describedby="email-err">
              ${err('email')}
            </div>
            <div class="field">
              <label for="phone">Telefon <span class="opt">(nepovinné)</span></label>
              <input type="tel" id="phone" name="telefon" autocomplete="tel" placeholder="+420">
            </div>
          </div>
        </fieldset>

        ${consent}
        <button type="submit" class="btn btn-primary btn-lg form-submit">Odeslat poptávku</button>
        <div class="form-status" role="status" aria-live="polite" hidden></div>
        
      </form>
    </div>
  </div>
</section>`,
};

const kontakt = {
  file: 'kontakt.html', path: '/kontakt.html', nav: 'kontakt', priority: 0.7, changefreq: 'yearly',
  title: 'Kontakt — VectoFab | Ing. Marek Petschenka',
  description: `Kontakt – Ing. Marek Petschenka, VectoFab: telefon ${BRAND.phone}, e-mail a kontaktní formulář. Provozovna ${BRAND.street}, ${BRAND.city} (Vysočina). Zakázky z celé ČR.`,
  breadcrumbs: [['Kontakt', '/kontakt.html']],
  body: `
${pageHero({ crumbs: [['Kontakt']], eyebrow: 'Spojte se se mnou', title: 'Kontaktujte <span class="gradient-text">mě</span>', lead: 'Máte otázku nebo projekt na mysli? Neváhejte mě kontaktovat — rád se ozvu co nejdříve.' })}

<section class="section">
  <div class="container split">
    <div class="stack">
      <h2 style="font-size:1.35rem">Kontaktní informace</h2>
      <p class="muted">Pro rychlou odpověď volejte nebo pište e-mailem. Pro projektové poptávky použijte poptávkový formulář.</p>
      ${contactRows}
      <div class="contact-row">${ico('pin')}<div><small>Adresa</small><span>${BRAND.street}, ${BRAND.postal} ${BRAND.city}</span></div></div>
      <div class="card" style="margin-top:1rem">
        <h3 style="font-size:1rem">Fakturační údaje</h3>
        <dl class="spec-list" style="margin-top:.5rem">
          <div><dt>Jméno</dt><dd>${BRAND.owner}</dd></div>
          <div><dt>IČO</dt><dd>${BRAND.ico}</dd></div>
          <div><dt>Sídlo</dt><dd>${BRAND.street}, ${BRAND.postal} ${BRAND.city}</dd></div>
        </dl>
      </div>
    </div>

    <div class="form-card">
      <h2>Napište mi</h2>
      <p>Pro projektové poptávky použijte <a href="poptavka.html" style="color:var(--accent-text)">poptávkový formulář</a>. Zde pro obecné dotazy.</p>
      <form id="contactForm" class="form js-validate" method="POST" action="https://api.web3forms.com/submit" novalidate>
        <input type="hidden" name="access_key" value="c9658dc9-225a-4a74-9c96-5620803da1c0">
        <input type="hidden" name="subject" value="Nová zpráva z webu VectoFab">
        <input type="hidden" name="from_name" value="VectoFab – web">
        <input type="hidden" name="cc" value="petschenkamara@seznam.cz">
        <input type="checkbox" name="botcheck" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="form-row">
          <div class="field">
            <label for="c-name">Jméno a příjmení <span class="req" aria-hidden="true">*</span></label>
            <input type="text" id="c-name" name="name" autocomplete="name" required aria-describedby="c-name-err">
            ${err('c-name')}
          </div>
          <div class="field">
            <label for="c-email">E-mail <span class="req" aria-hidden="true">*</span></label>
            <input type="email" id="c-email" name="email" autocomplete="email" required aria-describedby="c-email-err">
            ${err('c-email')}
          </div>
        </div>
        <div class="form-row">
          <div class="field">
            <label for="c-phone">Telefon <span class="opt">(nepovinné)</span></label>
            <input type="tel" id="c-phone" name="phone" autocomplete="tel" placeholder="+420">
          </div>
          <div class="field">
            <label for="c-topic">Předmět</label>
            <select id="c-topic" name="tema">${opt([['info', 'Obecný dotaz'], ['poptavka', 'Poptávka zakázky'], ['cena', 'Dotaz na cenu'], ['technicke', 'Technická konzultace'], ['mkp', 'MKP analýza'], ['jine', 'Jiné']], 'Vyberte téma…')}</select>
          </div>
        </div>
        <div class="field">
          <label for="c-message">Zpráva <span class="req" aria-hidden="true">*</span></label>
          <textarea id="c-message" name="message" rows="6" required minlength="10" aria-describedby="c-message-err"></textarea>
          ${err('c-message')}
        </div>
        ${consent.replace(/id="souhlas"/, 'id="c-souhlas"').replace(/souhlas-err/g, 'c-souhlas-err')}
        <button type="submit" class="btn btn-primary btn-lg form-submit">Odeslat zprávu</button>
        <div class="form-status" role="status" aria-live="polite" hidden></div>
      </form>
    </div>
  </div>
</section>

<section class="section section--tight" style="padding-top:0">
  <div class="container">
    <div class="map-box" data-map="https://maps.google.com/maps?q=V%C4%9B%C5%BEnice+25%2C+588+27+Jamn%C3%A9+u+Jihlavy&amp;output=embed&amp;hl=cs&amp;z=13">
      <div>
        <p>Mapa se načte ze služby Google Maps až po kliknutí.</p>
        <div class="btn-row" style="justify-content:center">
          <button type="button" class="btn btn-ghost btn-sm" data-map-load>${icon('pin')} Zobrazit mapu</button>
          <a class="btn btn-ghost btn-sm" href="https://mapy.cz/zakladni?q=V%C4%9B%C5%BEnice%2025%2C%20Jamn%C3%A9" target="_blank" rel="noopener noreferrer">Otevřít v Mapy.cz</a>
        </div>
      </div>
    </div>
  </div>
</section>`,
};

export default [poptavka, kontakt];
