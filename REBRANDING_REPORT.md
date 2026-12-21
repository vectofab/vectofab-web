# Rebranding PrintLab → VectoFab — report

Datum: 26. 11. 2026 · Větev: `claude/printlab-vectofab-rebranding-7042bb` · Záloha: tag `backup/pre-vectofab-2026-11-26` (= commit `f421d93`, poslední stav PrintLab)

> **Nic nebylo nasazeno ani pushnuto.** Merge do `main`, push a nasazení na Netlify jsou rozhodnutím majitele (viz kap. G).
> Rollback: `git checkout backup/pre-vectofab-2026-11-26` nebo nemergovat větev.
## Revize 16 – užší logo v hlavičce (21. 12. 2026)
- Nápis VECTOFAB v hlavičce byl roztažený do šířky podtitulku (flex stretch) – opraveno, nápis má přirozený poměr (162 × 16 px).
- Podtitulek se na tabletu a PC zalamuje do dvou řádků pod nápis; celé logo v hlavičce 359 → 263 px. Na telefonu (≤ 600 px) jen symbol + nápis.
- ASSET_VERSION 18.

## Revize 15 – Snapmaker U1 a příběh značky (21. 12. 2026)
- Panel „Moje tiskárny“ (úvod + O mně): nová první záložka Snapmaker U1 s parametry z oficiální stránky výrobce (snapmaker.com/en-EU/snapmaker-u1/specs): 270 × 270 × 270 mm, 4 tiskové hlavy, až 500 mm/s / 20 000 mm/s², tryska 300 °C, podložka 100 °C, PLA/PETG/TPU/PVA/PCTG (ABS/ASA/PA/PC jen s volitelným horním krytem – neuvedeno).
- Náhled: fotografie od majitele `img/snapmaker-u1.jpg` (upraveno na 16 : 9, 1200 × 675) se štítkem „Nové“; ilustrace SVG odstraněna. ASSET_VERSION 17.
- Služby: tři tiskárny, vícebarevný/vícemateriálový tisk, rozpustné podpory PVA, štítky PCTG a PVA; uzavřená komora upřesněna jen na A350T a AD5X.
- O mně: věta v bio, dovednost „Vícemateriálový tisk“, milník „Snapmaker U1“ a „Z PRINT LAB je VectoFab“, nová sekce „Rebranding“ s logem a významem názvu (Vecto/Fab) a loga – k ověření majitelem.
- ASSET_VERSION 16.

## Revize 14 – čitelnost na všech zařízeních (21. 12. 2026)
Audit všech 10 stránek při šířkách 320–1920 px (telefony 320/360/375/390/414/430, tablety 600/768/820/1024, PC 1280/1440/1920).
- Opraveno: hlavička přetékala o 31 px při 381–440 px (iPhone 12–15, 390 px) kvůli podtitulku značky – podtitulek se do 600 px skrývá.
- Opraveno: drobné popisky 9–11,5 px (podtitulek, štítky, hlavičky tabulek, patička, formulář, galerie) zvětšeny na min. 12 px.
- Opraveno (telefony): větší dotykové plochy odkazů v patičce a drobečkové navigaci, zaškrtávací pole 22 px.
- Opraveno (PC): dlouhé řádky upozornění, ceníku a lišty o rebrandingu omezeny na ~75 znaků.
- Výsledek: žádné vodorovné přetečení, žádný text pod 12 px; ověřeno v náhledu (375 / 768 / 1440 px). ASSET_VERSION 15.

## Revize 13 – GitHub a kontrola e-mailů (28. 11. 2026)
- GitHub `vectofab/vectofab-web`: popis „Web VectoFab – CAD konstrukce, MKP simulace, 3D tisk a laserové gravírování“, web https://vectofab.cz.
- Lokální `origin` přepnut na `https://github.com/vectofab/vectofab-web.git` (ověřeno `git ls-remote`).
- Web: viditelný kontakt všude `info@vectofab.cz` (skládá `js/main.js`); v kódu žádný gmail ani print-lab. Web3Forms `cc` = petschenkamara@seznam.cz (záměrně).
- MX vectofab.cz → Seznam Email Profi (schránka info@ existuje na úrovni DNS).
- Netlify formuláře: info@vectofab.cz (všechny formuláře) + gmail a seznam (poptávka) – beze změny.
- Netlify upozornění na nasazení (deploy request pending/accepted/rejected): přepnuto z cadprintlab.25@gmail.com na info@vectofab.cz (ověřeno po obnovení stránky). Upozornění „Deploy succeeded/failed“ nastavené není – v Netlify je e-mail spouštěný nasazením jen v tarifu Pro ($20/měs.), proto nepřidáno.
- Web3Forms (příjemce kontaktního formuláře) nelze ověřit bez přihlášení k účtu.

## Revize 12 – kontrola Netlify / GitHub (27. 11. 2026)

- Netlify: tým „VECTOFAB | Ing. Marek Petschenka“, projekt vectofab, primární doména vectofab.cz, www → primární, Let’s Encrypt do 25. 2. 2027, Identity jen na pozvánku, žádné proměnné prostředí, produkční větev main.
- Opraveno: propojený repozitář i Git Gateway přepojené na vectofab/vectofab-web (Git Gateway vypnut a znovu zapnut, nový token). Endpoint /.netlify/git odpovídá (401 bez přihlášení), ukládání v CMS netestováno.
- Upozornění: deploy → cadprintlab.25@gmail.com; formulář poptavka → gmail + seznam + info@vectofab.cz (všechny formuláře).
- GitHub vectofab/vectofab-web je veřejný, popis „html web sites“, bez odkazu na web.

## Revize 11 – vlastní doména vectofab.cz (27. 11. 2026)

- Ověřeno: DNS u Forpsi, vectofab.cz → Netlify (A 75.2.60.5), www → CNAME vectofab.netlify.app, platný HTTPS certifikát, www a http se přesměrovávají na https://vectofab.cz.
- `SITE_URL` = https://vectofab.cz; v `netlify.toml` zapnuto 301 přesměrování vectofab.netlify.app → vectofab.cz (Netlify ho samo nedělalo).

## Revize 10 – nová adresa webu (27. 11. 2026)

- Web na Netlify byl přejmenován, print-lab.netlify.app už neexistuje. `SITE_URL` je teď https://vectofab.netlify.app (canonical, OG, sitemap, robots, šablona přesměrování v `netlify.toml`).
- PASS: na živém webu ověřené canonical, og:url, og:image, sitemap a robots.

## Revize 9 – úpravy dle CMO (27. 11. 2026)

- Štítek v hero: „CAD · 3D tisk · Laser · MKP simulace“ (bez slova „Dostupný“).
- Podtitul v hlavičce: „ING. MAREK PETSCHENKA | ENGINEERING & PROTOTYPING“ (šablona i `data/settings.json`).
- Hlavní tlačítko: „Nezávazná poptávka →“ bez ikony telefonu, odkaz na `poptavka.html` (na úvodu formulář není, kotva `#poptavka` by nikam nevedla).
- 3. statistika: „CoreXY · FDM 3D tisk (600 mm/s)“ (Flashforge AD5X).
- `ASSET_VERSION` 14. PASS: 375 a 1280 px bez přetečení, štítek na mobilu na jednom řádku.

## Revize 8 – hero grafika (27. 11. 2026)

- 4 karty (1 služba = 1 karta): 3D tisk až 600 mm/s · CAD Fusion 360 · ZW CAD · Gravírování 340 × 340 mm · MKP Napětí · deformace; středy karet přesně na kružnici v úhlech 45/135/225/315°.
- Logo v hero bliká (pulz záře + krátký záblesk), i při omezení animací v systému.
- `ASSET_VERSION` 13. PASS: 1440/1024/820 px bez přetečení a překryvu s textem; pod 768 px karty skryté jako dříve.

## Revize 7 – další animace (27. 11. 2026)

- Linka pod položkami menu, natočení loga při najetí, posun odkazů v patičce, pomalý odlesk zvýrazněného textu, šipka a štítky karet, pulz štítku „Nová služba“, vlnka u ikon výhod, zvednutí statistik.
- CTA blok: pohyblivá síť a pulzující linka; plynulé přepnutí panelu tiskáren; zvednutí dovedností; časová osa s kosočtverci a oranžovou linkou kreslenou při scrollu.
- Postupné zobrazení položek při scrollu (časová osa, dovednosti, výhody, seznamy, řádky ceníku) přes CSS `animation-timeline: view()`; prohlížeče bez podpory zobrazí obsah hned.
- `ASSET_VERSION` 12. PASS: build, žádné přetečení při 375 px na 10 stránkách, animace ověřené v náhledu.



## Revize 6 – MKP v textech (27. 11. 2026)

- MKP doplněno do popisu v hero (šablona i `data/hero.json`), karty CAD na úvodu, sekce „Proč vybrat“, seznamu CAD služeb na `sluzby.html`, podtitulu a bio na `o-mne.html` (vč. dovedností a časové osy).
- Zmínka o diplomové práci (pevnostní analýza humerální dlahy) vychází z existující časové osy; nic nového se nevymýšlí.
- PASS: build, validní JSON, bez přetečení, texty se v náhledu zobrazují.

## Revize 5 – nové logo VectoFab (26. 11. 2026)

- Zdroj: `img/brand/zdroj/` (5 variant dodaných majitelem).
- **01 barevné 2D (hlavní):** ořezáno a rozděleno na symbol VF (`vectofab-symbol.webp` – hlavička, hero, záhlaví podstránek, administrace, favicony a ikony aplikace) a wordmark (`vectofab-wordmark.webp` – hlavička); celé logo (`vectofab-logo.webp`) v patičce.
- **03 3D embossed:** obrázek pro sdílení `og-image.jpg` (1200×630, logo celé, okraje doplněny rozostřeným pozadím).
- **04 / 05 mono bílé / černé:** ořezané PNG v `img/brand/` pro tisk a dokumenty. **02** ponecháno jako zdroj (na webu nahrazeno průhlednou variantou 01).
- Původní logo PrintLab (tisková hlava nad krychlí) odstraněno.

## Revize 4 – finální vizuál B · Graphite (26. 11. 2026)

- Ze tří navržených variant (A Blueprint, B Graphite, C Clean) majitel vybral **B · Graphite**: celý web v grafitových odstínech (`#0D0F12` / `#171A1F`), oranžový akcent `#FF6B1A`, tenké linky, bez září a blikání, štítky sekcí a čísla v monospace písmu, ostřejší rohy.
- Vizuál je zapracován na konec `css/style.css` (přepisuje tokeny); náhledový přepínač a nepoužité varianty jsou odstraněny.
- Barva prohlížeče / manifestu a OG obrázek přebarveny do grafitu. Logo, animace hero (kruhy, plovoucí karty), rozevírací menu Služby a texty beze změny.

## Revize 3 (26. 11. 2026)

- **Logo:** vráceno původní logo (tisková hlava nad krychlí v kruhu, modro-oranžové) – v hlavičce barevné, v hero a záhlaví podstránek bílé. Z něj vygenerovány favicony, ikony a OG obrázek. Symbol „V“ odstraněn.
- **Původní vizuál a animace:** aktivní položka menu jako oranžová pilulka, oranžová linka pod hlavičkou po scrollu, záře loga, blikající štítky sekcí (pilulky s tečkou), záhlaví podstránek s rotujícími kruhy a blikajícím logem, pulzující tlačítka ve výzvách k akci. Rozevírací menu Služby zachováno.
- **Texty:** všude 1. osoba jednotného čísla; stránka MKP přepsána a zkrácena (~ polovina délky).
- **Zarovnání:** nadpisy sekcí jednotně na střed, karty služeb se stejnou výškou a štítky/odkazy zarovnanými dole, odrážky jako oranžové fajfky.
- **E-mail:** všude **info@vectofab.cz** (web, schema.org, CMS nastavení). ⚠️ Schránka musí existovat před nasazením – jinak zprávy nedojdou. Kopie z kontaktního formuláře (pole cc ve Web3Forms) zůstává na soukromou adresu; e-mail pro doručování Web3Forms a notifikace Netlify Forms je potřeba změnit v jejich účtech.
- **Písmo:** původní Inter (text) a Space Grotesk (nadpisy) jsou hostované lokálně v `fonts/` (WOFF2, latin + latin-ext pro češtinu, ~170 kB, licence SIL OFL 1.1) – žádné požadavky na Google.

## Revize 2 (na přání majitele, 26. 11. 2026)

- **Barvy:** vrácena původní paleta – navy `#1A2355`/`#111844`, oranžová `#F97316`, modrá `#3B82F6`, světlé obsahové sekce.
- **Úvodní obrazovka:** vrácena původní animace (plovoucí orby, 3 rotující kruhy kolem loga, plovoucí karty s parametry, zelený blikající štítek, počítadla). Uprostřed je nové logo VectoFab, přibyla **karta „MKP simulace“**.
- **Pořadí služeb všude:** 3D tisk → CAD konstrukce → Laserové gravírování → MKP / FEM analýzy.
- **Texty:** vráceny původní texty a popisy (úvod, služby, fotogalerie, ceník, o mně, poptávka, kontakt, patička, navigace); název PrintLab nahrazen VectoFab. **Nové texty jsou jen u MKP/FEM** (karta na úvodu, sekce na stránce Služby, samostatná stránka `mkp-analyza.html`, řádek v ceníku, volba ve formulářích).
- **Struktura:** vráceny původní URL `o-mne.html`, `fotogalerie.html`, `gdpr.html` a původní navigace (Úvod, O mně, Služby ▾, Fotogalerie, Ceník, Poptávka, Kontakt) → **301 přesměrování nejsou potřeba**. Samostatné stránky CAD / 3D tisk / laser zrušeny (obsah je zpět na `sluzby.html#print|#cad|#laser`), zůstává jen `mkp-analyza.html`.
- **Ponechané věcné opravy původních textů:** „systém AMS“ → „systém IFS“ (AD5X), překlep „filametu“, ceník: nadpis „Materiál zahrnut“ → „Cena materiálu“ (původně odporoval textu pod ním).
- **Ponecháno z rebrandingu:** validace a nová pole formulářů, souhlas se zpracováním údajů, oprava XSS, mapa na kliknutí, galerie z CMS, SEO metadata, CSP, logo a favicony, aktualizovaný text GDPR (Web3Forms, mapa, bez cookies).
- **Původní tvrzení vrácena dle přání majitele** (zvážit jejich podložení): „100% spokojenost zákazníků“, „7+ let zkušeností“, „obě tiskárny mají uzavřenou komoru“, „přesnost ±0,2 mm“, „rozlišení laseru 0,02 × 0,02 mm“.

> Kapitoly B–C níže popisují první verzi rebrandingu; tam, kde se liší, platí tato revize.

---

## A. Původní stav

| Oblast | Zjištění |
|---|---|
| Technologie | Statický web (HTML/CSS/vanilla JS), Netlify (`publish="."`, bez buildu), Decap CMS + Netlify Identity, data v `data/*.json` |
| Struktura | 8 stránek: index, o-mne, sluzby, fotogalerie, cenik, poptavka, kontakt, gdpr; header/footer ručně duplikované v každém souboru |
| Formuláře | Poptávka → Netlify Forms (přílohy přes `attachment_1..5`), Kontakt → Web3Forms |
| Externí služby | Google Fonts (Inter, Space Grotesk), Google Maps iframe (načítán vždy), Netlify Identity widget na **každé** stránce, unpkg (admin) |

**Kritické / vysoké problémy**
1. **Formuláře bez validace** – `novalidate` + JS bez `checkValidity()` → šlo odeslat prázdnou poptávku.
2. **XSS přes název přílohy** – `file.name` vkládán do `innerHTML` (self-XSS, souborem s názvem `<img onerror…>`).
3. **Galerie z CMS se nezobrazovala** – CMS vytváří `data/gallery/*.json`, ale `gallery-manifest.json` se ručně neaktualizoval → nové položky nikdy neviditelné.
4. **Nepodložená tvrzení** – „100% spokojenost zákazníků“, statistiky „500+ projektů“ v `hero.json`, „systém AMS“ (patří jiné tiskárně, AD5X má IFS), „obě tiskárny mají uzavřenou komoru“ (neověřeno).
5. **Rozpory v obsahu** – ceník: nadpis „Materiál zahrnut“ vs. text „ceny nezahrnují materiál“; GDPR neuvádělo Web3Forms; „Carl Zeiss Jena Ni 020A“ je nivelační přístroj.

**UX / SEO / technický dluh**
- Chybějící dedikované stránky služeb (vše na jedné stránce), žádná MKP/FEM služba.
- Logo SVG 2× 120 kB (vložený rastr), favicon jako text „PL“ v data URI, OG obrázek = fotka tiskárny.
- Google Fonts z CDN (GDPR riziko, blokující request), Identity widget (~70 kB JS) na každé stránce.
- Automaticky rotující záložky tiskáren (WCAG 2.2.2), chybějící skip-link, mobilní menu bez `aria-expanded`/Esc.
- Hero statistiky a texty první osobou nekonzistentní se značkou; překlepy („filametu“).
- Fotografie až 852 kB; nevyužité soubory `test.txt`, staré logo.

---

## B. Provedené změny

### Značka a vizuální identita
- **Název:** VectoFab (text), VECTOFAB (wordmark, „FAB“ oranžově). Positioning: **„VectoFab | Konstrukce, simulace a digitální výroba“**.
- **Logo (SVG, přechodné-finální):** symbol „V“ tvořený dvěma vektory s řídicími body (CAD) a uzlem (výroba); čárkovaná konstrukční čára. Soubory v `img/brand/`:
  `vectofab-symbol.svg`, `vectofab-symbol-light.svg`, `vectofab-logo-dark.svg`, `vectofab-logo-light.svg`, `/favicon.svg`, `/favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png`, `icon-maskable-512.png`, `og-image.png` (1200×630).
  ⚠️ Wordmark v SVG souborech používá systémové písmo (Bahnschrift) – pro tisk/externí použití doporučeno převést text na křivky v grafickém editoru.
- **Paleta (na přání majitele zachována původní modro-černo-oranžová):** tmavě modrá navy `#1A2355` / `#111844` (hlavička, hero, záhlaví stránek, CTA, patička), světlé obsahové sekce `#FFFFFF` / `#F0F4FB`, text `#1A2355` / `#4A5A78`, akcent oranžová `#F97316` (+ `#FB923C`), doplňková modrá `#3B82F6`. Pro čitelnost (WCAG AA) se oranžový *text* na světlém pozadí vykresluje tmavším odstínem `#C2410C` a tlačítka mají tmavý text místo bílého.
- **Typografie:** systémové písmo (Segoe UI Variable / SF / Roboto) + monospace pro technické popisky. Žádné externí fonty → rychlejší a bez přenosu dat Googlu.
- **Grafické prvky:** navy zóny s oranžovou a modrou září (jako původní web), jemná technická mřížka, kótovací prvky, číslování 01–04, ilustrativní **MKP vizualizace v SVG** (L-konzola, mapa napětí von Mises, deformovaný tvar, legenda) – výslovně označená jako ilustrativní.

### Architektura a kód
- **Generátor stránek** `tools/build.mjs` (Node, 0 závislostí): sdílený `<head>`/hlavička/patička/SEO na jednom místě, generuje HTML, `sitemap.xml`, `robots.txt`, `gallery-manifest.json`. Hosting zůstává statický – vygenerované HTML je v repozitáři.
- **Nový `css/style.css`** (design system s tokeny, 75 kB → 46 kB), **nový `js/main.js`**, upravený `js/cms-loader.js`.
- Netlify build: `command = "node tools/gallery-manifest.mjs"` → **oprava galerie z CMS**.
- Odstraněno: `test.txt`, staré logo (2× 120 kB), `fotogalerie.html`, `o-mne.html`, `gdpr.html` (nahrazeny + 301).

### Funkce
| Funkce | Stav |
|---|---|
| Poptávkový formulář | Výběr služby (CAD / MKP / 3D tisk / laser / kombinace / jiné), typ projektu, popis, rozměry, materiál (datalist), počet kusů, termín, rozpočet, firma, přílohy (5 souborů / 7 MB, whitelist formátů), souhlas, honeypot. **Validace** s českými hláškami, `aria-invalid`, fokus na první chybu, stavová hláška `role=status`. Předvýběr služby z URL `poptavka.html?sluzba=mkp`. Netlify Forms zachováno. |
| Kontaktní formulář | Web3Forms zachováno, přidána validace a souhlas; předmět „Nová zpráva z webu VectoFab“. |
| Přílohy | Výpis přes DOM API (oprava XSS), kontrola formátu, odebrání souboru s přístupným popiskem. |
| Galerie / Realizace | Statické vykreslení při buildu (SEO, funguje bez JS) + CMS načítání; filtry přes `hidden`; lightbox s ovládáním klávesnicí, návratem fokusu. |
| Záložky zařízení | ARIA tabs, šipky, bez automatické rotace. |
| Mobilní menu | `aria-expanded`, Esc, zavření po kliknutí, zámek scrollu, podmenu služeb. |
| Mapa | Načte se až po kliknutí (soukromí + výkon), alternativa Mapy.cz. |
| Netlify Identity | Načítá se jen při odkazu z pozvánky/obnovy hesla. |
| Kalkulačka ceny | Zachována, výstup přes `textContent`. |
| Recenze z CMS | Zachovány (sekce skrytá, dokud nejsou data). |

### SEO
- Unikátní title (≤ 60 znaků) a description (130–170) na každé stránce, 1× H1, canonical, Open Graph + Twitter, `og:image` PNG 1200×630, `theme-color`, manifest.
- Schema.org: `ProfessionalService` (LocalBusiness) s ověřenými údaji z webu, `WebSite`, `Service` pro 4 služby, `BreadcrumbList`, `FAQPage` (MKP a služby), `Person` (O studiu). JSON-LD validní (JSON.parse).
- Nové URL pro témata: `cad-konstrukce.html`, `mkp-analyza.html`, `3d-tisk.html`, `laserove-gravirovani.html`.
- **301 přesměrování:** `fotogalerie(.html)` → `realizace.html`, `o-mne(.html)` → `o-studiu.html`, `gdpr(.html)` → `zpracovani-osobnich-udaju.html`. Staré kotvy `sluzby.html#print|#laser|#cad|#suseni` dál fungují.
- `robots.txt` + `sitemap.xml` generované; `google832fce806388e859.html` (ověření Search Console) ponechán.

### Performance
- Úvodní stránka: 7 požadavků, **0 externích** (dříve Google Fonts ×2, Identity widget, Maps preconnect).
- Fotografie optimalizovány (EXIF orientace, max 1600 px, progresivní JPEG): 5,0 MB → 4,2 MB; portrét PNG 381 kB → WebP.
- `width/height` u obrázků, `loading="lazy"`, `decoding="async"`; LCP text v hero bez animace.

### Accessibility
Skip-link, `:focus-visible`, sémantické landmarky, drobečková navigace s `aria-current`, labely + `aria-describedby` u polí, kontrast AA, `prefers-reduced-motion` (vypne animace i SVG kreslení), ovládání galerie a záložek klávesnicí, `alt` u všech obrázků.

### Security
- **CSP** pro veřejné stránky (meta, generováno): `default-src 'self'`, skripty jen vlastní + hash jediného inline skriptu, `connect/form-action` jen Web3Forms, `object-src 'none'`, `base-uri 'self'`. Admin má CSP oddělenou (nerozbije Decap CMS).
- HTTP hlavičky zachovány (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy); zastaralá `X-XSS-Protection` odstraněna.
- Oprava XSS v přílohách; whitelist formátů; honeypoty; `noopener` u externích odkazů.
- Web3Forms `access_key` je veřejný klíč z principu služby (není secret). Žádné tajné klíče v kódu.

---

## C. Nová struktura webu

| Stránka | URL | Účel / konverzní cíl |
|---|---|---|
| Úvod | `/` | Positioning, 4 služby, proces, kompetence + zařízení, realizace, CTA → poptávka |
| Služby | `/sluzby.html` | Rozcestník + kombinace služeb → detail / poptávka |
| CAD konstrukce | `/cad-konstrukce.html` | Detail služby → poptávka `?sluzba=cad` |
| MKP / FEM analýzy | `/mkp-analyza.html` | Detail nové služby → „Poptat MKP analýzu“ `?sluzba=mkp` |
| 3D tisk | `/3d-tisk.html` | Detail, materiály, limity → poptávka `?sluzba=tisk` |
| Laserové gravírování | `/laserove-gravirovani.html` | Detail, příprava grafiky → poptávka `?sluzba=laser` |
| Realizace | `/realizace.html` | Důvěra (16 reálných zakázek) → poptávka |
| Ceník | `/cenik.html` | Orientační ceny + kalkulačka → poptávka |
| O studiu | `/o-studiu.html` | Kdo za studiem stojí, přístup, zkušenosti, zařízení → kontakt |
| Poptávka | `/poptavka.html` | Hlavní konverze (formulář s přílohami) |
| Kontakt | `/kontakt.html` | Kontakty, fakturační údaje, formulář, mapa |
| Zpracování os. údajů | `/zpracovani-osobnich-udaju.html` | GDPR (aktualizováno: Web3Forms, mapa na kliknutí, bez cookies) |
| 404 | `/404.html` | Navigace zpět (noindex) |
| Admin | `/admin/` | Decap CMS (přebarveno na VectoFab, odstraněna nepoužívaná pole „statistiky“ a „hero obrázek“, přidána kategorie MKP) |

---

## D. Služby

- **CAD konstrukce** – 3D modely a sestavy, převod podkladů do 3D, úpravy modelů, konstrukční návrh a optimalizace (DFM), výkresová dokumentace, příprava pro 3D tisk. Fusion 360, ZWCAD (dle podkladů projektu).
- **MKP / FEM analýzy (nová)** – standardně lineární statika: von Mises, hlavní napětí, deformace/posunutí, reakce, tuhost, bezpečnost k mezi kluzu, kritická místa, porovnání variant, optimalizace geometrie. Kontakty, nelinearity, vzpěr, modální a tepelné úlohy **jen po individuálním posouzení**. Popsán 12krokový workflow, vstupní podklady (formáty s poznámkami k použitelnosti, ne „garantovaná podpora“), obsah reportu, **limity** (není autorizované statické posouzení dle zák. 360/1992 Sb., nenahrazuje certifikace; doporučení validace u 3D tisku, únavy, tečení; singularity). Odbornost doložena reálnými závěrečnými pracemi (DP: pevnostní analýza humerální dlahy; BP: mechanické vlastnosti 3D tištěných dílů). Cena „individuálně“ – žádná vymyšlená sazba.
- **3D tisk** – FDM, 2 tiskárny (parametry z projektu), tabulka materiálů s použitím, limity technologie (anizotropie, povrch, uložení, teplota), sušení filamentů.
- **Laserové gravírování** – 450 nm 1,6 W a 1064 nm 2 W, plocha 340 × 340 mm (z projektu), příprava grafiky, bezpečnostní upozornění (PVC), zkouška na materiálu.

---

## E. Testování

| Test | Výsledek | Poznámka |
|---|---|---|
| Build (`node tools/build.mjs`) | **PASS** | 13 stránek, sitemap, robots, manifest |
| Lint / type checking | **NOT TESTED** | Projekt nemá linter ani TS; JS ověřen během (0 chyb v konzoli) |
| Interní odkazy, obrázky, kotvy | **PASS** | Skript: 0 chybějících souborů/kotev, 0 duplicitních ID, 0 obrázků bez alt |
| 1× H1, title/description délky | **PASS** | Všechny stránky (404 má krátký description – noindex) |
| JSON-LD syntaxe | **PASS** | JSON.parse všech bloků; Google Rich Results Test **NOT TESTED** (externí služba) |
| Zbytky značky PrintLab | **PASS** | Zbývá jen doména `print-lab.netlify.app` a e-mail `cadprintlab.25@gmail.com` (externí účty, viz G) |
| Responzivita 320/375/430/768/1024/1440/1920 | **PASS** | Automaticky na všech 13 stránkách bez horizontálního přetečení (1 nález opraven); vizuálně 375 a 1440 |
| Mobilní menu | **PASS** | Otevření, podmenu, Esc, aria-expanded (nalezená chyba s `backdrop-filter` opravena) |
| Poptávka – validace, předvýběr `?sluzba=`, přílohy, FormData | **PASS** | Odesílání **simulováno** (fetch nahrazen) – nic se neodeslalo |
| Poptávka – reálné doručení Netlify Forms | **NOT TESTED** | Vyžaduje nasazení; ověřit po deployi |
| Kontakt – validace, simulované odeslání | **PASS** | Reálné doručení Web3Forms **NOT TESTED** (neodesílat bez souhlasu) |
| XSS v názvu přílohy | **PASS** | Název se vykreslí jako text |
| Galerie – filtr, lightbox, klávesnice, fokus | **PASS** | |
| Záložky zařízení, kalkulačka, mapa na kliknutí | **PASS** | |
| CSP | **PASS** | Žádné porušení v konzoli (lokálně), mapa i formuláře fungují |
| Výkon (lokálně) | **PASS** | LCP ≈ 0,9 s, CLS 0, 7 požadavků, 0 externích. Lighthouse/PageSpeed **NOT TESTED** (vyžaduje veřejnou URL nebo instalaci balíčku) |
| Přesměrování 301 | **NOT TESTED** | Fungují jen na Netlify; ověřit po nasazení |
| Admin (Decap CMS) | **NOT TESTED** | Vyžaduje Netlify Identity na produkci |

---

## F. Zjištěné problémy

**Kritické** – žádné otevřené (opravené: validace formulářů, XSS příloh, galerie z CMS).

**Vysoké**
- Doména nese starou značku (`print-lab.netlify.app`); e-mail `info@vectofab.cz` musí být zřízen před nasazením.
- Parametry k ověření majitelem: přesnost ±0,2 mm, laserová plocha 340 × 340 mm, teploty trysek, software pro MKP výpočty (na webu záměrně neuveden).

**Střední**
- Kontaktní formulář obsahuje v HTML skryté pole `cc` s osobní adresou (viditelné ve zdrojovém kódu) – zvážit nastavení CC přímo v účtu Web3Forms.
- Ceník: nejasné, zda sazby 3D tisku zahrnují materiál a zda jsou ceny s DPH / bez DPH (neplátce?) – doplnit.
- Wordmark v SVG souborech závisí na písmu – převést na křivky.

**Nízké**
- Nevyužité fotografie: `img/cad-3.jpg`, `img/drying-1.jpg`, `img/foto_omne.jpg`, `img/print-2.png` (ponechány pro budoucí použití).
- Alt texty servisních fotografií jsou obecné – doplnit konkrétní popis zakázky.
- `NAVOD-NASAZENI.md` je historický (doplněna poznámka).

---

## G. Zbývající úkoly (rozhodnutí / akce majitele)

1. **Kontrola a merge větve** `claude/printlab-vectofab-rebranding-7042bb` → `main`, poté push (pozor: push dnes vrací 403, dokud se nepřepne GitHub účet na `cadprintlab25`) → Netlify nasadí.
2. **Po nasazení ověřit:** odeslání obou formulářů (vlastní testovací zprávou), notifikace Netlify Forms (Netlify → Forms → *poptavka* – po změně polí se formulář znovu detekuje; nové názvy polí: `sluzba`, `popis`, `jmeno`…), 301 přesměrování, `/admin/`.
3. **Vlastní doména** (např. `vectofab.cz`): koupit → Netlify Domain management → Primary domain → DNS (A `75.2.60.5` / CNAME `www` → `<site>.netlify.app`, dle pokynů Netlify) → HTTPS certifikát → `SITE_URL` v `tools/site.config.mjs` → `node tools/build.mjs` → commit.
4. **Netlify:** případně přejmenovat site `print-lab` → `vectofab` (mění *.netlify.app adresu – až po nastavení domény).
5. **E-mail na doméně** (např. `info@vectofab.cz`) → změnit v `tools/site.config.mjs`, `js/main.js` (konstanta `EMAIL`), `data/settings.json`, Netlify notifikacích a Web3Forms.
6. **Google Search Console:** přidat doménu, odeslat sitemapu, „Změna adresy“; Bing Webmaster Tools.
7. **Obsah:** reálné fotografie dílny/výstupů MKP (se souhlasem zákazníků), recenze v CMS, potvrzení parametrů z kap. F.
8. **Analytika** (volitelně): pokud ano, preferovat bezcookiovou (Plausible, Umami) – jinak bude nutná consent lišta a úprava GDPR stránky a CSP.

---

## H. Doporučení

- Případové studie MKP (zadání → model → výsledky → úprava) – nejsilnější prodejní argument nové služby.
- Stránka „Jak připravit data“ (STEP export z běžných CAD, fotografie s měřítkem) – sníží počet doplňujících dotazů.
- Ukázkový (anonymizovaný) MKP report ke stažení v PDF.
- Vlastní písmo (self-hosted, např. Inter / IBM Plex Sans + Mono, WOFF2 subset) pro jednotný vzhled napříč OS.
- Po spuštění domény: měřit Core Web Vitals v Search Console, Lighthouse v CI.
- Dlouhodobě: anglická verze (`/en/`) pro B2B poptávky, `hreflang`.
