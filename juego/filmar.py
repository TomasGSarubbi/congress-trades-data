"""Filma un Short con estética de videojuego.

  python3 kit/juego/filmar.py hoja  <trabajo>                 -> <trabajo>/hoja.jpg + control de textos y guion ("CONTROL OK")
  python3 kit/juego/filmar.py cuadro <trabajo> 3.2 12.5       -> <trabajo>/cuadros/tNN.NN.jpg a tamaño completo
  python3 kit/juego/filmar.py video <trabajo> <salida.mp4>    -> video final con música y efectos (2 a 4 minutos), termina en "OK"
  python3 kit/juego/filmar.py miniatura <trabajo> <salida.jpg> -> 2160x3840 y <trabajo>/miniatura_prueba.jpg ("MINIATURA OK")
  python3 kit/juego/filmar.py mirar <video.mp4> <hoja.jpg>    -> un cuadro cada 2 segundos del archivo final

Lee <trabajo>/spec.timed.json y voz.wav (de make_audio.py) y <trabajo>/escenas.js (escrito a mano, README sección 5).
"""
import http.server, io, json, os, re, shutil, subprocess, sys, threading
from multiprocessing import Pool
AQUI = os.path.dirname(os.path.abspath(__file__)); KIT = os.path.dirname(AQUI); FPS = 30; sys.path.insert(0, AQUI)


class Serv(http.server.SimpleHTTPRequestHandler):
    trabajo = "."
    def translate_path(self, p):
        cab, _, resto = p.split("?")[0].lstrip("/").partition("/")
        raiz = {"juego": AQUI, "fonts": os.path.join(KIT, "fonts"), "w": self.trabajo}.get(cab)
        f = os.path.realpath(os.path.join(raiz, resto)) if raiz else "/nada"
        return f if raiz and f.startswith(os.path.realpath(raiz) + os.sep) else "/nada"
    def guess_type(self, p): return "text/javascript" if p.endswith(".js") else super().guess_type(p)
    def end_headers(self): self.send_header("Cache-Control", "no-store"); super().end_headers()
    def log_message(self, *a): pass


class Pagina:
    def __init__(self, W, consulta="", ancho=1080, alto=1920, escala=1):
        from playwright.sync_api import sync_playwright
        self.s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), type("S2", (Serv,), {"trabajo": os.path.abspath(W)})); threading.Thread(target=self.s.serve_forever, daemon=True).start()
        self.pw = sync_playwright().start(); a = ["--no-sandbox", "--disable-dev-shm-usage", "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]
        try: self.b = self.pw.chromium.launch(channel="chrome", headless=True, args=a)
        except Exception: self.b = self.pw.chromium.launch(headless=True, args=a)
        self.p = self.b.new_page(viewport={"width": ancho, "height": alto}, device_scale_factor=escala); self.err = []
        self.p.on("pageerror", lambda e: self.err.append(str(e.stack or e))); self.p.on("console", lambda m: m.type == "error" and "404" not in m.text and self.err.append(m.text))
        self.p.goto(f"http://127.0.0.1:{self.s.server_port}/juego/pagina.html{consulta}")
        try: self.p.wait_for_function("window.LISTO===true", timeout=60000)
        except Exception: e = "\n".join(self.err or ["(sin detalle)"]); self.cerrar(); raise SystemExit("ERROR: escenas.js no carga:\n" + e)
        self.info = self.p.evaluate("window.INFO||null")
    def foto(self): return self.p.screenshot(type="jpeg", quality=92, timeout=60000)
    def jpg(self, t): self.p.evaluate("t=>{render(t)}", t); return self.foto()
    def cerrar(self):
        try: self.b.close(); self.pw.stop()
        finally: self.s.shutdown()


def tiempos(W):
    """spec.timed.json + voz.wav -> tiempos.json: escenas, frases con el volumen de cada cuadro (mueve la boca) y subtítulos."""
    import numpy as np, soundfile as sf
    d = json.load(open(W + "/spec.timed.json", encoding="utf-8")); v, sr = sf.read(W + "/voz.wav"); v = v if v.ndim == 1 else v.mean(1); E = []
    for s in d["scenes"]:
        F, C = [], []
        for l in s["lines"]:
            a = v[int(l["start"] * sr):int(l["end"] * sr)]; n = sr // FPS; e = np.array([np.sqrt((a[k:k + n] ** 2).mean()) for k in range(0, max(1, len(a)), n)]); e = (e / max(1e-6, np.percentile(e, 97))).clip(0, 1) ** .8; e[e < .12] = 0
            F.append(dict(a=l["start"], b=l["end"], voz=l.get("voz", "AR1"), quien=l.get("quien"), vol=[round(float(x), 2) for x in e]))
            for c in l["caps"]:
                on, P = False, []
                for z in c["text"].split():
                    st = z.startswith("*"); k = on or st; on = on or st
                    if re.search(r"\*[.,!?»]*$", z) and len(z) > 1: on = False
                    P.append(dict(w=z.replace("*", "").upper(), key=k))
                C.append(dict(a=c["start"], b=c["end"], pal=P))
        E.append(dict(a=s["start"], b=s["end"], frases=F, caps=C))
    T = d["frames_total"] / FPS; json.dump(dict(total=T, escenas=E), open(W + "/tiempos.json", "w"), ensure_ascii=False); return T


# ---------------------------------------------------------------- control
FUERTES = r"\b(put[ao]s?|pelotud\w*|forr[ao]s?|mierda|concha|cag(?:ón|ona|ar|ado|aste|ó|ué)|orto|sorete|garca|hij[oa] de)\b"
PROHIBIDAS = r"\b(puto|putos|marica\w*|maricón|trolo|travesti|mogólic\w*|mogolic\w*|retrasad\w*|autista|negro de|villero|paragua|judío|gord[oa]|enan[oa])\b"
def guion(W):
    """Lo del guion que se puede comprobar solo (README, sección 4)."""
    d = json.load(open(W + "/spec.timed.json", encoding="utf-8")); E = d["scenes"]; av = []; L = [(l["start"], l["tts"]) for s in E for l in s["lines"]]
    ini, fin, todo = " ".join(x["tts"] for x in E[0]["lines"]), " ".join(x["tts"] for x in E[-1]["lines"]).lower(), " ".join(x[1] for x in L)
    if E[0]["end"] > 7.5: av.append(f"el gancho dura {E[0]['end']:.1f} s: hasta 7")
    if len(ini.split()) > 24: av.append("el gancho tiene más de 24 palabras")
    if not re.search(r"etiquet|mandáselo|mandaselo|mandale|comentá|contá|decime|arrob", fin): av.append("la voz no pide etiquetar, mandar ni comentar en el cierre")
    for t, x in L:
        if t < 7 and re.search(FUERTES, x, re.I): av.append(f"insulto fuerte a los {t:.1f} s («{x}»): recién después del segundo 7")
    for x in [m.group(0) for m in re.finditer(PROHIBIDAS, todo, re.I)]: av.append(f"«{x}» no va nunca")
    n = len(todo.split())
    if not 70 <= n <= 110: av.append(f"{n} palabras: tienen que ser de 75 a 105")
    for a in av: print("  AVISO GUION:", a)
    print(f"GUION: {n} palabras | gancho «{ini}»"); return not av


def pisados(tx, borde=1600):
    av = set()
    for x in tx:
        s = x["s"]
        if x["x0"] < 24 or x["x1"] > 1056: av.add(f"«{s}» toca o pasa el borde")
        if x["y0"] < 120: av.add(f"«{s}» queda muy arriba (lo tapa la app)")
        if x["y1"] > borde: av.add(f"«{s}» queda bajo la franja de la app (más abajo de {borde})")
        if x["px"] < 27: av.add(f"«{s}» es muy chico")
    for i, a in enumerate(tx):
        for b in tx[i + 1:]:
            w = min(a["x1"], b["x1"]) - max(a["x0"], b["x0"]); h = min(a["y1"], b["y1"]) - max(a["y0"], b["y0"]); ch = min((a["x1"] - a["x0"]) * (a["y1"] - a["y0"]), (b["x1"] - b["x0"]) * (b["y1"] - b["y0"]))
            if w > 8 and h > 8 and w * h > .05 * ch: av.add(f"«{a['s']}» y «{b['s']}» se pisan")
    return av


def control(P):
    """Textos cortados, pisados o chicos que duran más de medio segundo; efectos y escenas que faltan."""
    from sonido import EFECTOS, BASES
    I, vistos = P.info, {}; paso = .25
    for n in range(int(I["total"] / paso)):
        t = n * paso + .1
        for k in pisados([x for x in P.p.evaluate("t=>leer(t)", t) if x["a"] > .5 and x["s"] != "?"]): vistos.setdefault(re.sub(r"[\d.,]+", "#", k), []).append((t, k))
    M = [f"{v[0][0]:.1f} a {v[-1][0]:.1f} s: {v[-1][1]}" for v in vistos.values() if len(v) >= 3]
    M += [f"la escena {i} del spec no tiene dibujo" for i in I["faltan"]] + ([f"escenas.js tiene {I['sobran']} escenas de más"] if I["sobran"] > 0 else [])
    M += [f"no existe el efecto «{n}»; hay: {', '.join(EFECTOS)}, silencio" for n in sorted({e[0] for e in I["eventos"]} - set(EFECTOS) - {"silencio"})]
    if I["musica"].get("base", "barrio") not in BASES: M.append("no existe esa base de música; hay: " + ", ".join(BASES))
    if len(I["eventos"]) < 2 * len(I["escenas"]): M.append(f"pocos efectos ({len(I['eventos'])}): al menos uno por escena además del barrido")
    if not I["mini"]: print("  nota: escenas.js todavía no exporta «miniatura»")
    for m in sorted(M): print("  AVISO", m)
    for e in dict.fromkeys(P.err): print("  ERROR:", e)
    ok = not M and not P.err; print("CONTROL OK" if ok else "CONTROL: REVISAR"); return ok


def tira(a):
    W, ts = a; P = Pagina(W); r = [P.jpg(t) for t in ts]; e = list(P.err); P.cerrar(); return r, e


def hoja(W):
    from PIL import Image, ImageDraw
    tiempos(W); P = Pagina(W); ts = []
    for i, (a, b) in enumerate(P.info["escenas"]): n = 3 if b - a < 4.5 else 4; ts += [a + min(.1, (b - a) / 9)] + [a + (b - a) * k / (n - 1) - .12 for k in range(1, n)]
    k = min(3, os.cpu_count() or 2)
    with Pool(k) as pool: r = pool.map_async(tira, [(W, ts[i::k]) for i in range(k)]); ok = control(P); r = r.get()
    P.cerrar(); F = {}; [F.update(zip(ts[i::k], x[0])) for i, x in enumerate(r)]; an, al, col = 240, 427, 9
    im = Image.new("RGB", (an * col, (al + 20) * -(-len(ts) // col)), "#111"); d = ImageDraw.Draw(im)
    for n, t in enumerate(ts): x, y = n % col * an, n // col * (al + 20); im.paste(Image.open(io.BytesIO(F[t])).resize((an, al)), (x, y + 20)); d.text((x + 6, y + 4), f"{t:.2f} s", fill="#fff")
    im.save(W + "/hoja.jpg", quality=90); print(f"HOJA: {W}/hoja.jpg | {len(ts)} cuadros | video de {P.info['total']:.2f} s"); return guion(W) and ok


# ---------------------------------------------------------------- video
def tramo(a):
    W, ini, fin, sal = a
    for vez in range(3):                                                       # Chrome se cae a veces con mucho 3D: se repite el tramo
        try:
            P = Pagina(W); ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-", "-vf", "scale=in_range=full:out_range=tv,format=yuv420p",
                "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-color_range", "tv", "-threads", "1", sal], stdin=subprocess.PIPE)
            for n in range(ini, fin): ff.stdin.write(P.jpg(n / FPS))
            ff.stdin.close(); r = ff.wait(); e = list(P.err); P.cerrar()
            if e: return e
            if r == 0: return []
        except (Exception, SystemExit) as x: err = str(x)
    return [err]


def video(W, out):
    from sonido import mezclar
    tiempos(W); P = Pagina(W); I = P.info
    if not (control(P) and guion(W)): print("Seguir solo si los avisos ya se miraron y no son un problema.")
    P.cerrar(); json.dump(I, open(W + "/info.json", "w")); N = round(I["total"] * FPS); D = W + "/tramos"; shutil.rmtree(D, ignore_errors=True); os.makedirs(D); paso = 90
    L = [(W, i, min(N, i + paso), f"{D}/{i:05d}.mp4") for i in range(0, N, paso)]
    with Pool(min(4, os.cpu_count() or 2)) as pool: r = pool.map_async(tramo, L, chunksize=1); mez = mezclar(W, I); r = r.get()
    if any(r): raise SystemExit("ERROR al filmar: " + "; ".join(dict.fromkeys(str(y) for x in r for y in x)))
    open(D + "/l.txt", "w").write("".join(f"file '{os.path.abspath(x[3])}'\n" for x in L))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", D + "/l.txt", "-i", mez, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-2.5:LRA=11,aresample=48000",
        "-c:a", "aac", "-b:a", "192k", "-t", str(I["total"]), "-movflags", "+faststart", out], check=True)
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", out, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    lufs, pico = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)[-1])
    print(f"SONIDO: {lufs} LUFS, pico {pico} dB, música {I['musica']}, {len(I['eventos'])} efectos" + ("" if -16 < lufs < -12.5 and pico < -.5 else " | REVISAR"))
    raise SystemExit(subprocess.run([sys.executable, AQUI + "/final.py", W, out]).returncode)


def miniatura(W, out):
    from PIL import Image, ImageDraw
    P = Pagina(W, "?mini", escala=2); tx = P.p.evaluate("miniatura()"); open(out, "wb").write(P.foto()); e = P.err; P.cerrar(); R = sorted(pisados(tx, 1575)) + list(e)
    for x in tx:
        if x["y0"] < 290 or x["y1"] > 1630: R.append(f"«{x['s']}» sale del recorte de Inicio (y de 290 a 1630)")
    n = len(re.findall(r"\w+", " ".join(x["s"] for x in tx if x["px"] > 90)))
    if n > 6: R.append(f"{n} palabras grandes: hasta 6")
    if not any(x["px"] >= 150 for x in tx): R.append("falta un texto bien grande (150 px o más)")
    im = Image.open(out).convert("RGB"); im.save(out, quality=92); hj = Image.new("RGB", (1180, 1000), "#ddd"); z = im.resize((540, 960)); d = ImageDraw.Draw(z); d.rectangle((1, 142, 538, 817), outline="#ffd400", width=3); r = im.crop((0, 570, 2160, 3270))
    hj.paste(z, (20, 20)); hj.paste(r.resize((320, 400)), (590, 20)); hj.paste(im.resize((150, 267)), (940, 20)); hj.paste(r.resize((120, 150)), (940, 320)); hj.save(W + "/miniatura_prueba.jpg", quality=90)
    print(f"{out}: {im.width}x{im.height} JPG | {os.path.getsize(out) / 1e6:.1f} MB")
    for x in R: print("  AVISO", x)
    print("MINIATURA: REVISAR" if R else "MINIATURA OK | mirar miniatura_prueba.jpg"); return not R


def mirar(src, dst):
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src], capture_output=True, text=True).stdout); n = max(1, int(dur // 2)); c = min(n, 9)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", src, "-vf", f"fps=1/2:start_time=1,scale=240:-1,tile={c}x{-(-n // c)}:padding=6:color=white", "-frames:v", "1", dst], check=True); print("hoja:", dst, "|", n, "cuadros")


if __name__ == "__main__":
    if len(sys.argv) < 3: raise SystemExit(__doc__)
    modo, W = sys.argv[1:3]
    if modo == "hoja": raise SystemExit(0 if hoja(W) else 1)
    if modo == "cuadro":
        tiempos(W); P = Pagina(W); os.makedirs(W + "/cuadros", exist_ok=True)
        for t in sys.argv[3:]: open(f"{W}/cuadros/t{float(t):05.2f}.jpg", "wb").write(P.jpg(float(t)))
        print(f"{len(sys.argv) - 3} cuadros en {W}/cuadros", *P.err); P.cerrar()
    elif modo == "video": video(W, sys.argv[3])
    elif modo == "miniatura": raise SystemExit(0 if miniatura(W, sys.argv[3]) else 1)
    elif modo == "mirar": mirar(W, sys.argv[3])
    else: raise SystemExit(__doc__)
