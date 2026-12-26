# Genera /carta (solo para ver la carta, sin pedir) a partir de index.html. Ejecutar tras cambiar index.html.
import re, os
B = os.path.dirname(os.path.abspath(__file__))
s = open(os.path.join(B, 'index.html'), encoding='utf-8').read()
s = re.sub(r'((?:src|href|poster)=")(?!https?:|tel:|mailto:|#|data:|/)([^"]+")', r'\1../\2', s)
s = re.sub(r'url\((?!["\']?data:)(?!["\']?https?:)([^)]+)\)', lambda m: 'url(../' + m.group(1).strip('"\'') + ')', s)
s = s.replace('<div id="pedir-app" class="pd" aria-live="polite">', '<div id="pedir-app" class="pd" data-ver="1" aria-live="polite">', 1)
s = s.replace('<span class="cap" data-i="pCap">Pide online</span>', '<span class="cap" data-i="cCap0">Nuestra carta</span>', 1)
s = re.sub(r'<p class="pint aviso-pronto" data-i="pPronto">[^<]*</p>', '<p class="pint" data-i="cVer">¿Quieres pedirlo para recoger o a domicilio? Llámanos al 828 01 66 06.</p>', s, count=1)
s = s.replace('<a class="btn btn-a" href="#pedir">', '<a class="btn btn-a" href="../">', 1)
s = s.replace('<link rel="canonical" href="https://teteriaalhambra.es/">', '<link rel="canonical" href="https://teteriaalhambra.es/carta/">', 1)
s = re.sub(r'<title>[^<]*</title>', '<title>Carta · Tetería Alhambra · Arrecife</title>', s, count=1)
s = s.replace('data-ruta=""', 'data-ruta="../"')
_css = open(os.path.join(B, 'carta-lista.css'), encoding='utf-8').read()  # carta-lista
_k = s.rfind('</style>'); s = s[:_k] + _css + s[_k:]
os.makedirs(os.path.join(B, 'carta'), exist_ok=True)
open(os.path.join(B, 'carta', 'index.html'), 'w', encoding='utf-8').write(s)
print('carta/index.html', len(s))
