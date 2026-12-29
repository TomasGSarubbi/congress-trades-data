"""Filma un Short ilustrado: revisa los textos, saca la hoja de cuadros y hace el .mp4 final con música y efectos.

  python3 kit/lienzo/filmar.py hoja  <trabajo>              -> <trabajo>/hoja.jpg + control de textos ("CONTROL OK")
  python3 kit/lienzo/filmar.py cuadro <trabajo> 3.2 12.5    -> <trabajo>/cuadros/tNN.NN.jpg a tamaño completo
  python3 kit/lienzo/filmar.py video <trabajo> <salida.mp4> -> video final (con escenas 3D, unos 10 minutos), termina en "OK"
  python3 kit/lienzo/filmar.py miniatura <trabajo> <salida.jpg> -> la miniatura de escenas.js (export const miniatura), 2160x3840

Lee <trabajo>/spec.timed.json y voz.wav (de make_audio.py) y <trabajo>/escenas.js (escrito a mano, README 1b).
"""
import base64, http.server, io, json, os, re, shutil, subprocess, sys, threading
from multiprocessing import Pool
AQUI = os.path.dirname(os.path.abspath(__file__)); KIT = os.path.dirname(AQUI)
FPS = 30


class H(http.server.SimpleHTTPRequestHandler):
    trabajo = "."
    def translate_path(self, p):
        p = p.split("?")[0].lstrip("/")
        cab, _, resto = p.partition("/")
        raiz = {"lienzo": AQUI, "fonts": os.path.join(KIT, "fonts"), "w": self.trabajo}.get(cab)
        f = os.path.realpath(os.path.join(raiz, resto)) if raiz else "/nada"
        return f if raiz and f.startswith(os.path.realpath(raiz) + os.sep) else "/nada"
    def guess_type(self, p):
        return "text/javascript" if p.endswith(".js") else super().guess_type(p)
    def log_message(self, *a): pass


class Pagina:
    """Abre la página de dibujo en un Chrome sin ventana."""
    def __init__(self, W):
        from playwright.sync_api import sync_playwright
        h = type("H2", (H,), {"trabajo": os.path.abspath(W)})
        self.s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), h); threading.Thread(target=self.s.serve_forever, daemon=True).start()
        self.pw = sync_playwright().start(); a = ["--no-sandbox", "--disable-dev-shm-usage", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"]   # dibujo 3D sin placa de video
        try: self.b = self.pw.chromium.launch(channel="chrome", headless=True, args=a)
        except Exception: self.b = self.pw.chromium.launch(headless=True, args=a)
        self.p = self.b.new_page(viewport={"width": 1080, "height": 1920}); self.err = []
        self.p.on("pageerror", lambda e: self.err.append(str(e.stack or e))); self.p.on("console", lambda m: m.type == "error" and self.err.append(m.text))
        self.p.goto(f"http://127.0.0.1:{self.s.server_port}/lienzo/pagina.html")
        try: self.p.wait_for_function("window.LISTO===true", timeout=60000)
        except Exception: raise SystemExit("ERROR: escenas.js no carga:\n" + "\n".join(self.err or ["(sin detalle)"]))
        self.info = self.p.evaluate("INFO")
    def jpg(self, t, k=.95, ancho=0): return base64.b64decode(self.p.evaluate("([t,k,a])=>jpg(t,k,a)", [t, k, ancho]).split(",")[1])
    def cerrar(self): self.b.close(); self.pw.stop(); self.s.shutdown()


def guion(W):
    """Gancho y cierre: lo que se puede comprobar solo (README, sección «Gancho y cierre»)."""
    E = json.load(open(os.path.join(W, "spec.timed.json")))["scenes"]; g, f = E[0], E[-1]; av = []
    dicho = " ".join(x["tts"] for x in f["lines"]).lower(); ini = " ".join(x["tts"] for x in g["lines"])
    if not f.get("pregunta"): av.append("el cierre no tiene «pregunta» (la que se contesta en los comentarios)")
    if not re.search(r"coment|cuénta|dime|escríbe|etiqueta|déja", dicho): av.append("la voz no invita a comentar en el cierre")
    if g["end"] - g["start"] > 7.5: av.append(f"el gancho dura {g['end'] - g['start']:.1f} s: acortarlo a 7 o menos")
    if len(ini.split()) > 24: av.append("el gancho tiene más de 24 palabras")
    for a in av: print("  AVISO GUION:", a)
    print("GUION: gancho «" + ini + "»"); return not av


def control(P):
    """Busca textos cortados, pisados o muy chicos. Solo avisa si el problema dura más de medio segundo."""
    I, vistos, paso = P.info, {}, .25
    cortes = [e[0] for e in I["escenas"]]
    for n in range(int(I["total"] / paso)):
        t = n * paso + .1; tx = [x for x in P.p.evaluate("t=>leer(t)", t) if x["a"] > .5]; av = set()
        for x in tx:
            s = x["s"]
            if x["x0"] < 18 or x["x1"] > 1062 or x["y0"] < 100: av.add(f"«{s}» toca o pasa el borde")
            if x["y1"] > 1590: av.add(f"«{s}» queda bajo la franja de las apps (más abajo de 1590)")
            if x["px"] < 27: av.add(f"«{s}» es muy chico ({x['px']:.0f} px; mínimo 28)")
        for i, a in enumerate(tx):
            for b in tx[i + 1:]:
                w = min(a["x1"], b["x1"]) - max(a["x0"], b["x0"]); h = min(a["y1"], b["y1"]) - max(a["y0"], b["y0"])
                ch = min((a["x1"] - a["x0"]) * (a["y1"] - a["y0"]), (b["x1"] - b["x0"]) * (b["y1"] - b["y0"]))
                if w > 8 and h > 8 and w * h > .04 * ch: av.add(f"«{a['s']}» y «{b['s']}» se pisan")
        for k in av: vistos.setdefault(re.sub(r"[\d.,]+", "#", k), []).append((t, k))
    malos = [(v[0][0], v[-1][0], v[-1][1]) for v in vistos.values() if len(v) >= 3]
    for a, b, k in sorted(malos): print(f"  AVISO {a:5.1f} a {b:5.1f} s: {k}")
    for i in I["faltan"]: print(f"  AVISO: la escena {i} no tiene dibujo")
    if not any(x["tipo"] == "like" for x in I["cta"]) and not any(x["tipo"] == "seguir" for x in I["cta"]): print("  nota: el video no lleva llamados (like / seguir)")
    for e in dict.fromkeys(P.err): print("  ERROR:", e)
    ok = not malos and not I["faltan"] and not P.err
    print("CONTROL OK" if ok else "CONTROL: REVISAR"); return ok


def hoja(W):
    from PIL import Image, ImageDraw
    P = Pagina(W); ts = []
    for i, (a, b) in enumerate(P.info["escenas"]):
        n = 3 if b - a < 5 else 4
        ts += [a + .12 if i else 0] + [a + (b - a) * (k + 1) / (n + .15) for k in range(n)]
    ts += [x["t"] + 1.1 for x in P.info["cta"]]; ts = sorted(ts); an, al, col = 216, 384, 9
    im = Image.new("RGB", (an * col, (al + 20) * -(-len(ts) // col)), "#111"); d = ImageDraw.Draw(im)
    for k, t in enumerate(ts):
        x, y = k % col * an, k // col * (al + 20); im.paste(Image.open(io.BytesIO(P.jpg(t, .9, an))), (x, y + 20)); d.text((x + 6, y + 4), f"{t:.2f} s", fill="#fff")
    im.save(os.path.join(W, "hoja.jpg"), quality=90); print(f"HOJA: {W}/hoja.jpg | {len(ts)} cuadros | video de {P.info['total']:.2f} s"); ok = control(P); P.cerrar(); return guion(W) and ok


def tramo(a):
    W, ini, fin, sal = a; P = Pagina(W)
    ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", str(FPS), "-i", "-",
        "-vf", "scale=in_range=full:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-color_range", "tv", "-colorspace", "bt470bg", "-threads", "1", sal], stdin=subprocess.PIPE)
    for n in range(ini, fin): ff.stdin.write(P.jpg(n / FPS))
    ff.stdin.close(); r = ff.wait(); e = list(P.err); P.cerrar(); return r, e


def sonido(W, info):
    json.dump(info["eventos"], open(os.path.join(W, "efectos.json"), "w")); m = os.path.join(W, "mezcla.wav")
    # música a 2.2: con la ganancia de fábrica (0.28) casi no se oye debajo de esta voz
    subprocess.run([sys.executable, os.path.join(AQUI, "motor", "mix_master.py"), "--duration", str(info["total"]), "--bgm", info["musica"], "--bgm-gain", "2.2",
        "--events-json", os.path.join(W, "efectos.json"), "--voice", os.path.join(W, "voz.wav"), "--voice-offset", "0", "--out", m], check=True, stdout=subprocess.DEVNULL)
    return m


def video(W, out):
    P = Pagina(W); I = P.info
    if not control(P): print("Seguir solo si los avisos ya se miraron y no son un problema.")
    P.cerrar(); N = round(I["total"] * FPS); k = min(4, os.cpu_count() or 2); D = os.path.join(W, "tramos"); shutil.rmtree(D, ignore_errors=True); os.makedirs(D)
    L = [(W, N * i // k, N * (i + 1) // k, os.path.join(D, f"{i}.mp4")) for i in range(k)]
    with Pool(k) as pool:
        r = pool.map_async(tramo, L); mez = sonido(W, I); r = r.get()
    if any(x[0] or x[1] for x in r): raise SystemExit("ERROR al filmar: " + "; ".join(str(x) for x in r if x[0] or x[1]))
    open(os.path.join(D, "l.txt"), "w").write("".join(f"file '{os.path.abspath(x[3])}'\n" for x in L))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", os.path.join(D, "l.txt"), "-i", mez, "-map", "0:v", "-map", "1:a", "-c:v", "copy",
        "-af", f"aresample=192000,alimiter=limit=0.74:level=false:attack=3:release=60,aresample=48000,afade=t=out:st={I['total'] - .45:.2f}:d=0.45", "-c:a", "aac", "-b:a", "192k", "-t", str(I["total"]), "-movflags", "+faststart", out], check=True)
    e = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", out, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
    lufs, pico = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", e)[-1]), float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", e)[-1])
    print(f"SONIDO: {lufs} LUFS, pico {pico} dB, música {I['musica']}, {len(I['eventos'])} efectos" + ("" if -16 < lufs < -13 and pico < -.5 else " | REVISAR"))
    raise SystemExit(subprocess.run([sys.executable, os.path.join(KIT, "hf", "final.py"), W, out]).returncode)


def miniatura(W, out):
    """Saca la miniatura y revisa la zona segura (60-1020 de ancho, 380-1540 de alto), los tamaños y que nada se pise."""
    from PIL import Image, ImageDraw
    P = Pagina(W); r = P.p.evaluate("mini()"); e = list(P.err); P.cerrar()
    if not r: raise SystemExit("ERROR: escenas.js no tiene «export const miniatura»")
    im = Image.open(io.BytesIO(base64.b64decode(r[0].split(",")[1]))).convert("RGB"); im.save(out, quality=93, subsampling=0); av = []; tx = r[1]
    for i, x in enumerate(tx):
        if x["x0"] < 55 or x["x1"] > 1025 or x["y0"] < 375 or x["y1"] > 1545: av.append(f"«{x['s']}» se sale de la zona segura")
        if x["px"] < 80: av.append(f"«{x['s']}» es chico ({x['px']:.0f} px; mínimo 80)")
        for b in tx[i + 1:]:
            if min(x["x1"], b["x1"]) - max(x["x0"], b["x0"]) > 8 and min(x["y1"], b["y1"]) - max(x["y0"], b["y0"]) > 14: av.append(f"«{x['s']}» y «{b['s']}» se pisan")
    n = sum(len(re.findall(r"\w+", x["s"])) for x in tx)
    if n > 7: av.append(f"tiene {n} palabras: dejar 7 o menos")
    pr = Image.new("RGB", (1150, 860), "#222"); g = im.resize((465, 827)); pr.paste(g, (15, 15)); pr.paste(g.crop((0, 123, 465, 704)), (500, 15)); pr.paste(im.resize((150, 267)), (985, 15)); pr.paste(im.resize((90, 160)), (985, 300)); pr.save(os.path.join(W, "miniatura_prueba.jpg"), quality=90)
    for a in av + e: print("  AVISO:", a)
    print("MINIATURA OK" if not av and not e else "MINIATURA: REVISAR"); return not av and not e


if __name__ == "__main__":
    if len(sys.argv) < 3: raise SystemExit(__doc__)
    modo, W = sys.argv[1:3]
    if modo == "hoja": raise SystemExit(0 if hoja(W) else 1)
    if modo == "cuadro":
        P = Pagina(W); os.makedirs(os.path.join(W, "cuadros"), exist_ok=True)
        for t in sys.argv[3:]: open(os.path.join(W, "cuadros", f"t{float(t):05.2f}.jpg"), "wb").write(P.jpg(float(t)))
        print(f"{len(sys.argv) - 3} cuadros en {W}/cuadros", *P.err); P.cerrar()
    elif modo == "video": video(W, sys.argv[3])
    elif modo == "miniatura": raise SystemExit(0 if miniatura(W, sys.argv[3]) else 1)
    else: raise SystemExit(__doc__)
