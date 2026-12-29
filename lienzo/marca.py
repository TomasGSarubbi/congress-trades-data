"""Dibuja marca/perfil.png, marca/banner.png y lienzo/grupo.jpg (cómo se ven los personajes).  python3 kit/lienzo/marca.py [control.png]"""
import base64, http.server, os, sys, threading
AQUI = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, AQUI)
from filmar import H
from playwright.sync_api import sync_playwright
s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), H); threading.Thread(target=s.serve_forever, daemon=True).start(); u = f"http://127.0.0.1:{s.server_port}/lienzo/"
GRUPO = """async()=>{const S=await import('/lienzo/signos.js');const k=document.createElement('canvas');k.width=1800;k.height=1480;const c=k.getContext('2d');c.fillStyle='#EAF7EE';c.fillRect(0,0,1800,1480);
[['vos','aburrido',['abajo','cara']],['manco','risa',['arriba','arriba']],['rata','picaro',['cintura','ofrecer']],['llego','feliz',['abajo','saludo']],['vos','llora',['cabeza','abajo'],1],['manco','furioso',['cintura','senalar']],['rata','nervioso',['cabeza','abajo']],['llego','nervioso',['celular','cara']]].forEach(([n,f,b,a],i)=>S.signo(c,235+(i%4)*443,690+Math.floor(i/4)*730,.92,n,{l:.8,cara:f,brazos:b,auris:a?'#36C5EA':undefined}));return k.toDataURL('image/jpeg',.9)}"""
with sync_playwright() as pw:
    a = ["--no-sandbox", "--disable-dev-shm-usage"]
    try: b = pw.chromium.launch(channel="chrome", headless=True, args=a)
    except Exception: b = pw.chromium.launch(headless=True, args=a)
    p = b.new_page(); p.on("pageerror", lambda e: print("ERROR", e)); p.goto(u + "marca.html"); p.wait_for_function("document.title==='ok'", timeout=20000)
    g = lambda f, d: open(f, "wb").write(base64.b64decode(d.split(",")[1])); M = os.path.join(os.path.dirname(AQUI), "marca")
    for n in ("perfil", "banner"): g(f"{M}/{n}.png", p.evaluate(f"document.getElementById('{n}').toDataURL('image/png')"))
    if len(sys.argv) > 1: g(sys.argv[1], p.evaluate("document.getElementById('control').toDataURL('image/png')"))
    g(AQUI + "/grupo.jpg", p.evaluate(GRUPO)); b.close()
print("MARCA OK")
