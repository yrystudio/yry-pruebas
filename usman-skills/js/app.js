/* Motor común: idiomas, carta con buscador, abierto/cerrado, horario, locales y enlaces. Los datos están en datos.js */
(function () {
  'use strict';
  var D = window.DATOS; if (!D) return;
  var LANGS = ['es', 'en', 'fr', 'de'];
  var UI = {
    es: { carta: 'Carta', fotos: 'Fotos', donde: 'Dónde estamos', llamar: 'Llamar', llegar: 'Cómo llegar', verCarta: 'Ver la carta', todo: 'Todo', buscar: 'Buscar en la carta…', nada: 'No hay nada con ese nombre.', hor: 'Horario', abierto: 'Abierto ahora, hasta las ', cerrado: 'Cerrado ahora', abre: 'abre ', hoy: 'hoy a las ', man: 'mañana a las ', cerr: 'Cerrado', a: 'a', dias: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], todos: 'Todos los días', resT: '¿Te ha gustado?', resD: 'Tu reseña en Google nos ayuda muchísimo.', resB: 'Escribir una reseña', resV: 'Ver las reseñas', consultar: 'Consultar', solo: 'Solo', menu: 'Menú', saltar: 'Ir a la carta', ig: 'Instagram' },
    en: { carta: 'Menu', fotos: 'Photos', donde: 'Find us', llamar: 'Call', llegar: 'Directions', verCarta: 'See the menu', todo: 'All', buscar: 'Search the menu…', nada: 'Nothing found with that name.', hor: 'Opening hours', abierto: 'Open now, until ', cerrado: 'Closed now', abre: 'opens ', hoy: 'today at ', man: 'tomorrow at ', cerr: 'Closed', a: 'to', dias: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], todos: 'Every day', resT: 'Did you enjoy it?', resD: 'Your Google review helps us a lot.', resB: 'Write a review', resV: 'Read the reviews', consultar: 'Ask us', solo: 'On its own', menu: 'Meal', saltar: 'Skip to the menu', ig: 'Instagram' },
    fr: { carta: 'Carte', fotos: 'Photos', donde: 'Nous trouver', llamar: 'Appeler', llegar: 'Itinéraire', verCarta: 'Voir la carte', todo: 'Tout', buscar: 'Rechercher…', nada: 'Aucun résultat.', hor: 'Horaires', abierto: 'Ouvert, jusqu’à ', cerrado: 'Fermé', abre: 'ouvre ', hoy: 'aujourd’hui à ', man: 'demain à ', cerr: 'Fermé', a: 'à', dias: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], todos: 'Tous les jours', resT: 'Vous avez aimé ?', resD: 'Votre avis Google nous aide beaucoup.', resB: 'Écrire un avis', resV: 'Voir les avis', consultar: 'Nous demander', solo: 'Seul', menu: 'Menu', saltar: 'Aller à la carte', ig: 'Instagram' },
    de: { carta: 'Karte', fotos: 'Fotos', donde: 'Anfahrt', llamar: 'Anrufen', llegar: 'Route', verCarta: 'Zur Karte', todo: 'Alle', buscar: 'In der Karte suchen…', nada: 'Nichts gefunden.', hor: 'Öffnungszeiten', abierto: 'Jetzt geöffnet, bis ', cerrado: 'Jetzt geschlossen', abre: 'öffnet ', hoy: 'heute um ', man: 'morgen um ', cerr: 'Geschlossen', a: 'bis', dias: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], todos: 'Täglich', resT: 'Hat es geschmeckt?', resD: 'Ihre Google-Bewertung hilft uns sehr.', resB: 'Bewertung schreiben', resV: 'Bewertungen lesen', consultar: 'Auf Anfrage', solo: 'Einzeln', menu: 'Menü', saltar: 'Zur Karte springen', ig: 'Instagram' }
  };
  var L = 'es', KEY = D.clave + '-lang';
  try { L = localStorage.getItem(KEY) || ''; } catch (e) { L = ''; }
  if (LANGS.indexOf(L) < 0) { var nl = (navigator.language || 'es').slice(0, 2); L = LANGS.indexOf(nl) >= 0 ? nl : 'es'; }

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tx(o) { if (o == null) return ''; if (typeof o === 'string') return o; if (Object.prototype.hasOwnProperty.call(o, L)) return o[L]; return o.en || o.es || ''; }
  function t(k) { var s = D.textos && D.textos[L] && D.textos[L][k]; if (s == null && D.textos && D.textos.es) s = D.textos.es[k]; return s != null ? s : (UI[L][k] != null ? UI[L][k] : UI.es[k]); }
  function eur(n) { return (n % 1 ? n.toFixed(2) : String(n)).replace('.', L === 'en' ? '.' : ',') + ' €'; }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function mapa(o) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(o.q) + '&query_place_id=' + o.pid; }

  /* ---------- horario (hora de Canarias) ---------- */
  function ahora() {
    var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Atlantic/Canary', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: (+p.hour % 24) * 60 + (+p.minute) };
  }
  function mins(s) { var a = s.split(':'); return +a[0] * 60 + +a[1]; }
  function hh(s) { return s === '24:00' ? '00:00' : s; }
  function estado(h) {
    var n = ahora(), hoy = h[n.d] || [], ay = h[(n.d + 6) % 7] || [];
    for (var j = 0; j < ay.length; j++) if (mins(ay[j][1]) > 1440 && n.m < mins(ay[j][1]) - 1440) return { ab: true, txt: t('abierto') + hh(ay[j][1]).replace(/^2[4-9]/, function (x) { return '0' + (x - 24); }) };
    for (var i = 0; i < hoy.length; i++) if (n.m >= mins(hoy[i][0]) && n.m < mins(hoy[i][1])) return { ab: true, txt: t('abierto') + hh(hoy[i][1]) };
    for (i = 0; i < hoy.length; i++) if (n.m < mins(hoy[i][0])) return { ab: false, txt: t('cerrado') + ', ' + t('abre') + t('hoy') + hoy[i][0] };
    for (var k = 1; k < 8; k++) { var dd = (n.d + k) % 7, x = h[dd] || []; if (x.length) return { ab: false, txt: t('cerrado') + ', ' + t('abre') + (k === 1 ? t('man') : t('dias')[dd].toLowerCase() + ' ') + x[0][0] }; }
    return { ab: false, txt: t('cerrado') };
  }
  function tabla(h) {
    var d = ahora().d, f = JSON.stringify(h[0]), same = [1, 2, 3, 4, 5, 6].every(function (i) { return JSON.stringify(h[i]) === f; });
    function tramo(x) { return x.length ? x.map(function (r) { return r[0] + ' ' + t('a') + ' ' + hh(r[1]); }).join(', ') : t('cerr'); }
    if (same) return '<tr class="hoy"><td>' + t('todos') + '</td><td>' + tramo(h[0]) + '</td></tr>';
    return [1, 2, 3, 4, 5, 6, 0].map(function (i) { return '<tr' + (i === d ? ' class="hoy"' : '') + '><td>' + t('dias')[i] + '</td><td>' + tramo(h[i] || []) + '</td></tr>'; }).join('');
  }

  /* ---------- carta ---------- */
  var CAT = 'all', Q = '', MODO = D.modo || null, MAIN = 0;
  try { MAIN = +localStorage.getItem(D.clave + '-local') || 0; } catch (e) { MAIN = 0; }
  if (!D.locales[MAIN]) MAIN = 0;
  function precio(it) {
    var p = it.p;
    if (p == null) return '<span class="pr">' + t('consultar') + '</span>';
    if (typeof p === 'number') return D.cols ? '<span class="cols">' + D.cols.map(function (c, i) { return '<span class="pv' + (i === D.cols.length - 1 ? '' : ' vacio') + '"><small>' + esc(tx(c)) + '</small>' + (i === D.cols.length - 1 ? eur(p) : '') + '</span>'; }).join('') + '</span>' : '<span class="pr">' + eur(p) + '</span>';
    if (p.solo != null || p.menu != null) {
      var v = MODO === 'menu' ? (p.menu != null ? p.menu : p.solo) : (p.solo != null ? p.solo : p.menu);
      return '<span class="pr">' + (v != null ? eur(v) : '') + '</span>';
    }
    if (Array.isArray(p) && D.cols) {
      var ok = p.every(function (x) { return D.cols.some(function (c) { return c.es === x.l.es; }); });
      if (ok) return '<span class="cols">' + D.cols.map(function (c) { var m = p.filter(function (x) { return x.l.es === c.es; })[0]; return '<span class="pv' + (m ? '' : ' vacio') + '"><small>' + esc(tx(c)) + '</small>' + (m ? eur(m.p) : '') + '</span>'; }).join('') + '</span>';
    }
    if (Array.isArray(p)) return '<span class="prs">' + p.map(function (x) { return '<span class="pv"><small>' + esc(tx(x.l)) + '</small>' + (x.p != null ? eur(x.p) : '') + '</span>'; }).join('') + '</span>';
    return '';
  }
  function carta() {
    var tabs = $('#ctabs'), box = $('#menu'); if (!box) return;
    if (tabs) tabs.innerHTML = '<button type="button" class="ct" data-c="all" aria-pressed="' + (CAT === 'all') + '">' + t('todo') + '</button>' +
      D.carta.map(function (c) { return '<button type="button" class="ct" data-c="' + c.id + '" aria-pressed="' + (CAT === c.id) + '">' + esc(tx(c.n)) + '</button>'; }).join('');
    var q = norm(Q.trim()), html = '';
    D.carta.forEach(function (c) {
      if (CAT !== 'all' && CAT !== c.id) return;
      var its = c.it.filter(function (it) { return !q || norm(tx(it.n) + ' ' + (it.n && it.n.es || '') + ' ' + tx(it.d) + ' ' + (it.d && it.d.es || '')).indexOf(q) >= 0; });
      if (!its.length) return;
      html += '<section class="cat" id="c-' + c.id + '"><div class="cat-h"><h3>' + esc(tx(c.n)) + '</h3>' + (c.s ? '<p class="cat-s">' + esc(tx(c.s)) + '</p>' : '') + (D.cols ? '<span class="cols cols-h" aria-hidden="true">' + D.cols.map(function (k) { return '<span>' + esc(tx(k)) + '</span>'; }).join('') + '</span>' : '') + '</div><ul class="its">' +
        its.map(function (it) {
          return '<li class="it' + (it.num ? ' it-n' : '') + '">' + (it.num ? '<span class="num" aria-hidden="true">' + it.num + '</span>' : '') +
            '<div class="it-t"><b>' + esc(tx(it.n)) + '</b>' + (tx(it.d) ? '<p>' + esc(tx(it.d)) + '</p>' : '') + '</div>' + precio(it) + '</li>';
        }).join('') + '</ul>' + (c.nota ? '<p class="cat-nota">' + esc(tx(c.nota)) + '</p>' : '') + '</section>';
    });
    box.innerHTML = html || '<p class="nada">' + t('nada') + '</p>';
    var nota = $('#carta-nota'); if (nota && D.cartaNota) nota.textContent = tx(D.cartaNota);
    $$('.modo button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.modo === MODO)); });
  }

  /* ---------- locales, enlaces, textos ---------- */
  function locales() {
    var main = D.locales[MAIN], e = estado(main.hor);
    document.documentElement.setAttribute('data-local', String(MAIN));
    $$('[data-loc]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.loc === MAIN)); });
    $$('.js-dir').forEach(function (el) { el.textContent = main.dir; });
    $$('.js-loc-n').forEach(function (el) { el.textContent = main.n; });
    $$('.js-est').forEach(function (el) { el.textContent = e.txt; el.classList.toggle('on', e.ab); });
    $$('.js-tel').forEach(function (a) { if (main.tl) a.href = 'tel:' + main.tl; else a.hidden = true; });
    $$('.js-tel-t').forEach(function (s) { s.textContent = main.tel; });
    $$('.js-mapa').forEach(function (a) { a.href = mapa(main); });
    $$('.js-resena').forEach(function (a) { a.href = 'https://search.google.com/local/writereview?placeid=' + main.pid; });
    $$('.js-verres').forEach(function (a) { a.href = 'https://search.google.com/local/reviews?placeid=' + main.pid; });
    var hor = $('#hor'); if (hor) hor.innerHTML = tabla(main.hor);
    var box = $('#locs');
    if (box) box.innerHTML = D.locales.map(function (o) {
      var ex = estado(o.hor);
      return '<article class="loc"><h3>' + esc(o.n) + '</h3><p class="loc-d">' + esc(o.dir) + '</p><p class="est' + (ex.ab ? ' on' : '') + '">' + esc(ex.txt) + '</p>' +
        '<div class="acts">' + (o.tl ? '<a class="btn btn-a" href="tel:' + o.tl + '">' + D.ic.tel + '<span>' + esc(o.tel) + '</span></a>' : '') +
        '<a class="btn" href="' + mapa(o) + '" target="_blank" rel="noopener">' + D.ic.pin + '<span>' + t('llegar') + '</span></a></div>' +
        '<p class="loc-r"><a href="https://search.google.com/local/writereview?placeid=' + o.pid + '" target="_blank" rel="noopener">' + t('resB') + '</a></p></article>';
    }).join('');
  }
  function textos() {
    document.documentElement.lang = L;
    $$('[data-i]').forEach(function (el) { el.textContent = t(el.dataset.i); });
    $$('[data-ph]').forEach(function (el) { el.placeholder = t(el.dataset.ph); });
    $$('[data-tr]').forEach(function (el) { try { var o = JSON.parse(el.dataset.tr); el.textContent = o[L] || o.en || o.es; } catch (e) { } });
    $$('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === L)); });
    locales(); carta();
    document.dispatchEvent(new CustomEvent('idioma', { detail: L }));
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('.langs button');
    if (b) { L = b.dataset.l; try { localStorage.setItem(KEY, L); } catch (x) { } textos(); return; }
    var c = e.target.closest('.ct');
    if (c) { CAT = c.dataset.c; carta(); var m = $('#carta'); if (m && m.getBoundingClientRect().top < 0) m.scrollIntoView(); return; }
    var lo = e.target.closest('[data-loc]');
    if (lo) { MAIN = +lo.dataset.loc; try { localStorage.setItem(D.clave + '-local', MAIN); } catch (x) { } locales(); return; }
    var mo = e.target.closest('.modo button');
    if (mo) { MODO = mo.dataset.modo; carta(); }
  });
  document.addEventListener('input', function (e) { if (e.target.id === 'q') { Q = e.target.value; if (Q) CAT = 'all'; carta(); } });
  window.YRY = { lang: function () { return L; }, t: t, tx: tx, eur: eur };
  textos();
  setInterval(locales, 60000);
  var y = $('#y'); if (y) y.textContent = new Date().getFullYear();
})();
