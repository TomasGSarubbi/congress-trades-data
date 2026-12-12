"""Vuelve a escuchar (por transcripción) una o más tomas ya generadas, sin rehacer la voz.

Uso:  python3 -I oir.py trabajo/w/lineas/l17.wav trabajo/w/lineas/l32.wav

Sirve cuando `largo_audio.py` marca una escena por debajo de 1.000 y la duda es si se equivocó la voz o el oído.
Transcribe cada toma dos veces, con dos silencios de entrada distintos: si en una sale bien («Hastings») y en la otra no
(«High Stings»), es el oído que duda con un nombre extranjero y la toma sirve. Si sale mal las dos veces, corregir la
frase en el spec y rehacer la escena con `--solo`.
"""
import sys, os
import numpy as np, soundfile as sf, sherpa_onnx as sx
WHI = os.path.expanduser("~/.cache/cifra-clave") + "/oido/sherpa-onnx-whisper-turbo"
rec = sx.OfflineRecognizer.from_whisper(encoder=WHI + "/turbo-encoder.int8.onnx", decoder=WHI + "/turbo-decoder.int8.onnx",
                                        tokens=WHI + "/turbo-tokens.txt", language="es", task="transcribe", num_threads=2)
for p in sys.argv[1:]:
    s, sr = sf.read(p, dtype="float32")
    for pad in (0.3, 0.5):
        z = np.zeros(int(pad * sr), dtype=np.float32)
        st = rec.create_stream(); st.accept_waveform(sr, np.concatenate([z, s, z])); rec.decode_stream(st)
        print(f"{os.path.basename(p)} (silencio {pad} s): {st.result.text.strip()}", flush=True)
