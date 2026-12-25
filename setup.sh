#!/usr/bin/env bash
# Prepara una sesion nueva para producir Shorts de Cifra Clave.
# Se puede correr todas las veces que haga falta: solo instala o descarga lo que falta.
#   bash setup.sh
# La primera vez tarda unos 4 minutos (descarga 4 GB): correrlo con un limite de tiempo de 10 minutos. Si se corta, volver a correrlo.
# Los modelos quedan en $CIFRA_CACHE (por defecto ~/.cache/cifra-clave):
#   chatterbox/  la voz del canal          supertonic/  la voz de reserva          oido/  Whisper, que controla la pronunciacion
#   kokoro/      la voz de los primeros videos (solo hace falta para rehacerlos)
set -uo pipefail
KIT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CACHE="${CIFRA_CACHE:-$HOME/.cache/cifra-clave}"
MODELS="${CIFRA_MODELS:-$CACHE/kokoro}"
REL="https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0"
SHERPA="https://github.com/k2-fsa/sherpa-onnx/releases/download"
FAIL=0
ok()  { printf 'OK     %s\n' "$1"; }
bad() { printf 'FALTA  %s\n' "$1"; FAIL=1; }
opc() { printf 'AVISO  %s\n' "$1"; }
pipi() { pip install --break-system-packages -q "$@" 2>/dev/null || pip install -q "$@"; }

command -v ffmpeg >/dev/null && ok "ffmpeg" || bad "ffmpeg"

# num2words se instala sin docopt: solo lo usa su linea de comandos y en un contenedor nuevo no compila
python3 -c "import num2words" 2>/dev/null || pipi --no-deps num2words
python3 -c "import scipy, PIL" 2>/dev/null || pipi scipy pillow
python3 -c "import scipy, PIL" 2>/dev/null && ok "sonido e imagenes: scipy + pillow" || bad "scipy / pillow"
python3 -c "import sherpa_onnx, num2words, soundfile, numpy" 2>/dev/null || pipi "sherpa-onnx==2.0.3" soundfile || pipi sherpa-onnx soundfile
python3 -c "import sherpa_onnx, num2words, soundfile, numpy" 2>/dev/null && ok "voz y oido: sherpa-onnx + num2words + soundfile" || bad "sherpa-onnx / num2words / soundfile"

python3 -c "import kokoro_onnx" 2>/dev/null || pipi "kokoro-onnx==0.6.1" || pipi kokoro-onnx
python3 -c "import kokoro_onnx" 2>/dev/null && ok "voz anterior: kokoro-onnx" || opc "kokoro-onnx no se instalo (solo hace falta para rehacer videos con la voz anterior)"

python3 -c "import playwright" 2>/dev/null || pipi playwright
python3 -c "import playwright" 2>/dev/null && ok "playwright" || bad "playwright"

# Modelos: se descargan una vez y se comprueba que el archivo sea exactamente el esperado.
# Los que vienen en .tar.bz2 se comprueban antes de abrirlos.
gettar() {  # carpeta  nombre  sha256  url  archivo_testigo
  local dir="$CACHE/$1" name="$2" sha="$3" tar="$CACHE/$1/$2.tar.bz2"
  mkdir -p "$dir"
  if [ ! -s "$dir/$name/$5" ] || [ ! -f "$dir/$name/.ok-$sha" ]; then
    if [ ! -s "$tar" ] || ! echo "$sha  $tar" | sha256sum -c --status 2>/dev/null; then
      curl -fL --retry 3 --retry-delay 2 -sS -o "$tar.part" "$4/$name.tar.bz2" && mv "$tar.part" "$tar"
    fi
    echo "$sha  $tar" | sha256sum -c --status 2>/dev/null && tar -xjf "$tar" -C "$dir" --no-same-owner && touch "$dir/$name/.ok-$sha"
  fi
  [ -s "$dir/$name/$5" ] && [ -f "$dir/$name/.ok-$sha" ] && ok "modelo $name" || bad "modelo $name (descarga incompleta o distinta de la esperada)"
}
gettar supertonic sherpa-onnx-supertonic-3-tts-int8-2026-05-11 82fa96f91c4ef8abaae3a14a3f4153facf88bed821d1f7331cec2700f432c427 "$SHERPA/tts-models" vector_estimator.int8.onnx
# Voz argentina (Chatterbox, 2,7 GB, de huggingface.co). Si no se puede bajar, make_audio.py usa la voz anterior y lo avisa.
CBPY="import onnxruntime, tokenizers; tokenizers.Tokenizer.encode"          # tokenizers 1.x ya no trae encode: va fijado
python3 -c "$CBPY" 2>/dev/null || pipi onnxruntime "tokenizers==0.23.3"
HF="https://huggingface.co/onnx-community/chatterbox-multilingual-ONNX/resolve/452d3f434aa592098f1eedac9099f33642ab2da5"
getcb() {  # archivo  sha256
  local f="$CACHE/chatterbox/$1"; mkdir -p "$(dirname "$f")"
  [ -s "$f" ] && [ -f "$f.ok-$2" ] && return 0
  # si una corrida anterior se corto a mitad de la descarga, sigue desde donde quedo
  echo "$2  $f.part" | sha256sum -c --status 2>/dev/null || curl -fL -C - --retry 3 --retry-delay 2 -sS -o "$f.part" "$HF/$1"
  if echo "$2  $f.part" | sha256sum -c --status 2>/dev/null; then mv "$f.part" "$f" && touch "$f.ok-$2"; else rm -f "$f.part"; return 1; fi
}
CB=(
  tokenizer.json 29d48c4a178f6af3ad5130097c34744639e9294847b38a7b912c8c68027cb819
  onnx/language_model.onnx 861a34585605e8ad671051788afc495dcbeaee833a41523a1b33aded9c3babc7
  onnx/language_model.onnx_data b3556d41085196c122b7197e4d44ec4475b6d7cfe0971a70faa95caa38ad787a
  onnx/embed_tokens.onnx f785819ca4f6271262d5bb8971d62796c3a909e3b031982c113dbe83a4c3b854
  onnx/embed_tokens.onnx_data 2a15f7dd73b2ee47f6edf87740324011594b5a528ed6471ae55e327ed6cad68c
  onnx/conditional_decoder.onnx 1656d0d31332bae1854839959a3139300ebb67c178651dfa3f8c5fbfa5351351
  onnx/conditional_decoder.onnx_data 51d58345a272747665ec9d5bb61e01835258a940e321a288582ac4c18cf01b5a
)
PIDS=(); for ((i = 0; i < ${#CB[@]}; i += 2)); do getcb "${CB[i]}" "${CB[i+1]}" & PIDS+=($!); done
CBOK=1; for p in "${PIDS[@]}"; do wait "$p" || CBOK=0; done
[ "$CBOK" = 1 ] && python3 -c "$CBPY" 2>/dev/null && ok "voz argentina (Chatterbox)" || opc "voz argentina no disponible: se usa la voz anterior (M1). Decirlo en las notas"
gettar oido       sherpa-onnx-whisper-turbo                    b11acbbcd660b44a8e0df33724feb5aaa709cf65668f2823d59f656312544f22 "$SHERPA/asr-models" turbo-encoder.int8.onnx

mkdir -p "$MODELS"
get() {  # nombre  sha256   (voz anterior: si falla no frena la corrida)
  local f="$MODELS/$1"
  if [ ! -s "$f" ] || ! echo "$2  $f" | sha256sum -c --status 2>/dev/null; then
    curl -fL --retry 3 --retry-delay 2 -sS -o "$f.part" "$REL/$1" && mv "$f.part" "$f"
  fi
  echo "$2  $f" | sha256sum -c --status 2>/dev/null && ok "modelo $1 (voz anterior)" || opc "modelo $1 no se descargo (solo hace falta para rehacer videos con la voz anterior)"
}
get kokoro-v1.0.onnx 7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5
get voices-v1.0.bin  bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d

# Fuentes: si el sistema no trae Anton e Inter, se instalan las del kit.
have_fonts() { local L; L="$(fc-list 2>/dev/null)"; grep -q "Anton" <<<"$L" && grep -qE "Inter[,:]" <<<"$L"; }
if ! have_fonts; then
  mkdir -p "$HOME/.local/share/fonts/cifra-clave"
  cp "$KIT"/fonts/*.ttf "$KIT"/fonts/*.otf "$HOME/.local/share/fonts/cifra-clave/" 2>/dev/null
  fc-cache -f 2>/dev/null
fi
have_fonts && ok "fuentes Anton + Inter" || bad "fuentes Anton / Inter"

# Navegador para filmar: Chrome del sistema o, si no hay, el Chromium de Playwright.
python3 - <<'PY' 2>/dev/null && ok "Chrome para filmar" || bad "Chrome / Chromium (probar: python3 -m playwright install chromium)"
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    a = ["--no-sandbox"]
    try: b = p.chromium.launch(channel="chrome", headless=True, args=a)
    except Exception: b = p.chromium.launch(headless=True, args=a)
    b.close()
PY

# HyperFrames (gráficos desde el 08/12/2026): Node y la CLI fijada en la skill del kit (la primera vez se descarga).
if command -v node >/dev/null && HYPERFRAMES_SKIP_SKILLS=1 timeout 240 node "$KIT/.claude/skills/hyperframes/scripts/plugin-cli.mjs" --version >/dev/null 2>&1; then
  ok "HyperFrames (CLI fijada)"
else
  opc "HyperFrames no arranca (es solo el respaldo: no hace falta para el estilo ilustrado)"
fi

echo "MODELOS=$CACHE"
if [ "$FAIL" = 0 ]; then echo "LISTO: entorno preparado"; else echo "HAY FALTANTES: revisar las lineas FALTA"; exit 1; fi
