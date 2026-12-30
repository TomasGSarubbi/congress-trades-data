"""Miniatura vertical (2160x3840 JPG) de un Short.
  python3 kit/miniatura.py <carpeta_trabajo> <salida.jpg>   -> "MINIATURA OK" y <carpeta>/miniatura_prueba.jpg
Lee el bloque "miniatura" de <carpeta>/spec.json (README, sección 6).
"""
import base64, http.server, io, json, os, re, sys, threading
KIT = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, KIT + "/lienzo")
from filmar import H
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright
if len(sys.argv) != 3: raise SystemExit(__doc__)
W, out = sys.argv[1:]; m = json.load(open(W + "/spec.json", encoding="utf-8")).get("miniatura") or {}
L = [m.get("antes") or {}, m.get("despues") or {}]
if not m.get("grande") or not all(x.get("signos") for x in L): raise SystemExit("MINIATURA: REVISAR: faltan 'grande', 'antes' o 'despues' (con sus 'signos')")
if sorted(x.get("es", "") for x in L) != ["desastre", "joya"]: raise SystemExit("MINIATURA: REVISAR: un lado va con \"es\":\"joya\" y el otro con \"es\":\"desastre\"")
sv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), type("H3", (H,), {"trabajo": os.path.abspath(W)})); threading.Thread(target=sv.serve_forever, daemon=True).start()
with sync_playwright() as pw:
    a = ["--no-sandbox", "--disable-dev-shm-usage"]
    try: b = pw.chromium.launch(channel="chrome", headless=True, args=a)
    except Exception: b = pw.chromium.launch(headless=True, args=a)
    p = b.new_page(); err = []; p.on("pageerror", lambda e: err.append(str(e.stack or e)))
    p.goto(f"http://127.0.0.1:{sv.server_port}/lienzo/miniatura.html")
    try: p.wait_for_function("window.LISTO===true", timeout=20000)
    except Exception: raise SystemExit("MINIATURA: REVISAR: no dibuja\n" + "\n".join(err))
    cajas, fondos = p.evaluate("CAJAS"), p.evaluate("FONDOS")
    open(out, "wb").write(base64.b64decode(p.evaluate("document.querySelector('canvas')?0:0;(async()=>{const B=await import('/lienzo/base.js');return B.lienzo.toDataURL('image/jpeg',.92)})()").split(",")[1])); b.close()
R = []
if m.get("fondo", "rosa") not in fondos: R.append("fondo desconocido; hay: " + ", ".join(fondos))
for x in cajas:
    if x["x0"] < 40 or x["x1"] > 1040 or x["y0"] < 370 or x["y1"] > 1575: R.append(f"«{x['s']}» sale de la zona segura")
    if x["px"] < 50: R.append(f"«{x['s']}» queda chico: acortarlo")
n = len(re.findall(r"\w+", " ".join([m.get("arriba", ""), m["grande"]])))
if n > 6: R.append(f"{n} palabras en el título: hasta 6")
if any(len(x["signos"]) > 2 for x in L): R.append("hasta 2 personajes por lado")
if any(len(re.findall(r"\w+", x.get("texto", ""))) > 3 for x in L): R.append("el cartel de cada lado, hasta 3 palabras")
if len(re.findall(r"\w+", m.get("pregunta", ""))) > 4: R.append("'pregunta' de hasta 4 palabras")
im = Image.open(out).convert("RGB"); hoja = Image.new("RGB", (1180, 1000), "#ddd"); z = im.resize((540, 960)); d = ImageDraw.Draw(z)
d.rectangle((1, 142, 538, 817), outline="#ffd400", width=3); hoja.paste(z, (20, 20)); r = im.crop((0, 570, 2160, 3270)); hoja.paste(r.resize((320, 400)), (590, 20)); hoja.paste(im.resize((150, 267)), (940, 20)); hoja.paste(r.resize((120, 150)), (940, 320))
ImageDraw.Draw(hoja).text((590, 440), "arriba: recorte 4:5 de Inicio (amarillo) y como se ve en chico", fill="#111"); hoja.save(W + "/miniatura_prueba.jpg", quality=90)
print(f"{out}: {im.width}x{im.height} JPG | {os.path.getsize(out)/1e6:.1f} MB")
for x in R: print("REVISAR:", x)
if R: raise SystemExit("MINIATURA: REVISAR")
print("MINIATURA OK | mirar miniatura_prueba.jpg")
