"""Hoja de referencia de la biblioteca: posturas, caras, objetos, efectos y escenarios.
Uso: python3 biblioteca/catalogo.py <carpeta_salida>   -> catalogo_personajes.png, catalogo_objetos.png, catalogo_escenarios.png
"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dibujo import *
from raster import svg, rasterizar

out = sys.argv[1] if len(sys.argv) > 1 else "."
os.makedirs(out, exist_ok=True)
T = []

# posturas (Nico arriba, Sofi abajo) y caras
nombres = list(POSTURAS)
cols = 9; cw, ch = 300, 760
rows = -(-len(nombres) // cols) * 2
b = ""
for i, p in enumerate(nombres):
    for k, quien in enumerate(("nico", "sofi")):
        r = (i // cols) * 2 + k; c = i % cols
        x0, y0 = c * cw + 150, r * ch + 640
        s, J = persona(quien, p, "feliz" if k else "neutro", 1)
        b += f'<g transform="translate({x0},{y0 - altura_cadera(p)})">{s}</g>' + texto(x0, r * ch + 730, p, 34)
caras_y = rows * ch + 40
for i, h in enumerate(CARAS):
    x0 = 90 + i * 180
    b += circulo(x0, caras_y + 90, R_CABEZA, i) + cara(x0, caras_y + 90, h, 0, i) + texto(x0, caras_y + 200, h, 30)
W = max(cols * cw, len(CARAS) * 180 + 60)
T.append((svg(W, caras_y + 240, b, PAPEL), os.path.join(out, "catalogo_personajes.png")))

# objetos y efectos
b, x, y, fila = "", 40, 40, 0
for n, f in list(OBJETOS.items()) + [("ef:" + k, v) for k, v in EFECTOS.items()]:
    s, w, h = f()
    if x + w > 2400: x = 40; y += fila + 90; fila = 0
    b += f'<g transform="translate({x},{y})">{s}</g>' + texto(x + w / 2, y + h + 50, n, 32)
    x += w + 70; fila = max(fila, h)
T.append((svg(2440, y + fila + 120, b, PAPEL), os.path.join(out, "catalogo_objetos.png")))

# escenarios (en chico)
b = ""
for i, (n, noche) in enumerate((("living", False), ("cocina", False), ("comedor", False), ("dormitorio", True), ("calle", False), ("living", True))):
    fondo, muebles, asientos, sup = escenario(n, noche)
    g = fondo + "".join(colocar_mueble(m, mx, my, a)[0] for m, mx, my, a in muebles)
    b += f'<g transform="translate({(i%3)*660},{(i//3)*1220}) scale(0.5)"><svg width="1280" height="2276" viewBox="0 0 1280 2276">{g}</svg></g>'
    b += texto((i % 3) * 660 + 320, (i // 3) * 1220 + 1180, n + (" (noche)" if noche else ""), 40)
T.append((svg(1980, 2440, b, "#ffffff"), os.path.join(out, "catalogo_escenarios.png")))
rasterizar(T)
print("CATALOGO OK:", ", ".join(os.path.basename(t[1]) for t in T))
