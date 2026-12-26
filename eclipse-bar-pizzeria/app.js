/* Eclipse Bar Pizzería · carta, idiomas y horario.
   Para cambiar un precio o un plato basta con editar CARTA (abajo). */
(function () {
  'use strict';

  /* ---------- HORARIO (0 = domingo) · null = cerrado ---------- */
  var HORARIO = {
    1: ['12:30', '23:00'], 2: null, 3: null, 4: ['12:30', '23:00'],
    5: ['12:30', '23:00'], 6: ['12:30', '23:00'], 0: ['12:30', '23:00']
  };

  /* ---------- INGREDIENTES (se traducen solos) ---------- */
  var ING = {
    tomate: ['tomate', 'tomato', 'tomate', 'Tomate'],
    stomate: ['salsa de tomate', 'tomato sauce', 'sauce tomate', 'Tomatensoße'],
    mozza: ['mozzarella', 'mozzarella', 'mozzarella', 'Mozzarella'],
    jamon: ['jamón', 'ham', 'jambon', 'Schinken'],
    cocido: ['jamón cocido', 'cooked ham', 'jambon blanc', 'Kochschinken'],
    champ: ['champiñones', 'mushrooms', 'champignons', 'Champignons'],
    aceit: ['aceitunas', 'olives', 'olives', 'Oliven'],
    chorizoP: ['chorizo picante', 'spicy chorizo', 'chorizo piquant', 'scharfe Chorizo'],
    chorizo: ['chorizo picado', 'chopped chorizo', 'chorizo haché', 'gehackte Chorizo'],
    oreg: ['orégano', 'oregano', 'origan', 'Oregano'],
    atun: ['atún', 'tuna', 'thon', 'Thunfisch'],
    huevo: ['huevo', 'egg', 'œuf', 'Ei'],
    huevos: ['huevos', 'eggs', 'œufs', 'Eier'],
    bacon: ['bacon', 'bacon', 'bacon', 'Speck'],
    parm: ['parmesano', 'parmesan', 'parmesan', 'Parmesan'],
    gorg: ['gorgonzola', 'gorgonzola', 'gorgonzola', 'Gorgonzola'],
    edam: ['edam', 'Edam', 'édam', 'Edamer'],
    gouda: ['queso gouda', 'Gouda cheese', 'gouda', 'Gouda'],
    nata: ['nata', 'cream', 'crème', 'Sahne'],
    mechada: ['carne mechada', 'shredded beef', 'bœuf effiloché', 'gezupftes Rindfleisch'],
    pollo: ['pollo', 'chicken', 'poulet', 'Hähnchen'],
    pim: ['pimientos', 'peppers', 'poivrons', 'Paprika'],
    pimas: ['pimientos asados', 'roasted peppers', 'poivrons rôtis', 'geröstete Paprika'],
    ceb: ['cebolla', 'onion', 'oignon', 'Zwiebel'],
    cebcar: ['cebolla caramelizada', 'caramelised onion', 'oignon caramélisé', 'karamellisierte Zwiebeln'],
    serrano: ['jamón serrano', 'serrano ham', 'jambon serrano', 'Serranoschinken'],
    beren: ['berenjena', 'aubergine', 'aubergine', 'Aubergine'],
    berenL: ['láminas de berenjena', 'sliced aubergine', 'tranches d’aubergine', 'Auberginenscheiben'],
    bbq: ['salsa barbacoa', 'BBQ sauce', 'sauce barbecue', 'BBQ-Soße'],
    pina: ['piña', 'pineapple', 'ananas', 'Ananas'],
    gambas: ['gambas', 'prawns', 'crevettes', 'Garnelen'],
    mejill: ['mejillones', 'mussels', 'moules', 'Miesmuscheln'],
    alcach: ['alcachofas', 'artichokes', 'artichauts', 'Artischocken'],
    alcap: ['alcaparras', 'capers', 'câpres', 'Kapern'],
    anchoas: ['anchoas', 'anchovies', 'anchois', 'Sardellen'],
    maiz: ['maíz', 'sweetcorn', 'maïs', 'Mais'],
    salchA: ['salchicha alemana', 'German sausage', 'saucisse allemande', 'deutsche Wurst'],
    bolo: ['salsa boloñesa', 'Bolognese sauce', 'sauce bolognaise', 'Bolognesesoße'],
    lasana: ['láminas de lasaña', 'lasagne sheets', 'feuilles de lasagne', 'Lasagneplatten'],
    bech: ['bechamel', 'béchamel', 'béchamel', 'Béchamel'],
    queso: ['queso', 'cheese', 'fromage', 'Käse'],
    qblanco: ['queso blanco', 'white cheese', 'fromage blanc', 'Weißkäse'],
    cabra: ['queso de cabra', 'goat’s cheese', 'fromage de chèvre', 'Ziegenkäse'],
    ensal: ['ensalada', 'salad', 'salade', 'Salat'],
    lech: ['lechuga', 'lettuce', 'laitue', 'Salat'],
    mayo: ['mayonesa', 'mayonnaise', 'mayonnaise', 'Mayonnaise'],
    mosmiel: ['salsa mostaza y miel', 'honey mustard sauce', 'sauce moutarde-miel', 'Honig-Senf-Soße'],
    salsas: ['tres salsas', 'three sauces', 'trois sauces', 'drei Soßen'],
    srosa: ['salsa rosa', 'cocktail sauce', 'sauce cocktail', 'Cocktailsoße'],
    buey: ['carne de buey (220 g)', 'ox beef (220 g)', 'bœuf (220 g)', 'Ochsenfleisch (220 g)'],
    tortilla: ['tortilla francesa', 'omelette', 'omelette', 'Omelett'],
    lomo: ['lomo', 'pork loin', 'filet de porc', 'Schweinelende'],
    platano: ['plátano frito', 'fried plantain', 'banane plantain frite', 'gebratene Kochbanane'],
    judias: ['judías negras', 'black beans', 'haricots noirs', 'schwarze Bohnen'],
    u7: ['7 unidades', '7 pieces', '7 pièces', '7 Stück'],
    u6: ['6 unidades', '6 pieces', '6 pièces', '6 Stück'],
    u10: ['10 unidades', '10 pieces', '10 pièces', '10 Stück']
  };

  /* ---------- CARTA ----------
     [nombre, precio, ingredientes, precio medio (bocadillos)] */
  var CARTA = [
    { id: 'pizzas', n: ['Pizzas', 'Pizzas', 'Pizzas', 'Pizzas'], it: [
      ['Margherita', 7.00, 'tomate mozza oreg'],
      ['Prosciutto', 8.50, 'tomate mozza cocido oreg'],
      ['Romana', 8.50, 'tomate mozza anchoas alcap oreg'],
      ['Focaccia + serrano', 8.50, 'serrano'],
      ['Bolognese', 9.00, 'mozza bolo oreg'],
      ['Alemana', 9.00, 'tomate mozza salchA'],
      ['Biancaneve', 9.00, 'mozza gorg edam nata'],
      ['Capricciosa', 9.00, 'tomate mozza jamon champ aceit'],
      ['Diávolo', 9.00, 'tomate mozza chorizoP oreg'],
      ['Parmigiana', 9.00, 'tomate mozza beren parm oreg'],
      ['4 Formaggi', 9.50, 'tomate mozza gorg edam parm'],
      ['Tonno', 9.50, 'tomate mozza atun oreg'],
      ['Vegetariana', 9.50, 'tomate mozza champ pim beren ceb'],
      ['4 Stagioni', 9.80, 'tomate mozza jamon champ alcach aceit'],
      ['París', 9.80, 'tomate mozza serrano oreg'],
      ['Carbonara', 9.90, 'tomate mozza huevo bacon parm oreg'],
      ['Barbacoa', 9.90, 'tomate mozza bacon chorizo bbq'],
      ['Calzone', 9.90, 'tomate mozza jamon oreg'],
      ['Mare e Terra', 9.90, 'tomate mozza jamon champ gambas mejill oreg'],
      ['Tropicale', 9.90, 'tomate mozza jamon pina gambas oreg'],
      ['Mechada', 10.00, 'tomate mozza mechada pim ceb oreg'],
      ['Pollo', 10.00, 'tomate mozza pollo maiz champ aceit oreg'],
      ['Serrano y gorgonzola', 10.00, 'tomate mozza serrano gorg oreg'],
      ['Viziosa', 10.00, 'tomate mozza champ gorg nata parm oreg']
    ], x: ['Ingrediente extra: 2 €', 'Extra topping: €2', 'Ingrédient supplémentaire : 2 €', 'Extra Zutat: 2 €'] },
    { id: 'ital', n: ['Platos italianos', 'Italian dishes', 'Plats italiens', 'Italienische Gerichte'], it: [
      ['Spaghetti carbonara', 9.90, ''],
      ['Spaghetti 4 quesos', 9.90, ''],
      ['Spaghetti boloñesa', 9.90, ''],
      ['Spaghetti frutti di mare', 10.90, ''],
      ['Lasagna', 9.90, 'lasana bolo mozza gouda parm bech'],
      ['Parmigiana', 9.90, 'berenL stomate mozza parm']
    ] },
    { id: 'arepas', n: ['Arepas', 'Arepas', 'Arepas', 'Arepas'], it: [
      ['Mechada', 5.00, 'mechada'],
      ['Pollo', 4.90, 'pollo'],
      ['Reina', 5.00, ''],
      ['Perico', 4.50, 'tomate ceb huevos'],
      ['Atún', 4.20, 'atun tomate ceb lech mayo'],
      ['Dominó', 4.20, 'judias qblanco'],
      ['Pabellón', 6.00, 'judias qblanco mechada platano'],
      ['Salchicha', 4.20, 'srosa']
    ], x: ['Extra de queso 0,50 € · 2 salsas de bote 0,40 €', 'Extra cheese €0.50 · 2 bottled sauces €0.40', 'Supplément fromage 0,50 € · 2 sauces 0,40 €', 'Extra Käse 0,50 € · 2 Soßen 0,40 €'] },
    { id: 'hamb', n: ['Hamburguesas', 'Burgers', 'Burgers', 'Burger'], it: [
      ['Normal', 5.20, 'ceb tomate ensal queso salsas'],
      ['Americana', 7.30, 'jamon queso tomate ceb ensal huevo bacon salsas'],
      ['Pollo crispy', 8.00, 'tomate ceb lech bacon mosmiel'],
      ['Buey', 8.00, 'buey cabra cebcar mosmiel']
    ] },
    { id: 'pic', n: ['Picoteo', 'Snacks & sharing', 'À grignoter', 'Snacks'], it: [
      ['Papas fritas', 4.50, ''],
      ['Papas locas (jamón y queso)', 6.80, 'jamon queso'],
      ['Papas locas con pollo', 8.00, 'pollo salsas'],
      ['Papas locas con mechada', 8.80, 'mechada salsas'],
      ['Papas locas con mechada y pollo', 9.90, 'mechada pollo salsas'],
      ['Papas bravas', 7.10, ''],
      ['Croquetas', 9.00, 'u7'],
      ['Tequeños', 8.30, 'u6'],
      ['Alitas de pollo barbacoa', 8.30, 'u10 bbq'],
      ['Gambas al ajillo', 13.90, ''],
      ['Pan con ajo', 2.00, ''],
      ['Pan con tomate aliñado', 2.00, '']
    ], x: ['Ingrediente extra: 1 €', 'Extra topping: €1', 'Ingrédient supplémentaire : 1 €', 'Extra Zutat: 1 €'] },
    { id: 'boc', n: ['Bocadillos', 'Baguettes', 'Sandwichs baguette', 'Baguettes'], s: ['entero · medio', 'whole · half', 'entier · demi', 'ganz · halb'], it: [
      ['Serrano', 4.00, 'serrano tomate queso', 3.00],
      ['Mechada', 4.50, 'mechada ensal queso', 3.00],
      ['Pollo', 4.00, 'pollo ensal queso', 3.00],
      ['Tortilla francesa', 4.00, 'queso mayo'],
      ['Mixto', 3.70, 'jamon queso', 2.30],
      ['Lomo', 3.90, 'lomo tomate ensal queso', 3.00],
      ['Americano', 5.00, 'jamon queso huevo bacon ensal mayo'],
      ['Ternera', 5.90, 'pimas cebcar lech mosmiel']
    ] },
    { id: 'sand', n: ['Sándwiches', 'Toasted sandwiches', 'Croque-monsieur', 'Sandwiches'], it: [
      ['Mixto', 3.10, 'jamon queso'],
      ['Serrano', 3.70, 'serrano tomate queso'],
      ['Pollo', 3.70, 'pollo ensal queso'],
      ['Tortilla', 3.70, 'ensal queso'],
      ['Lomo', 3.70, 'lomo ensal queso'],
      ['Mechada', 3.90, 'mechada ensal queso'],
      ['Americano', 4.80, 'jamon queso huevo bacon ensal mayo']
    ] },
    { id: 'post', n: ['Postres caseros', 'Homemade desserts', 'Desserts maison', 'Hausgemachte Desserts'], it: [
      ['Quesillo', 4.50, ''],
      ['Tarta de galletas con chocolate', 4.50, ''],
      ['Tiramisú', 5.00, ''],
      ['Tarta tres leches', 5.00, '']
    ] }
  ];

  /* ---------- TEXTOS ---------- */
  var T = {
    es: {},
    en: { rTop: 'Review', nCarta: 'Menu', nRes: 'Reviews', nDonde: 'Find us', h1: 'Pizzas, arepas and much more in the heart of Güímar', lead: 'Pizzas with homemade dough, Italian dishes, Venezuelan arepas, burgers, loaded fries, sandwiches and homemade desserts. Eat in, take away or delivery.', bCarta: 'See the menu', bLlegar: 'Directions', bLlamar: 'Call', ofCap: 'Takeaway-only offers', of1: '2 pizzas', of2: '2 pizzas + lasagne', domT: 'Home delivery', domM: 'Minimum order: €12 in Güímar and €15 in Arafo and El Puertito. Takeaway container €0.50 · bag €0.10.', cCap: 'Our menu', cT: 'The menu', nota: 'Allergies or intolerances? Ask us and we will tell you the allergens in each dish.', rT: 'Did you enjoy it?', rD: 'Your opinion helps us a lot. Leave us a Google review, it only takes a minute.', rB: 'Write a review', rV: 'Read the reviews', dCap: 'See you soon', dT: 'Find us', telD: 'Call to order for pick-up or delivery', hT: 'Opening hours', abierto: 'Open now · until ', cerrado: 'Closed now', abre: 'Opens ', hoy: 'today at ', dia: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], closed: 'Closed' },
    fr: { rTop: 'Avis', nCarta: 'Carte', nRes: 'Avis', nDonde: 'Nous trouver', h1: 'Pizzas, arepas et bien plus au cœur de Güímar', lead: 'Pizzas à pâte maison, plats italiens, arepas vénézuéliennes, burgers, frites garnies, sandwichs et desserts maison. Sur place, à emporter ou en livraison.', bCarta: 'Voir la carte', bLlegar: 'Itinéraire', bLlamar: 'Appeler', ofCap: 'Offres uniquement à emporter', of1: '2 pizzas', of2: '2 pizzas + lasagne', domT: 'Livraison à domicile', domM: 'Commande minimum : 12 € à Güímar et 15 € à Arafo et El Puertito. Emballage 0,50 € · sac 0,10 €.', cCap: 'Notre carte', cT: 'La carte', nota: 'Allergies ou intolérances ? Demandez-nous les allergènes de chaque plat.', rT: 'Vous avez aimé ?', rD: 'Votre avis nous aide beaucoup. Laissez-nous un avis sur Google, cela ne prend qu’une minute.', rB: 'Écrire un avis', rV: 'Lire les avis', dCap: 'À bientôt', dT: 'Nous trouver', telD: 'Appelez pour commander, à emporter ou en livraison', hT: 'Horaires', abierto: 'Ouvert · jusqu’à ', cerrado: 'Fermé', abre: 'Ouvre ', hoy: 'aujourd’hui à ', dia: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], closed: 'Fermé' },
    de: { rTop: 'Bewerten', nCarta: 'Speisekarte', nRes: 'Bewertungen', nDonde: 'Anfahrt', h1: 'Pizza, Arepas und vieles mehr im Herzen von Güímar', lead: 'Pizzen mit hausgemachtem Teig, italienische Gerichte, venezolanische Arepas, Burger, Loaded Fries, Baguettes und hausgemachte Desserts. Vor Ort, zum Mitnehmen oder Lieferung.', bCarta: 'Speisekarte ansehen', bLlegar: 'Route', bLlamar: 'Anrufen', ofCap: 'Angebote nur zum Mitnehmen', of1: '2 Pizzen', of2: '2 Pizzen + Lasagne', domT: 'Lieferservice', domM: 'Mindestbestellwert: 12 € in Güímar und 15 € in Arafo und El Puertito. Verpackung 0,50 € · Tüte 0,10 €.', cCap: 'Unsere Karte', cT: 'Speisekarte', nota: 'Allergien oder Unverträglichkeiten? Fragen Sie uns nach den Allergenen jedes Gerichts.', rT: 'Hat es Ihnen geschmeckt?', rD: 'Ihre Meinung hilft uns sehr. Hinterlassen Sie uns eine Google-Bewertung, es dauert nur eine Minute.', rB: 'Bewertung schreiben', rV: 'Bewertungen lesen', dCap: 'Bis bald', dT: 'Anfahrt', telD: 'Anrufen und bestellen: Abholung oder Lieferung', hT: 'Öffnungszeiten', abierto: 'Jetzt geöffnet · bis ', cerrado: 'Jetzt geschlossen', abre: 'Öffnet ', hoy: 'heute um ', dia: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], closed: 'Geschlossen' }
  };
  var ES = { abierto: 'Abierto ahora · hasta las ', cerrado: 'Cerrado ahora', abre: 'Abre ', hoy: 'hoy a las ', dia: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], closed: 'Cerrado' };
  var LANGS = ['es', 'en', 'fr', 'de'];

  var $ = function (s) { return document.querySelector(s); };
  var L = 'es';
  try { L = localStorage.getItem('eclipse-lang') || ''; } catch (e) { L = ''; }
  if (LANGS.indexOf(L) < 0) { var nl = (navigator.language || 'es').slice(0, 2); L = LANGS.indexOf(nl) >= 0 ? nl : 'es'; }
  var li = function () { return LANGS.indexOf(L); };
  var tx = function (k) { return (T[L] && T[L][k] !== undefined) ? T[L][k] : ES[k]; };
  var eur = function (n) { return n.toFixed(2).replace('.', L === 'en' ? '.' : ',') + ' €'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* textos originales en español */
  var ORIG = {};
  document.querySelectorAll('[data-i]').forEach(function (el) { ORIG[el.dataset.i] = el.textContent; });

  function textos() {
    document.documentElement.lang = L;
    document.querySelectorAll('[data-i]').forEach(function (el) {
      var k = el.dataset.i; el.textContent = (L !== 'es' && T[L][k]) ? T[L][k] : ORIG[k];
    });
    document.querySelectorAll('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === L)); });
  }

  function carta() {
    if ($('#tabs')) $('#tabs').innerHTML = CARTA.map(function (c, i) { return '<button data-c="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(c.n[li()]) + '</button>'; }).join('');
    if ($('#menu')) $('#menu').innerHTML = CARTA.map(function (c) {
      return '<div class="cat" id="c-' + c.id + '"><h3>' + esc(c.n[li()]) + (c.s ? ' <small>' + esc(c.s[li()]) + '</small>' : '') + '</h3><div class="items">' +
        c.it.map(function (x) {
          var d = x[2] ? x[2].split(' ').map(function (k) { return ING[k] ? ING[k][li()] : k; }).join(', ') : '';
          if (d) d = d.charAt(0).toUpperCase() + d.slice(1) + '.';
          return '<div class="it"><div><b>' + esc(x[0]) + '</b>' + (d ? '<p>' + esc(d) + '</p>' : '') + '</div><span class="pr">' + eur(x[1]) + (x[3] ? '<small>' + eur(x[3]) + '</small>' : '') + '</span></div>';
        }).join('') + '</div>' + (c.x ? '<p class="xtra">' + esc(c.x[li()]) + '</p>' : '') + '</div>';
    }).join('');
  }

  function horario() {
    var now = new Date(), d = now.getDay(), orden = [1, 2, 3, 4, 5, 6, 0];
    if ($('#hor')) $('#hor').innerHTML = orden.map(function (k) {
      var h = HORARIO[k];
      return '<tr' + (k === d ? ' class="hoy"' : '') + '><td>' + tx('dia')[k] + '</td><td>' + (h ? h[0] + ' – ' + h[1] : tx('closed')) + '</td></tr>';
    }).join('');
    var mins = function (s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; };
    var m = now.getHours() * 60 + now.getMinutes(), h = HORARIO[d], est = $('#estado'), msg;
    if (!est) return;
    if (h && m >= mins(h[0]) && m < mins(h[1])) { est.classList.add('abierto'); msg = tx('abierto') + h[1]; }
    else {
      est.classList.remove('abierto'); msg = tx('cerrado');
      if (h && m < mins(h[0])) msg += ' · ' + tx('abre') + tx('hoy') + h[0];
      else { for (var i = 1; i <= 7; i++) { var k = (d + i) % 7; if (HORARIO[k]) { msg += ' · ' + tx('abre') + tx('dia')[k].toLowerCase() + ' ' + HORARIO[k][0]; break; } } }
    }
    est.querySelector('span').textContent = msg;
  }

  function todo() { textos(); carta(); horario(); }
  todo();
  setInterval(horario, 60000);

  document.querySelector('.langs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    L = b.dataset.l; try { localStorage.setItem('eclipse-lang', L); } catch (er) { }
    todo();
  });

  /* pestañas de la carta */
  if ($('#tabs')) $('#tabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var el = document.getElementById('c-' + b.dataset.c);
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 130, behavior: 'smooth' });
  });
  window.addEventListener('scroll', function () {
    var act = CARTA[0].id;
    CARTA.forEach(function (c) { var el = document.getElementById('c-' + c.id); if (el && el.getBoundingClientRect().top < 160) act = c.id; });
    ($('#tabs') ? $('#tabs').querySelectorAll('button') : []).forEach(function (b) {
      var on = b.dataset.c === act;
      if (on && b.getAttribute('aria-pressed') !== 'true') b.scrollIntoView({ block: 'nearest', inline: 'center' });
      b.setAttribute('aria-pressed', String(on));
    });
  }, { passive: true });

  /* aparición suave */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('on'); });

  if ($('#y')) $('#y').textContent = new Date().getFullYear();
})();
