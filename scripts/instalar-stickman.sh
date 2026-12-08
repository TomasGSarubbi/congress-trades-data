#!/usr/bin/env bash
# Instala la skill directing-stickman-videos (kaomei/stickman-video-director, MIT)
# fijada en una versión, dentro de .claude/skills/ de esta carpeta.
set -euo pipefail
COMMIT=c1f4dc68acae595e3858e1a70303513b7ba74339   # 8 dic 2026
DEST="$(cd "$(dirname "$0")/.." && pwd)/.claude/skills"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
git -C "$TMP" init -q
git -C "$TMP" remote add origin https://github.com/kaomei/stickman-video-director
git -C "$TMP" sparse-checkout set skills/directing-stickman-videos
git -C "$TMP" fetch -q --depth 1 origin "$COMMIT"
git -C "$TMP" checkout -q FETCH_HEAD
mkdir -p "$DEST"
rm -rf "$DEST/directing-stickman-videos"
cp -R "$TMP/skills/directing-stickman-videos" "$DEST/"
cp "$TMP/LICENSE" "$DEST/directing-stickman-videos/LICENSE-stickman" 2>/dev/null || true
if [ "${1:-}" = "--con-motor" ]; then
  (cd "$DEST/directing-stickman-videos" && npm ci --silent)
fi
echo "LISTO: directing-stickman-videos instalada en $DEST (commit ${COMMIT:0:7})"
