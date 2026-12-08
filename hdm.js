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
      if (d.kiErzeugt) { var ki = document.createElement('small'); ki.textContent = 'KI-generiert' + (d.kiArt ? ': ' + d.kiArt : ''); ki.className = 'hdm-ki'; b.appendChild(ki); }
      b.hidden = false;
    });
  }).catch(function () {});
})();
