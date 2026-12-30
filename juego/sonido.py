"""Voz + música + efectos de consola -> mezcla.wav (48 kHz). Todo sintetizado acá, nada descargado. Lo llama filmar.py.
Música: export const musica = {base:'barrio', bpm:92, tono:0}  bases: barrio, cumbia, previa, suspenso, perreo. bpm y tono (semitonos, -5 a 5) para variar.
Efectos: [nombre, segundo, ...opciones]; ver EFECTOS al final."""
import json, sys, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
SR = 48000; R = np.random.default_rng(3)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
T = lambda d: np.arange(int(d * SR)) / SR
fil = lambda x, f, t: sosfilt(butter(2, f, t, fs=SR, output="sos"), x)
def poner(b, t, x, g=1.):
    i = int(t * SR)
    if i < 0: x = x[-i:]; i = 0
    x = x[:max(0, len(b) - i)]; b[i:i + len(x)] += x * g
# ---------- instrumentos
def kick(p=95): t = T(.32); return np.sin(2 * np.pi * (48 * t + p * (1 - np.exp(-t * 28)) / 28)) * np.exp(-t * 11)
def snare(): t = T(.22); return fil(R.standard_normal(len(t)), [900, 7000], "band") * np.exp(-t * 20) * .9 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 26) * .5
def rim(): t = T(.08); return (np.sin(2 * np.pi * 820 * t) + .6 * np.sin(2 * np.pi * 1240 * t)) * np.exp(-t * 60)
def hat(d=.05): t = T(d); return fil(R.standard_normal(len(t)), 7500, "high") * np.exp(-t * (3 / d))
def guiro(d=.12): t = T(d); return fil(R.standard_normal(len(t)), [3500, 9000], "band") * (.5 + .5 * np.sign(np.sin(2 * np.pi * 70 * t))) * np.sin(np.pi * t / d)
def bajo(m, d): t = T(d); f = hz(m); x = np.sin(2 * np.pi * f * t) + .35 * np.sin(4 * np.pi * f * t) + .18 * np.sign(np.sin(2 * np.pi * f * t)); return np.tanh(x * 1.2) * np.minimum(1, t * 90) * np.minimum(1, (d - t) * 30)
def lead(m, d, m0=None, duro=0):
    t = T(d); f = np.full(len(t), hz(m))
    if m0: f = hz(m) * (hz(m0) / hz(m)) ** np.exp(-t * 30)
    p = 2 * np.pi * np.cumsum(f * (1 + .006 * np.sin(2 * np.pi * 5.5 * t))) / SR; x = np.sin(p) + .3 * np.sin(2 * p)
    if duro: x = fil(np.sign(np.sin(p)) * .7 + .4 * np.sin(2 * p), 4200, "low")
    return x * np.minimum(1, t * 50) * np.minimum(1, (d - t) * 18)
def tecla(ms, d, caida=3.2): t = T(d); return sum((np.sin(2 * np.pi * hz(m) * t) + .4 * np.sin(4 * np.pi * hz(m) * t)) * np.exp(-t * caida) for m in ms) * np.minimum(1, t * 200) / len(ms)
# ---------- bases: bajo raíz + acorde por compás, golpes en negras
MENOR = [(33, [57, 60, 64]), (33, [57, 60, 64]), (29, [57, 60, 65]), (28, [56, 59, 64])]
ANDALUZ = [(33, [57, 60, 64]), (31, [55, 59, 62]), (29, [57, 60, 65]), (28, [56, 59, 64])]
CUMB = [(33, [57, 60, 64]), (26, [57, 62, 65]), (28, [56, 59, 64]), (33, [57, 60, 64])]
BASES = {
 "barrio": dict(bpm=92, ac=MENOR, k=[0, 1.5, 2.5], s=[1, 3], h=[i / 2 for i in range(8)], b=[(0, .9, 0), (1.5, .45, 0), (2, .4, 12), (2.5, .9, 0), (3.5, .4, 7)], t=[(0, 1.6), (2, 1.6)],
   mel=[[(0, 76, 1), (1, 79, .5), (1.5, 76, .5), (2, 74, 1), (3, 72, 1)], [(0, 69, 2.5)], [(0, 72, 1), (1, 74, .5), (1.5, 72, .5), (2, 69, 1.8)], [(0, 71, 1.5), (2, 68, 1.7)]], g=.085),
 "cumbia": dict(bpm=94, ac=CUMB, k=[0, 2], rim=[1.5, 3, 3.5], g_=[0, 1, 1.5, 2, 3, 3.5], b=[(0, .9, 0), (1, .5, 7), (1.5, .45, 12), (2, .9, 0), (3, .45, 7), (3.5, .45, 12)], t=[(.5, .35), (1.5, .35), (2.5, .35), (3.5, .35)],
   mel=[[(0, 76, .5), (.5, 76, .5), (1, 77, .5), (1.5, 76, .5), (2, 72, .5), (2.5, 74, .5), (3, 76, 1)], [(0, 77, .5), (.5, 77, .5), (1, 76, .5), (1.5, 74, .5), (2, 74, 1.5)], [(0, 74, .5), (.5, 74, .5), (1, 76, .5), (1.5, 74, .5), (2, 71, .5), (2.5, 72, .5), (3, 74, 1)], [(0, 72, 1), (1, 71, .5), (1.5, 69, 2)]], g=.075, duro=1),
 "previa": dict(bpm=122, ac=ANDALUZ, k=[0, 1, 2, 3], s=[1, 3], h=[.5, 1.5, 2.5, 3.5], b=[(.5, .4, 0), (1.5, .4, 0), (2.5, .4, 0), (3.5, .4, 12)], t=[(0, .4), (.75, .4), (1.5, .4), (2.5, .4), (3.25, .4)],
   mel=[[(0, 81, .25), (.75, 81, .25), (1.5, 79, .5), (2.5, 76, 1)], [(0, 79, .25), (.75, 79, .25), (1.5, 78, .5), (2.5, 74, 1)], [(0, 77, .25), (.75, 77, .25), (1.5, 76, .5), (2.5, 72, 1)], [(0, 76, .5), (1, 74, .5), (2, 71, 1.5)]], g=.06, duro=1),
 "suspenso": dict(bpm=84, ac=[(33, [57, 60, 64]), (33, [57, 60, 65]), (33, [57, 60, 66]), (32, [56, 59, 65])], k=[0, .5], h=[1, 2, 2.5, 3], rim=[2, 3.5], b=[(0, .45, 0), (.5, .45, 0), (2, 1.6, 0)], t=[(0, 3.6)],
   mel=[[(0, 69, .5), (.5, 72, .5), (1, 71, 2)], [(2, 69, .5), (2.5, 72, .5), (3, 77, 1)], [(0, 75, 2)], [(1, 74, .5), (1.5, 71, .5), (2, 68, 1.8)]], g=.075),
 "perreo": dict(bpm=96, ac=ANDALUZ, k=[0, 1, 2, 3], s=[.75, 1.5, 2.75, 3.5], h=[i / 2 for i in range(8)], b=[(0, .7, 0), (.75, .6, 0), (1.5, .4, 0), (2, .7, 0), (2.75, .6, 7), (3.5, .4, 12)], t=[(0, .6), (1.5, .6), (3, .6)],
   mel=[[(0, 72, .75), (.75, 76, .75), (1.5, 74, 1), (3, 72, .75)], [(0, 71, .75), (.75, 74, .75), (1.5, 71, 2)], [(0, 69, .75), (.75, 72, .75), (1.5, 74, 1), (3, 72, .75)], [(0, 71, 1.5), (2, 68, 1.5)]], g=.08),
}
def musica(N, total, base="barrio", bpm=None, tono=0):
    B = BASES[base]; q = 60 / (bpm or B["bpm"]); y = np.zeros(N)
    for c in range(int(total / (4 * q)) + 1):
        r, ac = B["ac"][c % 4]; o = c * 4 * q; pon = lambda s, x, g: poner(y, o + s * q, x, g)
        for s in B["k"]: pon(s, kick(), .9)
        for s in B.get("s", []): pon(s, snare(), .5)
        for s in B.get("rim", []): pon(s, rim(), .35)
        for s in B.get("g_", []): pon(s, guiro(.16 if s % 1 == 0 else .09), .4)
        for i, s in enumerate(B.get("h", [])): pon(s + (.06 if s % 1 else 0), hat(), .22 if s % 1 else .14)
        for s, d, k in B["b"]: pon(s, bajo(r + k + tono, d * q), .42)
        for s, d in B["t"]: pon(s, tecla([m + tono for m in ac], d * q), .3)
        ant = None
        for s, m, d in (B["mel"][c % 4] if c % 8 < 6 or c % 2 else []): pon(s, lead(m + 12 + tono, d * q, ant and ant + 12 + tono, B.get("duro")), B["g"]); ant = m
    return y
# ---------- efectos: f(b, t, ...opciones)
sq = lambda m, d, g=1: np.sign(np.sin(2 * np.pi * hz(m) * T(d))) * (1 - T(d) / d) * .35 * g
def blip(b, t, m=84, g=.5): poner(b, t, sq(m, .07), g)
def sel(b, t, g=.5): blip(b, t, 79, g); blip(b, t + .07, 86, g)
def plata(b, t, g=.4):
    for i, m in enumerate((88, 93, 100)): x = T(.3); poner(b, t + i * .06, np.sin(2 * np.pi * hz(m) * x) * np.exp(-x * 12), g)
def pierde(b, t, g=.28, n=8):
    for k in range(int(n)): blip(b, t + k * .1, 90 - k * 3, g)
def cuenta(b, t, d=1.5, n=12, g=.22):
    for k in range(int(n)): blip(b, t + k * d / n, 72, g)
def bronce(b, t, ns, g=.3):
    for d, m, l in ns: x = T(l); s = (x * hz(m) * (1 + .004 * np.sin(x * 36))) % 1; poner(b, t + d, fil(s * 2 - 1, 3200, "low") * np.minimum(1, x * 60) * (1 - x / l), g)
falla = lambda b, t, g=.3: bronce(b, t, [(0, 55, .2), (.22, 54, .2), (.44, 53, .2), (.66, 48, .9), (.66, 51, .9)], g)
gana = lambda b, t, g=.25: bronce(b, t, [(0, 60, .18), (0, 64, .18), (.18, 65, .18), (.18, 69, .18), (.36, 67, 1), (.36, 72, 1), (.36, 76, 1)], g)
jefe = lambda b, t, g=.3: bronce(b, t + .02, [(0, 45, .7), (0, 52, .7)], g)
def golpe(b, t, g=.9): x = T(.28); poner(b, t, np.sin(2 * np.pi * np.cumsum(130 - 90 * x / .28) / SR) * (1 - x / .28) ** 2, g)
def barrido(b, t, g=.22): x = T(.32); e = np.sin(np.pi * x / .32) ** 2; poner(b, t - .14, fil(R.standard_normal(len(x)), [500, 3500], "band") * e, g)
def tel(b, t, n=1, g=.22):
    for j in range(int(n)):
        for i in range(8): blip(b, t + j * .5 + i * .045, 88 if i % 2 else 83, g)
def mensaje(b, t, g=.45):
    for i, m in enumerate((81, 88)): x = T(.16); poner(b, t + i * .07, np.sin(2 * np.pi * hz(m) * x) * np.exp(-x * 22), g)
def tension(b, t, d=1, g=.15): x = T(d); poner(b, t, np.sin(2 * np.pi * np.cumsum(180 + 500 * (x / d) ** 2) / SR) * (x / d) ** 2, g)
def pasos(b, t, d=2, g=.35, cada=.31):
    for k in range(int(d / cada)): poner(b, t + k * cada, fil(R.standard_normal(2400), [200, 1500], "band") * np.linspace(1, 0, 2400) ** 2, g)
def ruido(b, t, d, f0, f1, g, vaiven=0): x = T(d); poner(b, t, fil(R.standard_normal(len(x)), [f0, f1], "band") * (.5 + .5 * np.sin(x * vaiven) if vaiven else 1) * np.minimum(1, np.minimum(x, d - x) * 8), g)
mar = lambda b, t, d=3, g=.05: ruido(b, t, d, 300, 1800, g, 2.2)
def fuego(b, t, d=3, g=.05):
    ruido(b, t, d, 200, 900, g)
    for k in range(int(d * 9)): poner(b, t + R.random() * d, fil(R.standard_normal(500), 2500, "high") * np.linspace(1, 0, 500) ** 3, g * 5)
def gente(b, t, d=2, g=.12): ruido(b, t, d, 400, 1500, g, 5)
def silbato(b, t, d=.5, g=.12): x = T(d); poner(b, t, np.sin(2 * np.pi * 2350 * x + 3 * np.sin(2 * np.pi * 32 * x)) * np.minimum(1, np.minimum(x, d - x) * 60), g)
def timbre(b, t, g=.3):
    for i, m in enumerate((88, 84)): x = T(.6); poner(b, t + i * .32, np.sin(2 * np.pi * hz(m) * x) * np.exp(-x * 6), g)
def puerta(b, t, g=.7):
    for i in range(3): golpe(b, t + i * .16, g * .6)
def grillos(b, t, d=1.5, g=.05):
    for k in range(int(d / .42)):
        for i in range(3): x = T(.035); poner(b, t + k * .42 + i * .05, np.sin(2 * np.pi * 4300 * x) * np.sin(np.pi * x / .035), g)
EFECTOS = dict(blip=blip, sel=sel, plata=plata, pierde=pierde, cuenta=cuenta, falla=falla, gana=gana, jefe=jefe, golpe=golpe, barrido=barrido, tel=tel, mensaje=mensaje, tension=tension, pasos=pasos,
               mar=mar, fuego=fuego, gente=gente, silbato=silbato, timbre=timbre, puerta=puerta, grillos=grillos)            # y «silencio», que corta la música: ['silencio', t, duración]
def mezclar(W, info):
    total = info["total"]; N = int(total * SR); v, sr = sf.read(W + "/voz.wav"); v = v if v.ndim == 1 else v.mean(1); v = resample_poly(v, SR, sr)[:N] if sr != SR else v[:N]; v = np.pad(v, (0, N - len(v)))
    bgm = musica(N, total, **info["musica"]); fx = np.zeros(N); m = np.ones(N)
    for n, t, *r in info["eventos"]:
        if n == "silencio": m[max(0, int(t * SR)):int((t + (r[0] if r else .9)) * SR)] = .08
        else: EFECTOS[n](fx, t, *r)
    env = fil(np.abs(v), 6, "low").clip(0); env /= np.percentile(env, 98); bgm *= (1 - .55 * env.clip(0, 1)) * sosfilt(butter(2, 30, "low", fs=SR, output="sos"), m, zi=np.array([[0, 0]]) + _zi(30))[0]
    bgm[-int(.5 * SR):] *= np.linspace(1, 0, int(.5 * SR)); rms = lambda x: np.sqrt((x ** 2).mean()); vr = rms(v[np.abs(v) > .02])
    mix = v + bgm / rms(bgm) * vr * .24 + fx * vr * 1.6; out = W + "/mezcla.wav"; sf.write(out, np.stack([mix, mix], 1) * .7 / max(.7, np.abs(mix).max()), SR); return out
def _zi(f):
    from scipy.signal import sosfilt_zi
    return sosfilt_zi(butter(2, f, "low", fs=SR, output="sos"))
if __name__ == "__main__": print(mezclar(sys.argv[1], json.load(open(sys.argv[1] + "/info.json"))))
