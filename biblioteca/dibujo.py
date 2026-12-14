"""Biblioteca de dibujo del canal «Dos Palitos»: trazo a mano, personajes (Nico y Sofi), caras, posturas,
objetos y escenarios. Todo se dibuja como SVG con el mismo trazo y la misma paleta, para que los videos,
las miniaturas y la marca se vean siempre iguales.

Coordenadas del «mundo»: 1280 de ancho; el piso de una toma normal está en y = PISO (1560).
Ángulos de las posturas: 0 = hacia abajo, 90 = hacia adelante (hacia donde mira), 180 = hacia arriba.
"""
import math, random

INK = "#2b2a28"
PAPEL = "#EFE9DC"
PISO = 1560
COL = {
    "pared": "#EDE4D3", "pared_noche": "#3b4660", "madera": "#7a5a40", "madera_clara": "#c58b5c", "azul": "#4f6d7a",
    "celeste": "#bcd7e3", "noche": "#26304a", "amarillo": "#f3d27a", "coral": "#d9655a", "verde": "#7fa36b",
    "gris": "#cfcac0", "crema": "#fbf8f1", "pelo_sofi": "#7a4a2f", "pelo_nico": "#2b2a28", "beige": "#d8cdb8",
    "rosa": "#e9b3a8", "mostaza": "#d9a441", "lila": "#a89cc8",
}

# ---------------------------------------------------------------- trazo
def _rnd(seed):
    return random.Random(seed)


def wob(points, seed, amp=1.5, step=18):
    """Polilínea con temblor de mano."""
    r = _rnd(seed); out = []
    for (x1, y1), (x2, y2) in zip(points, points[1:]):
        d = math.hypot(x2 - x1, y2 - y1); n = max(1, int(d / step))
        nx, ny = ((-(y2 - y1) / d, (x2 - x1) / d) if d else (0, 0))
        for i in range(n):
            t = i / n; j = r.uniform(-amp, amp) * math.sin(math.pi * t) if i else 0
            out.append((x1 + (x2 - x1) * t + nx * j, y1 + (y2 - y1) * t + ny * j))
    out.append(points[-1])
    return "M" + " L".join(f"{x:.1f},{y:.1f}" for x, y in out)


def linea(pts, seed=1, w=5, color=INK, amp=1.5):
    return f'<path d="{wob(pts, seed, amp)}" fill="none" stroke="{color}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"/>'


def forma(pts, seed=1, fill=COL["crema"], w=4.5, amp=1.2, stroke=INK):
    return f'<path d="{wob(list(pts) + [pts[0]], seed, amp)} Z" fill="{fill}" stroke="{stroke}" stroke-width="{w}" stroke-linejoin="round"/>'


def rect(x, y, w, h, seed=1, fill=COL["crema"], lw=4.5):
    return forma([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], seed, fill, lw)


def circulo(cx, cy, r, seed=1, fill=COL["crema"], w=5, n=40):
    g = _rnd(seed)
    pts = [(cx + (r + g.uniform(-1.1, 1.1)) * math.cos(2 * math.pi * i / n), cy + (r + g.uniform(-1.1, 1.1)) * math.sin(2 * math.pi * i / n)) for i in range(n)]
    return f'<path d="M' + " L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + f' Z" fill="{fill}" stroke="{INK}" stroke-width="{w}"/>'


def texto(x, y, s, size=40, color=INK, anchor="middle", font="Caveat", weight=400):
    s = s.replace("&", "&amp;").replace("<", "&lt;")
    return f'<text x="{x}" y="{y}" font-family="{font}" font-weight="{weight}" font-size="{size}" text-anchor="{anchor}" fill="{color}">{s}</text>'


# ---------------------------------------------------------------- personajes
L_TORSO, R_CABEZA, L_BRAZO, L_ANTEBRAZO, L_MUSLO, L_PIERNA = 245, 58, 104, 98, 120, 118

POSTURAS = {
    # perfil: brazos (hombro, codo) y piernas (cadera, rodilla) en grados absolutos
    "parado":        {"torso": 0, "ba": (-6, -2), "bb": (8, 4), "pa": (-7, -3), "pb": (7, 3)},
    "caminar1":      {"torso": 4, "ba": (-26, -12), "bb": (26, 48), "pa": (-24, -34), "pb": (24, 10)},
    "caminar2":      {"torso": 4, "ba": (24, 46), "bb": (-24, -10), "pa": (22, 8), "pb": (-24, -32)},
    "correr1":       {"torso": 14, "ba": (-45, 20), "bb": (50, 120), "pa": (-35, -80), "pb": (55, 15)},
    "correr2":       {"torso": 14, "ba": (50, 120), "bb": (-45, 20), "pa": (55, 15), "pb": (-35, -80)},
    "senalar":       {"torso": 0, "ba": (-6, -2), "bb": (92, 92), "pa": (-7, -3), "pb": (7, 3)},
    "saludar":       {"torso": 0, "ba": (-6, -2), "bb": (125, 170), "pa": (-7, -3), "pb": (7, 3)},
    "pensar":        {"torso": 0, "cabeza": -6, "ba": (-6, 50), "bb": (60, 200), "pa": (-7, -3), "pb": (7, 3)},
    "sostener":      {"torso": 0, "ba": (-6, -2), "bb": (38, 96), "pa": (-7, -3), "pb": (7, 3)},
    "ofrecer":       {"torso": 6, "ba": (-6, -2), "bb": (78, 92), "pa": (-7, -3), "pb": (7, 3)},
    "celular":       {"torso": 0, "cabeza": 14, "ba": (-6, -2), "bb": (25, 150), "pa": (-7, -3), "pb": (7, 3)},
    "triste":        {"torso": 10, "cabeza": 18, "ba": (4, 2), "bb": (10, 6), "pa": (-5, -3), "pb": (5, 3)},
    "inclinado":     {"torso": 22, "cabeza": -8, "ba": (10, 30), "bb": (40, 70), "pa": (-6, -3), "pb": (8, 3)},
    "sentado":       {"torso": -4, "ba": (6, 60), "bb": (12, 70), "pa": (88, 2), "pb": (92, 6), "sentado": True},
    "sentado_mesa":  {"torso": 6, "ba": (40, 90), "bb": (55, 95), "pa": (88, 2), "pb": (92, 6), "sentado": True},
    "sentado_celular": {"torso": 0, "cabeza": 16, "ba": (10, 120), "bb": (22, 150), "pa": (88, 2), "pb": (92, 6), "sentado": True},
    "sentado_brazos_cruzados": {"torso": -6, "ba": (20, 100), "bb": (24, 96), "pa": (88, 2), "pb": (92, 6), "sentado": True},
    "arrodillado":   {"torso": 0, "ba": (-6, -2), "bb": (70, 92), "pa": (0, -90), "pb": (90, 0), "arrodillado": True},
    "abrazar":       {"torso": 6, "ba": (70, 100), "bb": (80, 105), "pa": (-7, -3), "pb": (7, 3)},
    "acostado":      {"torso": 0, "ba": (-6, -2), "bb": (8, 4), "pa": (-4, -2), "pb": (5, 2), "rot": -90},
    # de frente: ángulos hacia afuera del cuerpo (a = izquierda, b = derecha de la pantalla)
    "frente":        {"frente": True, "ba": (8, 4), "bb": (8, 4), "pa": (8, 4), "pb": (8, 4)},
    "brazos_cruzados": {"frente": True, "ba": (16, -95), "bb": (16, -95), "pa": (8, 4), "pb": (8, 4)},
    "manos_cintura": {"frente": True, "ba": (48, -40), "bb": (48, -40), "pa": (9, 4), "pb": (9, 4)},
    "celebrar":      {"frente": True, "ba": (150, 168), "bb": (150, 168), "pa": (14, 6), "pb": (14, 6)},
    "encoger":       {"frente": True, "ba": (40, 110), "bb": (40, 110), "pa": (8, 4), "pb": (8, 4)},
    "manos_cara":    {"frente": True, "ba": (30, 175), "bb": (30, 175), "pa": (8, 4), "pb": (8, 4)},
    "saludar_frente": {"frente": True, "ba": (8, 4), "bb": (140, 172), "pa": (8, 4), "pb": (8, 4)},
}
CARAS = ["neutro", "feliz", "risa", "enojado", "triste", "sorpresa", "enamorado", "culpable", "duda", "aburrido",
         "dormido", "esperanza", "orgullo", "llorar", "nervioso"]
PERSONAJES = {
    "nico": {"pelo": "nico"},
    "sofi": {"pelo": "sofi"},
}


def _v(a, l):
    r = math.radians(a)
    return (math.sin(r) * l, math.cos(r) * l)


def _add(p, v, s=1):
    return (p[0] + v[0] * s, p[1] + v[1] * s)


def esqueleto(postura):
    """Puntos de las articulaciones relativos a la cadera (0,0), mirando a la derecha."""
    P = POSTURAS[postura] if isinstance(postura, str) else postura
    fr = P.get("frente", False)
    t = P.get("torso", 0)
    J = {"cadera": (0.0, 0.0)}
    J["cuello"] = (math.sin(math.radians(t)) * L_TORSO, -math.cos(math.radians(t)) * L_TORSO)
    J["hombro"] = _add(J["cuello"], (math.sin(math.radians(t)) * 26, -math.cos(math.radians(t)) * 26), -1)
    ct = t + P.get("cabeza", 0)
    J["cabeza"] = _add(J["cuello"], (math.sin(math.radians(ct)) * (R_CABEZA + 4), -math.cos(math.radians(ct)) * (R_CABEZA + 4)))
    for lado, sig in (("a", -1 if fr else 1), ("b", 1)):
        h, c = P["b" + lado]
        sh = J["hombro"] if not fr else _add(J["hombro"], (sig * 4, 0))
        v1 = _v(h, L_BRAZO); v2 = _v(c, L_ANTEBRAZO)
        if fr: v1 = (v1[0] * sig, v1[1]); v2 = (v2[0] * sig, v2[1])
        J["codo_" + lado] = _add(sh, v1); J["mano_" + lado] = _add(J["codo_" + lado], v2); J["hombro_" + lado] = sh
        h, c = P["p" + lado]
        v1 = _v(h, L_MUSLO); v2 = _v(c, L_PIERNA)
        if fr: v1 = (v1[0] * sig, v1[1]); v2 = (v2[0] * sig, v2[1])
        J["rodilla_" + lado] = _add(J["cadera"], v1); J["pie_" + lado] = _add(J["rodilla_" + lado], v2)
    rot = P.get("rot", 0)
    if rot:
        r = math.radians(rot); c, s = math.cos(r), math.sin(r)
        J = {k: (x * c - y * s, x * s + y * c) for k, (x, y) in J.items()}
    return J


def mezclar(p1, p2, f):
    """Postura intermedia entre dos posturas (para que el cambio no sea un salto)."""
    A = POSTURAS[p1] if isinstance(p1, str) else p1
    B = POSTURAS[p2] if isinstance(p2, str) else p2
    if A.get("frente", False) != B.get("frente", False) or A.get("rot", 0) != B.get("rot", 0):
        return A if f < 0.5 else B
    out = dict(B if f >= 0.5 else A)
    for k in ("torso", "cabeza"):
        out[k] = A.get(k, 0) + (B.get(k, 0) - A.get(k, 0)) * f
    for k in ("ba", "bb", "pa", "pb"):
        out[k] = tuple(a + (b - a) * f for a, b in zip(A[k], B[k]))
    return out


def cara(cx, cy, humor, mira=0, seed=1):
    """mira: -1 izquierda, 0 frente, 1 derecha (corre los ojos hacia ese lado)."""
    dx = 12 * mira; s = ""
    ex1, ex2, ey = cx - 19 + dx, cx + 19 + dx, cy - 8
    boca_y = cy + 24
    def ojos(r=5.5):
        return f'<circle cx="{ex1}" cy="{ey}" r="{r}" fill="{INK}"/><circle cx="{ex2}" cy="{ey}" r="{r}" fill="{INK}"/>'
    def cejas(i1, o1, i2=None, o2=None):  # alturas de la punta interior y exterior
        i2 = i1 if i2 is None else i2; o2 = o1 if o2 is None else o2
        return linea([(ex1 - 12, cy + o1), (ex1 + 10, cy + i1)], seed + 7, 4) + linea([(ex2 - 10, cy + i2), (ex2 + 12, cy + o2)], seed + 8, 4)
    mx = cx + dx
    if humor in ("neutro", "aburrido", "nervioso"):
        if humor == "aburrido":
            s += linea([(ex1 - 7, ey), (ex1 + 7, ey)], seed, 4.5) + linea([(ex2 - 7, ey), (ex2 + 7, ey)], seed + 1, 4.5)
        else:
            s += ojos()
        if humor == "nervioso":
            s += linea([(mx - 18, boca_y), (mx - 9, boca_y - 5), (mx, boca_y), (mx + 9, boca_y - 5), (mx + 18, boca_y)], seed + 2, 4)
        else:
            s += linea([(mx - 14, boca_y), (mx + 14, boca_y)], seed + 2, 4.5)
    elif humor in ("feliz", "orgullo"):
        s += ojos() + f'<path d="M{mx-22},{boca_y-6} Q{mx},{boca_y+18} {mx+22},{boca_y-6}" fill="none" stroke="{INK}" stroke-width="4.5" stroke-linecap="round"/>'
        if humor == "orgullo": s += cejas(-36, -30)
    elif humor == "risa":
        s += linea([(ex1 - 8, ey + 3), (ex1, ey - 5), (ex1 + 8, ey + 3)], seed, 4) + linea([(ex2 - 8, ey + 3), (ex2, ey - 5), (ex2 + 8, ey + 3)], seed + 1, 4)
        s += f'<path d="M{mx-22},{boca_y-8} L{mx+22},{boca_y-8} Q{mx},{boca_y+24} {mx-22},{boca_y-8} Z" fill="#8a3a32" stroke="{INK}" stroke-width="4"/>'
    elif humor == "enojado":
        s += ojos() + cejas(-18, -32) + f'<path d="M{mx-18},{boca_y+6} Q{mx},{boca_y-10} {mx+18},{boca_y+6}" fill="none" stroke="{INK}" stroke-width="4.5" stroke-linecap="round"/>'
    elif humor in ("triste", "llorar"):
        s += ojos() + cejas(-34, -24) + f'<path d="M{mx-18},{boca_y+8} Q{mx},{boca_y-8} {mx+18},{boca_y+8}" fill="none" stroke="{INK}" stroke-width="4.5" stroke-linecap="round"/>'
        if humor == "llorar":
            s += f'<path d="M{ex1},{ey+8} C{ex1-6},{ey+24} {ex1-2},{ey+34} {ex1+4},{ey+30}" fill="#8cc6e8" stroke="{INK}" stroke-width="2.5"/>'
    elif humor == "sorpresa":
        s += ojos(7) + cejas(-38, -34) + f'<ellipse cx="{mx}" cy="{boca_y+2}" rx="9" ry="12" fill="#8a3a32" stroke="{INK}" stroke-width="4"/>'
    elif humor == "enamorado":
        for ex in (ex1, ex2):
            s += f'<path d="M{ex},{ey+9} C{ex-14},{ey} {ex-11},{ey-12} {ex},{ey-5} C{ex+11},{ey-12} {ex+14},{ey} {ex},{ey+9} Z" fill="{COL["coral"]}" stroke="{INK}" stroke-width="2"/>'
        s += f'<path d="M{mx-20},{boca_y-6} Q{mx},{boca_y+16} {mx+20},{boca_y-6}" fill="none" stroke="{INK}" stroke-width="4.5" stroke-linecap="round"/>'
        s += f'<ellipse cx="{ex1-6}" cy="{cy+16}" rx="10" ry="5" fill="{COL["rosa"]}"/><ellipse cx="{ex2+6}" cy="{cy+16}" rx="10" ry="5" fill="{COL["rosa"]}"/>'
    elif humor == "culpable":
        s += f'<circle cx="{ex1+6}" cy="{ey}" r="5.5" fill="{INK}"/><circle cx="{ex2+6}" cy="{ey}" r="5.5" fill="{INK}"/>' + cejas(-32, -26)
        s += linea([(mx - 10, boca_y + 2), (mx + 10, boca_y - 2)], seed + 2, 4.5)
    elif humor == "duda":
        s += ojos() + cejas(-30, -30, -40, -34) + linea([(mx - 18, boca_y + 2), (mx - 4, boca_y - 4), (mx + 8, boca_y + 4), (mx + 20, boca_y - 2)], seed + 2, 4.5)
    elif humor == "dormido":
        s += linea([(ex1 - 8, ey), (ex1, ey + 4), (ex1 + 8, ey)], seed, 4) + linea([(ex2 - 8, ey), (ex2, ey + 4), (ex2 + 8, ey)], seed + 1, 4)
        s += f'<ellipse cx="{mx}" cy="{boca_y}" rx="6" ry="5" fill="none" stroke="{INK}" stroke-width="4"/>'
    elif humor == "esperanza":
        s += ojos(6) + cejas(-38, -28) + f'<ellipse cx="{mx}" cy="{boca_y}" rx="7" ry="8" fill="none" stroke="{INK}" stroke-width="4.5"/>'
    return s


def pelo(quien, cx, cy, mira, seed):
    m = 1 if mira >= 0 else -1
    if quien == "sofi":
        # flequillo + cola de caballo del lado de atrás
        s = forma([(cx - 58, cy - 18), (cx - 44, cy - 50), (cx - 10, cy - 64), (cx + 30, cy - 58), (cx + 56, cy - 26),
                   (cx + 34, cy - 40), (cx, cy - 44), (cx - 34, cy - 34)], seed, COL["pelo_sofi"], 4)
        bx = cx - m * 56
        s += forma([(bx, cy - 34), (bx - m * 44, cy - 20), (bx - m * 54, cy + 30), (bx - m * 30, cy + 8), (bx - m * 10, cy - 10)], seed + 1, COL["pelo_sofi"], 4)
        s += f'<circle cx="{bx - m*6}" cy="{cy-30}" r="7" fill="{COL["coral"]}" stroke="{INK}" stroke-width="3"/>'
        if mira == 0:
            s = forma([(cx - 58, cy - 18), (cx - 44, cy - 50), (cx - 10, cy - 64), (cx + 30, cy - 58), (cx + 56, cy - 26),
                       (cx + 34, cy - 40), (cx, cy - 44), (cx - 34, cy - 34)], seed, COL["pelo_sofi"], 4)
            s += forma([(cx + 52, cy - 34), (cx + 92, cy - 18), (cx + 98, cy + 30), (cx + 76, cy + 8), (cx + 60, cy - 10)], seed + 1, COL["pelo_sofi"], 4)
            s += f'<circle cx="{cx+58}" cy="{cy-30}" r="7" fill="{COL["coral"]}" stroke="{INK}" stroke-width="3"/>'
        return s
    # Nico: tres mechones parados hacia adelante
    s = ""
    for i, (dx, h) in enumerate(((-26, 22), (-4, 28), (18, 22))):
        x0 = cx + dx + m * 6
        s += linea([(x0, cy - 56), (x0 + m * 10, cy - 56 - h)], seed + i, 5)
    return s


def persona(quien, postura="parado", humor="neutro", mira=1, seed=0, color_ropa=None):
    """Devuelve (svg, J): dibujo con la cadera en (0,0) y los puntos de articulación ya espejados.
    mira = 1 derecha, -1 izquierda. Las posturas «de frente» ignoran mira para el cuerpo."""
    J = esqueleto(postura)
    P = POSTURAS[postura] if isinstance(postura, str) else postura
    fr = P.get("frente", False)
    m = 1 if (fr or mira >= 0) else -1
    J = {k: (x * m, y) for k, (x, y) in J.items()}
    sd = seed + (7 if quien == "sofi" else 3)
    s = ""
    # extremidades de atrás primero
    s += linea([J["cadera"], J["rodilla_a"], J["pie_a"]], sd + 1, 5.5)
    s += linea([J["hombro_a"], J["codo_a"], J["mano_a"]], sd + 2, 5)
    s += linea([J["cadera"], J["cuello"]], sd + 3, 5.5)
    s += linea([J["cadera"], J["rodilla_b"], J["pie_b"]], sd + 4, 5.5)
    hx, hy = J["cabeza"]
    s += circulo(hx, hy, R_CABEZA, sd + 5)
    s += cara(hx, hy, humor, 0 if fr else m, sd + 6)
    s += pelo(quien, hx, hy, 0 if fr else m, sd + 9)
    s += linea([J["hombro_b"], J["codo_b"], J["mano_b"]], sd + 10, 5)
    for k in ("mano_a", "mano_b"):
        s += f'<circle cx="{J[k][0]:.1f}" cy="{J[k][1]:.1f}" r="7" fill="{INK}"/>'
    for k in ("pie_a", "pie_b"):
        x, y = J[k]; s += linea([(x - 4 * m, y), (x + 14 * m, y)], sd + 12, 6)
    return s, J


def caja_persona(J, pad=26):
    xs = [p[0] for p in J.values()]; ys = [p[1] for p in J.values()]
    hx, hy = J["cabeza"]
    return (min(xs + [hx - R_CABEZA - 60]) - pad, min(ys + [hy - R_CABEZA - 50]) - pad,
            max(xs + [hx + R_CABEZA + 60]) + pad, max(ys) + pad + 10)


def altura_cadera(postura):
    """Altura de la cadera sobre el piso (o el asiento) para apoyar los pies o el cuerpo."""
    J = esqueleto(postura); P = POSTURAS[postura] if isinstance(postura, str) else postura
    if P.get("sentado"): return 0
    if P.get("rot"): return max(p[1] for p in J.values())
    return max(J["pie_a"][1], J["pie_b"][1], J.get("rodilla_a", (0, 0))[1] if P.get("arrodillado") else 0)


# ---------------------------------------------------------------- objetos (cada uno devuelve svg, ancho, alto; ancla abajo al centro)
def obj_ventana(noche=False, seed=40):
    vidrio = COL["noche"] if noche else COL["celeste"]
    s = rect(0, 0, 300, 300, seed, vidrio) + linea([(150, 0), (150, 300)], seed + 1, 5) + linea([(0, 150), (300, 150)], seed + 2, 5)
    if noche: s += f'<circle cx="80" cy="70" r="26" fill="{COL["amarillo"]}" stroke="{INK}" stroke-width="3"/>' + "".join(f'<circle cx="{x}" cy="{y}" r="3" fill="#fff"/>' for x, y in ((200, 50), (240, 110), (110, 220), (250, 240)))
    else: s += linea([(40, 60), (90, 40)], seed + 3, 3, "#ffffff") + linea([(190, 200), (250, 170)], seed + 4, 3, "#ffffff")
    s += rect(-14, 300, 328, 18, seed + 5, COL["beige"])
    return s, 300, 318


def obj_puerta(seed=50):
    s = rect(0, 0, 230, 470, seed, COL["azul"]) + rect(30, 34, 70, 170, seed + 1, COL["azul"], 3.5) + rect(130, 34, 70, 170, seed + 2, COL["azul"], 3.5)
    s += rect(30, 250, 70, 180, seed + 3, COL["azul"], 3.5) + rect(130, 250, 70, 180, seed + 4, COL["azul"], 3.5)
    s += f'<circle cx="200" cy="250" r="10" fill="{COL["mostaza"]}" stroke="{INK}" stroke-width="3"/>'
    return s, 230, 470


def obj_sillon(color=None, seed=60):
    c = color or COL["verde"]
    s = forma([(20, 40), (480, 40), (490, 200), (10, 200)], seed, c)  # respaldo
    s += forma([(0, 170), (500, 170), (500, 250), (0, 250)], seed + 1, c)  # asiento
    s += forma([(-30, 110), (30, 110), (30, 250), (-30, 250)], seed + 2, c) + forma([(470, 110), (530, 110), (530, 250), (470, 250)], seed + 3, c)
    s += linea([(10, 250), (10, 290)], seed + 4, 7) + linea([(490, 250), (490, 290)], seed + 5, 7)
    return s, 560, 290


def obj_cama(seed=70):
    s = forma([(0, 60), (60, 60), (60, 300), (0, 300)], seed, COL["madera_clara"])
    s += forma([(40, 180), (700, 180), (700, 300), (40, 300)], seed + 1, COL["crema"])
    s += forma([(70, 150), (220, 150), (220, 190), (70, 190)], seed + 2, "#ffffff")
    s += forma([(250, 170), (700, 170), (700, 260), (250, 260)], seed + 3, COL["lila"])
    s += linea([(20, 300), (20, 340)], seed + 4, 7) + linea([(690, 300), (690, 340)], seed + 5, 7)
    return s, 740, 340


def obj_mesa(ancho=760, seed=80):
    s = forma([(0, 0), (ancho, 0), (ancho, 46), (0, 46)], seed, COL["madera_clara"])
    s += linea([(60, 46), (48, 330)], seed + 1, 7) + linea([(ancho - 60, 46), (ancho - 48, 330)], seed + 2, 7)
    return s, ancho, 330


def obj_silla(mira=1, seed=90):
    x0 = 0 if mira >= 0 else 140
    s = forma([(0, 180), (150, 180), (150, 202), (0, 202)], seed, COL["madera"])
    s += linea([(x0 + 6, 202), (x0 + 6, 330)], seed + 1, 6) + linea([(150 - x0 + 6 - 12, 202), (150 - x0 - 6, 330)], seed + 2, 6)
    s += linea([(x0 + 6, 180), (x0 + 6, 0)], seed + 3, 6)
    return s, 156, 330


def obj_heladera(seed=100):
    s = rect(0, 0, 250, 560, seed, "#e9eef0") + linea([(0, 200), (250, 200)], seed + 1, 4) + linea([(210, 60), (210, 150)], seed + 2, 6) + linea([(210, 250), (210, 380)], seed + 3, 6)
    s += f'<rect x="40" y="70" width="60" height="44" fill="{COL["amarillo"]}" stroke="{INK}" stroke-width="3" transform="rotate(-6 70 92)"/>'
    return s, 250, 560


def obj_mesada(seed=110):
    s = forma([(0, 60), (700, 60), (700, 440), (0, 440)], seed, COL["azul"]) + forma([(-20, 30), (720, 30), (720, 70), (-20, 70)], seed + 1, COL["beige"])
    s += forma([(220, 6), (470, 6), (470, 30), (220, 30)], seed + 2, "#3b3b3b")
    s += linea([(40, 160), (660, 160)], seed + 3, 4, "#2f4a55") + linea([(350, 90), (350, 430)], seed + 4, 4, "#2f4a55")
    return s, 720, 440


def obj_lampara(seed=120):
    s = forma([(20, 0), (120, 0), (150, 90), (-10, 90)], seed, COL["amarillo"]) + linea([(70, 90), (70, 380)], seed + 1, 6) + forma([(20, 380), (120, 380), (120, 400), (20, 400)], seed + 2, COL["madera"])
    return s, 160, 400


def obj_planta(seed=130):
    s = ""
    for i, a in enumerate((-40, -15, 10, 35, -60, 55)):
        r = math.radians(a); s += forma([(90, 150), (90 + math.sin(r) * 60 - 18, 150 - math.cos(r) * 120), (90 + math.sin(r) * 130, 150 - math.cos(r) * 150), (90 + math.sin(r) * 60 + 18, 150 - math.cos(r) * 110)], seed + i, COL["verde"], 3.5)
    s += forma([(40, 140), (140, 140), (125, 250), (55, 250)], seed + 9, COL["coral"])
    return s, 180, 250


def obj_tv(seed=140):
    s = rect(0, 0, 340, 210, seed, "#3b3b3b") + rect(14, 14, 312, 182, seed + 1, "#5e7a87", 3) + linea([(170, 210), (170, 250)], seed + 2, 6) + linea([(110, 250), (230, 250)], seed + 3, 6)
    return s, 340, 250


def obj_cuadro(seed=150):
    s = rect(0, 0, 200, 150, seed, COL["crema"]) + forma([(20, 130), (80, 60), (120, 100), (150, 70), (180, 130)], seed + 1, COL["verde"], 3) + f'<circle cx="150" cy="40" r="16" fill="{COL["amarillo"]}" stroke="{INK}" stroke-width="3"/>'
    return s, 200, 150


def obj_reloj(seed=160):
    return circulo(60, 60, 56, seed, COL["crema"]) + linea([(60, 60), (60, 24)], seed + 1, 4) + linea([(60, 60), (88, 70)], seed + 2, 4), 120, 120


def obj_celular(seed=170):
    return rect(0, 0, 44, 80, seed, "#3b3b3b", 3.5) + rect(6, 8, 32, 58, seed + 1, "#9fc7dd", 2), 44, 80


def obj_taza(seed=180):
    return forma([(0, 10), (60, 10), (54, 70), (6, 70)], seed, COL["crema"]) + f'<path d="M58,24 C80,24 80,54 56,54" fill="none" stroke="{INK}" stroke-width="4"/>', 84, 70


def obj_plato(comida=None, seed=190):
    s = f'<ellipse cx="110" cy="40" rx="104" ry="26" fill="{COL["crema"]}" stroke="{INK}" stroke-width="4.5"/>'
    if comida == "panqueque": s += forma([(40, 32), (80, 16), (140, 16), (180, 32), (140, 48), (70, 48)], seed, "#d99a3f")
    if comida == "quemado": s += forma([(40, 32), (80, 16), (140, 16), (180, 32), (140, 48), (70, 48)], seed, "#4a3226") + linea([(80, 30), (120, 26)], seed + 1, 3, "#2b2a28") + linea([(100, 38), (150, 34)], seed + 2, 3, "#2b2a28")
    if comida == "pizza": s += forma([(50, 40), (110, 10), (170, 40)], seed, COL["mostaza"]) + "".join(f'<circle cx="{x}" cy="{y}" r="7" fill="{COL["coral"]}"/>' for x, y in ((100, 26), (125, 34), (140, 30)))
    return s, 220, 70


def obj_control(seed=200):
    return rect(0, 0, 30, 90, seed, "#4a4a4a", 3) + "".join(f'<circle cx="15" cy="{y}" r="5" fill="{COL["coral"] if y == 18 else "#ddd"}"/>' for y in (18, 40, 56, 72)), 30, 90


def obj_flores(seed=210):
    s = "".join(linea([(60, 160), (40 + i * 20, 40)], seed + i, 4, "#5e7f4a") for i in range(3))
    s += "".join(circulo(40 + i * 20, 34, 18, seed + 5 + i, c, 3.5) for i, c in enumerate((COL["coral"], COL["amarillo"], COL["rosa"])))
    s += forma([(30, 120), (90, 120), (70, 170), (50, 170)], seed + 9, COL["crema"])
    return s, 120, 170


def obj_regalo(seed=220):
    s = rect(0, 30, 130, 100, seed, COL["coral"]) + rect(55, 30, 20, 100, seed + 1, COL["amarillo"], 3)
    s += forma([(65, 30), (30, 0), (20, 26)], seed + 2, COL["amarillo"], 3) + forma([(65, 30), (100, 0), (110, 26)], seed + 3, COL["amarillo"], 3)
    return s, 130, 130


def obj_anillo(seed=230):
    s = rect(0, 40, 90, 60, seed, COL["coral"]) + forma([(0, 40), (90, 40), (80, 6), (10, 6)], seed + 1, COL["coral"])
    s += f'<circle cx="45" cy="56" r="16" fill="none" stroke="{COL["mostaza"]}" stroke-width="6"/><path d="M38,40 L45,28 L52,40 Z" fill="#cfe8f5" stroke="{INK}" stroke-width="2.5"/>'
    return s, 90, 100


def obj_valija(seed=240):
    return rect(0, 40, 170, 220, seed, COL["coral"]) + f'<path d="M55,40 L55,12 L115,12 L115,40" fill="none" stroke="{INK}" stroke-width="6"/>' + linea([(0, 120), (170, 120)], seed + 1, 3), 170, 260


def obj_bolsa(seed=250):
    return forma([(0, 40), (130, 40), (120, 200), (10, 200)], seed, "#c9a77b") + f'<path d="M35,40 Q65,0 95,40" fill="none" stroke="{INK}" stroke-width="4"/>' + linea([(40, 30), (30, -20)], seed + 1, 5, COL["verde"]), 130, 200


def obj_arbol(seed=260):
    s = linea([(100, 420), (100, 200)], seed, 14, COL["madera"]) + circulo(100, 140, 100, seed + 1, COL["verde"], 4.5) + circulo(40, 200, 60, seed + 2, COL["verde"], 4.5) + circulo(160, 200, 60, seed + 3, COL["verde"], 4.5)
    return s, 200, 420


def obj_mesita(seed=270):
    return forma([(0, 0), (170, 0), (170, 30), (0, 30)], seed, COL["madera_clara"]) + rect(10, 30, 150, 150, seed + 1, COL["madera_clara"]) + linea([(60, 100), (110, 100)], seed + 2, 4), 170, 180


def obj_vela(seed=280):
    """Vela encendida en su platito (cenas románticas)."""
    s = f'<path d="M30,6 C44,26 42,40 30,46 C18,40 16,26 30,6 Z" fill="{COL["amarillo"]}" stroke="{INK}" stroke-width="3"/>'
    s += f'<path d="M30,22 C36,32 35,40 30,42 C25,40 24,32 30,22 Z" fill="{COL["coral"]}"/>'
    s += linea([(30, 44), (30, 54)], seed, 3) + rect(16, 54, 28, 86, seed + 1, COL["crema"], 4)
    s += f'<ellipse cx="30" cy="142" rx="30" ry="9" fill="{COL["mostaza"]}" stroke="{INK}" stroke-width="4"/>'
    return s, 60, 152


OBJETOS = {k[4:]: v for k, v in globals().items() if k.startswith("obj_")}


# ---------------------------------------------------------------- efectos (íconos sobre los personajes)
def ef_corazon(seed=300):
    return '<path d="M50,88 C10,60 4,34 18,20 C32,6 50,16 50,30 C50,16 68,6 82,20 C96,34 90,60 50,88 Z" fill="#d9655a" stroke="#2b2a28" stroke-width="4"/>', 100, 100


def ef_corazon_roto(seed=301):
    s, w, h = ef_corazon(seed)
    return s + linea([(50, 26), (40, 46), (58, 58), (46, 84)], seed, 5, COL["crema"]), w, h


def ef_gota(seed=302):
    return '<path d="M30,6 C44,30 52,44 40,58 C30,66 16,62 14,48 C12,36 22,24 30,6 Z" fill="#8cc6e8" stroke="#2b2a28" stroke-width="3.5"/>', 60, 70


def ef_exclamacion(seed=303):
    return linea([(30, 8), (30, 70)], seed, 12, COL["coral"]) + f'<circle cx="30" cy="96" r="8" fill="{COL["coral"]}"/>', 60, 110


def ef_pregunta(seed=304):
    return texto(40, 100, "?", 130, COL["azul"], font="Caveat", weight=700), 80, 120


def ef_zzz(seed=305):
    return texto(20, 90, "z", 50, COL["azul"], "start") + texto(55, 60, "z", 70, COL["azul"], "start") + texto(100, 30, "Z", 90, COL["azul"], "start"), 160, 110


def ef_enojo(seed=306):
    return "".join(linea([(10 + i * 26, 60), (20 + i * 26, 10)], seed + i, 6, COL["coral"]) for i in range(3)), 90, 70


def ef_idea(seed=307):
    return circulo(50, 46, 38, seed, COL["amarillo"]) + rect(34, 84, 32, 22, seed + 1, COL["gris"], 3) + "".join(linea([(50 + math.sin(a) * 50, 46 - math.cos(a) * 50), (50 + math.sin(a) * 66, 46 - math.cos(a) * 66)], seed + 2, 4) for a in (-1.2, -0.6, 0, 0.6, 1.2)), 100, 110


def ef_nota(seed=308):
    return f'<path d="M20,80 L20,10 L70,0 L70,66" fill="none" stroke="{INK}" stroke-width="6"/><ellipse cx="12" cy="82" rx="14" ry="10" fill="{INK}"/><ellipse cx="62" cy="70" rx="14" ry="10" fill="{INK}"/>', 90, 96


def ef_brillo(seed=309):
    return '<path d="M50,0 L60,40 L100,50 L60,60 L50,100 L40,60 L0,50 L40,40 Z" fill="#f3d27a" stroke="#2b2a28" stroke-width="3.5"/>', 100, 100


def ef_humo(seed=312):
    """Tres volutas de humo gris (algo se quemó)."""
    s = ""
    for i, (x, c) in enumerate(((22, "#a9a49b"), (58, "#8f8a82"), (94, "#a9a49b"))):
        s += f'<path d="M{x},120 C{x-18},100 {x+18},84 {x},64 C{x-18},44 {x+18},28 {x},8" fill="none" stroke="{c}" stroke-width="11" stroke-linecap="round"/>'
    return s, 116, 128


def _globo_chat(seed, fill=COL["crema"]):
    """Globo de chat (mensaje de celular) de 170×120, con la colita abajo a la izquierda."""
    return forma([(10, 6), (160, 6), (166, 14), (166, 82), (158, 90), (54, 90), (22, 116), (30, 90), (12, 90), (4, 82), (4, 14)], seed, fill, 4.5)


def ef_escribiendo(seed=310):
    """Globo de chat con los tres puntitos de «escribiendo…»."""
    return _globo_chat(seed, "#ffffff") + "".join(f'<circle cx="{x}" cy="48" r="11" fill="{COL["azul"]}"/>' for x in (52, 85, 118)), 170, 120


def ef_mensaje_ok(seed=311):
    """Globo de chat con el mensaje seco «ok.»."""
    return _globo_chat(seed, "#ffffff") + texto(85, 72, "ok.", 78, INK, font="Caveat", weight=700), 170, 120


EFECTOS = {k[3:]: v for k, v in globals().items() if k.startswith("ef_")}


# ---------------------------------------------------------------- escenarios: (fondo svg, muebles colocados, asientos)
def escenario(nombre, noche=False):
    """Devuelve (svg del fondo 1280x2276 en coordenadas del mundo, lista de muebles [(nombre, x, y_base, args)],
    puntos donde sentarse {nombre: (x, y)} y la altura de la superficie de mesa/mesada si hay)."""
    pared = COL["pared_noche"] if noche else COL["pared"]
    s = f'<rect x="-400" y="0" width="2080" height="2276" fill="{PAPEL}"/><rect x="-400" y="330" width="2080" height="{PISO-330}" fill="{pared}"/>'
    s += f'<rect x="-400" y="{PISO}" width="2080" height="{2276-PISO}" fill="{COL["madera"]}"/>' + linea([(-400, PISO), (1680, PISO)], 5, 5)
    muebles, asientos, superficie = [], {}, None
    if nombre == "living":
        muebles = [("ventana", 820, 1010, {"noche": noche}), ("cuadro", 250, 800, {}), ("lampara", 1060, PISO, {}),
                   ("sillon", 250 + 280, PISO, {}), ("planta", 150, PISO, {})]
        asientos = {"sillon_izq": (420, PISO - 290 + 170), "sillon_der": (640, PISO - 290 + 170)}
    elif nombre == "cocina":
        s += "".join(f'<rect x="{560+i*100}" y="{720+j*100}" width="92" height="92" rx="6" fill="#dfe8e6" stroke="#b9c7c4" stroke-width="3"/>' for i in range(6) for j in range(3))
        muebles = [("mesada", 890, PISO, {}), ("heladera", 220, PISO, {}), ("reloj", 380, 860, {})]
        superficie = PISO - 440 + 30
    elif nombre == "comedor":
        muebles = [("ventana", 950, 960, {"noche": noche}), ("mesa", 640, PISO, {}), ("silla", 300, PISO, {"mira": 1}), ("silla", 980, PISO, {"mira": -1})]
        s += linea([(640, 330), (640, 640)], 6, 4) + circulo(640, 680, 46, 7, COL["amarillo"], 4)
        asientos = {"silla_izq": (300, PISO - 330 + 180), "silla_der": (980, PISO - 330 + 180)}
        superficie = PISO - 330
    elif nombre == "dormitorio":
        muebles = [("ventana", 640, 960, {"noche": True}), ("cama", 640, PISO, {}), ("mesita", 160, PISO, {}), ("lampara", 160, PISO - 180, {})]
        asientos = {"cama": (520, PISO - 340 + 180), "cama_acostado": (700, PISO - 340 + 165)}
    elif nombre == "calle":
        s = f'<rect x="-400" y="0" width="2080" height="2276" fill="{PAPEL}"/><rect x="-400" y="330" width="2080" height="{PISO-330}" fill="{COL["noche"] if noche else "#cfe3ec"}"/>'
        for i, (x, h, c) in enumerate(((-60, 760, "#d9c4a8"), (250, 600, "#c9b9d6"), (560, 820, "#e3c9a0"), (900, 660, "#b8cdb3"), (1180, 740, "#d6b6a8"))):
            s += rect(x, PISO - h, 290, h, 20 + i, c) + "".join(rect(x + 40 + k * 110, PISO - h + 60 + r * 130, 70, 80, 40 + i * 9 + k + r, COL["amarillo"] if noche else COL["celeste"], 3) for k in range(2) for r in range(int(h / 130) - 1))
        s += f'<rect x="-400" y="{PISO}" width="2080" height="{2276-PISO}" fill="#9a9a96"/>' + linea([(-400, PISO), (1680, PISO)], 5, 5)
        muebles = [("arbol", 1040, PISO, {})]
    elif nombre == "vacio":
        pass
    return s, muebles, asientos, superficie


def colocar_mueble(nombre, x, y_base, args):
    """svg del mueble ubicado en el mundo, ancla abajo al centro."""
    s, w, h = OBJETOS[nombre](**args)
    return f'<g transform="translate({x - w/2:.1f},{y_base - h:.1f})">{s}</g>', (x - w / 2, y_base - h, w, h)
