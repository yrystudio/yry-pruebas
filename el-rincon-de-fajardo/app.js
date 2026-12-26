/* El Rincón de Fajardo · carta, idiomas y horario.
   Para cambiar un precio o un plato basta con editar CARTA (abajo). */
(function () {
  'use strict';

  /* ---------- HORARIO (0 = domingo) · null = cerrado ----------
     Sacado de su ficha de Google Maps. */
  var HORARIO = {
    1: ['07:00', '17:30'], 2: ['07:00', '17:30'], 3: ['07:00', '17:30'], 4: ['07:00', '17:30'],
    5: ['07:00', '17:30'], 6: ['09:00', '16:00'], 0: null
  };

  /* ---------- INGREDIENTES (se traducen solos) ---------- */
  var ING = {
    pollo: ['tiras de pollo', 'chicken strips', 'lamelles de poulet', 'Hähnchenstreifen'],
    picada: ['carne picada 100 % vacuno a la plancha', 'grilled 100% beef mince', 'viande hachée 100 % bœuf grillée', 'gegrilltes 100 % Rinderhack'],
    fingers: ['fingers de pollo', 'chicken fingers', 'fingers de poulet', 'Chicken Fingers'],
    papas: ['papas fritas', 'fries', 'frites', 'Pommes'],
    qrallado: ['queso rallado', 'grated cheese', 'fromage râpé', 'geriebener Käse'],
    queso: ['queso', 'cheese', 'fromage', 'Käse'],
    alg: ['salsa algérienne', 'Algerian sauce', 'sauce algérienne', 'Algerische Soße'],
    mayo: ['mayonesa', 'mayonnaise', 'mayonnaise', 'Mayonnaise'],
    ketchup: ['kétchup', 'ketchup', 'ketchup', 'Ketchup'],
    ceb: ['cebolla', 'onion', 'oignon', 'Zwiebel'],
    tomate: ['tomate', 'tomato', 'tomate', 'Tomate'],
    lech: ['lechuga', 'lettuce', 'laitue', 'Salat'],
    huevo: ['huevo a la plancha', 'fried egg', 'œuf au plat', 'Spiegelei'],
    casera: ['carne casera 100 % vacuno', 'homemade 100% beef patty', 'steak maison 100 % bœuf', 'hausgemachtes 100 % Rindfleisch'],
    crispy: ['pollo crujiente', 'crispy chicken', 'poulet croustillant', 'knuspriges Hähnchen'],
    salchi: ['salchichas', 'sausages', 'saucisses', 'Würstchen'],
    salsa: ['salsa a elegir', 'sauce of your choice', 'sauce au choix', 'Soße nach Wahl']
  };

  /* ---------- CARTA ----------
     [nombre, precio (o 'Consultar'), descripción]. Precios de la carta del local. */
  var CARTA = [
    { id: 'tostadas', n: ['Tostadas', 'Toast', 'Tartines', 'Toasts'], it: [
      ['Mantequilla y mermelada', 2.00],
      ['Tomate y aceite', 4.00],
      ['Jamón serrano y tomate rallado', 5.00],
      ['Jamón serrano y queso fresco', 5.50],
      ['Aguacate, salmón y tomate', 6.50],
      ['Aguacate y huevo cocido', 6.00],
      ['Aguacate y huevo revuelto', 6.00],
      ['Huevos fritos y bacon', 5.50],
      ['Salmón y aguacate', 6.50],
      ['Tomate, queso blanco y aguacate', 6.50],
      ['Tomate y queso blanco', 5.00],
      ['Queso blanco y huevos revueltos', 6.00]
    ] },
    { id: 'desayunos', n: ['Desayunos marroquíes', 'Moroccan breakfasts', 'Petits-déjeuners marocains', 'Marokkanisches Frühstück'], it: [
      ['Té moruno', 3.50],
      ['Dulces marroquíes', 'Consultar'],
      ['Desayuno completo', 10.90, 'Huevos fritos, quesito, aceitunas, mortadela (kachir), zumo de naranja, té o café'],
      ['Beldi', 9.00, 'Aceite, amlou, quesito y aceitunas'],
      ['Cazuela de huevos con tomate', 6.00],
      ['Cazuela de huevos, tomate, queso, kachir y aceitunas', 8.00],
      ['Cazuela de huevos con queso', 6.00],
      ['Msemen', 3.00, 'Miel, quesito y Nutella']
    ] },
    { id: 'entrantes', n: ['Entrantes', 'Starters', 'Entrées', 'Vorspeisen'], it: [
      ['Ensalada mixta', 7.50],
      ['Ensalada de tomate, atún y cebolla', 7.50],
      ['Ensalada de rulo de cabra', 9.50],
      ['Tabla de quesos', 12.00],
      ['Aguacate con gambas', 15.00],
      ['Gambas al ajillo', 12.50],
      ['Queso frito', 11.00],
      ['Croquetas (6 unidades)', 9.50, 'De pescado, espinacas, pollo o mixtas'],
      ['Pimientos de padrón', 8.00],
      ['Pulpo a la plancha', 18.00],
      ['Pulpo a la gallega', 18.00],
      ['Cazuela de gambas, champiñones y pulpo', 17.50],
      ['Tortilla francesa', 7.50],
      ['Papas arrugadas', 6.00],
      ['Champiñones al ajillo', 11.50],
      ['Pan y salsa', 1.50],
      ['Pan con ajo', 2.00],
      ['Papas fritas', 3.80]
    ] },
    { id: 'tajines', n: ['Tajines', 'Tagines', 'Tajines', 'Tajine'], s: ['cocina marroquí', 'Moroccan cuisine', 'cuisine marocaine', 'marokkanische Küche'], it: [
      ['Tajín de pollo', 12.50],
      ['Tajín de carne', 15.00],
      ['Tajín de carne picada (kefta)', 15.50],
      ['Tajín de cordero o cabrito', 17.00]
    ] },
    { id: 'couscous', n: ['Couscous', 'Couscous', 'Couscous', 'Couscous'], s: ['los viernes o por encargo', 'Fridays or to order', 'le vendredi ou sur commande', 'freitags oder auf Bestellung'], it: [
      ['Couscous de pollo', 12.50],
      ['Couscous de carne', 14.50]
    ] },
    { id: 'pastilla', n: ['Pastilla', 'Pastilla', 'Pastilla', 'Pastilla'], it: [
      ['Pastilla de pollo', 'Consultar'],
      ['Pastilla de marisco', 'Consultar']
    ] },
    { id: 'tacos', n: ['Tacos', 'Tacos', 'Tacos', 'Tacos'], it: [
      ['Tacos de pollo', 10.50],
      ['Tacos de carne', 11.00],
      ['Tacos mixto', 12.00]
    ] },
    { id: 'granja', n: ['De la granja', 'From the farm', 'De la ferme', 'Vom Hof'], it: [
      ['Pechuga de pollo a la plancha', 13.50],
      ['Escalope de pollo', 13.50],
      ['Escalope de ternera', 14.00],
      ['Entrecot', 16.50],
      ['Brocheta de pollo', 14.00],
      ['Brocheta mixta', 14.50]
    ] },
    { id: 'mar', n: ['De nuestro mar', 'From the sea', 'De la mer', 'Aus dem Meer'], it: [
      ['Filete de pescado a la plancha', 15.50],
      ['Pescado empanado', 15.50],
      ['Calamares a la plancha, a la andaluza o a la romana', 18.00],
      ['Rejos de calamar', 18.00]
    ] },
    { id: 'pizzas', n: ['Pizzas', 'Pizzas', 'Pizzas', 'Pizzas'], it: [
      ['Atún y cebolla', 12.00],
      ['Margarita', 9.00],
      ['Marinera', 13.50],
      ['4 quesos', 12.50],
      ['Vegetal', 13.00],
      ['Al gusto', 14.90]
    ] },
    { id: 'hamb', n: ['Hamburguesas', 'Burgers', 'Burgers', 'Burger'], it: [
      ['Hamburguesa de ternera', 14.50, 'Carne, ensalada, queso, huevo, mayonesa, kétchup y papas fritas'],
      ['Hamburguesa de pollo', 12.50, 'Pollo, ensalada, queso, mayonesa, kétchup y papas fritas']
    ] },
    { id: 'bocadillos', n: ['Bocadillos', 'Sandwiches', 'Sandwichs', 'Brötchen'], it: [
      ['Tortilla española', 5.50],
      ['Tortilla francesa con jamón', 5.50],
      ['Pepito', 5.50, 'Carne, queso y alioli'],
      ['Pepito especial', 5.90, 'Carne, lechuga, tomate, jamón, queso, huevo y alioli'],
      ['Lomo', 5.50, 'Lomo, queso y alioli'],
      ['Lomo especial', 5.90, 'Lomo, lechuga, tomate, jamón, queso y huevo'],
      ['Calamares', 6.80, 'Calamares con alioli'],
      ['Bacon', 5.50, 'Bacon y queso'],
      ['Pollo', 5.50, 'Pechuga, lechuga, tomate y mayonesa'],
      ['Pechuga empanada', 5.50, 'Lechuga, tomate y mayonesa'],
      ['Pescado con mojo', 5.90],
      ['Pescado especial', 6.50, 'Lechuga, tomate y cebolla'],
      ['Racing pollo', 5.90, 'Pollo, lechuga, tomate, jamón, queso, huevo y alioli'],
      ['Jamón York y queso', 3.80],
      ['Pata con queso fresco', 5.50],
      ['Pata', 4.90]
    ] },
    { id: 'sandwiches', n: ['Sándwiches', 'Toasted sandwiches', 'Croque-monsieur', 'Sandwiches'], it: [
      ['Mixto', 2.90],
      ['Mixto con huevo', 3.80],
      ['Atún', 4.80],
      ['Vegetal', 5.00],
      ['Vegetal con atún', 5.50],
      ['Pollo', 5.90, 'Pechuga, lechuga, tomate y mayonesa'],
      ['Fajardo', 6.50, 'Pollo, ensalada, jamón, huevo y bacon'],
      ['Club sándwich', 6.80]
    ] },
    { id: 'postres', n: ['Postres', 'Desserts', 'Desserts', 'Desserts'], it: [
      ['Tarta de queso', 5.50],
      ['Flan', 4.00],
      ['Tiramisú', 5.00]
    ] },
    { id: 'cafe', n: ['Café', 'Coffee', 'Café', 'Kaffee'], it: [
      ['Solo', 1.50],
      ['Americano', 1.60],
      ['Espresso', 1.50],
      ['Doble espresso', 1.80],
      ['Cappuccino', 2.50],
      ['Latte macchiato', 2.50],
      ['Café con leche', 1.60],
      ['Cortado corto', 1.50],
      ['Cortado largo', 1.60],
      ['Leche leche corto', 1.50],
      ['Leche leche largo', 1.70],
      ['Cortado de condensada corto', 1.50],
      ['Cortado de condensada largo', 1.70],
      ['Infusión', 2.00],
      ['Descafeinado de sobre corto', 1.50],
      ['Descafeinado de sobre largo', 1.60],
      ['Descafeinado de máquina corto', 1.50],
      ['Descafeinado de máquina largo', 1.70]
    ] },
    { id: 'batidos', n: ['Batidos de frutas', 'Fruit shakes', 'Milk-shakes aux fruits', 'Frucht-Shakes'], it: [
      ['Naranja con 1 fruta', 5.00],
      ['Naranja con 2 frutas', 5.00],
      ['Multifrutas', 6.00],
      ['Aguacate con leche', 5.00],
      ['Plátano con leche', 5.00],
      ['Mango con zumo de naranja', 4.50],
      ['Naranja (1/2)', 4.50],
      ['Fresas con leche', 4.50],
      ['Papaya con naranja', 5.00],
      ['Bol de fruta', 6.50]
    ] },
    { id: 'refrescos', n: ['Refrescos', 'Soft drinks', 'Boissons fraîches', 'Erfrischungsgetränke'], it: [
      ['Coca-Cola', 2.50],
      ['Coca-Cola Zero', 2.50],
      ['Fanta naranja o limón', 2.50],
      ['Sprite', 2.50],
      ['Tónica', 2.50],
      ['Nestea limón, mango y piña o maracuyá', 2.50],
      ['Appletiser', 2.50],
      ['Red Bull', 3.50],
      ['Agua sin gas o con gas', 1.50],
      ['Agua 1,5 L', 2.00],
      ['Clipper', 2.50],
      ['Aquarius naranja o limón', 2.50],
      ['Zumos de bote', 2.50]
    ] },
    { id: 'cerveza', n: ['Cerveza', 'Beer', 'Bière', 'Bier'], it: [
      ['Caña', 1.80],
      ['Jarra', 3.00],
      ['Victoria Málaga', 2.50],
      ['Victoria Tostada 0,0', 2.50],
      ['Voll-Damm', 2.50],
      ['Victoria Pasos Largos de limón', 2.50],
      ['Quinto', 1.80],
      ['Dorada', 2.50],
      ['Tropical', 2.50],
      ['Tropical limón', 2.50],
      ['Heineken', 2.50],
      ['Corona', 3.00]
    ] },
    { id: 'vinos', n: ['Vinos y sangría', 'Wine & sangria', 'Vins et sangria', 'Wein & Sangria'], it: [
      ['Copa de vino', 4.00],
      ['Botella de vino de la casa', 14.00],
      ['Copa de sangría', 4.50],
      ['Sangría de vino (1 L)', 14.00],
      ['Sangría de cava (1 L)', 16.00]
    ] },
    { id: 'cocteles', n: ['Cócteles', 'Cocktails', 'Cocktails', 'Cocktails'], it: [
      ['Mojito', 6.50],
      ['Daiquiri', 6.50],
      ['Piña colada', 6.50],
      ['Margarita', 6.50],
      ['Espresso Martini', 6.50]
    ] },
    { id: 'copas', n: ['Copas', 'Spirits', 'Alcools', 'Spirituosen'], s: ['ginebra · ron · whisky · vodka', 'gin · rum · whisky · vodka', 'gin · rhum · whisky · vodka', 'Gin · Rum · Whisky · Wodka'], it: [
      ['Beefeater', 3.80],
      ['Beefeater Pink', 3.80],
      ['Seagram’s Dry', 4.00],
      ['Gordon’s', 3.80],
      ['Tanqueray', 6.00],
      ['Hendrick’s', 6.00],
      ['Bombay Sapphire', 4.00],
      ['Havana Club 3', 3.00],
      ['Havana Especial', 3.00],
      ['Havana Club 7', 3.70],
      ['Arehucas oro o blanco', 3.00],
      ['Bacardí', 3.00],
      ['100 Pipers', 4.00],
      ['Ballantine’s', 4.00],
      ['Ballantine’s 10', 5.00],
      ['Chivas Regal 12', 5.50],
      ['J&B', 4.00],
      ['Jack Daniel’s', 5.50],
      ['Johnnie Walker Red', 4.50],
      ['Johnnie Walker Black', 6.00],
      ['Absolut', 4.00],
      ['Smirnoff', 4.00]
    ] },
    { id: 'licores', n: ['Brandy y licores', 'Brandy & liqueurs', 'Brandy et liqueurs', 'Brandy & Liköre'], it: [
      ['Carlos I', 6.50],
      ['Veterano', 3.00],
      ['Magno', 3.00],
      ['Carlos III', 3.00],
      ['Kahlúa', 4.00],
      ['Ruavieja licor de hierbas', 4.00],
      ['Malibú', 4.00],
      ['Tequila', 4.00],
      ['Baileys', 4.00],
      ['Licor 43', 4.00],
      ['Ron miel', 3.00],
      ['Tía María', 4.00],
      ['Disaronno Amaretto', 4.00]
    ] }
  ];

  /* ---------- TEXTOS ---------- */
  var T = {
    es: {},
    en: { consultar: 'Ask', h1: 'Home cooking, Spanish and Moroccan', lead: 'Breakfasts, toast, sandwiches and daily dishes, plus our traditional Moroccan cuisine: tagines, couscous on Fridays and mint tea. On Calle Fajardo, right in the centre of Arrecife.', telD: 'Call us to book or ask about the menu of the day', mapAbrir: 'Open in Google Maps', rTop: 'Review', nCarta: 'Menu', nRes: 'Reviews', nDonde: 'Find us', fLocal: 'Our place', fComida: 'Made to order, all halal', bCarta: 'See the menu', bLlegar: 'Directions', bLlamar: 'Call', cCap: 'Our menu', cT: 'The menu', nota: 'Allergies or intolerances? Ask us and we will tell you the allergens in each dish.', rT: 'Did you enjoy it?', rD: 'Your opinion helps us a lot. Leave us a Google review, it only takes a minute.', rB: 'Write a review', rV: 'Read the reviews', dCap: 'See you soon', dT: 'Find us', hT: 'Opening hours', abierto: 'Open now · until ', cerrado: 'Closed now', abre: 'Opens ', hoy: 'today at ', dia: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], closed: 'Closed' },
    fr: { consultar: 'Nous demander', h1: 'Cuisine maison, espagnole et marocaine', lead: 'Petits-déjeuners, tartines, sandwichs et plats du jour, et notre cuisine marocaine traditionnelle : tajines, couscous le vendredi et thé à la menthe. Rue Fajardo, en plein centre d’Arrecife.', telD: 'Appelez-nous pour réserver ou connaître le menu du jour', mapAbrir: 'Ouvrir dans Google Maps', rTop: 'Avis', nCarta: 'Carte', nRes: 'Avis', nDonde: 'Nous trouver', fLocal: 'Notre salle', fComida: 'Préparé minute, tout halal', bCarta: 'Voir la carte', bLlegar: 'Itinéraire', bLlamar: 'Appeler', cCap: 'Notre carte', cT: 'La carte', nota: 'Allergies ou intolérances ? Demandez-nous, nous vous indiquerons les allergènes de chaque plat.', rT: 'Vous avez aimé ?', rD: 'Votre avis nous aide beaucoup. Laissez-nous un avis Google, cela ne prend qu’une minute.', rB: 'Écrire un avis', rV: 'Lire les avis', dCap: 'À bientôt', dT: 'Nous trouver', hT: 'Horaires', abierto: 'Ouvert · jusqu’à ', cerrado: 'Fermé', abre: 'Ouvre ', hoy: 'aujourd’hui à ', dia: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], closed: 'Fermé' },
    de: { consultar: 'Auf Anfrage', h1: 'Hausmannskost, spanisch und marokkanisch', lead: 'Frühstück, Toasts, Brötchen und Tagesgerichte sowie unsere traditionelle marokkanische Küche: Tajine, freitags Couscous und Minztee. In der Calle Fajardo, mitten im Zentrum von Arrecife.', telD: 'Rufen Sie uns an für Reservierungen oder das Tagesmenü', mapAbrir: 'In Google Maps öffnen', rTop: 'Bewerten', nCarta: 'Speisekarte', nRes: 'Bewertungen', nDonde: 'Anfahrt', fLocal: 'Unser Lokal', fComida: 'Frisch zubereitet, alles halal', bCarta: 'Speisekarte ansehen', bLlegar: 'Route', bLlamar: 'Anrufen', cCap: 'Unsere Karte', cT: 'Speisekarte', nota: 'Allergien oder Unverträglichkeiten? Fragen Sie uns nach den Allergenen jedes Gerichts.', rT: 'Hat es Ihnen geschmeckt?', rD: 'Ihre Meinung hilft uns sehr. Hinterlassen Sie uns eine Google-Bewertung, es dauert nur eine Minute.', rB: 'Bewertung schreiben', rV: 'Bewertungen lesen', dCap: 'Bis bald', dT: 'Anfahrt', hT: 'Öffnungszeiten', abierto: 'Jetzt geöffnet · bis ', cerrado: 'Jetzt geschlossen', abre: 'Öffnet ', hoy: 'heute um ', dia: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], closed: 'Geschlossen' }
  };
  var ES = { consultar: 'Consultar', abierto: 'Abierto ahora · hasta las ', cerrado: 'Cerrado ahora', abre: 'Abre ', hoy: 'hoy a las ', dia: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], closed: 'Cerrado' };
  var LANGS = ['es', 'en', 'fr', 'de'];

  var $ = function (s) { return document.querySelector(s); };
  var L = 'es';
  try { L = localStorage.getItem('fajardo-lang') || ''; } catch (e) { L = ''; }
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
          var d = x[2] ? x[2] + '.' : '';
          return '<div class="it"><div><b>' + esc(x[0]) + '</b>' + (d ? '<p>' + esc(d) + '</p>' : '') + '</div><span class="pr">' + (typeof x[1] === 'string' ? esc(tx('consultar')) : eur(x[1])) + '</span></div>';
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
    var fin = function (x) { var e = mins(x[1]); return e <= mins(x[0]) ? e + 1440 : e; };
    var ay = HORARIO[(d + 6) % 7];
    if (ay && fin(ay) > 1440 && m < fin(ay) - 1440) { est.classList.add('abierto'); msg = tx('abierto') + ay[1]; }
    else if (h && m >= mins(h[0]) && m < fin(h)) { est.classList.add('abierto'); msg = tx('abierto') + h[1]; }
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
    L = b.dataset.l; try { localStorage.setItem('fajardo-lang', L); } catch (er) { }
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

/* Si el navegador bloquea el mapa (o no carga), se ve la tarjeta con el enlace a Google Maps. */
(function () {
  var m = document.querySelector('.mapa'); if (!m) return;
  document.addEventListener('securitypolicyviolation', function (e) { if (/google/.test(e.blockedURI || '')) m.classList.add('sin'); });
})();
