"""Pasa SVG a PNG (o JPG) con sharp, en una sola llamada a Node para muchos archivos.
Busca sharp en la skill de stickman instalada o en node_modules del kit."""
import json, os, subprocess, tempfile

KIT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CANDIDATOS = [os.path.join(KIT, ".claude/skills/directing-stickman-videos/node_modules/sharp"),
              os.path.join(KIT, "node_modules/sharp")]


def sharp_path():
    for c in CANDIDATOS:
        if os.path.isdir(c): return c
    raise SystemExit("Falta sharp: correr setup.sh (instala la skill de stickman con su motor)")


def svg(w, h, body, fondo=None):
    bg = f'<rect width="{w}" height="{h}" fill="{fondo}"/>' if fondo else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:.0f}" height="{h:.0f}" viewBox="0 0 {w:.0f} {h:.0f}">{bg}{body}</svg>'


def rasterizar(trabajos, densidad=72):
    """trabajos: lista de (svg_texto, ruta_salida). La extensión decide PNG o JPG."""
    if not trabajos: return
    d = tempfile.mkdtemp()
    lista = []
    for i, (s, out) in enumerate(trabajos):
        p = os.path.join(d, f"{i}.svg"); open(p, "w", encoding="utf-8").write(s); lista.append([p, os.path.abspath(out)])
    js = os.path.join(d, "lista.json"); json.dump(lista, open(js, "w"))
    code = f"""const sharp=require({json.dumps(sharp_path())});const L=require({json.dumps(js)});
(async()=>{{for(const [i,o] of L){{let s=sharp(i,{{density:{densidad}}});s=o.endsWith('.jpg')?s.flatten({{background:'#ffffff'}}).jpeg({{quality:92}}):s.png();await s.toFile(o);}}}})().catch(e=>{{console.error(e);process.exit(1)}});"""
    subprocess.run(["node", "-e", code], check=True)
