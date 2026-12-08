"""Miniatura vertical (9:16, 2160x3840 JPG) de un episodio de «Dos Palitos», con Nico y Sofi de la biblioteca.

Uso:  python3 miniatura.py <carpeta_trabajo> <salida.jpg>
Lee el bloque "miniatura" de <carpeta_trabajo>/episodio.json:
  {"arriba": "LUNA DE MIEL",          texto chico de arriba (1-3 palabras)
   "grande": "¿SE TERMINA?",          texto gigante (1-3 palabras)
   "pregunta": "¿Y USTEDES?",         cartel blanco inclinado (hasta 3 palabras, opcional)
   "fondo": "coral",                  coral | mostaza | verde | lila | celeste | azul | rosa
   "nico": ["sostener", "esperanza", "plato", {"comida": "pizza"}],   postura, cara y (opcional) objeto en la mano
   "sofi": ["celular", "aburrido", "celular"],                         null para que no aparezca
   "efecto": "corazon"}   opcional
Deja también <carpeta_trabajo>/miniatura_prueba.jpg: la miniatura grande, en chico (como se ve en el celular) y recortada 4:5.
Termina en «MINIATURA OK» o «MINIATURA: REVISAR».
"""
import json, os, re, subprocess, sys
KIT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(KIT, "biblioteca"))
from dibujo import *  # noqa
from raster import svg, rasterizar

W, out = sys.argv[1], sys.argv[2]
m = json.load(open(os.path.join(W, "episodio.json"), encoding="utf-8"))["miniatura"]
FONDOS = {"coral": ("#e8806f", "#b8574a"), "mostaza": ("#e9b84e", "#b98a2c"), "verde": ("#8fb27a", "#5f8150"),
          "lila": ("#a99bd0", "#7666a5"), "celeste": ("#8fc3dc", "#5c93ad"), "azul": ("#4f6d7a", "#2f4a55"), "rosa": ("#eaa9a0", "#bf7a72")}
E, A = [], []
c1, c2 = FONDOS.get(m.get("fondo", "coral"), FONDOS["coral"])
pal = lambda s: len(re.findall(r"[\wÁÉÍÓÚÑáéíóúñ¿?¡!$%0-9]+", s or ""))
n_pal = pal(m.get("arriba")) + pal(m.get("grande"))
if not 2 <= n_pal <= 5: E.append(f"texto: {n_pal} palabras entre 'arriba' y 'grande' (tienen que ser de 2 a 5)")
if pal(m.get("pregunta")) > 3: E.append("'pregunta': hasta 3 palabras")
if m.get("pregunta") and not re.match(r"^¿.*\?$", m["pregunta"].strip()): A.append("'pregunta' sin ¿...?")
if len(m.get("grande", "")) > 13: A.append("'grande' largo: se achica la letra; mejor 1 o 2 palabras")
for q in ("nico", "sofi"):
    v = m.get(q)
    if v and (v[0] not in POSTURAS or v[1] not in CARAS): E.append(f"{q}: postura o cara desconocida {v}")

b = f'<rect width="1080" height="1920" fill="{c1}"/>'
b += "".join(f'<path d="M540,1060 L{540+1400*math.cos(math.radians(a)):.0f},{1060+1400*math.sin(math.radians(a)):.0f} L{540+1400*math.cos(math.radians(a+9)):.0f},{1060+1400*math.sin(math.radians(a+9)):.0f} Z" fill="#ffffff" opacity="0.10"/>' for a in range(0, 360, 18))
b += f'<rect x="0" y="1500" width="1080" height="420" fill="{c2}"/>' + linea([(0, 1500), (1080, 1500)], 3, 6)
# marca
b += texto(540, 420, "DOS PALITOS", 46, "#ffffff", font="Anton")
# textos
y = 470
if m.get("arriba"):
    b += texto(540, y + 96, m["arriba"].upper(), 104, "#ffffff", font="Anton"); y += 110
g = m.get("grande", "").upper(); size = 200 if len(g) <= 9 else int(200 * 9 / len(g))
b += f'<text x="540" y="{y + size*0.92:.0f}" font-family="Anton" font-size="{size}" text-anchor="middle" fill="#2b2a28" stroke="#2b2a28" stroke-width="26" stroke-linejoin="round">{g}</text>'
b += f'<text x="540" y="{y + size*0.92:.0f}" font-family="Anton" font-size="{size}" text-anchor="middle" fill="#f3d27a">{g}</text>'
y_txt = y + size
# personajes grandes, parados sobre el piso de la miniatura
esc = 1.15
gente = [(q, m[q]) for q in ("nico", "sofi") if m.get(q)]
xs = [330, 750] if len(gente) == 2 else [540]
for (q, v), x in zip(gente, xs):
    post, hum = v[0], v[1]; obj = v[2] if len(v) > 2 else None; oargs = v[3] if len(v) > 3 else {}
    mira = 1 if x < 540 else -1
    s, J = persona(q, post, hum, mira, seed=11)
    if obj:
        os_, ow, oh = OBJETOS[obj](**oargs)
        hx, hy = J["mano_b"]; s += f'<g transform="translate({hx-ow/2:.1f},{hy-oh*0.55:.1f})">{os_}</g>'
    hip = 1500 - altura_cadera(post) * esc if not POSTURAS[post].get("sentado") else 1500 - 150 * esc
    b += f'<g transform="translate({x},{hip:.0f}) scale({esc})">{s}</g>'
    top = hip + (J["cabeza"][1] - R_CABEZA - 34) * esc
    if top < y_txt + 10: A.append(f"{q}: la cabeza toca el texto (subir menos texto o cambiar postura)")
if m.get("efecto"):
    s, w, h = EFECTOS[m["efecto"]](); b += f'<g transform="translate({540 - w*0.8:.0f},{y_txt + 40:.0f}) scale(1.6)">{s}</g>'
if m.get("pregunta"):
    p = m["pregunta"]; pw = max(300, len(p) * 38 + 80)
    b += f'<g transform="translate(540,1430) rotate(-4)"><rect x="{-pw/2}" y="-62" width="{pw}" height="112" rx="16" fill="#ffffff" stroke="#2b2a28" stroke-width="7"/>'
    b += texto(0, 26, p, 76, "#2b2a28", font="Anton") + "</g>"
full = svg(1080, 1920, b)
tmp = os.path.join(W, "_mini.png")
rasterizar([(full, out), (full, tmp)], densidad=144)
# hoja de control: grande, chico (150 px de ancho) y recorte 4:5 del centro
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-filter_complex",
                "[0]scale=540:-1[a];[0]scale=150:-1,pad=150:960:0:0:white[b];[0]crop=2160:2700:0:570,scale=432:-1,pad=432:960:0:0:white[c];[a][b][c]hstack=3",
                os.path.join(W, "miniatura_prueba.jpg")], check=True)
os.remove(tmp)
for a in A: print("AVISO", a)
for e in E: print("ERROR", e)
print("MINIATURA OK" if not E else "MINIATURA: REVISAR", "|", out, "| mirar", os.path.join(W, "miniatura_prueba.jpg"))
if E: raise SystemExit(1)
