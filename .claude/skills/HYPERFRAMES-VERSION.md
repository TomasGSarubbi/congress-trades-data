# Skills de HyperFrames instaladas

- Origen: https://github.com/heygen-com/hyperframes (licencia Apache-2.0)
- Versión fijada: commit 9598ef6 (8 dic 2026)
- Skills: hyperframes, hyperframes-cli, hyperframes-registry, media-use

Para que el kit no cambie solo de un día para el otro:
- Al crear proyectos usar `npx hyperframes init <dir> --skip-skills` y exportar `HYPERFRAMES_SKIP_SKILLS=1`, así no baja skills nuevas en cada corrida.
- La skill propone mandar una "nota de uso" a HeyGen al empezar; en las corridas automáticas, no enviarla.
- Todavía no forma parte de la receta del README: el render actual del kit sigue igual hasta que se decida migrar.
