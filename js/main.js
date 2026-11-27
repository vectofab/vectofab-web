/* =========================================================
   VectoFab — hlavní skript (bez závislostí)
   ========================================================= */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---- E-mail (skládá se až v prohlížeči kvůli spambotům) ---- */
  var EMAIL = 'info' + '\x40' + ['vectofab', 'cz'].join('.');
  $$('[data-email-link]').forEach(function (el) { el.href = 'mailto:' + EMAIL; });
  $$('[data-email-text]').forEach(function (el) { el.textContent = EMAIL; });

  /* ---- Externí odkazy: noopener ---- */
  $$('a[href^="http"]').forEach(function (a) {
    if (a.hostname && a.hostname !== location.hostname && !/noopener/.test(a.rel)) a.rel = (a.rel + ' noopener noreferrer').trim();
  });

  /* ---- Hlavička: stín po scrollu ---- */
  var header = $('.site-header');
  if (header) {
    var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---- Mobilní menu ---- */
  var toggle = $('.nav-toggle');
  var nav = $('#hlavni-navigace');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu');
      nav.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
    };
    toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 960) setOpen(false); }, { passive: true });
  }

  /* ---- Postupné zobrazení sekcí ---- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---- Počítadla (původní animace čísel) ---- */
  var counters = $$('[data-counter]');
  if ('IntersectionObserver' in window && counters.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target, target = parseInt(el.dataset.target, 10), suffix = el.dataset.suffix || '', t0 = performance.now();
        cio.unobserve(el);
        (function step(now) {
          var p = Math.min((now - t0) / 1800, 1);
          el.textContent = Math.floor((1 - Math.pow(1 - p, 3)) * target) + suffix;
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  /* ---- Záložky (výrobní zařízení) — ARIA tabs ---- */
  $$('[data-tabs]').forEach(function (wrap) {
    var tabs = $$('[role="tab"]', wrap);
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
  });

  /* ---- Mapa až po kliknutí (soukromí + výkon) ---- */
  $$('[data-map-load]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('[data-map]');
      if (!box) return;
      var f = document.createElement('iframe');
      f.src = box.getAttribute('data-map');
      f.title = 'Mapa – umístění provozovny VectoFab';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-popups');
      box.innerHTML = '';
      box.appendChild(f);
    });
  });

  /* ---- Netlify Identity jen pro odkazy z pozvánek / obnovy hesla ---- */
  if (/(invite|recovery|confirmation|email_change)_token|access_token/.test(location.hash)) {
    var s = document.createElement('script');
    s.src = 'https://identity.netlify.com/v1/netlify-identity-widget.js';
    s.onload = function () {
      if (!window.netlifyIdentity) return;
      window.netlifyIdentity.on('login', function () { location.href = '/admin/'; });
      window.netlifyIdentity.init();
    };
    document.head.appendChild(s);
  }

  /* =========================================================
     Formuláře
     ========================================================= */
  var SVG_NS = 'http://www.w3.org/2000/svg';
  function svgIcon(d, cls) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('aria-hidden', 'true');
    if (cls) svg.setAttribute('class', cls);
    var p = document.createElementNS(SVG_NS, 'path'); p.setAttribute('d', d); svg.appendChild(p);
    return svg;
  }

  /* Předvýběr služby z URL: poptavka.html?sluzba=mkp */
  var svcSelect = $('#service');
  if (svcSelect) {
    var q = new URLSearchParams(location.search);
    var want = q.get('sluzba');
    if (want && svcSelect.querySelector('option[value="' + want.replace(/[^a-z-]/g, '') + '"]')) svcSelect.value = want;
  }

  /* Validace */
  function messageFor(el) {
    var v = el.validity;
    if (el.type === 'checkbox' && v.valueMissing) return 'Pro odeslání je potřeba potvrdit seznámení se zpracováním údajů.';
    if (v.valueMissing) return el.tagName === 'SELECT' ? 'Vyberte prosím jednu z možností.' : 'Vyplňte prosím toto pole.';
    if (v.typeMismatch && el.type === 'email') return 'Zadejte e-mail ve tvaru jmeno@domena.cz.';
    if (v.tooShort) return 'Napište prosím alespoň ' + el.minLength + ' znaků (nyní ' + el.value.trim().length + ').';
    if (v.rangeUnderflow) return 'Zadejte hodnotu alespoň ' + el.min + '.';
    return el.validationMessage || 'Zkontrolujte prosím zadanou hodnotu.';
  }
  function showError(el, msg) {
    var box = document.getElementById(el.id + '-err');
    el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (box) box.textContent = msg || '';
  }
  function validateField(el) {
    if (el.type !== 'checkbox' && typeof el.value === 'string' && el.value !== el.value.trim() && el.tagName !== 'SELECT') {
      // minlength počítá i mezery — ořízneme je pro férové vyhodnocení
      el.value = el.value.trim();
    }
    var ok = el.checkValidity();
    showError(el, ok ? '' : messageFor(el));
    return ok;
  }
  function validateForm(form) {
    var fields = $$('input[required], select[required], textarea[required], input[type="email"], input[minlength], textarea[minlength], input[type="number"]', form)
      .filter(function (el) { return !el.closest('[hidden]') && !el.closest('.hp-field'); });
    var firstBad = null;
    fields.forEach(function (el) { if (!validateField(el) && !firstBad) firstBad = el; });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }
  $$('form.js-validate').forEach(function (form) {
    form.addEventListener('input', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true') validateField(e.target);
    });
    form.addEventListener('change', function (e) {
      if (e.target.getAttribute('aria-invalid') === 'true') validateField(e.target);
    });
    form.addEventListener('blur', function (e) {
      var t = e.target;
      if (t.matches && t.matches('input, select, textarea') && t.value && !t.closest('.hp-field') && t.type !== 'file') validateField(t);
    }, true);
  });

  function setStatus(form, type, text) {
    var st = $('.form-status', form);
    if (!st) return;
    st.className = 'form-status ' + (type === 'ok' ? 'is-ok' : 'is-err');
    st.textContent = text;
    st.hidden = false;
  }
  function busy(btn, on) {
    if (on) {
      btn.dataset.label = btn.textContent;
      btn.disabled = true;
      btn.textContent = ' Odesílám…';
      btn.insertBefore(svgIcon('M21 12a9 9 0 1 1-6.22-8.56', 'spin'), btn.firstChild);
    } else {
      btn.disabled = false;
      btn.textContent = btn.dataset.label || 'Odeslat';
    }
  }

  /* ---- Přílohy (poptávka) ---- */
  var zone = $('#fileUploadZone');
  var fileInput = $('#attachments');
  var fileList = $('#fileList');
  var warn = $('#fileUploadWarning');
  var selected = [];
  var MAX_BYTES = 7 * 1024 * 1024; // Netlify Forms: limit 8 MB na požadavek (rezerva na textová pole)
  var MAX_FILES = 5;               // = počet polí attachment_1..5 v HTML
  var ALLOWED = /\.(step|stp|iges|igs|stl|obj|3mf|dxf|dwg|pdf|svg|jpe?g|png)$/i;

  function fmtSize(b) { return b < 1024 ? b + ' B' : b < 1048576 ? Math.round(b / 1024) + ' kB' : (b / 1048576).toFixed(1).replace('.', ',') + ' MB'; }
  function renderFiles() {
    if (!fileList) return;
    fileList.textContent = '';
    selected.forEach(function (f, i) {
      var row = document.createElement('div'); row.className = 'file-item';
      row.appendChild(svgIcon('M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM13 2v7h7'));
      var name = document.createElement('span'); name.className = 'file-item-name'; name.textContent = f.name; name.title = f.name;
      var size = document.createElement('span'); size.className = 'file-item-size'; size.textContent = fmtSize(f.size);
      var rm = document.createElement('button'); rm.type = 'button'; rm.className = 'file-item-remove';
      rm.setAttribute('aria-label', 'Odebrat soubor ' + f.name);
      rm.appendChild(svgIcon('M18 6L6 18M6 6l12 12'));
      rm.addEventListener('click', function () { selected.splice(i, 1); renderFiles(); setWarn(''); });
      row.appendChild(name); row.appendChild(size); row.appendChild(rm);
      fileList.appendChild(row);
    });
  }
  function setWarn(t) { if (warn) { warn.textContent = t; warn.hidden = !t; } }
  function addFiles(files) {
    var total = selected.reduce(function (s, f) { return s + f.size; }, 0);
    var msgs = [];
    files.forEach(function (f) {
      if (selected.some(function (s) { return s.name === f.name && s.size === f.size; })) return;
      if (!ALLOWED.test(f.name)) { msgs.push('Soubor „' + f.name + '“ má nepodporovaný formát.'); return; }
      if (selected.length >= MAX_FILES) { msgs.push('Lze přiložit nejvýše ' + MAX_FILES + ' souborů.'); return; }
      if (total + f.size > MAX_BYTES) { msgs.push('„' + f.name + '“ se nevejde do limitu 7 MB – pošlete ho odkazem v popisu.'); return; }
      selected.push(f); total += f.size;
    });
    renderFiles();
    setWarn(msgs.filter(function (m, i) { return msgs.indexOf(m) === i; }).join(' '));
    if (fileInput) fileInput.value = '';
  }
  if (fileInput) fileInput.addEventListener('change', function () { addFiles(Array.prototype.slice.call(fileInput.files)); });
  if (zone) {
    ['dragenter', 'dragover'].forEach(function (ev) { zone.addEventListener(ev, function (e) { e.preventDefault(); zone.classList.add('drag-over'); }); });
    ['dragleave', 'drop'].forEach(function (ev) {
      zone.addEventListener(ev, function (e) {
        e.preventDefault(); zone.classList.remove('drag-over');
        if (ev === 'drop' && e.dataTransfer) addFiles(Array.prototype.slice.call(e.dataTransfer.files));
      });
    });
  }

  /* ---- Odeslání: Poptávka (Netlify Forms) ---- */
  var pForm = $('#poptavkaForm');
  if (pForm) {
    if (/[?&]odeslano=1/.test(location.search)) setStatus(pForm, 'ok', 'Poptávka odeslána! Ozvu se vám do 24 hodin.');
    pForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(pForm)) return;
      var btn = $('.form-submit', pForm);
      busy(btn, true);
      // přesun vybraných souborů do statických polí attachment_1..5 (Netlify)
      $$('input[type="file"][name^="attachment_"]', pForm).forEach(function (slot, i) {
        if (i < selected.length && window.DataTransfer) {
          var dt = new DataTransfer(); dt.items.add(selected[i]); slot.files = dt.files; slot.disabled = false;
        } else { slot.disabled = true; }
      });
      if (fileInput) fileInput.disabled = true; // viditelný výběr se neodesílá
      var data = new FormData(pForm);
      if (fileInput) fileInput.disabled = false;
      fetch('/', { method: 'POST', body: data })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); })
        .then(function () {
          pForm.reset(); selected = []; renderFiles(); setWarn('');
          setStatus(pForm, 'ok', 'Poptávka odeslána! Ozvu se vám do 24 hodin.');
        })
        .catch(function () {
          setStatus(pForm, 'err', 'Poptávku se nepodařilo odeslat. Zkuste to prosím znovu, případně napište e-mail na ' + EMAIL + '.');
        })
        .then(function () { busy(btn, false); });
    });
  }

  /* ---- Odeslání: Kontakt (Web3Forms) ---- */
  var cForm = $('#contactForm');
  if (cForm) {
    cForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validateForm(cForm)) return;
      var btn = $('.form-submit', cForm);
      busy(btn, true);
      fetch(cForm.action, { method: 'POST', body: new FormData(cForm), headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d || !d.success) throw new Error((d && d.message) || 'Chyba');
          cForm.reset();
          setStatus(cForm, 'ok', 'Zpráva odeslána! Ozvu se vám co nejdříve.');
        })
        .catch(function () {
          setStatus(cForm, 'err', 'Zprávu se nepodařilo odeslat. Zkuste to prosím znovu, případně napište na ' + EMAIL + '.');
        })
        .then(function () { busy(btn, false); });
    });
  }

  /* ---- Obrázky: skrýt rozbité (např. chybějící foto zařízení) ---- */
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.classList.contains('spec-img')) t.style.display = 'none';
  }, true);
})();
