#!/usr/bin/env bash
# Corre la CLI de HyperFrames con la versión fijada en el kit, sin bajar skills nuevas.
#   bash kit/hf/hf.sh <proyecto> check --json
#   bash kit/hf/hf.sh <proyecto> snapshot --at 0,4.5,9 --no-end -o revision
#   bash kit/hf/hf.sh <proyecto> render --output /ruta/al/video.mp4
set -euo pipefail
KIT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
P="$1"; shift
export HYPERFRAMES_SKIP_SKILLS=1 DO_NOT_TRACK=1
cd "$P"
exec node "$KIT/.claude/skills/hyperframes/scripts/plugin-cli.mjs" "$@"
