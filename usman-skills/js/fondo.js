/* Fondos de prueba para Usman. Se elige con ?fondo=papel|azulejos|asador|mapa|ticket|humo|especias|neon. El color sigue al local elegido. */
(function () {
  'use strict';
  var COL = ['#e6bcbc', '#cfc9c5', '#ecd27a'];
  var FUERTE = ['#9b1b1e', '#1e1b1a', '#c99a00'];
  var tipo = (new URLSearchParams(location.search).get('fondo') || 'papel').toLowerCase();
  var B = document.body, H = document.documentElement;
  B.classList.add('f-' + tipo);
  function loc() { return +(H.getAttribute('data-local') || 0); }
  function url(svg) { return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; }
  var I = {
    durum: '<path d="M6 40 34 12a8 8 0 0 1 11 11L17 51a8 8 0 0 1-11-11Z"/><path d="M34 12a8 8 0 0 0 11 11"/><path d="M38 16a3 3 0 0 0 4 4"/><path d="M12 34l14 14M6 40l-4 14 14-4"/>',
    doner: '<path d="M28 2v56"/><path d="M14 10h28l-6 36H20Z"/><path d="M16 20h24M17 29h22M18 38h20"/><path d="M22 58h12"/>',
    patatas: '<path d="M10 26h36l-5 30H15Z"/><path d="M16 26 13 6M22 26l-1-22M28 26l2-20M34 26l3-18M40 26l5-14"/><path d="M19 40c4 4 14 4 18 0"/>',
    vaso: '<path d="M12 16h32l-4 40H16Z"/><path d="M10 10h36v6H10Z"/><path d="M32 10l6-10h6"/><path d="M15 30h26"/>',
    pita: '<path d="M6 30a22 22 0 0 0 44 0Z"/><path d="M8 30c4-6 8 0 12-6s8 2 12-4 8 2 12-4 4 4 6 4"/><path d="M20 40l2 4M30 40l-1 5M38 38l2 4"/>',
    hoja: '<path d="M8 48C8 22 28 8 50 8c0 24-16 40-42 40Z"/><path d="M8 48 38 20"/>',
    tomate: '<circle cx="28" cy="30" r="20"/><path d="M28 10v-6M20 12l8 4 8-4"/>',
    guindilla: '<path d="M14 12c4 0 6 4 6 8 0 14 10 26 26 30-20 2-36-10-36-28 0-6 1-10 4-10Z"/><path d="M14 12c0-4 2-8 6-8"/>'
  };
  var capas = [];
  function capa(cls) { var d = document.createElement('div'); d.className = 'fcapa ' + cls; d.setAttribute('aria-hidden', 'true'); B.prepend(d); capas.push(d); return d; }

  var pinta = {
    papel: function (i) {
      var P = [['durum', 20, 24, -18], ['doner', 150, 14, 8], ['patatas', 86, 108, -6], ['vaso', 210, 120, 14], ['pita', 18, 196, 6], ['durum', 148, 214, 22], ['doner', 250, 216, -10]];
      var g = P.map(function (p) { return '<g transform="translate(' + p[1] + ' ' + p[2] + ') rotate(' + p[3] + ' 28 28)">' + I[p[0]] + '</g>'; }).join('');
      B.style.backgroundImage = url('<svg xmlns="http://www.w3.org/2000/svg" width="320" height="300"><g fill="none" stroke="' + COL[i] + '" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' + g + '</g></svg>');
      B.style.backgroundSize = '320px 300px';
    },
    azulejos: function (i) {
      var t = 72, ic = ['hoja', 'tomate', 'guindilla', 'hoja'], g = '';
      for (var k = 0; k < 4; k++) { var x = (k % 2) * t, y = Math.floor(k / 2) * t; g += '<rect x="' + x + '" y="' + y + '" width="' + t + '" height="' + t + '" fill="none" stroke="' + COL[i] + '" stroke-width="1.5"/><g transform="translate(' + (x + 22) + ' ' + (y + 22) + ') scale(0.5)" fill="none" stroke="' + COL[i] + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">' + I[ic[k]] + '</g>'; }
      B.style.backgroundImage = url('<svg xmlns="http://www.w3.org/2000/svg" width="' + 2 * t + '" height="' + 2 * t + '">' + g + '</svg>');
      B.style.backgroundSize = 2 * t + 'px ' + 2 * t + 'px';
    },
    especias: function (i) {
      var g = '', s = 7;
      function r() { s = (s * 9301 + 49297) % 233280; return s / 233280; }
      for (var k = 0; k < 90; k++) { var x = r() * 260, y = r() * 260, rr = 0.8 + r() * 2.6, c = r() < 0.5 ? COL[i] : FUERTE[i]; g += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + rr.toFixed(1) + '" ry="' + (rr * (0.5 + r() * 0.6)).toFixed(1) + '" transform="rotate(' + Math.round(r() * 180) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + c + '" opacity="' + (c === COL[i] ? 0.9 : 0.28) + '"/>'; }
      for (k = 0; k < 6; k++) { var x2 = r() * 240, y2 = r() * 240; g += '<path d="M' + x2.toFixed(0) + ' ' + y2.toFixed(0) + 'q6 -8 14 -2q-4 8 -14 2Z" fill="' + COL[i] + '"/>'; }
      B.style.backgroundImage = url('<svg xmlns="http://www.w3.org/2000/svg" width="260" height="260">' + g + '</svg>');
      B.style.backgroundSize = '260px 260px';
    },
    asador: function (i) {
      var d = capas[0] || capa('f-asador-c');
      d.innerHTML = '<svg viewBox="0 0 200 520"><path class="a-palo" d="M100 0v520"/><defs><clipPath id="ac"><path d="M30 60h140l-30 360H60z"/></clipPath></defs><path class="a-cono" d="M30 60h140l-30 360H60z"/><g clip-path="url(#ac)"><g class="a-rayas">' + Array.from({ length: 24 }, function (_, k) { return '<path d="M0 ' + (k * 30) + 'q100 18 200 0"/>'; }).join('') + '</g></g><path class="a-base" d="M60 470h80"/></svg>';
      d.style.setProperty('--c', COL[i]); d.style.setProperty('--c2', FUERTE[i]);
      B.style.backgroundImage = 'none';
      var rayas = d.querySelector('.a-rayas');
      if (!pinta._sc && !matchMedia('(prefers-reduced-motion: reduce)').matches) { pinta._sc = 1; var tk = 0; addEventListener('scroll', function () { if (tk) return; tk = 1; requestAnimationFrame(function () { var r = document.querySelector('.a-rayas'); if (r) r.setAttribute('transform', 'translate(0 ' + (-(scrollY / 3) % 30).toFixed(1) + ')'); tk = 0; }); }, { passive: true }); }
    },
    mapa: function (i) {
      var d = capas[0] || capa('f-mapa-c');
      var calles = '<path d="M-20 300C200 280 400 330 640 300S1000 260 1300 290"/><path d="M-20 520C300 500 600 560 900 520S1200 480 1300 500"/><path d="M180 -20C200 200 160 400 210 820"/><path d="M520 -20C500 260 560 520 520 820"/><path d="M880 -20C900 300 860 520 900 820"/><path d="M-20 120 420 140 900 100 1300 130"/><path d="M-20 700 600 690 1300 720"/><path d="M300 820C420 600 700 420 1300 380"/><path d="M1300 640C1100 620 980 700 900 820" class="m-costa"/>';
      var P = [[560, 470, 'León y Castillo'], [700, 150, 'Rambla Medular'], [250, 640, 'Reducto']];
      var pins = P.map(function (p, k) { var on = k === i; return '<g transform="translate(' + p[0] + ' ' + p[1] + ')" class="m-pin' + (on ? ' on' : '') + '"><circle r="' + (on ? 26 : 14) + '"/><circle r="' + (on ? 9 : 5) + '" class="m-c"/><text y="' + (on ? 52 : 36) + '">' + p[2] + '</text></g>'; }).join('');
      d.innerHTML = '<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><g class="m-calles">' + calles + '</g>' + pins + '</svg>';
      d.style.setProperty('--c', COL[i]); d.style.setProperty('--c2', FUERTE[i]);
      B.style.backgroundImage = 'none';
    },
    ticket: function (i) {
      B.style.setProperty('--c', COL[i]); B.style.setProperty('--c2', FUERTE[i]);
      B.style.backgroundImage = 'repeating-linear-gradient(180deg, transparent 0 31px, ' + COL[i] + ' 31px 32px)';
      B.style.backgroundSize = 'auto';
    },
    humo: function (i) {
      var d = capas[0] || capa('f-humo-c');
      if (!d.childElementCount) for (var k = 0; k < 7; k++) { var s = document.createElement('span'); s.className = 'h' + k; d.appendChild(s); }
      d.style.setProperty('--c', COL[i]); d.style.setProperty('--c2', FUERTE[i]);
      B.style.backgroundImage = 'none';
    },
    neon: function (i) {
      var d = capas[0] || capa('f-neon-c');
      d.innerHTML = '<svg viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice"><g class="n-a" transform="translate(1040 90) scale(3.2)">' + I.doner + '</g><g class="n-b" transform="translate(60 520) scale(2.6) rotate(-14 28 28)">' + I.durum + '</g><g class="n-c" transform="translate(560 640) scale(2) rotate(8 28 28)">' + I.patatas + '</g><g class="n-a" transform="translate(880 600) scale(2.2) rotate(-8 28 28)">' + I.vaso + '</g></svg>';
      d.style.setProperty('--c', FUERTE[i] === '#1e1b1a' ? '#e9e4e0' : (i === 2 ? '#f4c21b' : '#ff4b55'));
      B.style.backgroundImage = 'none';
    }
  };
  var f = pinta[tipo] || pinta.papel;
  function run() { f(loc()); }
  new MutationObserver(run).observe(H, { attributes: true, attributeFilter: ['data-local'] });
  run();
})();
