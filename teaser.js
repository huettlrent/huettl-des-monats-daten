/* Ankuendigung "HUETTL des Monats" (Dezember 2026). Einbau: <script src=".../teaser.js" charset="utf-8" defer></script>
   Der Block erscheint an der Stelle des Skripts und verschwindet am 01.01.2027 von selbst. */
(function () {
  var s = document.currentScript; if (!s) return;
  var basis = s.src.replace(/[^/]*$/, '');
  if (Date.now() >= Date.parse('2027-01-01T00:00:00+01:00')) return;
  var css = '#hdmt{box-sizing:border-box;max-width:1240px;margin:24px auto;padding:34px 36px;border-radius:8px;background:radial-gradient(ellipse at 75% 55%,#2f3a2b,#10130e 60%,#0b0b09);color:#fff;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:30px;align-items:center;text-align:left}'
    + '#hdmt *{box-sizing:border-box}'
    + '#hdmt .t-band{display:inline-block;background:#FFC20A;color:#111;font-weight:900;font-size:13px;letter-spacing:.16em;padding:9px 18px;transform:rotate(-2deg)}'
    + '#hdmt .t-h{margin:16px 0 12px;font-weight:900;font-size:46px;line-height:1.04;text-transform:uppercase;color:#fff}'
    + '#hdmt .t-h b{display:block;color:#FFC20A;font-weight:900}'
    + '#hdmt .t-p{margin:0 0 18px;font-size:18px;line-height:1.5;color:#e9ece6}'
    + '#hdmt .t-m{display:flex;flex-wrap:wrap;gap:8px}'
    + '#hdmt .t-m i{font-style:normal;font-weight:800;font-size:12px;min-width:58px;text-align:center;padding:9px 10px;border:2px solid rgba(255,255,255,.3);border-radius:5px;color:#cfd4cb}'
    + '#hdmt .t-m i:first-child{background:#68B42D;border-color:#68B42D;color:#fff}'
    + '#hdmt .t-cars{display:flex;gap:18px;align-items:flex-end;justify-content:center}'
    + '#hdmt .t-cars img{display:block!important;width:47%!important;max-width:290px!important;height:auto!important;margin:0!important;filter:brightness(0) drop-shadow(0 0 2px #FFC20A) drop-shadow(0 0 2px #FFC20A) drop-shadow(0 0 22px rgba(255,194,10,.45))!important}'
    + '#hdmt .t-q{margin:18px 0 0;text-align:center;font-weight:900;font-size:24px;color:#fff}'
    + '@media(max-width:800px){#hdmt{grid-template-columns:minmax(0,1fr);margin:14px 10px;padding:26px 20px;text-align:center}#hdmt .t-h{font-size:34px}#hdmt .t-p{font-size:16px}#hdmt .t-m{justify-content:center;gap:5px;flex-wrap:nowrap}#hdmt .t-m i{min-width:0;padding:8px 8px;font-size:11px}}';
  var box = document.createElement('div'); box.id = 'hdmt';
  box.innerHTML = '<div><span class="t-band">NEU AB JANUAR</span><div class="t-h">H\u00dcTTL<b>des Monats</b></div><p class="t-p">Jeden Monat ein anderes Fahrzeug im Angebot.</p><div class="t-m"><i>JAN</i><i>FEB</i><i>M\u00c4RZ</i><i>APRIL</i><i>MAI</i><i>\u2026</i></div></div>'
    + '<div><div class="t-cars"><img alt="Wohnwagen, noch geheim"><img alt="Reisemobil, noch geheim"></div><p class="t-q">Was kommt im Januar?</p></div>';
  var bilder = box.querySelectorAll('img'); bilder[0].src = basis + 'teaser-wohnwagen.webp'; bilder[1].src = basis + 'teaser-reisemobil.webp';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var ziel = document.querySelector(s.getAttribute('data-vor') || '#nichts');
  if (ziel) ziel.parentNode.insertBefore(box, ziel); else s.parentNode.insertBefore(box, s);
})();
