/* El fondo: el nombre del local, «Usman Kebab», en filas que se deslizan despacio a un lado y al otro */
(function () {
  'use strict';
  var f = document.createElement('div'); f.className = 'fondo'; f.setAttribute('aria-hidden', 'true');
  var palabra = '<span>Usman Kebab</span>', fila = new Array(9).join(palabra), h = '';
  for (var i = 0; i < 16; i++) h += '<div class="fila' + (i % 2 ? ' al-reves' : '') + '"><div class="fila-in">' + fila + fila + '</div></div>';
  f.innerHTML = h;
  document.body.prepend(f);
})();
