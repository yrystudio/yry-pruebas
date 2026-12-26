/* Tetería Alhambra · carta, idiomas y horario.
   Para cambiar un precio o un plato basta con editar CARTA (abajo). */
(function () {
  'use strict';

  /* ---------- HORARIO (0 = domingo) · null = cerrado ----------
     Sacado de su ficha de Google Maps. */
  var HORARIO = {
    1: ['17:00', '02:00'], 2: ['17:00', '02:00'], 3: ['17:00', '02:00'], 4: ['17:00', '02:30'],
    5: ['17:00', '02:30'], 6: ['17:00', '02:30'], 0: ['17:00', '02:00']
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

  /* ---------- EN EL LOCAL ----------
     Mojitos, copas, chupitos y cachimbas: solo en el local (no se piden online). Precios de la carta oficial (IGIC incluido). */
  var CARTA = [
    { id: 'shishas', n: ['Cachimbas', 'Shisha', 'Chichas', 'Shisha'], it: [['Cachimba', 13]] },
    { id: 'mojitos', n: ['Mojitos', 'Mojitos', 'Mojitos', 'Mojitos'], it: [
      ['Mojito clásico', 7.50], ['Mojito de fresa', 8], ['Mojito de mango', 8], ['Mojito de maracuyá', 8], ['Mojito sin alcohol', 6]
    ] },
    { id: 'vodka', n: ['Vodka', 'Vodka', 'Vodka', 'Wodka'], it: [['Grey Goose', 12], ['Belvedere', 12], ['Absolut', 7.50], ['Eristoff Black', 7]] },
    { id: 'whisky', n: ['Whisky', 'Whisky', 'Whisky', 'Whisky'], it: [['Buchanan’s', 10], ['Black Label', 9], ['Red Label', 8], ['Jack Daniel’s', 8]] },
    { id: 'gin', n: ['Ginebra', 'Gin', 'Gin', 'Gin'], it: [['Tanqueray', 8], ['Puerto de Indias Strawberry', 8], ['Puerto de Indias Blackberry', 8], ['Bombay Sapphire', 7], ['Gordon’s', 7], ['Beefeater', 7]] },
    { id: 'ron', n: ['Ron', 'Rum', 'Rhum', 'Rum'], it: [['Havana Club 7', 7], ['Brugal Extra Viejo', 7], ['Arehucas blanco', 6.50], ['Arehucas amarillo', 6.50], ['Ron miel', 4]] },
    { id: 'licores', n: ['Licores', 'Liqueurs', 'Liqueurs', 'Liköre'], it: [['Disaronno', 8], ['Baileys', 6], ['Jägermeister', 6], ['Martini Rosato', 5], ['Tequila José Cuervo', 5]] },
    { id: 'chupitos', n: ['Chupitos', 'Shots', 'Shooters', 'Shots'], it: [['Tequila José Cuervo', 2.50], ['Tequila fresa', 2], ['Tequila mango', 2], ['Jägermeister', 2], ['Aguardiente', 2]] },
    { id: 'extra', n: ['Extras', 'Extras', 'Suppléments', 'Extras'], it: [['Extra de Red Bull en la copa', 1]] },
    { id: 'postres', n: ['Postres', 'Desserts', 'Desserts', 'Desserts'], it: [['Dulces y pastas morunas (ver vitrina)', 0]] }
  ];

  /* ---------- TEXTOS ---------- */
  var T = {
    es: {},
    en: { hPronto: 'Online ordering: coming soon. For now you can see the menu and order by phone.', cVer: 'Want it for pick-up or delivery? Call us on 828 01 66 06.', gCap: 'Photos', gT: 'Freshly made, all halal', nFotos: 'Photos', pNota: 'Prices include IGIC (tax). Allergies or intolerances? Ask us and we will tell you the allergens in each dish.', pPronto: 'Online ordering is coming soon. Meanwhile, check the menu and call us on 828 01 66 06 for pick-up or delivery.', cCap0: 'Our menu', pCap: 'Order online', pTxt: 'Add whatever you like and tap “Place order”. Pick it up at the tetería or get it delivered by our own riders, and pay on delivery.', lT: 'Shisha, mojitos & drinks', lNota: 'Only at the tetería, not available online. Prices include IGIC.', nLocal: 'At the tetería', nPedir: 'Order', bVer: 'See the menu', bCarta: 'Order online', cCap: 'At the tetería', mapAbrir: 'Open in Google Maps', rTop: 'Review', nCarta: 'Menu', nRes: 'Reviews', nDonde: 'Find us', h1: 'The perfect plan in the centre of Arrecife', lead: 'Shisha, a great atmosphere and halal food: French tacos, burritos, homemade burgers, sandwiches and salchipapas. Eat in or take away: call us to pick up your order or we will deliver it.', fLocal: 'Our place', fComida: 'Made to order, all halal', bLlegar: 'Directions', bLlamar: 'Call', cT: 'The menu', nota: 'Allergies or intolerances? Ask us and we will tell you the allergens in each dish.', rT: 'Did you enjoy it?', rD: 'Your opinion helps us a lot. Leave us a Google review, it only takes a minute.', rB: 'Write a review', rV: 'Read the reviews', dCap: 'See you soon', dT: 'Find us', telD: 'Call to order: pick-up or delivery by our riders', hT: 'Opening hours', abierto: 'Open now · until ', cerrado: 'Closed now', abre: 'Opens ', hoy: 'today at ', dia: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], closed: 'Closed' },
    fr: { hPronto: 'Commande en ligne : bientôt. Pour l’instant, consultez la carte et commandez par téléphone.', cVer: 'À emporter ou en livraison ? Appelez le 828 01 66 06.', gCap: 'Photos', gT: 'Préparé à la minute, tout halal', nFotos: 'Photos', pNota: 'Prix IGIC (taxe) inclus. Allergies ou intolérances ? Demandez-nous les allergènes de chaque plat.', pPronto: 'La commande en ligne arrive bientôt. En attendant, consultez la carte et appelez le 828 01 66 06 pour emporter ou être livré.', cCap0: 'Notre carte', pCap: 'Commander en ligne', pTxt: 'Ajoutez ce que vous voulez et touchez « Commander ». À emporter ou livré par nos livreurs, et vous payez à la livraison.', lT: 'Chichas, mojitos et cocktails', lNota: 'Uniquement sur place, pas en ligne. Prix IGIC inclus.', nLocal: 'Sur place', nPedir: 'Commander', bVer: 'Voir la carte', bCarta: 'Commander en ligne', cCap: 'Sur place', mapAbrir: 'Ouvrir dans Google Maps', rTop: 'Avis', nCarta: 'Carte', nRes: 'Avis', nDonde: 'Nous trouver', h1: 'Le plan parfait au centre d’Arrecife', lead: 'Chichas, bonne ambiance et cuisine halal : french tacos, burritos, burgers maison, sandwichs et salchipapas. Sur place ou à emporter : appelez-nous pour récupérer votre commande ou être livré.', fLocal: 'Notre salle', fComida: 'Préparé minute, tout halal', bLlegar: 'Itinéraire', bLlamar: 'Appeler', cT: 'La carte', nota: 'Allergies ou intolérances ? Demandez-nous, nous vous indiquerons les allergènes de chaque plat.', rT: 'Vous avez aimé ?', rD: 'Votre avis nous aide beaucoup. Laissez-nous un avis Google, cela ne prend qu’une minute.', rB: 'Écrire un avis', rV: 'Lire les avis', dCap: 'À bientôt', dT: 'Nous trouver', telD: 'Appelez pour commander : à emporter ou livré par nos livreurs', hT: 'Horaires', abierto: 'Ouvert · jusqu’à ', cerrado: 'Fermé', abre: 'Ouvre ', hoy: 'aujourd’hui à ', dia: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'], closed: 'Fermé' },
    de: { hPronto: 'Online-Bestellung: bald verfügbar. Bis dahin Karte ansehen und telefonisch bestellen.', cVer: 'Zum Abholen oder Liefern? Rufen Sie 828 01 66 06 an.', gCap: 'Fotos', gT: 'Frisch zubereitet, alles halal', nFotos: 'Fotos', pNota: 'Preise inkl. IGIC (Steuer). Allergien oder Unverträglichkeiten? Fragen Sie uns nach den Allergenen.', pPronto: 'Online-Bestellung kommt bald. Bis dahin: Karte ansehen und 828 01 66 06 anrufen zum Abholen oder Liefern.', cCap0: 'Unsere Karte', pCap: 'Online bestellen', pTxt: 'Fügen Sie hinzu, was Sie möchten, und tippen Sie auf „Bestellen“. Zum Abholen oder Lieferung durch unsere eigenen Fahrer, Bezahlung bei Erhalt.', lT: 'Shisha, Mojitos & Drinks', lNota: 'Nur im Lokal, nicht online. Preise inkl. IGIC.', nLocal: 'Im Lokal', nPedir: 'Bestellen', bVer: 'Speisekarte ansehen', bCarta: 'Online bestellen', cCap: 'Im Lokal', mapAbrir: 'In Google Maps öffnen', rTop: 'Bewerten', nCarta: 'Speisekarte', nRes: 'Bewertungen', nDonde: 'Anfahrt', h1: 'Der perfekte Plan im Zentrum von Arrecife', lead: 'Shisha, gute Stimmung und Halal-Essen: French Tacos, Burritos, hausgemachte Burger, Sandwiches und Salchipapas. Vor Ort oder zum Mitnehmen: Rufen Sie uns an zum Abholen oder Liefern.', fLocal: 'Unser Lokal', fComida: 'Frisch zubereitet, alles halal', bLlegar: 'Route', bLlamar: 'Anrufen', cT: 'Speisekarte', nota: 'Allergien oder Unverträglichkeiten? Fragen Sie uns nach den Allergenen jedes Gerichts.', rT: 'Hat es Ihnen geschmeckt?', rD: 'Ihre Meinung hilft uns sehr. Hinterlassen Sie uns eine Google-Bewertung, es dauert nur eine Minute.', rB: 'Bewertung schreiben', rV: 'Bewertungen lesen', dCap: 'Bis bald', dT: 'Anfahrt', telD: 'Anrufen und bestellen: Abholung oder Lieferung durch unsere Fahrer', hT: 'Öffnungszeiten', abierto: 'Jetzt geöffnet · bis ', cerrado: 'Jetzt geschlossen', abre: 'Öffnet ', hoy: 'heute um ', dia: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'], closed: 'Geschlossen' }
  };
  var ES = { abierto: 'Abierto ahora · hasta las ', cerrado: 'Cerrado ahora', abre: 'Abre ', hoy: 'hoy a las ', dia: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], closed: 'Cerrado' };
  var LANGS = ['es', 'en', 'fr', 'de'];

  var $ = function (s) { return document.querySelector(s); };
  var L = 'es';
  try { L = localStorage.getItem('alhambra-lang') || ''; } catch (e) { L = ''; }
  if (LANGS.indexOf(L) < 0) { var nl = (navigator.language || 'es').slice(0, 2); L = LANGS.indexOf(nl) >= 0 ? nl : 'es'; }
  var li = function () { return LANGS.indexOf(L); };
  var tx = function (k) { return (T[L] && T[L][k] !== undefined) ? T[L][k] : ES[k]; };
  var eur = function (n) { return n.toFixed(2).replace('.', L === 'en' ? '.' : ',') + ' €'; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* textos originales en español */
  var ORIG = {};
  document.querySelectorAll('[data-i]').forEach(function (el) { ORIG[el.dataset.i] = el.textContent; });

  function textos() {
    document.documentElement.lang = L; window.YRY_LANG = L; try { localStorage.setItem('yry-lang', L); } catch (e) { }
    document.querySelectorAll('[data-i]').forEach(function (el) {
      var k = el.dataset.i; el.textContent = (L !== 'es' && T[L][k]) ? T[L][k] : ORIG[k];
    });
    document.querySelectorAll('.langs button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === L)); });
  }

  function carta() {
    if (!$('#menu')) return;
    $('#menu').innerHTML = CARTA.map(function (c) {
      return '<div class="cat" id="c-' + c.id + '"><h3>' + esc(c.n[li()]) + (c.s ? ' <small>' + esc(c.s[li()]) + '</small>' : '') + '</h3><div class="items">' +
        c.it.map(function (x) {
          var d = x[2] ? x[2].split(' ').map(function (k) { return ING[k] ? ING[k][li()] : k; }).join(', ') : '';
          if (d) d = d.charAt(0).toUpperCase() + d.slice(1) + '.';
          return '<div class="it"><div><b>' + esc(x[0]) + '</b>' + (d ? '<p>' + esc(d) + '</p>' : '') + '</div><span class="pr">' + (x[1] ? eur(x[1]) : '') + '</span></div>';
        }).join('') + '</div>' + (c.x ? '<p class="xtra">' + esc(c.x[li()]) + '</p>' : '') + '</div>';
    }).join('');
  }

  function horario() {
    var now = new Date(), d = now.getDay(), orden = [1, 2, 3, 4, 5, 6, 0];
    if (!$('#hor')) return;
    $('#hor').innerHTML = orden.map(function (k) {
      var h = HORARIO[k];
      return '<tr' + (k === d ? ' class="hoy"' : '') + '><td>' + tx('dia')[k] + '</td><td>' + (h ? h[0] + ' – ' + h[1] : tx('closed')) + '</td></tr>';
    }).join('');
    var mins = function (s) { var p = s.split(':'); return +p[0] * 60 + +p[1]; };
    var m = now.getHours() * 60 + now.getMinutes(), h = HORARIO[d], est = $('#estado'), msg;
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

  function todo() { textos(); carta(); horario(); document.dispatchEvent(new Event('yry-lang')); }
  todo();
  setInterval(horario, 60000);

  document.querySelector('.langs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    L = b.dataset.l; try { localStorage.setItem('alhambra-lang', L); } catch (er) { }
    todo();
  });

  /* aparición suave */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('on'); io.unobserve(en.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll('.rv').forEach(function (el) { io ? io.observe(el) : el.classList.add('on'); });

  $('#y').textContent = new Date().getFullYear();
})();

/* Si el navegador bloquea el mapa (o no carga), se ve la tarjeta con el enlace a Google Maps. */
(function () {
  var m = document.querySelector('.mapa'); if (!m) return;
  document.addEventListener('securitypolicyviolation', function (e) { if (/google/.test(e.blockedURI || '')) m.classList.add('sin'); });
})();
