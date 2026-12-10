/* HÜTTL des Monats – lädt das aktuelle Modell in den Website-Block.
   Einbindung (einmalig, z. B. im TYPO3-HTML-Element):
     <div data-hdm-block hidden> … Layout (nach Abstimmung) mit data-hdm="logo|logo-hell|modell|preis|uvp|ersparnis|usp1|usp2|usp3|monat|bis|link|bild" … </div>
     <script src="https://<konto>.github.io/<repo>/hdm.js" defer></script>
   Ist f\u00fcr den Monat nichts freigegeben, bleibt der Block unsichtbar. Keine Cookies, kein Tracking. */
(function () {
  var basis = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  var eur = function (n) { return n == null ? '' : n.toLocaleString('de-DE') + ' \u20ac'; };
  var datum = function (s) { var p = (s || '').split('-'); return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : ''; };
  // aktuelle Berliner Zeit als "JJJJ-MM-TTTHH:MM" – damit schaltet die Website genau am 01. um 00:01 Uhr um
  function jetztBerlin() {
    var t = {}; new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (p) { t[p.type] = p.value; });
    return t.year + '-' + t.month + '-' + t.day + 'T' + t.hour + ':' + t.minute;
  }
  // Fahrzeuge hüpfen nie: kein Auf und Ab, kein Nachfedern – sie fahren ruhig hinein (gilt für alle Layouts)
  if (!document.getElementById('hdm-fahren')) {
    var st = document.createElement('style'); st.id = 'hdm-fahren';
    st.textContent = '#hdm#hdm .hdm-stage img,#hdm#hdm .hdm-dimg img,#hdm#hdm .hdm-c img:not(.hdm-logo){animation:hdmEin 1.6s cubic-bezier(.2,.7,.3,1) both!important}'
      + '#hdm#hdm .r-car{animation-name:hdmRc!important}'
      + '@keyframes hdmEin{from{transform:translateX(70%);opacity:0}to{transform:none;opacity:1}}'
      + '@keyframes hdmRc{0%{transform:translateX(110%)}12%{transform:none}60%{transform:scale(1.04)}96%{transform:scale(1.06);opacity:1}100%{opacity:0}}'
      + '@media(prefers-reduced-motion:reduce){#hdm#hdm .hdm-stage img,#hdm#hdm .hdm-dimg img,#hdm#hdm .hdm-c img,#hdm#hdm .r-car{animation:none!important}}';
    document.head.appendChild(st);
  }
  fetch(basis + 'plan.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (p) {
    var jetzt = jetztBerlin(), d = null;
    (p && p.eintraege || []).forEach(function (e) { if (e.ab <= jetzt && jetzt < e.endet) d = e; });
    if (!d) return;
    var werte = {
      modell: d.modell, preis: eur(d.angebotspreis), uvp: eur(d.uvp), ersparnis: eur(d.ersparnis),
      usp1: d.usps[0], usp2: d.usps[1], usp3: d.usps[2], monat: (d.monatsname || '').split(' ')[0], bis: datum(d.bis),
      monatnr: (d.monat || '').slice(5), monatgross: (d.monatsname || '').split(' ')[0].toUpperCase(), nurim: d.befristet ? 'Nur bis ' + datum(d.bis) : 'Nur im ' + (d.monatsname || ''),
      siegel: 'H\u00dcTTL DES MONATS \u00b7 ' + (d.monatsname || '').toUpperCase() + ' \u00b7 ', kurz: (d.usps || []).filter(Boolean).join(' \u00b7 '),
    };
    document.querySelectorAll('[data-hdm-block]').forEach(function (b) {
      b.querySelectorAll('[data-hdm]').forEach(function (el) {
        var k = el.getAttribute('data-hdm');
        if (k === 'bild') { el.src = basis + d.bild; el.alt = d.modell; }
        else if (k === 'logo' || k === 'logo-hell') {
          // logo = weiße Fassung für dunkle Flächen, logo-hell = farbige/graue Fassung für helle Flächen
          if (!d.marke) { el.hidden = true; return; }
          el.src = basis + 'logos/' + d.marke + (k === 'logo' ? '-weiss' : '-farbe') + '.webp'; el.alt = d.markeName || '';
          el.onerror = function () { el.hidden = true; };
        }
        else if (k === 'link') el.href = d.link;
        else if (k in werte) el.textContent = werte[k];
      });
      // ohne UVP/Ersparnis: die zugehörigen Hinweise ausblenden
      if (!d.ersparnis) b.querySelectorAll('.hdm-save').forEach(function (x) { x.hidden = true; x.style.display = 'none'; });
      if (!d.uvp) b.querySelectorAll('[data-hdm="uvp"]').forEach(function (x) {
        var k = x.closest('small');
        if (k && /^Angebotspreis/.test(k.textContent)) { k.textContent = 'Angebotspreis'; return; }
        (k || x.closest('s') || x).style.display = 'none';
      });
      // Einzelstück: Hinweis direkt beim Angebot (unter dem Preis)
      if (d.einzelstueck) b.querySelectorAll('.hdm-price').forEach(function (pr) {
        var h = document.createElement('div'); h.className = 'hdm-einzel'; h.textContent = 'Nur 1 Exemplar verf\u00fcgbar';
        h.style.cssText = 'display:table;margin:-10px 0 18px;background:#FFC20A;color:#111;font:800 13px/1 system-ui;letter-spacing:.06em;text-transform:uppercase;padding:7px 10px;border-radius:3px';
        pr.parentNode.insertBefore(h, pr.nextSibling);
      });
      // Verkauft: Siegel über dem Fahrzeugbild, darunter „Neues Fahrzeug folgt“
      if (d.verkauft) b.querySelectorAll('img[data-hdm="bild"]').forEach(function (img) {
        var f = img.parentNode; if (getComputedStyle(f).position === 'static') f.style.position = 'relative';
        var s = document.createElement('div'); s.className = 'hdm-verkauft'; s.setAttribute('role', 'img'); s.setAttribute('aria-label', 'Verkauft. Neues Fahrzeug folgt');
        s.style.cssText = 'position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:20;display:flex;flex-direction:column;align-items:center;pointer-events:none;text-align:center';
        s.innerHTML = '<b style="display:block;background:#d61f26;color:#fff;font:900 clamp(30px,6vw,72px)/1 system-ui;letter-spacing:.06em;padding:.14em .32em .1em;border:.08em solid #fff;outline:.05em solid #d61f26;transform:rotate(-8deg);box-shadow:0 14px 36px rgba(0,0,0,.5);white-space:nowrap">VERKAUFT</b>'
          + '<span style="display:block;margin-top:14px;background:#FFC20A;color:#111;font:900 clamp(13px,1.6vw,18px)/1 system-ui;letter-spacing:.04em;text-transform:uppercase;padding:8px 14px;box-shadow:0 8px 20px rgba(0,0,0,.35);white-space:nowrap">Neues Fahrzeug folgt</span>';
        f.appendChild(s);
        // Verkauft: das Fahrzeug fährt einmal nach links weg, Siegel und Hinweis bleiben stehen
        if (img.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          f.style.setProperty('overflow', 'hidden', 'important');
          img.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(-130%)', opacity: 0 }],
            { duration: 2600, delay: 1800, easing: 'cubic-bezier(.55,0,.85,.35)', fill: 'forwards' });
        }
      });
      if (d.kiErzeugt) { var ki = document.createElement('small'); ki.textContent = 'KI-generiert' + (d.kiArt ? ': ' + d.kiArt : ''); ki.className = 'hdm-ki'; b.appendChild(ki); }
      b.hidden = false;
    });
  }).catch(function () {});
})();
