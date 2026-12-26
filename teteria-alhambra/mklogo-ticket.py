# Logo del local en blanco y negro para los tickets (ESC/POS raster y PNG para la impresión normal)
import base64, io, re, os
from PIL import Image, ImageOps
B = os.path.dirname(os.path.abspath(__file__))
# raw/logo-ticket-hd.png se genera desde raw/logo-ticket.html (fuentes del local, negro sobre blanco, alta resolución)
bw = Image.open(os.path.join(B, 'raw', 'logo-ticket-hd.png')).convert('L')
inv = ImageOps.invert(bw); bw = bw.crop(inv.getbbox())
def raster(w):
    h = round(bw.height * w / bw.width)
    m = bw.resize((w, h), Image.LANCZOS).point(lambda v: 0 if v < 150 else 255, '1')
    bpl = w // 8; data = bytearray()
    px = m.load()
    for y in range(h):
        for xb in range(bpl):
            byte = 0
            for k in range(8):
                if px[xb * 8 + k, y] == 0: byte |= 0x80 >> k
            data.append(byte)
    cmd = bytes([0x1D, 0x76, 0x30, 0x00, bpl & 255, bpl >> 8, h & 255, h >> 8]) + bytes(data)
    return base64.b64encode(cmd).decode(), m
e58, m58 = raster(224); e80, _ = raster(304)
buf = io.BytesIO(); bw.resize((900, round(bw.height * 900 / bw.width)), Image.LANCZOS).save(buf, 'PNG', optimize=True)
png = base64.b64encode(buf.getvalue()).decode()
m58.save(os.path.join(B, 'raw', 'logo-ticket-58.png'))
line = "TICKET.LOGO = { e58: '%s', e80: '%s', png: 'data:image/png;base64,%s' };" % (e58, e80, png)
p = os.path.join(B, 'app', 'ticket.js'); s = open(p, encoding='utf-8').read()
s = re.sub(r"\nTICKET\.LOGO = \{[^\n]*\};", '', s)
s = s.replace("\nTICKET.ascii", "\n/* Logo en blanco y negro (lo genera mklogo-ticket.py) */\n" + line + "\nTICKET.ascii", 1) if '/* Logo en blanco y negro' not in s else s.replace("/* Logo en blanco y negro (lo genera mklogo-ticket.py) */\n", "/* Logo en blanco y negro (lo genera mklogo-ticket.py) */\n" + line + "\n", 1)
open(p, 'w', encoding='utf-8').write(s)
print(len(e58), len(e80), len(png))
