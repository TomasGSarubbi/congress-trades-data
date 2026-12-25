"""Revisa el .mp4 que sale de HyperFrames: 1080x1920, con audio, 25 a 45 s y del largo de la voz.
Uso:  python3 kit/hf/final.py <carpeta_trabajo> <video.mp4>      -> tiene que terminar en "OK"
"""
import json, subprocess, sys
W, out = sys.argv[1:3]
spec = json.load(open(W + "/spec.timed.json", encoding="utf-8"))
voz = float(spec.get("total") or spec["scenes"][-1]["end"])
pr = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration,size:stream=codec_type,codec_name,width,height",
                                "-of", "json", out], capture_output=True, text=True).stdout)
v = [s for s in pr["streams"] if s["codec_type"] == "video"]; a = [s for s in pr["streams"] if s["codec_type"] == "audio"]
dur, size = float(pr["format"]["duration"]), int(pr["format"]["size"])
P = []
if not v or v[0]["width"] != 1080 or v[0]["height"] != 1920: P.append("no es 1080x1920")
if not a: P.append("no tiene audio")
if not 25 <= dur <= 45.5: P.append(f"dura {dur:.1f} s (tiene que ser de 25 a 45 s)")
if dur < voz: P.append(f"es más corto que la voz ({voz:.1f} s)")
print(f"{out}: {v[0]['width'] if v else '?'}x{v[0]['height'] if v else '?'} | audio {a[0]['codec_name'] if a else 'FALTA'} | "
      f"{dur:.2f} s (voz {voz:.2f} s) | {size/1e6:.1f} MB | {'OK' if not P else 'REVISAR: ' + '; '.join(P)}")
if P: raise SystemExit(1)
