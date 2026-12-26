/* El pincho: los 12 platos ensartados en el asador del logo, alternando a un lado y otro. Las rayas del cono giran al bajar. */
(function () {
  'use strict';
  var D = window.DATOS, Y = window.YRY; if (!D || !Y) return;
  var ol = document.getElementById('rodajas'); if (!ol) return;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function precio(p) {
    if (typeof p === 'number') return '<span class="r-pr">' + Y.eur(p) + '</span>';
    return '<span class="r-pr r-prs">' + p.map(function (x) { return '<span><small>' + esc(Y.tx(x.l)) + '</small>' + Y.eur(x.p) + '</span>'; }).join('') + '</span>';
  }
  function pinta() {
    var items = [];
    D.carta.forEach(function (c) { c.it.forEach(function (it) { items.push({ it: it, c: c }); }); });
    items.sort(function (a, b) { return a.it.num - b.it.num; });
    ol.innerHTML = items.map(function (x, i) {
      return '<li class="rodaja ' + (i % 2 ? 'der' : 'izq') + '"><span class="r-num" aria-hidden="true">' + x.it.num + '</span>' +
        '<div class="r-txt"><h3><span class="visually-hidden">' + x.it.num + '. </span>' + esc(Y.tx(x.it.n)) + '</h3>' +
        '<p>' + esc(Y.tx(x.it.d) || (x.c.s ? Y.tx(x.c.s) : Y.tx(x.c.n))) + '</p></div>' + precio(x.it.p) + '</li>';
    }).join('');
  }
  document.addEventListener('idioma', pinta);
  pinta();
  var cono = document.querySelector('.c-rayas'), tick = false;
  if (cono && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () { cono.style.transform = 'translateY(' + ((scrollY / 6) % 20) + 'px)'; tick = false; });
    }, { passive: true });
  }
})();
