"""Foto de perfil (1600x1600, se ve en círculo) y banner de YouTube (2560x1440, zona segura central 1546x423)
de «Dos Palitos», con Nico y Sofi de la biblioteca.  Uso: python3 marca/marca.py <carpeta_salida>"""
import math, os, sys
KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(KIT, "biblioteca"))
from dibujo import *  # noqa
from raster import svg, rasterizar

out = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))
CORAL, CORAL2 = "#e8806f", "#b8574a"


def rayos(cx, cy, r, n=20, op=0.12):
    return "".join(f'<path d="M{cx},{cy} L{cx+r*math.cos(math.radians(a)):.0f},{cy+r*math.sin(math.radians(a)):.0f} L{cx+r*math.cos(math.radians(a+360/n/2)):.0f},{cy+r*math.sin(math.radians(a+360/n/2)):.0f} Z" fill="#ffffff" opacity="{op}"/>' for a in range(0, 360, int(360 / n)))


def cabeza(quien, cx, cy, esc, humor, mira):
    s = circulo(0, 0, R_CABEZA, 5) + cara(0, 0, humor, mira, 5) + pelo(quien, 0, 0, mira, 9)
    return f'<g transform="translate({cx},{cy}) scale({esc})">{s}</g>'


# ---- foto de perfil: las dos cabezas juntas y un corazón arriba (todo dentro del círculo)
b = f'<rect width="800" height="800" fill="{CORAL}"/>' + rayos(400, 430, 700)
b += f'<ellipse cx="400" cy="640" rx="300" ry="60" fill="{CORAL2}" opacity="0.5"/>'
b += cabeza("nico", 285, 440, 2.35, "enamorado", 1) + cabeza("sofi", 520, 440, 2.35, "enamorado", -1)
s, w, h = EFECTOS["corazon"](); b += f'<g transform="translate({400 - w*0.9},{95}) scale(1.8)">{s}</g>'
perfil = svg(800, 800, b)

# ---- banner: nombre en el centro y los dos saludando a los costados, todo en la zona segura
B = f'<rect width="2560" height="1440" fill="{CORAL}"/>' + rayos(1280, 720, 2200, 28, 0.10)
B += f'<rect x="0" y="1010" width="2560" height="430" fill="{CORAL2}"/>' + linea([(0, 1010), (2560, 1010)], 4, 6)
for quien, x, mira, post in (("nico", 690, 1, "saludar"), ("sofi", 1870, -1, "saludar")):
    s, J = persona(quien, post, "feliz", mira, seed=3)
    esc = 0.62
    B += f'<g transform="translate({x},{930 - altura_cadera(post)*esc:.0f}) scale({esc})">{s}</g>'
B += f'<text x="1280" y="735" font-family="Anton" font-size="190" text-anchor="middle" fill="#2b2a28" stroke="#2b2a28" stroke-width="30" stroke-linejoin="round">DOS PALITOS</text>'
B += f'<text x="1280" y="735" font-family="Anton" font-size="190" text-anchor="middle" fill="#f3d27a">DOS PALITOS</text>'
B += texto(1280, 830, "La vida en pareja, en palitos.", 78, "#ffffff", font="Caveat", weight=700)
B += texto(1280, 905, "Un video nuevo cada día", 44, "#2b2a28", font="Anton")
banner = svg(2560, 1440, B)
os.makedirs(out, exist_ok=True)
rasterizar([(perfil, os.path.join(out, "perfil.png"))], densidad=144)
rasterizar([(banner, os.path.join(out, "banner.png"))], densidad=72)
# control: el banner con la zona que se ve en todos los dispositivos (1546x423) marcada
import subprocess
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(out, "banner.png"), "-vf",
                "scale=2560:1440,drawbox=x=507:y=508:w=1546:h=423:color=white@0.9:t=6,scale=1280:-1", os.path.join(out, "banner_control.jpg")], check=True)
print("MARCA OK:", out)
