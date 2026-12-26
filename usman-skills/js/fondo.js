/* El fondo: papel de envolver de kebab, con dibujos de línea de dürüm, döner, patatas y refresco en el color del local */
(function () {
  'use strict';
  var COL = ['#e6bcbc', '#cfc9c5', '#ecd27a'];
  var I = {
    durum: '<path d="M6 40 34 12a8 8 0 0 1 11 11L17 51a8 8 0 0 1-11-11Z"/><path d="M34 12a8 8 0 0 0 11 11"/><path d="M38 16a3 3 0 0 0 4 4"/><path d="M12 34l14 14M6 40l-4 14 14-4"/>',
    doner: '<path d="M28 2v56"/><path d="M14 10h28l-6 36H20Z"/><path d="M16 20h24M17 29h22M18 38h20"/><path d="M22 58h12"/>',
    patatas: '<path d="M10 26h36l-5 30H15Z"/><path d="M16 26 13 6M22 26l-1-22M28 26l2-20M34 26l3-18M40 26l5-14"/><path d="M19 40c4 4 14 4 18 0"/>',
    vaso: '<path d="M12 16h32l-4 40H16Z"/><path d="M10 10h36v6H10Z"/><path d="M32 10l6-10h6"/><path d="M15 30h26"/>',
    pita: '<path d="M6 30a22 22 0 0 0 44 0Z"/><path d="M8 30c4-6 8 0 12-6s8 2 12-4 8 2 12-4 4 4 6 4"/><path d="M20 40l2 4M30 40l-1 5M38 38l2 4"/>'
  };
  var POS = [['durum', 20, 24, -18], ['doner', 150, 14, 8], ['patatas', 86, 108, -6], ['vaso', 210, 120, 14], ['pita', 18, 196, 6], ['durum', 148, 214, 22], ['doner', 250, 216, -10]];
  function pinta() {
    var i = +(document.documentElement.getAttribute('data-local') || 0);
    var g = POS.map(function (p) { return '<g transform="translate(' + p[1] + ' ' + p[2] + ') rotate(' + p[3] + ' 28 28)">' + I[p[0]] + '</g>'; }).join('');
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="300"><g fill="none" stroke="' + COL[i] + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + g + '</g></svg>';
    document.body.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
    document.body.style.backgroundSize = '320px 300px';
  }
  new MutationObserver(pinta).observe(document.documentElement, { attributes: true, attributeFilter: ['data-local'] });
  pinta();
})();
