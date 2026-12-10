/* Vorschauseite auf caravan-huettl.de: zeigt immer das neueste Testfahrzeug und die aktuellen Layout-Korrekturen.
   Einmalig ans Ende des TYPO3-HTML-Elements: <script src=".../vorschau.js" defer></script> */
(function () {
  var basis = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '');
  var CSS = "/*hdm-bewegung*/@media(min-width:801px){#hdm .hdm-c{height:auto!important;min-height:150px;padding-top:20px!important;padding-bottom:20px!important}#hdm .hdm-c .hdm-cd{margin:6px 0 0!important}#hdm .hdm-c .hdm-price{white-space:nowrap}}@media(min-width:801px) and (max-width:1100px){#hdm .hdm-c{grid-template-columns:auto minmax(0,1fr) auto!important;gap:10px 18px!important;padding-left:20px!important;padding-right:20px!important}#hdm .hdm-c>.hdm-tag{grid-column:1;grid-row:1/3}#hdm .hdm-c>div:nth-child(2){grid-column:2;grid-row:1/3;min-width:0;gap:16px!important}#hdm .hdm-c>.hdm-price{grid-column:3;grid-row:1;align-self:end}#hdm .hdm-c>.hdm-cta{grid-column:3;grid-row:2;align-self:start;text-align:center}#hdm .hdm-c img:not(.hdm-logo){width:38%!important;height:auto!important}}#hdm .hdm-c img:not(.hdm-logo){margin-top:0!important;margin-bottom:0!important;transform:none!important}@media(max-width:600px){#hdm div.hdm-C section.hdm-c,#hdm section.hdm-c{margin-top:12px!important}}/*hdm-frei*/#hdm img.hdm-logo.hdm-logo[hidden]{display:none!important}#hdm .hdm-a .hdm-stage{display:flex!important;flex-direction:column;justify-content:center;align-items:center;gap:14px;height:auto!important;padding:24px!important}#hdm .hdm-a .hdm-stage .hdm-save{position:static!important;align-self:flex-start;flex:none;z-index:1}#hdm .hdm-a .hdm-stage img{position:static!important;width:100%!important;max-width:640px!important;max-height:440px!important;height:auto!important;object-fit:contain;flex:none}#hdm .hdm-d .hdm-dimg{display:flex!important;flex-wrap:wrap;justify-content:space-around;align-items:center;align-content:center;gap:16px;padding:44px 20px 24px!important}#hdm .hdm-d .hdm-dimg .hdm-save,#hdm .hdm-d .hdm-dimg .hdm-tagw{position:relative!important;top:auto!important;right:auto!important;left:auto!important;bottom:auto!important;margin:0!important;flex:none}#hdm .hdm-d .hdm-dimg img{order:3;flex:0 0 100%;margin:18px auto 0!important}#hdm .hdm-save.hdm-save.hdm-save{box-sizing:border-box;width:132px!important;height:132px!important;padding:12px!important;font-size:10.5px!important;line-height:1.15!important}#hdm .hdm-save.hdm-save.hdm-save b{display:block;font-size:20px!important;white-space:nowrap;margin:3px 0}#hdm .hdm-ptag.hdm-ptag{padding:18px 24px 14px!important;white-space:nowrap}#hdm .hdm-seal.hdm-seal img{left:auto!important;right:0!important;bottom:calc(100% + 8px)!important;width:210px!important}#hdm .hdm-peek.hdm-on~.hdm-seal img,#hdm.hdm-B:hover .hdm-seal img,#hdm .hdm-b-wrap:has(.hdm-peek:hover) .hdm-seal img{opacity:0}@media(max-width:600px){#hdm .hdm-seal.hdm-seal img{width:140px!important}}#hdm .hdm-a .hdm-brand{position:relative;overflow:hidden;animation:hdmBan 2.8s ease-in-out infinite!important}#hdm .hdm-a .hdm-brand:after{content:\"\";position:absolute;top:0;bottom:0;width:40%;left:-60%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.75),transparent);animation:hdmGlanz 2.8s ease-in-out infinite!important}@keyframes hdmBan{0%,100%{transform:rotate(-2deg) scale(1)}25%{transform:rotate(1deg) scale(1.05)}50%{transform:rotate(-3deg) scale(1)}75%{transform:rotate(0deg) scale(1.03)}}@keyframes hdmGlanz{0%,40%{left:-60%}80%,100%{left:130%}}#hdm .hdm-a .hdm-stage img{animation:hdmEin 1.6s cubic-bezier(.2,.7,.3,1) both!important}@keyframes hdmEin{from{transform:translateX(70%);opacity:0}to{transform:none;opacity:1}}@keyframes hdmSchwebe{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}#hdm .hdm-seal svg{animation:hdmrot 8s linear infinite!important}#hdm .hdm-seal span{animation:hdmPuls 2s ease-in-out infinite!important}@keyframes hdmPuls{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}#hdm .hdm-tick{position:relative;overflow:hidden;background:#111;color:#fff;height:44px;display:flex;align-items:center;font:800 15px system-ui;letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}#hdm .hdm-tick>div{display:flex;flex:none;animation:hdmTick 24s linear infinite!important}#hdm .hdm-tick span,#hdm .hdm-tick b,#hdm .hdm-tick i{padding:0 14px;font-style:normal}#hdm .hdm-tick i{color:#FFC20A}#hdm .hdm-tick b{color:#68B42D}@keyframes hdmTick{from{transform:translateX(0)}to{transform:translateX(-50%)}}#hdm .hdm-c .hdm-tag{animation:hdmHuepf 1.8s ease-in-out infinite!important}@keyframes hdmHuepf{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg) scale(1.06)}}#hdm .hdm-tagw{animation:hdmsw2 2.6s ease-in-out infinite!important}@keyframes hdmsw2{0%,100%{transform:rotate(8deg)}50%{transform:rotate(-8deg)}}";
  var eur = function (n) { return n == null ? '' : n.toLocaleString('de-DE') + ' \u20ac'; };
  var holen = function (u) { return fetch(basis + u, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r; }); };
  // Probier-Dashboard: die Knöpfe reagieren sichtbar, gespeichert wird hier nichts
  function knoepfe(root) {
    var db = root.querySelector('.hdm-db'); if (!db) return;
    var vor = db.querySelector('.db-act .db-btn2'), frei = db.querySelector('.db-act .db-btn'), holenBtn = db.querySelector('.db-row .db-btn2'), akt = db.querySelector('.db-act');
    if (!akt) return;
    var info = document.createElement('p'); info.setAttribute('role', 'status'); info.hidden = true;
    info.style.cssText = 'margin:14px 0 0;padding:12px 14px;background:#fff6d6;border-left:5px solid #FFC20A;border-radius:4px;font-size:15px;line-height:1.5;color:#3a3000';
    akt.parentNode.insertBefore(info, akt.nextSibling);
    var sagen = function (t) {
      info.textContent = t + ' '; var a = info.appendChild(document.createElement('a'));
      a.href = basis + 'dashboard/'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Zum echten Dashboard (mit Anmeldung)';
      a.style.cssText = 'color:#3a3000;text-decoration:underline;font-weight:700'; info.hidden = false;
    };
    if (vor) vor.onclick = function () {
      var ziel = root.querySelector('.hdm-a'); if (ziel) (ziel.closest('.hdm-site') || ziel).scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    if (frei) frei.onclick = function () {
      frei.textContent = '✓ Freigegeben (nur Probe)'; frei.disabled = true;
      sagen('Nur zum Ausprobieren: Hier wird nichts gespeichert und nichts veröffentlicht.');
    };
    if (holenBtn) holenBtn.onclick = function () { sagen('Ein Inserat einlesen geht nur im echten Dashboard.'); };
  }
  function start() {
    var root = document.getElementById('hdm'); if (!root) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    knoepfe(root);
    // Dezember-Ank\u00fcndigung oben auf der Vorschauseite zeigen
    var t = document.createElement('script'); t.src = basis + 'teaser.js'; t.charset = 'utf-8'; t.setAttribute('data-vor', '#hdm .hdm-cta-top'); root.appendChild(t);
    holen('c/test.txt').then(function (r) { return r.text(); }).catch(function () { return holen('c/2099-01.txt').then(function (r) { return r.text(); }); }).then(function (ordner) {
      var pfad = 'c/' + ordner.trim() + '/';
      return holen(pfad + 'website.json').then(function (r) { return r.json(); }).then(function (d) { zeigen(root, d, basis + pfad); });
    }).catch(function () {});
  }
  function zeigen(root, d, pfad) {
    var monat = d.monatsname.split(' ')[0], usps = (d.usps || []).filter(Boolean);
    var alle = function (q, f) { root.querySelectorAll(q).forEach(f); };
    var text = function (q, t) { alle(q, function (x) { x.textContent = t; }); };
    alle('.hdm-stage img, .hdm-peek > img:not(.hdm-logo), .hdm-seal img, .hdm-c img:not(.hdm-logo), .hdm-dimg img, .r-car', function (i) { i.src = pfad + 'website.webp'; i.alt = d.modell; });
    alle('img.hdm-logo', function (i) {
      if (!d.marke) { i.style.setProperty('display', 'none', 'important'); return; }
      i.src = basis + 'logos/' + d.marke.key + (i.getAttribute('data-hdm-logo') === 'g' ? '-farbe' : '-weiss') + '.webp'; i.alt = d.marke.name;
    });
    text('.hdm-a h2, .hdm-d h2, .hdm-peek h3, .hdm-c h3, .r-name', d.modell);
    alle('.hdm-txt ul, .hdm-dtxt ul', function (u) { u.textContent = ''; usps.forEach(function (t) { u.appendChild(document.createElement('li')).textContent = t; }); });
    alle('.r-usp', function (u) { u.textContent = ''; usps.forEach(function (t) { u.appendChild(document.createElement('li')).textContent = '\u2713 ' + t; }); });
    text('.hdm-c p, .hdm-peek h3 + div', usps.join(' \u00b7 '));
    alle('.hdm-price', function (p) {
      var klein = p.querySelector('small'), vor = p.closest('.hdm-a') ? 'Angebotspreis \u00b7 ' : '';
      p.textContent = '';
      if (klein && d.uvp) { klein.textContent = vor + 'statt UVP '; klein.appendChild(document.createElement('s')).textContent = eur(d.uvp); p.appendChild(klein); }
      p.appendChild(document.createTextNode(eur(d.angebotspreis)));
    });
    text('.hdm-seal > span, .hdm-ptag b', eur(d.angebotspreis));
    text('.hdm-ptag s', d.uvp ? 'UVP ' + eur(d.uvp) : '');
    alle('.hdm-save', function (s) { var b = s.querySelector('b'); if (d.ersparnis && b) b.textContent = eur(d.ersparnis); else s.style.display = 'none'; });
    text('[data-hdm-cd]', 'Nur im ' + monat);
    text('.hdm-brand i', monat.toUpperCase());
    text('.hdm-mon', d.monat.slice(5));
    text('textPath', 'H\u00dcTTL DES MONATS \u00b7 ' + monat.toUpperCase() + ' \u00b7 ');
    text('.hdm-db h4', d.modell);
    // Laufband unter Variante C (wie im echten Layout)
    alle('section.hdm-c', function (sec) {
      if (sec.parentNode.querySelector('.hdm-tick')) return;
      var tick = document.createElement('div'); tick.className = 'hdm-tick';
      var lauf = tick.appendChild(document.createElement('div'));
      var teil = function (tag, t) { lauf.appendChild(document.createElement(tag)).textContent = t; };
      for (var n = 0; n < 4; n++) {
        teil('i', '★ HÜTTL des Monats');
        usps.forEach(function (u) { teil('span', u); teil('i', '★'); });
        teil('b', eur(d.angebotspreis));
      }
      sec.parentNode.insertBefore(tick, sec.nextSibling);
    });
    alle('a.hdm-cta', function (a) { a.href = d.quelle; });
    var lab = root.querySelector('.hdm-lab');
    if (lab) lab.innerHTML = '<b>Testfahrzeug</b> \u2014 immer das zuletzt getestete Inserat, keine laufende Aktion.';
    alle('.hdm-status', function (s) { s.innerHTML = '<b>Stand: Test</b> \u2013 Das Dashboard l\u00e4uft. Hier sieht man, wie das Testfahrzeug in den vier Varianten aussieht.'; });
    // Social Media: die echten Test-Motive statt der Beispiele
    alle('[data-hdm-post]', function (i) { i.src = pfad + 'post-1080x1080.png'; });
    alle('[data-hdm-story]', function (i) { i.src = pfad + 'story-1080x1920.png'; });
    alle('[data-hdm-reel]', function (r) {
      var v = document.createElement('video'); v.src = pfad + 'reel-1080x1920.mp4'; v.poster = pfad + 'reel-titelbild.png';
      v.controls = true; v.playsInline = true; v.preload = 'none'; v.style.cssText = 'width:100%;display:block;border-radius:6px'; r.replaceWith(v);
    });
    alle('.hdm-reel', function (r) {
      holen(pfad.slice(basis.length) + 'caption-post.txt').then(function (x) { return x.text(); }).then(function (t) {
        r.innerHTML = '<h3>Caption</h3><p class="hdm-cap" style="white-space:pre-wrap"></p>'; r.querySelector('p').textContent = t.trim();
      }).catch(function () {});
    });
  }
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})();
