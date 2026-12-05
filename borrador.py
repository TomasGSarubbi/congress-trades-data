"""Tiempos de mentira para revisar lo visual mientras se genera la voz (o antes de generarla).

Uso:  python3 -I borrador.py trabajo/spec.json trabajo/wf     ->  trabajo/wf/spec.timed.json
      python3 -I largo.py build engine.html trabajo/wf  &&  python3 -I hojas.py trabajo/wf

Reparte cada frase a ~16,5 letras por segundo y calcula subtitulos y pies igual que largo_audio.py.
Sirve solo para mirar cuadros: el video se filma siempre con los tiempos de la voz real.
"""
import sys, os, re, json
src, work = sys.argv[1:3]; os.makedirs(work, exist_ok=True)
code = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "largo_audio.py"), encoding="utf-8").read()
a = code.index("TOK = re.compile"); b = code.index("# ------------------------------------------------------------------ oido")
ns = {"re": re}; exec(code[a:b], ns)                         # mismas funciones de fichas y subtitulos que usa la voz
fichas, peso, html, trozos, dicho = ns["fichas"], ns["peso"], ns["html"], ns["trozos"], ns["dicho"]
spec = json.load(open(src, encoding="utf-8"))
lead, gap, tail = spec.get("lead", 0.5), spec.get("gap", 0.65), spec.get("tail", 2.0)
T = lead
for i, sc in enumerate(spec["scenes"]):
    F = [fichas(x) for x in sc["narr"]]; a0 = T; sent, caps = [], []; t = a0
    for fs in F:
        d = len(dicho(fs)) / 16.5; t0, t1 = t, t + d; sent.append({"t0": round(t0, 3), "t1": round(t1, 3)}); t = t1 + 0.35
        G = trozos(fs); W = [sum(peso(f) for f in g) for g in G]; acc = 0
        for g, w in zip(G, W):
            c0 = t0 + (t1 - t0) * acc / sum(W); acc += w; c1 = t0 + (t1 - t0) * acc / sum(W)
            caps.append({"t0": round(c0, 3), "t1": round(c1, 3), "html": html(g)})
    a1 = t - 0.35; cue = {}
    for name, c in (sc.get("cues") or {}).items():
        fs = F[c["s"]]; t0, t1 = sent[c["s"]]["t0"], sent[c["s"]]["t1"]
        W = [peso(f) for f in fs]; lim = lambda x: re.sub(r"^[^\w¿¡]+|[^\w]+$", "", x.lower())
        idx = next((k for k, f in enumerate(fs) if lim(f["d"]) == lim(c["at"])), None)
        if idx is None: idx = next((k for k, f in enumerate(fs) if c["at"].lower() in f["d"].lower()), None)
        if idx is None: raise SystemExit(f"escena {i+1}: el pie '{name}' busca «{c['at']}» y no esta en la frase {c['s']+1}")
        cue[name] = round((t1 if c.get("end") else t0 + (t1 - t0) * sum(W[:idx]) / sum(W)) + c.get("off", 0), 3)
    sc.update({"a0": round(a0, 3), "a1": round(a1, 3), "sent": sent, "caps": caps, "cue": cue}); T = a1 + gap + sc.get("hold", 0)
total = T - gap - spec["scenes"][-1].get("hold", 0) + tail; fps = spec["fps"]; nfr = int(round(total * fps)); total = nfr / fps
sc = spec["scenes"]
for i, s_ in enumerate(sc): s_["T0"] = 0.0 if i == 0 else round(max(sc[i - 1]["a1"] + 0.2, s_["a0"] - 0.33), 3)
for i, s_ in enumerate(sc): s_["T1"] = total if i == len(sc) - 1 else sc[i + 1]["T0"]
spec["frames"] = [int(round(s_["T0"] * fps)) for s_ in sc]; spec["frames_total"] = nfr; spec["total"] = total; spec["voz"] = {"motor": "ninguno (borrador)"}
json.dump(spec, open(work + "/spec.timed.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
pal = sum(len(" ".join(dicho(fichas(x)) for x in s_["narr"]).split()) for s_ in sc)
print(f"borrador: {len(sc)} escenas | {pal} palabras | ~{total:.0f} s con tiempos de mentira -> {work}/spec.timed.json")
