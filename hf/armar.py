"""Arma el proyecto HyperFrames de un Short a partir del spec con tiempos.

Uso:  python3 kit/hf/armar.py <carpeta_trabajo>

Lee <carpeta_trabajo>/spec.timed.json (sale de make_audio.py), <carpeta_trabajo>/voz.wav y las escenas
escritas a mano en <carpeta_trabajo>/escenas.html y <carpeta_trabajo>/escenas.js. Escribe el proyecto en
<carpeta_trabajo>/hf/ (index.html + assets) y la tabla de tiempos en <carpeta_trabajo>/tiempos.txt.

Lo fijo del canal lo pone este script y no se escribe a mano: marca y serie arriba a la izquierda, subtítulos,
llamados a la acción (like / seguir), cierre con marca, lema y aviso, voz, fuentes y GSAP local.
Las escenas a mano solo llevan el gráfico de cada escena (ver README, sección 1).
"""
import html, json, os, re, shutil, sys

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HF = os.path.dirname(os.path.abspath(__file__))
W = sys.argv[1]
spec = json.load(open(os.path.join(W, "spec.timed.json"), encoding="utf-8"))
brand = spec.get("brand", "CIFRA CLAVE").upper()
ACCENT = "#FF6A3D" if "PREGUNTA" in brand else "#FFC83D"
scenes = spec["scenes"]
total = float(spec.get("total") or scenes[-1]["end"])
DUR = round(total + 0.5, 2)  # medio segundo de cierre quieto después de la última palabra


def cap_html(text):
    t = html.escape(text, quote=False)
    return re.sub(r"\*(.+?)\*", r"<b>\1</b>", t)


# ---------- tiempos de cada escena y subtítulo ----------
rows, caps = [], []
for si, sc in enumerate(scenes):
    rows.append(f"escena {si} ({sc.get('type', '?')}): {sc['start']:.2f} a {sc['end']:.2f} s")
    for li, line in enumerate(sc["lines"]):
        for c in line["caps"]:
            txt = c["text"] if isinstance(c, dict) else str(c)
            caps.append({"si": si, "start": c["start"], "end": c["end"], "text": txt})
            rows.append(f"    subtítulo {len(caps) - 1} (escena {si}, cue {sum(1 for k in caps if k['si'] == si) - 1}): "
                        f"{c['start']:.2f} a {c['end']:.2f}  {txt}")
open(os.path.join(W, "tiempos.txt"), "w", encoding="utf-8").write("\n".join(rows) + "\n")


def cue_time(si, cue):
    own = [c for c in caps if c["si"] == si]
    return own[min(int(cue), len(own) - 1)]["start"]


# ---------- subtítulos: cada uno queda hasta que empieza el siguiente (máx. 0,6 s después de dicho) ----------
cap_divs = []
for i, c in enumerate(caps):
    nxt = caps[i + 1]["start"] if i + 1 < len(caps) else c["end"] + 0.6
    d = round(min(nxt, c["end"] + 0.6) - c["start"], 3)
    cap_divs.append(f'<div id="cap{i}" class="clip cap" data-start="{c["start"]:.3f}" data-duration="{d}" '
                    f'data-track-index="9"><span>{cap_html(c["text"])}</span></div>')

# ---------- llamados a la acción ----------
cta_divs, cta_js = [], []
for si, sc in enumerate(scenes):
    kind = sc.get("cta")
    if not kind:
        continue
    t0 = cue_time(si, sc.get("ctaCue", 0))
    d = min(float(sc.get("ctaDur", 2.4)), sc["end"] - t0)
    if kind == "like":
        y = int(sc.get("ctaY", 1035))
        txt = html.escape(sc.get("ctaText", "LIKE"))
        cta_divs.append(f'<div id="cta-like" class="clip abs" data-start="{t0:.3f}" data-duration="{d:.2f}" data-track-index="8" '
                        f'style="inset:0; z-index:30;"><div id="cta-like-in" class="abs cta-like" style="top:{y - 60}px;">'
                        f'<svg class="heart" viewBox="0 0 24 24" width="64" height="64"><path d="M12 21s-7.5-4.6-10-9.3C.4 8.4 2.3 4.5 6 4.5c2.2 0 3.6 1.3 4.5 2.6.4.6 1.6.6 2 0 .9-1.3 2.3-2.6 4.5-2.6 3.7 0 5.6 3.9 4 7.2C19.5 16.4 12 21 12 21z" fill="#FF4D6D"/></svg><span class="cta-t">{txt}</span><svg class="arrow-r" viewBox="0 0 40 40" width="70" height="70"><path d="M4 20h26M20 8l12 12-12 12" stroke="#F5F2EA" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>')
        cta_js.append(f'tl.fromTo("#cta-like-in", {{x:180, opacity:0}}, {{x:0, opacity:1, duration:0.35, ease:"back.out(1.6)"}}, {t0:.3f});')
        cta_js.append(f'tl.fromTo("#cta-like-in .arrow-r", {{x:0}}, {{x:18, duration:0.3, ease:"sine.inOut", yoyo:true, repeat:3}}, {t0 + 0.4:.3f});')
    elif kind == "seguir":
        txt = html.escape(sc.get("ctaText", "SÍGUENOS"))
        cta_divs.append(f'<div id="cta-seg" class="clip abs" data-start="{t0:.3f}" data-duration="{d:.2f}" data-track-index="8" '
                        f'style="inset:0; z-index:30;"><div id="cta-seg-in" class="abs cta-seg"><span class="cta-t">{txt}</span>'
                        f'<svg class="arrow-d" viewBox="0 0 40 40" width="64" height="64"><path d="M20 4v26M8 20l12 12 12-12" stroke="#0A0F1E" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div>')
        cta_js.append(f'tl.fromTo("#cta-seg-in", {{y:60, opacity:0}}, {{y:0, opacity:1, duration:0.35, ease:"back.out(1.6)"}}, {t0:.3f});')
        cta_js.append(f'tl.fromTo("#cta-seg-in .arrow-d", {{y:0}}, {{y:14, duration:0.3, ease:"sine.inOut", yoyo:true, repeat:3}}, {t0 + 0.4:.3f});')

# ---------- cierre ----------
out = [s for s in scenes if s.get("type") == "outro"]
outro_html, outro_js, brand_end = "", "", DUR
if out:
    o = out[-1]
    t0 = o["start"]
    brand_end = t0
    l1, l2 = (o.get("brandLines") or brand.split(" ", 1) + [""])[:2]
    outro_html = (f'<div id="outro" class="clip abs" data-start="{t0:.3f}" data-duration="{DUR - t0:.3f}" data-track-index="7" style="inset:0">'
                  f'<div class="abs outro"><div id="o-l1" class="l1">{html.escape(l1)}</div><div id="o-l2" class="l2">{html.escape(l2)}</div>'
                  f'<div id="o-tag" class="tag">{html.escape(o.get("tagline", ""))}</div>'
                  f'<div id="o-disc" class="disc">{html.escape(o.get("footnote", ""))}</div></div></div>')
    outro_js = (f'tl.fromTo("#o-l1", {{y:60, opacity:0}}, {{y:0, opacity:1, duration:0.35, ease:"power3.out"}}, {t0:.3f});\n'
                f'tl.fromTo("#o-l2", {{y:60, opacity:0}}, {{y:0, opacity:1, duration:0.35, ease:"power3.out"}}, {t0 + 0.1:.3f});\n'
                f'tl.fromTo(["#o-tag", "#o-disc"], {{opacity:0}}, {{opacity:1, duration:0.3, stagger:0.1}}, {t0 + 0.3:.3f});')

# ---------- escenas escritas a mano ----------
body = open(os.path.join(W, "escenas.html"), encoding="utf-8").read()
js = open(os.path.join(W, "escenas.js"), encoding="utf-8").read()
css_extra = ""
m = re.search(r"<style>(.*?)</style>", body, re.S)
if m:
    css_extra, body = m.group(1), body.replace(m.group(0), "")

b1, _, b2 = brand.partition(" ")
series = html.escape(str(spec.get("series", "")))
page = open(os.path.join(HF, "plantilla.html"), encoding="utf-8").read()
for k, v in {"__ACCENT__": ACCENT, "__DUR__": str(DUR), "__VOZDUR__": f"{total:.3f}", "__BRANDDUR__": f"{brand_end:.3f}",
             "__B1__": html.escape(b1), "__B2__": html.escape(b2), "__SERIE__": series, "__CSS__": css_extra,
             "__BODY__": body, "__CAPS__": "\n  ".join(cap_divs), "__CTAS__": "\n  ".join(cta_divs),
             "__OUTRO__": outro_html, "__JS__": js + "\n// llamados a la acción\n" + "\n".join(cta_js) + "\n// cierre\n" + outro_js}.items():
    page = page.replace(k, v)

P = os.path.join(W, "hf")
os.makedirs(os.path.join(P, "assets", "fonts"), exist_ok=True)
open(os.path.join(P, "index.html"), "w", encoding="utf-8").write(page)
shutil.copy(os.path.join(HF, "gsap.min.js"), os.path.join(P, "assets", "gsap.min.js"))
for f in ("Anton-Regular.ttf", "Inter-Bold.otf", "Inter-Black.otf"):
    shutil.copy(os.path.join(KIT, "fonts", f), os.path.join(P, "assets", "fonts", f))
shutil.copy(os.path.join(W, "voz.wav"), os.path.join(P, "assets", "voz.wav"))
for f in ("hyperframes.json", "package.json", "meta.json"):
    shutil.copy(os.path.join(HF, "proyecto", f), os.path.join(P, f))
n_cta = len(cta_divs)
print(f"ARMADO: {P}/index.html | {len(scenes)} escenas, {len(caps)} subtítulos, {n_cta} llamados, {DUR:.2f} s | tiempos en {W}/tiempos.txt")
