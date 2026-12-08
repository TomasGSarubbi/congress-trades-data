# Kit del canal de parejas (en preparación)

Canal de videos de parejas hechos con IA, con personajes stickman.

## Skill de video
- **directing-stickman-videos** (github.com/kaomei/stickman-video-director, licencia MIT), fijada en el commit `c1f4dc6` (8 dic 2026).
- Pesa ~570 MB, por eso no se guarda en el repo: se baja con
  `bash scripts/instalar-stickman.sh` (agregar `--con-motor` para instalar también el motor de render local, Node 20+).
- Queda en `.claude/skills/directing-stickman-videos/`.

## Pendiente de decidir
Nombre del canal, formato (Shorts y/o largos), idioma y tono, voz, frecuencia, y con qué se generan los clips (la skill usa generadores de video con créditos en el Modo A, o su motor local en el Modo B).
