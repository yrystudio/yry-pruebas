/* Enlaces antiguos a la carta o al seguimiento de un pedido: van a la página de la carta. */
(function(){var l=location;if(/[?&]pedido=/.test(l.search)||l.hash==='#pedir'){l.replace('carta/'+l.search+(l.hash==='#pedir'?'':l.hash));}})();
