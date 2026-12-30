"""Dibuja la foto de perfil (1600x1600) y el banner (2560x1440) del canal:  python3 kit/lienzo/marca.py <carpeta>"""
import base64, json, os, sys, tempfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from filmar import Pagina
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
with tempfile.TemporaryDirectory() as W:
    json.dump({"scenes": [{"start": 0, "end": 1, "lines": []}], "total": 1}, open(W + "/spec.timed.json", "w"))
    open(W + "/escenas.js", "w").write("export * from '/lienzo/marca.js';")
    P = Pagina(W)
    for n, w, h in (("perfil", 1600, 1600), ("banner", 2560, 1440)):
        open(f"{out}/{n}.png", "wb").write(base64.b64decode(P.p.evaluate("([n,w,h])=>lamina(n,w,h)", [n, w, h]).split(",")[1])); print(n, w, h)
    e = P.err; P.cerrar()
print("ERROR" if e else "OK", *e)
