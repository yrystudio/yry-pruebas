/* El fondo: el nombre del local elegido repetido en filas, en el color de ese local */
(function () {
  'use strict';
  var D = window.DATOS; if (!D) return;
  var COL = ['#efd3d3', '#dcd8d5', '#f3e2a2'];
  var FONT = '700 26px Arial, Helvetica, sans-serif';
  var ctx = document.createElement('canvas').getContext('2d'); ctx.font = FONT;
  function pinta() {
    var i = +(document.documentElement.getAttribute('data-local') || 0), n = (D.locales[i] || D.locales[0]).n.replace(/[&<>"]/g, '');
    var w = Math.ceil(ctx.measureText(n).width) + 48, h = 84;
    var t = function (x, y) { return '<text x="' + x + '" y="' + y + '">' + n + '</text>'; };
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><g font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="26" fill="' + COL[i] + '">' +
      t(24, 30) + t(24 - w / 2, 72) + t(24 + w / 2, 72) + '</g></svg>';
    document.body.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
    document.body.style.backgroundSize = w + 'px ' + h + 'px';
  }
  new MutationObserver(pinta).observe(document.documentElement, { attributes: true, attributeFilter: ['data-local'] });
  pinta();
})();
