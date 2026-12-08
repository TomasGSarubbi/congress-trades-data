"""Arma un episodio de «Dos Palitos» con la biblioteca y lo deja listo para el motor de stickman (estilo B2).

Uso:  python3 armar.py <carpeta_trabajo>
Lee <carpeta_trabajo>/episodio.json (las tomas), <carpeta_trabajo>/spec.timed.json y voz.wav (salen de make_audio.py).
Escribe <carpeta_trabajo>/proyecto/project.json + art/*.png, listo para:
    node .claude/skills/directing-stickman-videos/scripts/autopilot.mjs validate|preview <carpeta_trabajo>/proyecto/project.json

Tiempos en episodio.json: un número = segundos desde el inicio de la toma; "c3" = cuando empieza el subtítulo 3
(numerados desde 0 en todo el video); "c3+0.4" o "c3-0.2" = corrido; "c3e" = cuando termina.
"""
import json, math, os, re, shutil, subprocess, sys

KIT = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(KIT, "biblioteca"))
from dibujo import *  # noqa
from raster import svg, rasterizar

SKILL = os.path.join(KIT, ".claude/skills/directing-stickman-videos")
LIB = os.path.join(SKILL, "assets/b-audio-library/audio")
W_D, H_D = 1280, 2275.56
SAFE = (77, 182, 1126, 1670)  # x0, y0, x1, y1 en unidades de diseño (vertical 9:16, estilo B2)
LEAD, TAIL = 0.2, 1.3
SONIDOS = {
    "pop": "ez-boings/bing_01_0.mp3", "bing": "ez-boings/bing_02.mp3", "boing": "ez-boings/bung_01.mp3",
    "swish": "artisticdude-swishes/swish-3.wav", "plato": "kenney-impact/impactPlate_light_001.ogg",
    "golpe": "kenney-impact/impactPlate_medium_002.ogg", "cocina": "owlish-home-202/Kitchen/Kitchen_01.wav",
    "aplausos": None,
}
MUSICAS = {  # id del catálogo de audio de la skill -> archivo (licencia CC-BY: hay que dar crédito)
    "carefree": "music/bgm-carefree.mp3", "monkeys": "music/bgm-monkeys-spinning-monkeys.mp3",
    "fluffing": "music/bgm-fluffing-a-duck.mp3", "morning": "music/bgm-morning.mp3",
    "investigations": "music/bgm-investigations.mp3", "marty": "music/bgm-marty-gots-a-plan.mp3",
    "elevator": "music/bgm-local-forecast-elevator.mp3", "heartbreaking": "music/bgm-heartbreaking.mp3",
    "scheming": "music/bgm-scheming-weasel-faster.mp3",
}

W = sys.argv[1]
ep = json.load(open(os.path.join(W, "episodio.json"), encoding="utf-8"))
spec = json.load(open(os.path.join(W, "spec.timed.json"), encoding="utf-8"))
caps = [{"start": round(c["start"] + LEAD, 3), "end": round(c["end"] + LEAD, 3), "text": c["text"]}
        for sc in spec["scenes"] for l in sc["lines"] for c in l["caps"]]
voz_dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                os.path.join(W, "voz.wav")], capture_output=True, text=True).stdout)
TOTAL = round(voz_dur + LEAD + TAIL, 6)
P = os.path.join(W, "proyecto"); ART = os.path.join(P, "art")
shutil.rmtree(ART, ignore_errors=True); os.makedirs(ART)
shutil.copy(os.path.join(W, "voz.wav"), os.path.join(P, "narration.wav"))
ERR, RASTER = [], []


def T(expr, t0=0.0):
    """Tiempo absoluto del video."""
    if isinstance(expr, (int, float)): return t0 + float(expr)
    m = re.fullmatch(r"c(\d+)(e?)([+-][\d.]+)?", str(expr).strip())
    if not m: raise SystemExit(f"Tiempo no entendido: {expr!r}")
    i = int(m.group(1))
    if i >= len(caps): raise SystemExit(f"{expr}: hay {len(caps)} subtítulos (0 a {len(caps)-1})")
    base = caps[i]["end" if m.group(2) else "start"]
    return base + (float(m.group(3)) if m.group(3) else 0.0)


class Cam:
    def __init__(self, zoom=1.0, foco=640.0):
        self.z, self.f = float(zoom), float(foco)
    def x(self, wx): return 640 + (wx - self.f) * self.z
    def y(self, wy): return PISO - (PISO - wy) * self.z
    def g(self): return f"translate({640 - self.f * self.z:.2f},{PISO - PISO * self.z:.2f}) scale({self.z})"


def png(nombre, w, h, body):
    ruta = os.path.join(ART, nombre + ".png")
    RASTER.append((svg(max(w, 2), max(h, 2), body), ruta))
    return "art/" + nombre + ".png"


def capa(lid, path, x, y, w, h, keys=None, frm=None, to=None, reason=None, role="actor"):
    d = {"type": "image", "id": lid, "path": path, "x": round(x, 2), "y": round(y, 2), "w": round(w, 2), "h": round(h, 2)}
    if keys: d["keys"] = keys
    if frm is not None: d["from"] = round(frm, 3)
    if to is not None: d["to"] = round(to, 3)
    if reason: d["motion"] = {"role": role, "reason": reason}
    return d


def caja(lyr):
    xs = [lyr["x"]] + [k.get("x", lyr["x"]) for k in lyr.get("keys", [])]
    ys = [lyr["y"]] + [k.get("y", lyr["y"]) for k in lyr.get("keys", [])]
    return (min(xs), min(ys), max(xs) + lyr["w"], max(ys) + lyr["h"])


shots, sfx = [], []
t_ini = 0.0
for ti, tm in enumerate(ep["tomas"]):
    n = ti + 1
    t_fin = TOTAL if ti == len(ep["tomas"]) - 1 else T(tm["hasta"])
    dur = t_fin - t_ini
    rel = lambda e: T(e, t_ini) - t_ini
    cam = Cam(tm.get("zoom", 1.1), tm.get("foco", 640))
    fondo, muebles, asientos, sup = escenario(tm.get("escenario", "living"), tm.get("noche", False))
    muebles = [m for m in muebles if m[0] not in tm.get("sin", [])] + [tuple(m) for m in tm.get("muebles", [])]
    body = f'<g transform="{cam.g()}">{fondo}' + "".join(colocar_mueble(m, x, y, a)[0] for m, x, y, a in muebles) + "</g>"
    body += f'<rect x="0" y="0" width="{W_D}" height="330" fill="{PAPEL}"/>' + linea([(0, 330), (W_D, 330)], 3, 2.5, "#cfc6b4")  # franja del título siempre clara
    layers = [capa(f"fondo-t{n}", png(f"t{n}_fondo", W_D, H_D, body), 0, 0, W_D, H_D)]
    regiones, z = [], cam.z

    # ---------- personajes
    for pj in tm.get("personajes", []):
        quien = pj["quien"]; mira = pj.get("mira", 1)
        est = sorted([(rel(e[0]), e[1], e[2] if len(e) > 2 else None) for e in pj["estados"]], key=lambda e: e[0])
        mueve = [(rel(m[0]), float(m[1])) for m in pj.get("mueve", [])]
        mano = pj.get("mano"); mano_iv = (rel(mano.get("desde", 0)), rel(mano.get("hasta", dur))) if mano else None
        x_base = float(pj.get("x", 640))
        asiento = asientos.get(pj["en"]) if pj.get("en") else None
        if pj.get("en") and not asiento: ERR.append(f"toma {n}: '{pj['en']}' no es un asiento de {tm.get('escenario')} ({', '.join(asientos)})")
        # cortes: cambios de estado, intermedios, pasos de caminata y la mano
        cortes = {0.0, dur}
        for i, (t, po, hu) in enumerate(est):
            if t > 0: cortes |= {t, t + 0.07, t + 0.14}
        for (a, xa), (b, xb) in zip(mueve, mueve[1:]):
            k = a
            while k < b: cortes.add(round(k, 3)); k += 0.22
            cortes.add(b)
        if mano_iv: cortes |= {mano_iv[0], mano_iv[1]}
        cortes = sorted(c for c in cortes if 0 <= c <= dur)

        def estado_en(t):
            cur = est[0]; prev = None
            for e in est:
                if e[0] <= t + 1e-6: prev, cur = cur, e
            humor = cur[2] or (prev[2] if prev and prev[2] else "neutro")
            if prev is None or prev is cur: return cur[1], humor
            d = t - cur[0]
            if 0 <= d < 0.14 and t > 1e-6: return mezclar(prev[1], cur[1], 0.33 if d < 0.07 else 0.66), humor
            return cur[1], humor

        def x_en(t):
            if not mueve: return x_base
            if t <= mueve[0][0]: return mueve[0][1]
            for (a, xa), (b, xb) in zip(mueve, mueve[1:]):
                if a <= t <= b: return xa + (xb - xa) * (t - a) / max(b - a, 1e-6)
            return mueve[-1][1]

        def caminando(t):
            return any(a <= t < b and abs(xb - xa) > 1 for (a, xa), (b, xb) in zip(mueve, mueve[1:]))

        # humores definidos explícitamente (los estados sin humor heredan)
        ult = "neutro"; est2 = []
        for t, po, hu in est:
            ult = hu or ult; est2.append((t, po, ult))
        est = est2
        caja_pj = None; ids = []
        for si, (a, b) in enumerate(zip(cortes, cortes[1:])):
            if b - a < 0.02: continue
            post, humor = estado_en(a)
            if caminando(a) and not (isinstance(post, str) and POSTURAS[post].get("sentado")):
                k = int((a - [m for m in mueve if m[0] <= a + 1e-6][-1][0]) / 0.22 + 1e-6)
                post = "correr1" if pj.get("corre") and k % 2 == 0 else "correr2" if pj.get("corre") else ("caminar1" if k % 2 == 0 else "caminar2")
                xa, xb = x_en(a), x_en(b)
                mira_seg = 1 if xb >= xa else -1
            else:
                xa = xb = x_en(a); mira_seg = mira
            s, J = persona(quien, post, humor, mira_seg, seed=ti * 10)
            if mano_iv and mano_iv[0] - 1e-6 <= a < mano_iv[1] - 1e-6:
                os_, ow, oh = OBJETOS[mano["objeto"]](**mano.get("args", {}))
                hx, hy = J["mano_b"]
                s += f'<g transform="translate({hx - ow/2:.1f},{hy - oh*0.55:.1f})">{os_}</g>'
                J = dict(J); J["obj0"] = (hx - ow / 2, hy - oh * 0.55); J["obj1"] = (hx + ow / 2, hy + oh * 0.45)
            x0, y0, x1, y1 = caja_persona(J)
            if asiento: hip_y = asiento[1]; xa = xb = asiento[0] if not pj.get("x") else xa
            else: hip_y = PISO - altura_cadera(post)
            nombre = f"t{n}_{quien}_{si}"
            path = png(nombre, (x1 - x0) * z, (y1 - y0) * z, f'<g transform="scale({z}) translate({-x0:.1f},{-y0:.1f})">{s}</g>')
            X = cam.x(xa) + x0 * z; Y = cam.y(hip_y) + y0 * z; X2 = cam.x(xb) + x0 * z
            ultimo = b >= dur - 1e-6
            keys = [{"t": round(a, 3), "alpha": 1 if a == 0 else 0, "x": round(X, 2)}, {"t": round(a + 0.03, 3), "alpha": 1, "x": round(X + (X2 - X) * 0.03 / (b - a), 2)}]
            if abs(X2 - X) > 0.5: keys.append({"t": round(b, 3), "alpha": 1, "x": round(X2, 2)})
            lid = f"t{n}-{quien}-{si}"
            ly = capa(lid, path, X, Y, (x1 - x0) * z, (y1 - y0) * z, keys, a, None if ultimo else b,
                      f"{quien.capitalize()}: {post if isinstance(post, str) else 'cambiando de postura'}, cara {humor}", "actor")
            layers.append(ly); ids.append(lid)
            bx = caja(ly); caja_pj = bx if not caja_pj else (min(caja_pj[0], bx[0]), min(caja_pj[1], bx[1]), max(caja_pj[2], bx[2]), max(caja_pj[3], bx[3]))
            pj.setdefault("_cabeza", []).append((a, cam.x(x_en(a)) + J["cabeza"][0] * z, cam.y(hip_y) + (J["cabeza"][1] - R_CABEZA) * z))
        regiones.append({"id": f"{quien}-t{n}", "role": "actor", "layer_ids": ids, "_caja": caja_pj,
                         "intent": f"{quien.capitalize()} completo, con su postura, su cara y lo que tiene en la mano."})

    # ---------- objetos sueltos
    oids, ocaja = [], None
    for oi, ob in enumerate(tm.get("objetos", [])):
        s, w, h = OBJETOS[ob["que"]](**ob.get("args", {}))
        path = png(f"t{n}_obj{oi}", w * z, h * z, f'<g transform="scale({z})">{s}</g>')
        def pos(wx, wy, ang=0.0):  # ancla abajo al centro, gira sobre el centro del objeto
            cx, cy = cam.x(wx), cam.y(wy) - h * z / 2
            a = math.radians(ang); px, py = w * z / 2, h * z / 2
            return {"x": round(cx - (px * math.cos(a) - py * math.sin(a)), 2), "y": round(cy - (px * math.sin(a) + py * math.cos(a)), 2), "angle": round(a, 4)}
        keys = []
        if ob.get("aparece") is not None:
            ta = rel(ob["aparece"]); p0 = pos(ob["x"], ob["y"])
            keys += [dict(p0, t=round(max(ta - 0.01, 0), 3), alpha=0), dict(p0, t=round(ta + 0.2, 3), alpha=1)]
        for m in ob.get("mueve", []):
            keys.append(dict(pos(m[1], m[2], m[3] if len(m) > 3 else 0), t=round(rel(m[0]), 3), alpha=1))
        if ob.get("desaparece") is not None:
            td = rel(ob["desaparece"]); last = keys[-1] if keys else pos(ob["x"], ob["y"])
            keys += [dict(last, t=round(td, 3), alpha=1), dict(last, t=round(td + 0.2, 3), alpha=0)]
        p0 = pos(ob["x"], ob["y"])
        keys = sorted(keys, key=lambda k: k["t"])
        lid = f"t{n}-obj{oi}-{ob['que']}"
        ly = capa(lid, path, p0["x"], p0["y"], w * z, h * z, keys or None, None, None,
                  ob.get("porque", f"{ob['que']} entra en la escena") if keys else None, "prop")
        layers.append(ly); oids.append(lid); bx = caja(ly)
        ocaja = bx if not ocaja else (min(ocaja[0], bx[0]), min(ocaja[1], bx[1]), max(ocaja[2], bx[2]), max(ocaja[3], bx[3]))
    if oids: regiones.append({"id": f"objetos-t{n}", "role": "prop", "layer_ids": oids, "_caja": ocaja, "intent": "Objetos sueltos de la escena y todo su recorrido."})

    # ---------- efectos sobre los personajes
    eids, ecaja = [], None
    pjs = {p["quien"]: p for p in tm.get("personajes", [])}
    for ei, ef in enumerate(tm.get("efectos", [])):
        s, w, h = EFECTOS[ef["que"]]()
        sc = ef.get("tam", 1.0) * min(z, 1.4)
        path = png(f"t{n}_ef{ei}", w * sc, h * sc, f'<g transform="scale({sc})">{s}</g>')
        ta = rel(ef["t"]); td = ta + float(ef.get("dur", 1.4))
        if ef.get("sobre"):
            cab = [c for c in pjs[ef["sobre"]]["_cabeza"] if c[0] <= ta + 1e-6][-1]
            ex, ey = cab[1] + ef.get("dx", 0) - w * sc / 2, cab[2] - h * sc - 10 + ef.get("dy", 0)
        else:
            ex, ey = cam.x(ef["x"]) - w * sc / 2, cam.y(ef["y"]) - h * sc
        keys = [{"t": round(max(ta - 0.01, 0), 3), "alpha": 0, "y": round(ey + 30, 2)}, {"t": round(ta + 0.2, 3), "alpha": 1, "y": round(ey, 2)},
                {"t": round(min(td, dur), 3), "alpha": 1, "y": round(ey - 20, 2)}]
        if td + 0.2 < dur: keys.append({"t": round(td + 0.2, 3), "alpha": 0, "y": round(ey - 26, 2)})
        lid = f"t{n}-ef{ei}-{ef['que']}"
        ly = capa(lid, path, ex, ey, w * sc, h * sc, keys, None, None, ef.get("porque", f"Aparece {ef['que']}: la reacción del momento"), "information")
        layers.append(ly); eids.append(lid); bx = caja(ly)
        ecaja = bx if not ecaja else (min(ecaja[0], bx[0]), min(ecaja[1], bx[1]), max(ecaja[2], bx[2]), max(ecaja[3], bx[3]))
    if eids: regiones.append({"id": f"efectos-t{n}", "role": "information", "layer_ids": eids, "_caja": ecaja, "intent": "Íconos de reacción sobre los personajes."})

    # ---------- título escrito a mano
    if tm.get("titulo"):
        layers.append({"type": "text", "id": f"titulo-t{n}", "text": tm["titulo"], "x": 110, "y": 230, "size": 92, "color": INK})
        regiones.append({"id": f"titulo-t{n}", "role": "information", "layer_ids": [f"titulo-t{n}"], "_caja": (90, 190, 1000, 330), "intent": "Título escrito a mano de la escena."})
    for s_ in tm.get("sonidos", []):
        f = SONIDOS.get(s_[1])
        if f: sfx.append({"kind": "file", "path": os.path.join(LIB, f), "time": round(T(s_[0], t_ini), 3), "gain": float(s_[2]) if len(s_) > 2 else 0.35})

    # regiones dentro de la zona segura
    for r in regiones:
        x0, y0, x1, y1 = r.pop("_caja")
        x0, y0, x1, y1 = x0 - 6, y0 - 6, x1 + 6, y1 + 6
        if x0 < SAFE[0] - 0.5 or y0 < SAFE[1] - 0.5 or x1 > SAFE[2] + 0.5 or y1 > SAFE[3] + 0.5:
            ERR.append(f"toma {n}, {r['id']}: se sale de la zona segura ({x0:.0f},{y0:.0f})-({x1:.0f},{y1:.0f}); "
                       f"tiene que quedar dentro de x {SAFE[0]}-{SAFE[2]}, y {SAFE[1]}-{SAFE[3]}. Mover a la persona u objeto, o cambiar el zoom/foco.")
        x0, y0 = max(x0, SAFE[0]), max(y0, SAFE[1]); x1, y1 = min(x1, SAFE[2]), min(y1, SAFE[3])
        r["region"] = {"x": round(x0, 1), "y": round(y0, 1), "w": round(x1 - x0, 1), "h": round(y1 - y0, 1)}
    shots.append({"start": round(t_ini, 6), "end": round(t_fin, 6), "layers": layers,
                  "portrait": {"intent": tm.get("intencion", f"Toma {n}: {tm.get('escenario', 'escena')}, con los personajes y su acción completa."),
                               "background_ids": [f"fondo-t{n}"], "regions": regiones}})
    t_ini = t_fin

if ERR:
    print("REVISAR:\n- " + "\n- ".join(ERR)); raise SystemExit(1)
rasterizar(RASTER)
mus = MUSICAS.get(ep.get("musica", "carefree"))
proj = {"version": 1, "style": "B2", "width": 720, "height": 1280, "fps": 30,
        "voice": {"path": "narration.wav", "lead": LEAD, "tail": TAIL},
        "font": os.path.join(SKILL, "assets/fonts/Caveat.ttf"),
        "captions": caps, "shots": shots, "sfx": sorted(sfx, key=lambda s: s["time"]),
        "ambience": [{"path": os.path.join(LIB, "rubberduck-general-100-2/sfx100v2_loop_ambient_01.ogg"), "start": 0, "end": TOTAL - 0.001, "gain": 0.03, "fadeIn": 0.3, "fadeOut": 0.5}],
        "music": {"path": os.path.join(LIB, mus), "gain": float(ep.get("volumen_musica", 0.06))},
        "portrait": {"safe_area": {"left": 0.06, "right": 0.12, "top": 0.08, "bottom": 0.18}},
        "reference_review": {"author_id": "claude", "capability": {"mode": "limited", "environment": "kit Dos Palitos (biblioteca dibujada por código)",
                                                                  "limitations": ["Personajes y escenarios de la biblioteca del canal, dibujados por código, sin herramienta de imágenes",
                                                                                  "Voz Supertonic M1 en español, no la de los ejemplos de la skill"]}}}
json.dump(proj, open(os.path.join(P, "project.json"), "w"), ensure_ascii=False, indent=1)
print(f"ARMADO: {P}/project.json | {len(shots)} tomas, {len(caps)} subtítulos, {sum(len(s['layers']) for s in shots)} capas, {TOTAL:.2f} s")
