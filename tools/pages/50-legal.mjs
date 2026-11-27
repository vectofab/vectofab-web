import { pageHero } from '../partials.mjs';
import { BRAND } from '../site.config.mjs';

const ROWS = [
  ['Vyřízení poptávky a příprava nabídky', 'Opatření před uzavřením smlouvy na žádost subjektu (čl. 6 odst. 1 písm. b) GDPR)', '6 měsíců od zaslání nabídky, nedojde-li k uzavření smlouvy'],
  ['Realizace zakázky a komunikace v jejím průběhu', 'Plnění smlouvy (čl. 6 odst. 1 písm. b) GDPR)', 'Po dobu trvání zakázky a 3 roky po jejím skončení'],
  ['Odpověď na dotaz z kontaktního formuláře', 'Oprávněný zájem (čl. 6 odst. 1 písm. f) GDPR)', '12 měsíců od vyřízení dotazu'],
  ['Plnění zákonných povinností (daňová evidence)', 'Právní povinnost (čl. 6 odst. 1 písm. c) GDPR)', 'Po dobu stanovenou právními předpisy'],
];

export default {
  file: 'gdpr.html', path: '/gdpr.html', nav: '', priority: 0.3, changefreq: 'yearly',
  title: 'Zpracování osobních údajů | VectoFab',
  description: 'Informace o zpracování osobních údajů na webu VectoFab podle nařízení (EU) 2016/679 (GDPR): správce, účely, příjemci, doba uchování a vaše práva.',
  breadcrumbs: [['Zpracování osobních údajů', '/gdpr.html']],
  body: `
${pageHero({ crumbs: [['Zpracování osobních údajů']], eyebrow: 'GDPR', title: 'Zpracování osobních údajů', lead: 'Informace podle nařízení Evropského parlamentu a Rady (EU) 2016/679 (GDPR). Zpracovávám jen údaje nezbytné k vyřízení vašich dotazů a zakázek a neprodávám je třetím stranám.' })}

<section class="section">
  <div class="container">
    <div class="prose" style="max-width:820px">
      <h2>1. Správce osobních údajů</h2>
      <p>Správcem je <strong>${BRAND.owner}</strong>, podnikající pod obchodní značkou VectoFab, IČO ${BRAND.ico}, se sídlem ${BRAND.street}, ${BRAND.postal} ${BRAND.city}. Kontakt: telefon ${BRAND.phone}, e-mail <a href="kontakt.html" data-email-link><span data-email-text>uvedený na stránce Kontakt</span></a>.</p>
      <p>Správce nejmenoval pověřence pro ochranu osobních údajů, protože mu tato povinnost nevzniká.</p>

      <h2>2. Jaké údaje zpracovávám</h2>
      <ul>
        <li><strong>Identifikační a kontaktní údaje:</strong> jméno a příjmení, e-mail, telefon, případně název firmy.</li>
        <li><strong>Obsah komunikace:</strong> text zprávy či poptávky a údaje o zakázce (rozměry, materiál, termín, rozpočet).</li>
        <li><strong>Přiložené soubory:</strong> modely, výkresy, fotografie a další technické podklady.</li>
      </ul>
      <p>Nezpracovávám zvláštní kategorie osobních údajů podle čl. 9 GDPR. Do příloh prosím nevkládejte osobní údaje, které k vyřízení zakázky nejsou potřeba.</p>

      <h2>3. Účel, právní základ a doba uchování</h2>
      <div class="table-scroll"><table class="data-table"><thead><tr><th scope="col">Účel</th><th scope="col">Právní základ</th><th scope="col">Doba uchování</th></tr></thead><tbody>${ROWS.map((r) => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>

      <h2>4. Příjemci a zpracovatelé</h2>
      <p>Údaje nepředávám třetím stranám pro marketingové účely. K technickému zajištění webu využívám tyto zpracovatele:</p>
      <ul>
        <li><strong>Netlify, Inc.</strong> (USA) – hosting webu a příjem poptávkového formuláře včetně příloh. Předání do USA probíhá v rámci EU–US Data Privacy Framework, případně na základě standardních smluvních doložek.</li>
        <li><strong>Web3Forms</strong> – doručení zprávy z kontaktního formuláře na e-mail správce.</li>
        <li><strong>Google LLC</strong> – mapa na stránce Kontakt, načte se pouze po vašem kliknutí.</li>
        <li><strong>Poskytovatel e-mailové schránky</strong> správce – doručení a uchování e-mailové komunikace.</li>
      </ul>

      <h2>5. Cookies a měření návštěvnosti</h2>
      <p>Web nepoužívá analytické ani marketingové cookies a neměří návštěvnost. Prvky webu se načítají z vlastního serveru. Pokud na stránce Kontakt kliknete na „Zobrazit mapu“, načte se obsah služby Google Maps, která může ukládat vlastní cookies podle podmínek společnosti Google.</p>

      <h2>6. Vaše práva</h2>
      <ul>
        <li>právo na přístup k osobním údajům,</li>
        <li>právo na opravu nepřesných či doplnění neúplných údajů,</li>
        <li>právo na výmaz, pokud odpadl důvod zpracování,</li>
        <li>právo na omezení zpracování,</li>
        <li>právo na přenositelnost údajů,</li>
        <li>právo vznést námitku proti zpracování na základě oprávněného zájmu,</li>
        <li>právo podat stížnost u dozorového úřadu: Úřad pro ochranu osobních údajů, Pplk. Sochora 27, 170 00 Praha 7, <a href="https://uoou.gov.cz" target="_blank" rel="noopener noreferrer">uoou.gov.cz</a>.</li>
      </ul>
      <p>Práva můžete uplatnit e-mailem, telefonicky nebo písemně na adrese sídla. Na žádost odpovím bez zbytečného odkladu, nejpozději do jednoho měsíce.</p>

      <h2>7. Zabezpečení</h2>
      <ul>
        <li>web je dostupný pouze přes šifrované spojení HTTPS,</li>
        <li>přístup do administrace webu je chráněn přihlášením,</li>
        <li>k údajům z formulářů má přístup pouze správce.</li>
      </ul>
      <p class="muted">Poslední aktualizace: 26. listopadu 2026.</p>
    </div>
  </div>
</section>`,
};
