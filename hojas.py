"""Cuadros de control de TODAS las escenas, en hojas de 6 (se leen mejor que una sola hoja gigante).

Uso (desde la carpeta del kit):
  python3 -I hojas.py trabajo/w            -> un cuadro cerca del final de cada escena (todo lo que aparece ya esta en pantalla)
  python3 -I hojas.py trabajo/w 0.5        -> un cuadro a la mitad de cada escena (para ver subtitulos y estados intermedios)
Deja trabajo/w/stills/hoja1.jpg, hoja2.jpg, ... (y los cuadros sueltos tNNN.NN.jpg a tamaño completo).
"""
import sys, os, json, subprocess, glob
work = sys.argv[1]; frac = float(sys.argv[2]) if len(sys.argv) > 2 else None
kit = os.path.dirname(os.path.abspath(__file__))
sp = json.load(open(work + "/spec.timed.json", encoding="utf-8"))
ts = []
for s in sp["scenes"]:
    t = s["T1"] - 0.75 if frac is None else s["T0"] + (s["T1"] - s["T0"]) * frac
    ts.append(round(min(t, sp["total"] - 0.3), 2))
subprocess.run([sys.executable, "-I", kit + "/largo.py", "stills", work] + [str(t) for t in ts], check=True)
fs = sorted(glob.glob(work + "/stills/t*.jpg"))
for f in glob.glob(work + "/stills/hoja*.jpg"): os.remove(f)
for k in range(0, len(fs), 6):
    lst = work + "/stills/_l.txt"
    open(lst, "w").write("".join(f"file '{os.path.abspath(f)}'\nduration 1\n" for f in fs[k:k + 6]))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-vf", "scale=960:-1,tile=2x3:padding=6:color=white", "-frames:v", "1", "-q:v", "2", f"{work}/stills/hoja{k//6+1}.jpg"], check=True)
os.remove(work + "/stills/_l.txt")
print("hojas:", len(range(0, len(fs), 6)), "en", work + "/stills/")
