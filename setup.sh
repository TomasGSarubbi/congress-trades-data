#!/usr/bin/env bash
# Prepara una sesion nueva para producir episodios de «Dos Palitos». Se puede correr las veces que haga falta.
#   bash setup.sh      (tiene que terminar en LISTO)
# Voz: Supertonic 3 (M1), la misma de Cifra Clave; Whisper controla la pronunciacion. Modelos en $CIFRA_CACHE.
set -uo pipefail
KIT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CACHE="${CIFRA_CACHE:-$HOME/.cache/cifra-clave}"
SHERPA="https://github.com/k2-fsa/sherpa-onnx/releases/download"
FAIL=0
ok()  { printf 'OK     %s\n' "$1"; }
bad() { printf 'FALTA  %s\n' "$1"; FAIL=1; }
pipi() { pip install --break-system-packages -q "$@" 2>/dev/null || pip install -q "$@"; }

command -v ffmpeg >/dev/null && ok "ffmpeg" || bad "ffmpeg"
command -v node >/dev/null && ok "node $(node -v)" || bad "node (hace falta 20 o mas)"
python3 -c "import sherpa_onnx, num2words, soundfile, numpy" 2>/dev/null || pipi "sherpa-onnx==2.0.3" num2words soundfile || pipi sherpa-onnx num2words soundfile
python3 -c "import sherpa_onnx, num2words, soundfile, numpy" 2>/dev/null && ok "voz y oido: sherpa-onnx + num2words + soundfile" || bad "sherpa-onnx / num2words / soundfile"
python3 -c "import PIL" 2>/dev/null || pipi pillow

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
gettar oido       sherpa-onnx-whisper-turbo                    b11acbbcd660b44a8e0df33724feb5aaa709cf65668f2823d59f656312544f22 "$SHERPA/asr-models" turbo-encoder.int8.onnx


# Skill de stickman con su motor (render, audio de la biblioteca, fuentes)
SK="$KIT/.claude/skills/directing-stickman-videos"
if [ ! -d "$SK/node_modules/sharp" ] || [ ! -f "$SK/scripts/autopilot.mjs" ]; then
  rm -rf "$SK"; bash "$KIT/scripts/instalar-stickman.sh" --con-motor >/dev/null 2>&1
fi
[ -d "$SK/node_modules/sharp" ] && node "$SK/scripts/autopilot.mjs" doctor >/dev/null 2>&1 && ok "skill directing-stickman-videos + motor" || bad "skill de stickman (correr: bash scripts/instalar-stickman.sh --con-motor)"

# Fuentes del canal (Anton para miniaturas y banner, Caveat para titulos escritos a mano)
mkdir -p "$HOME/.local/share/fonts/dos-palitos"
cp "$KIT"/fonts/*.ttf "$HOME/.local/share/fonts/dos-palitos/" 2>/dev/null; fc-cache -f 2>/dev/null
L="$(fc-list 2>/dev/null)"; grep -q "Anton" <<<"$L" && grep -q "Caveat" <<<"$L" && ok "fuentes Anton + Caveat" || bad "fuentes Anton / Caveat"

if [ "$FAIL" = 0 ]; then echo "LISTO: entorno preparado"; else echo "HAY FALTANTES: revisar las lineas FALTA"; exit 1; fi
