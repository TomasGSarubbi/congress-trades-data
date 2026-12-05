"""¿Como conviene escribir un nombre extranjero para que la voz lo diga bien?

El oido (Whisper) no sirve para esto: escribe «Apple» aunque la voz diga «Ápel» o «Aple». Este control compara el sonido:
dice el nombre con la misma voz en modo ingles (referencia) y despues cada grafia candidata en modo español, y mide la
distancia entre los dos audios (DTW sobre MFCC). Menor = mas parecido a como suena en ingles. El valor «en-en» es el piso:
la distancia entre dos tomas de la propia referencia.

Uso:  python3 -I nombres.py "Apple=Apple,Ápel,Aple" "Steve Jobs=Steve Jobs,Stiv Yobs"
Resultado del 05/12/2026: con ortografia normal la voz dice bien Apple, Steve Jobs, Wozniak, Microsoft, Macintosh, iPhone,
iPod, iMac, Michael Dell, Tim Cook; las grafias «como suena» quedaron siempre peor. Ver el README, seccion de la voz.
"""
import sys, os
import numpy as np, sherpa_onnx as sx
SUP = os.path.expanduser("~/.cache/cifra-clave") + "/supertonic/sherpa-onnx-supertonic-3-tts-int8-2026-05-11"
VOCES = ["F1", "F2", "F3", "F4", "F5", "M1", "M2", "M3", "M4", "M5"]
tts = sx.OfflineTts(sx.OfflineTtsConfig(model=sx.OfflineTtsModelConfig(supertonic=sx.OfflineTtsSupertonicModelConfig(
    duration_predictor=SUP + "/duration_predictor.int8.onnx", text_encoder=SUP + "/text_encoder.int8.onnx",
    vector_estimator=SUP + "/vector_estimator.int8.onnx", vocoder=SUP + "/vocoder.int8.onnx",
    tts_json=SUP + "/tts.json", unicode_indexer=SUP + "/unicode_indexer.bin", voice_style=SUP + "/voice.bin"), num_threads=2, provider="cpu")))
def decir(texto, lang):
    g = sx.GenerationConfig(); g.sid, g.num_steps, g.speed = VOCES.index("M1"), 16, 1.0; g.extra["lang"] = lang
    a = tts.generate(texto, g); s = np.asarray(a.samples, dtype=np.float32)
    i = np.where(np.abs(s) > 0.02 * float(np.abs(s).max()))[0]
    return s[i[0]:i[-1]], a.sample_rate
def mfcc(s, sr, n_fft=1024, hop=441, n_mels=40, n_c=13):
    s = np.append(s[0], s[1:] - 0.97 * s[:-1]); nfr = 1 + max(0, (len(s) - n_fft) // hop)
    fr = s[np.arange(n_fft)[None, :] + hop * np.arange(nfr)[:, None]] * np.hanning(n_fft)[None, :]
    P = np.abs(np.fft.rfft(fr, n_fft)) ** 2
    mel = lambda f: 2595 * np.log10(1 + f / 700); hz = lambda m: 700 * (10 ** (m / 2595) - 1)
    bins = np.floor((n_fft + 1) * hz(np.linspace(mel(60), mel(8000), n_mels + 2)) / sr).astype(int)
    fb = np.zeros((n_mels, n_fft // 2 + 1))
    for m in range(1, n_mels + 1):
        a, b, c = bins[m - 1], bins[m], bins[m + 1]
        for k in range(a, b): fb[m - 1, k] = (k - a) / max(1, b - a)
        for k in range(b, c): fb[m - 1, k] = (c - k) / max(1, c - b)
    E = np.log(P @ fb.T + 1e-8); n = np.arange(n_mels)
    C = (E @ np.cos(np.pi * np.arange(n_c)[:, None] * (2 * n[None, :] + 1) / (2 * n_mels)).T)[:, 1:]
    return C - C.mean(0)
def dtw(A, B):
    n, m = len(A), len(B); d = np.linalg.norm(A[:, None, :] - B[None, :, :], axis=2)
    D = np.full((n + 1, m + 1), np.inf); D[0, 0] = 0
    for i in range(1, n + 1):
        for j in range(1, m + 1): D[i, j] = d[i - 1, j - 1] + min(D[i - 1, j], D[i, j - 1], D[i - 1, j - 1])
    return D[n, m] / (n + m)
for arg in sys.argv[1:]:
    ref, cands = arg.split("=", 1); cands = [c.strip() for c in cands.split(",") if c.strip()]
    r, sr = decir(ref, "en"); R = mfcc(r, sr); piso = dtw(R, mfcc(decir(ref, "en")[0], sr))
    res = sorted((min(dtw(mfcc(decir(c, "es")[0], sr), R) for _ in range(2)), c) for c in cands)
    print(f"{ref!r} (en-en {piso:.1f}) -> " + " | ".join(f"{c!r} {d:.1f}" for d, c in res), flush=True)
