document.documentElement.classList.add('js');
/* Leo Vélez · Tattoo Tenerife — web de YRY (yry.es). Idiomas ES/EN/FR/DE. Citas en Firebase. */
'use strict';
(function () {
  var LEO = { stripe: '' };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var LS = { get: function (k) { try { return localStorage.getItem('leo-' + k); } catch (e) { return null; } }, set: function (k, v) { try { if (v == null) localStorage.removeItem('leo-' + k); else localStorage.setItem('leo-' + k, v); } catch (e) { } } };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ---------- idioma ---------- */
  var D = window.LEO_I18N || {}, ES = {};
  $$('[data-i]').forEach(function (e) { var k = e.dataset.i; if (!(k in ES)) ES[k] = e.innerHTML; });
  $$('[data-ph]').forEach(function (e) { ES[e.dataset.ph] = e.placeholder; });
  var lang = LS.get('lang') || ((navigator.language || 'es').slice(0, 2));
  if (!/^(es|en|fr|de)$/.test(lang)) lang = 'es';
  function t(k) { return (lang !== 'es' && D[lang] && D[lang][k]) || (D.es && D.es[k]) || ES[k] || k; }
  function ponIdioma(l) {
    lang = l; LS.set('lang', l); document.documentElement.lang = l;
    $$('[data-i]').forEach(function (e) { var k = e.dataset.i; var v = l === 'es' ? ES[k] : (D[l] && D[l][k]); if (v != null) e.innerHTML = v; });
    $$('[data-ph]').forEach(function (e) { var v = l === 'es' ? ES[e.dataset.ph] : (D[l] && D[l][e.dataset.ph]); if (v) e.placeholder = v; });
    $$('.idiomas button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.l === l); });
    pintarCal(); if (ultima) pintarOk(ultima);
  }
  $$('.idiomas button').forEach(function (b) { b.onclick = function () { ponIdioma(b.dataset.l); }; });

  /* ---------- intro: el logo rojo vuela a la cabecera ---------- */
  var intro = $('#intro');
  if (intro && !matchMedia('(prefers-reduced-motion: reduce)').matches && !sessionStorage.getItem('leo-intro')) {
    document.body.classList.add('intro-on');
    setTimeout(function () {
      var a = $('.mono', intro).getBoundingClientRect(), b = $('#marca-lv').getBoundingClientRect();
      var s = b.width / a.width, dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
      intro.style.setProperty('--a', 'translate(' + dx + 'px,' + dy + 'px) scale(' + s + ')');
      intro.classList.add('vuela');
      setTimeout(function () { document.body.classList.remove('intro-on'); intro.remove(); }, 1150);
    }, 1300);
    try { sessionStorage.setItem('leo-intro', '1'); } catch (e) { }
  } else if (intro) intro.remove();

  /* ---------- fotos: a color; en blanco y negro al pasar el ratón o el dedo, y vuelven a color 2 s después ---------- */
  (function () {
    var sel = '.galeria figure, .bn-ok', timers = new WeakMap();
    var gris = function (el) { if (!el) return; clearTimeout(timers.get(el)); el.classList.add('bn'); };
    var color = function (el) { clearTimeout(timers.get(el)); timers.set(el, setTimeout(function () { el.classList.remove('bn'); }, 2000)); };
    var tocadas = [];
    $$(sel).forEach(function (el) {
      el.addEventListener('mouseenter', function () { gris(el); });
      el.addEventListener('mouseleave', function () { color(el); });
    });
    var bajoDedo = function (t) { var el = document.elementFromPoint(t.clientX, t.clientY); return el && el.closest(sel); };
    var toca = function (ev) { var el = bajoDedo(ev.touches[0]); if (el) { gris(el); if (tocadas.indexOf(el) < 0) tocadas.push(el); } };
    document.addEventListener('touchstart', toca, { passive: true });
    document.addEventListener('touchmove', toca, { passive: true });
    document.addEventListener('touchend', function (ev) { if (ev.touches.length) return; tocadas.forEach(color); tocadas = []; }, { passive: true });
    document.addEventListener('touchcancel', function () { tocadas.forEach(color); tocadas = []; }, { passive: true });
  })();

  /* ---------- cabecera y menú ---------- */
  var top = $('#top');
  var alScroll = function () { top.classList.toggle('solida', scrollY > 40); };
  addEventListener('scroll', alScroll, { passive: true }); alScroll();
  var hamb = $('#hamb'), menu = $('#menu');
  hamb.onclick = function () { var a = !menu.classList.contains('abierto'); menu.classList.toggle('abierto', a); hamb.setAttribute('aria-expanded', a); document.body.style.overflow = a ? 'hidden' : ''; };
  $$('a', menu).forEach(function (a) { a.onclick = function () { menu.classList.remove('abierto'); hamb.setAttribute('aria-expanded', 'false'); document.body.style.overflow = ''; }; });

  /* ---------- aparecer al bajar ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' }) : null;
  $$('.cab, .galeria figure, .leo-in > *, .pasos li, .viaje-in > *, .curso-in > *, .faq details, .con-in > *').forEach(function (e) { if (io) { e.classList.add('rev'); io.observe(e); } });

  /* ---------- trabajos: filtro y visor ---------- */
  var figs = $$('#galeria figure');
  $$('.filtros button').forEach(function (b) {
    b.onclick = function () {
      $$('.filtros button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      figs.forEach(function (f) { f.classList.toggle('fuera', b.dataset.f !== '*' && f.dataset.c.split(' ').indexOf(b.dataset.f) < 0); });
    };
  });
  var visor = $('#visor'), vi = 0, vis = [];
  function verFoto(i) { vi = (i + vis.length) % vis.length; var f = vis[vi], im = $('img', f); $('img', visor).src = im.dataset.g; $('img', visor).alt = im.alt; $('p', visor).textContent = $('figcaption', f).textContent; }
  figs.forEach(function (f) { f.tabIndex = 0; f.onclick = function () { vis = figs.filter(function (x) { return !x.classList.contains('fuera'); }); verFoto(vis.indexOf(f)); visor.hidden = false; document.body.style.overflow = 'hidden'; $('.v-x', visor).focus(); }; f.onkeydown = function (e) { if (e.key === 'Enter') f.onclick(); }; });
  function cerrar() { visor.hidden = true; document.body.style.overflow = ''; }
  $('.v-x', visor).onclick = cerrar; $('.v-a', visor).onclick = function () { verFoto(vi - 1); }; $('.v-s', visor).onclick = function () { verFoto(vi + 1); };
  visor.onclick = function (e) { if (e.target === visor) cerrar(); };
  addEventListener('keydown', function (e) { if (visor.hidden) return; if (e.key === 'Escape') cerrar(); if (e.key === 'ArrowLeft') verFoto(vi - 1); if (e.key === 'ArrowRight') verFoto(vi + 1); });
  var tx0 = 0; visor.addEventListener('touchstart', function (e) { tx0 = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - tx0; if (Math.abs(d) > 50) verFoto(vi + (d < 0 ? 1 : -1)); });

  /* ---------- curso: pago con Stripe ---------- */
  var comprar = $('#comprar');
  if (/^https:\/\/(buy\.stripe\.com|checkout\.stripe\.com)\//.test(LEO.stripe)) { comprar.href = LEO.stripe; comprar.target = '_blank'; comprar.rel = 'noopener'; }
  else comprar.onclick = function (e) { e.preventDefault(); $('#comprar-nota').hidden = false; };

  /* ---------- citas: calendario ---------- */
  var AG = { dias: [1, 2, 3, 4, 5, 6], bloqueados: [], semanas: 16 };
  var hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  var mes = new Date(hoy.getFullYear(), hoy.getMonth(), 1), elegido = null;
  var iso = function (d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  var loc = function () { return { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE' }[lang]; };
  function libre(d) {
    var max = new Date(hoy); max.setDate(max.getDate() + AG.semanas * 7);
    return d > hoy && d <= max && AG.dias.indexOf(d.getDay()) >= 0 && AG.bloqueados.indexOf(iso(d)) < 0;
  }
  function pintarCal() {
    var c = $('#cal'); if (!c) return;
    var max = new Date(hoy); max.setDate(max.getDate() + AG.semanas * 7);
    var titulo = mes.toLocaleDateString(loc(), { month: 'long', year: 'numeric' }); titulo = titulo.charAt(0).toUpperCase() + titulo.slice(1);
    var dn = [], ref = new Date(2024, 0, 1); for (var i = 0; i < 7; i++) { dn.push(new Date(ref.getTime() + i * 864e5).toLocaleDateString(loc(), { weekday: 'short' }).slice(0, 2)); }
    var h = '<div class="cal-h"><button type="button" data-m="-1" aria-label="' + t('calAnt') + '"' + (mes <= new Date(hoy.getFullYear(), hoy.getMonth(), 1) ? ' disabled' : '') + '>‹</button><b>' + titulo + '</b><button type="button" data-m="1" aria-label="' + t('calSig') + '"' + (new Date(mes.getFullYear(), mes.getMonth() + 1, 1) > max ? ' disabled' : '') + '>›</button></div><div class="cal-g">';
    h += dn.map(function (d) { return '<span class="dn">' + d + '</span>'; }).join('');
    var pri = (new Date(mes).getDay() + 6) % 7, nd = new Date(mes.getFullYear(), mes.getMonth() + 1, 0).getDate();
    for (i = 0; i < pri; i++) h += '<span></span>';
    for (var d = 1; d <= nd; d++) {
      var f = new Date(mes.getFullYear(), mes.getMonth(), d), k = iso(f);
      h += '<button type="button" data-d="' + k + '"' + (libre(f) ? '' : ' disabled') + ' aria-pressed="' + (elegido === k) + '"' + (+f === +hoy ? ' class="hoy"' : '') + ' aria-label="' + f.toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }) + '">' + d + '</button>';
    }
    h += '</div><p class="cal-sel" aria-live="polite">' + (elegido ? new Date(elegido + 'T12:00').toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' }) : t('calNada')) + '</p>';
    c.innerHTML = h;
    $$('[data-m]', c).forEach(function (b) { b.onclick = function () { mes = new Date(mes.getFullYear(), mes.getMonth() + +b.dataset.m, 1); pintarCal(); }; });
    $$('[data-d]', c).forEach(function (b) { b.onclick = function () { elegido = b.dataset.d; pintarCal(); }; });
  }
  FB.get('config/agenda').then(function (a) {
    if (Array.isArray(a.dias)) AG.dias = a.dias.map(Number);
    if (Array.isArray(a.bloqueados)) AG.bloqueados = a.bloqueados;
    if (a.semanas > 0) AG.semanas = +a.semanas;
    if (elegido && !libre(new Date(elegido + 'T12:00'))) elegido = null;
    pintarCal();
  }).catch(function () { });

  /* ---------- citas: enviar ---------- */
  var fm = $('#cita-f'), msg = $('#cita-msg');
  function error(k) { msg.textContent = t(k); msg.hidden = false; msg.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  fm.onsubmit = function (e) {
    e.preventDefault(); msg.hidden = true;
    var v = function (n) { return (fm.elements[n].value || '').trim(); };
    if (!elegido) return error('eDia');
    if (!v('zona') || !v('tam')) return error('eZona');
    if (v('idea').length < 5) return error('eIdea');
    if (v('nombre').length < 2) return error('eNom');
    if (v('tel').replace(/\D/g, '').length < 6) return error('eTel');
    if (v('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) return error('eMail');
    if (!fm.elements.edad.checked) return error('eEdad');
    if (!fm.elements.priv.checked) return error('ePriv');
    var C = { nombre: v('nombre').slice(0, 60), tel: v('tel').slice(0, 20), email: v('email').slice(0, 100), zona: v('zona'), tam: v('tam'), estilo: fm.elements.estilo.value, idea: v('idea').slice(0, 800),
      cover: fm.elements.cover.checked, fecha: elegido, franja: fm.elements.franja.value, lang: lang, estado: 'nueva', codigo: FB.id(5).toUpperCase() };
    var b = $('#cita-env'); b.disabled = true; b.textContent = t('fEnviando');
    var id = FB.id(20);
    FB.createWithTime('citas', id, C).then(function () {
      C._id = id; LS.set('cita', JSON.stringify({ id: id, fecha: C.fecha })); pintarOk(C); vigilar(); document.getElementById('cita').scrollIntoView({ behavior: 'smooth' });
    }).catch(function () { error('eFallo'); }).then(function () { b.disabled = false; b.innerHTML = t('fEnv'); });
  };

  /* ---------- citas: estado que ve el cliente ---------- */
  var ultima = null, reloj = null;
  function fechaTxt(f) { return new Date(f + 'T12:00').toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
  function pintarOk(c) {
    ultima = c;
    var est = { nueva: 'stNueva', confirmada: 'stConf', otra: 'stOtra', cancelada: 'stCanc' }[c.estado] || 'stNueva';
    var ok = $('#cita-ok');
    ok.innerHTML = '<p class="eyebrow">' + t('okEye') + ', ' + esc(c.codigo || '') + '</p><h3>' + t(c.estado === 'confirmada' ? 'okTconf' : 'okT') + '</h3>' +
      '<span class="estado ' + esc(c.estado) + '">' + t(est) + '</span>' +
      (c.nota ? '<p class="nota-leo"><b>Leo:</b> ' + esc(c.nota) + '</p>' : '') +
      '<dl><dt>' + t('okFecha') + '</dt><dd>' + fechaTxt(c.fecha) + (c.hora ? ', ' + esc(c.hora) : ', ' + t('fr_' + c.franja)) + '</dd><dt>' + t('okTat') + '</dt><dd>' + esc(c.zona) + ', ' + esc(c.tam) + ', ' + esc(c.estilo) + '</dd><dt>' + t('okNom') + '</dt><dd>' + esc(c.nombre) + '</dd></dl>' +
      '<p class="pequeno">' + t(c.estado === 'nueva' ? 'okEspera' : 'okLlama') + '</p>' +
      '<div class="acc2"><a class="btn btn-o" href="tel:+34609158389">' + t('okLlamar') + '</a><button class="btn btn-o" type="button" id="otra-cita">' + t('okOtra') + '</button></div>';
    fm.hidden = true; ok.hidden = false;
    $('#otra-cita').onclick = function () { LS.set('cita', null); clearInterval(reloj); ultima = null; ok.hidden = true; fm.hidden = false; fm.reset(); elegido = null; pintarCal(); };
  }
  function vigilar() {
    clearInterval(reloj);
    var g = JSON.parse(LS.get('cita') || 'null'); if (!g) return;
    var mira = function () { FB.get('citas/' + g.id).then(function (c) { if (!ultima || c.estado !== ultima.estado || c.nota !== ultima.nota || c.hora !== ultima.hora) pintarOk(c); }).catch(function (e) { if (e.status === 404) { LS.set('cita', null); } }); };
    mira(); reloj = setInterval(mira, 20000);
  }
  try { var g0 = JSON.parse(LS.get('cita') || 'null'); if (g0 && g0.fecha >= iso(hoy)) vigilar(); else LS.set('cita', null); } catch (e) { }

  ponIdioma(lang);
})();
