# Dos Palitos · kit de episodios

**«Dos Palitos» — La vida en pareja, en palitos.** Shorts animados (9:16, 20–40 s) con **Nico y Sofi**, dos stickmen
que son pareja. Cada episodio toma algo que las parejas buscan en Google y lo cuenta como una situación graciosa y
tierna. Estilo B2 «color a mano» de la skill `directing-stickman-videos`, con una **biblioteca propia** de personajes,
objetos y escenarios dibujados por código: siempre los mismos, así el canal se reconoce. Sin servicios pagos.

Esta rama (`parejas-kit`) es independiente del resto del repo.

| Archivo | Para qué |
|---|---|
| `setup.sh` | Prepara la sesión: voz, Whisper, skill de stickman con su motor, fuentes. Correrlo primero (termina en `LISTO`). |
| `make_audio.py` | Voz (Supertonic 3, `M1`, la misma de Cifra Clave) + control de pronunciación + tiempos de cada subtítulo. |
| `biblioteca/dibujo.py` | **La biblioteca**: trazo, Nico y Sofi (posturas y caras), objetos, efectos y escenarios. |
| `biblioteca/catalogo.py` | Hace las hojas de referencia de la biblioteca (para elegir posturas, objetos, etc.). |
| `armar.py` | Convierte `episodio.json` + la voz en el proyecto del motor de stickman. |
| `miniatura.py` | Miniatura 9:16 de 2160×3840 con Nico y Sofi (sección 6). |
| `marca/` | Foto de perfil, banner y `marca.py`, que los rehace. |
| `ejemplos/` | Episodios completos ya hechos (`spec.json` + `episodio.json`): copiar su forma. |
| `registro.json`, `publicados/` | Qué episodios se hicieron (para no repetir) y sus archivos. |
| `scripts/instalar-stickman.sh` | Baja la skill de stickman fijada en una versión (la usa `setup.sh`). |

---

## 1. Producir un episodio, paso a paso

```bash
git clone --depth 1 --single-branch -b parejas-kit https://github.com/TomasGSarubbi/congress-trades-data kit
bash kit/setup.sh                                   # "LISTO"
W=$PWD/trabajo; mkdir -p $W
# 1) elegir el tema (sección 2) y escribir $W/spec.json: el guion (sección 3)
python3 -I kit/make_audio.py $W/spec.json $W         # "OIDO: N de N", sin "AVISO VOZ"
python3 - <<'EOF'                                    # ver los subtítulos numerados (c0, c1, ...) con sus tiempos
import json; d=json.load(open("trabajo/spec.timed.json")); i=0
for l in d["scenes"][0]["lines"]:
    for c in l["caps"]: print(f"c{i}", round(c["start"]+0.2,2), c["text"]); i+=1
EOF
# 2) escribir $W/episodio.json: las tomas con la biblioteca (sección 4) y el bloque "miniatura" (sección 6)
python3 kit/armar.py $W                              # "ARMADO"; si dice REVISAR, corregir lo que indica
SK=kit/.claude/skills/directing-stickman-videos
node $SK/scripts/autopilot.mjs validate $W/proyecto/project.json   # tiene que dar "valid":true
node $SK/scripts/autopilot.mjs preview  $W/proyecto/project.json --seconds 60 --replace   # ~1 minuto
cp $W/proyecto/output/preview.mp4 dos-palitos_AAAA-MM-DD_tema.mp4
python3 kit/miniatura.py $W dos-palitos_AAAA-MM-DD_tema_miniatura.jpg   # "MINIATURA OK"
```

- **Revisar el video antes de entregar** (sección 5): la hoja `$W/proyecto/output/preview-contact-sheet.png` y al menos
  cuatro cuadros a tamaño completo (`ffmpeg -ss <segundo> -i preview.mp4 -frames:v 1 cuadro.png`).
- Si cambia una frase: volver a correr desde `make_audio.py` (cambian los tiempos y los números de subtítulo).
- Si cambia solo una toma: corregir `episodio.json` y volver a correr desde `armar.py`.
- `preview` con `--seconds` igual o mayor que la duración da el video completo. Es el archivo que se entrega. Los pasos
  `approve`/`render`/`accept-visual` de la skill son su circuito de aprobación formal y no se usan en este canal; el
  control es la revisión de la sección 5.
- Para ver la biblioteca: `python3 kit/biblioteca/catalogo.py hojas` (posturas, caras, objetos, efectos, escenarios).

---

## 2. Elegir el tema: lo que las parejas buscan

El canal parte de búsquedas reales. En cada corrida, en este orden:

1. **Tendencias de hoy** en Google Trends de países de habla hispana (`https://trends.google.com/trending/rss?geo=AR`,
   y lo mismo con `MX`, `ES`, `CO`, `CL`). Sirve solo si hay algo de pareja que se pueda contar con humor y sin
   envejecer (una fecha como San Valentín, una serie o un fenómeno de pareja del que todos hablan; nunca famosos ni
   noticias tristes).
2. **Búsquedas de pareja publicadas** (buscar en la web artículos recientes y listas de Google: «preguntas de pareja más
   buscadas en Google», «most googled relationship questions» del año en curso). Ejemplos ya encontrados (dic 2026):
   las preguntas sobre el amor que Google difundió para San Valentín («¿Qué es el amor?», «¿Cómo sabes si amas a
   alguien?», «¿Cuánto tiempo toma enamorarse?»); una lista de las cinco preguntas de relaciones más buscadas de 2025
   (qué es una relación monógama, cuándo termina la luna de miel, qué es una relación abierta, qué cuenta como
   infidelidad, si estoy en una relación tóxica); y un estudio sobre volumen de búsquedas donde la más buscada era
   «cómo superar una ruptura» y aparecían «cómo hacer que funcione una relación a distancia» y «cómo besar».
3. **La reserva** (abajo), por día de la semana.

Anotar de dónde salió el tema (`origen` en el registro). **Lo que se dice sobre las búsquedas tiene que ser cierto**:
«mucha gente le pregunta a Google…» solo si el tema salió de 1 o 2; «la más buscada» o cantidades, solo con la fuente
a la vista y nombrándola. Si salió de la reserva, el video no menciona a Google.

**Reserva por día** (Buenos Aires): Lunes **CONVIVENCIA** (control remoto, frazada, platos, temperatura del aire) ·
Martes **¿CÓMO SABER…?** (si es amor, si le gustas, cuándo decir te quiero) · Miércoles **ANTES Y DESPUÉS** (mes 1 vs.
año 3) · Jueves **CITAS** (primera cita, qué regalar, dónde ir) · Viernes **MENSAJES** (el «ok.», el visto, los
audios) · Sábado **COMIDA** (qué comemos, la última porción, ella dice que no tiene hambre) · Domingo **TERNURA**
(los gestos chicos que importan).

**Temas que no van**: nada sexual ni insinuado; infidelidad solo como pregunta en abstracto, nunca como chiste sobre
engañar; nada de violencia, celos controladores ni «bromas» de maltrato (si el tema es «relación tóxica», el video es
tierno y claro: eso no es amor); nada de diagnósticos ni consejos de psicólogo; nada de política, religión, famosos ni
tragedias. Ningún género queda como el tonto de siempre: a veces la embarra Nico, a veces Sofi.

---

## 3. El guion (`spec.json`)

Mismo formato que Cifra Clave: `{"brand": "DOS PALITOS", "series": "<SERIE>", "voice": {"name": "M1", "speed": 1.05},
"scenes": [{"type": "episodio", "lines": [{"tts": "...", "caps": ["...", "..."]}]}]}`. Una sola escena con todas las
frases; las tomas se arman después en `episodio.json`.

- **Narrador** que cuenta lo que hacen Nico y Sofi (la voz no actúa a los personajes). 4 a 7 frases, **20 a 40 s**.
- Estructura: **gancho** (la pregunta o la situación, en la primera frase) → **la situación** (2–3 frases con un
  contraste: antes/después, lo que dice vs. lo que hace, lo que espera vs. lo que pasa) → **el giro tierno o gracioso**
  → **cierre** con invitación: «Etiqueta a…» + «y sigue a Dos Palitos» (siempre la última frase).
- Español neutro de Latinoamérica (sin voseo: «etiqueta», «sigue»; sin palabras de un solo país).
- `caps`: cortes de **hasta 24 letras** (el motor no deja subtítulos de dos renglones). `tts`: números en letras.
- Ningún dato (porcentajes, estudios, «los psicólogos dicen») sin fuente abierta en la sesión. Mejor sin datos.

---

## 4. Las tomas (`episodio.json`)

```json
{"titulo": "¿Cuándo termina la luna de miel?", "musica": "carefree",
 "tomas": [
  {"hasta": "c3", "escenario": "cocina", "titulo": "MES 1", "zoom": 1.1, "foco": 640, "noche": false, "sin": ["reloj"],
   "personajes": [
     {"quien": "sofi", "x": 360, "mira": 1, "estados": [[0, "parado", "feliz"], ["c2", "manos_cara", "risa"]]},
     {"quien": "nico", "x": 760, "mira": -1, "estados": [[0, "ofrecer", "orgullo"]], "mueve": [[0, 930], [1.0, 760]],
      "mano": {"objeto": "plato", "args": {"comida": "panqueque"}, "desde": 0, "hasta": "c3"}}],
   "objetos": [{"que": "regalo", "x": 640, "y": 1560, "aparece": "c1", "mueve": [["c2", 700, 1560, 0]], "porque": "..."}],
   "efectos": [{"que": "corazon", "sobre": "sofi", "t": "c2+0.2", "dur": 1.6}],
   "sonidos": [["c2+0.2", "pop"]]},
  {"escenario": "comedor", "...": "la última toma no lleva 'hasta': dura hasta el final"}],
 "miniatura": {"...": "sección 6"}}
```

**Tiempos**: un número = segundos desde que empieza la toma; `"c4"` = cuando empieza el subtítulo 4 (numerados desde 0
en todo el video); `"c4+0.3"`, `"c4-0.2"`; `"c4e"` = cuando termina. `hasta` corta la toma al empezar ese subtítulo.

| Campo | Valores |
|---|---|
| `escenario` | `living` (sillón, ventana, cuadro, lámpara, planta), `cocina` (mesada, heladera, reloj, azulejos), `comedor` (mesa, 2 sillas, lámpara colgante, ventana), `dormitorio` (cama, mesita, lámpara, ventana de noche), `calle` (edificios, árbol), `vacio`. `noche: true` oscurece la pared y la ventana. `sin: [...]` saca muebles; `muebles: [["planta", x, y_base, {}]]` agrega. |
| `zoom`, `foco` | Cámara: `zoom` 1.0–1.4 (1.1 por defecto) acerca manteniendo el piso; `foco` es la `x` del mundo que queda al centro. Variar planos entre tomas. |
| `personajes[].quien` | `nico` (tres mechones parados) o `sofi` (cola de caballo con gomita coral). |
| `x`, `mira`, `en` | `x` del mundo (0–1280); `mira` 1 derecha / -1 izquierda. `en`: asiento del escenario (`sillon_izq`, `sillon_der`, `silla_izq`, `silla_der`, `cama`, `cama_acostado`) con una postura `sentado…`. |
| `estados` | `[tiempo, postura, cara]`. Entre posturas el armador agrega dos intermedias (no hay saltos). Sin cara, sigue la anterior. |
| `mueve` | `[[tiempo, x], ...]`: camina (alterna `caminar1`/`caminar2`) y se da vuelta solo según la dirección. `"corre": true` para correr. |
| `mano` | Objeto en la mano de adelante mientras dura (`desde`/`hasta`), pegado a la mano: nunca flota. |
| `objetos` | Objetos sueltos: `x`, `y` (base, el piso es 1560), `aparece`, `mueve` `[[t, x, y, grados]]`, `desaparece`, `porque`. |
| `efectos` | Íconos: `sobre` un personaje (arriba de su cabeza; `dx`, `dy` para correr) o `x`/`y`; `t`, `dur`, `tam`. |
| `sonidos` | `[tiempo, nombre, volumen]`: `pop`, `bing`, `boing`, `swish`, `plato`, `golpe`, `cocina`. En los momentos de acción, no en todos. |
| `musica` | `carefree` (por defecto, alegre), `monkeys` (comedia), `fluffing` (torpeza), `morning` (tierno), `marty` (plan), `scheming` (picardía), `elevator` (incómodo), `investigations` (intriga), `heartbreaking` (bajón). Todas de Kevin MacLeod, CC BY 4.0: llevan crédito en la descripción (sección 7). |

**Posturas** (de perfil): `parado`, `caminar1/2`, `correr1/2`, `senalar`, `saludar`, `pensar`, `sostener`, `ofrecer`,
`celular`, `triste`, `inclinado`, `abrazar`, `acostado`, `arrodillado`, `sentado`, `sentado_mesa`, `sentado_celular`,
`sentado_brazos_cruzados`. **De frente**: `frente`, `brazos_cruzados`, `manos_cintura`, `celebrar`, `encoger`,
`manos_cara`, `saludar_frente`. **Caras**: `neutro`, `feliz`, `risa`, `enojado`, `triste`, `sorpresa`, `enamorado`,
`culpable`, `duda`, `aburrido`, `dormido`, `esperanza`, `orgullo`, `llorar`, `nervioso`.
**Objetos**: `ventana`, `puerta`, `sillon`, `cama`, `mesa`, `silla`, `heladera`, `mesada`, `lampara`, `planta`, `tv`,
`cuadro`, `reloj`, `celular`, `taza`, `plato` (`comida`: `panqueque`, `quemado`, `pizza`), `control`, `flores`, `regalo`, `anillo`,
`valija`, `bolsa`, `arbol`, `mesita`, `vela` (vela encendida en su platito, para cenas con velas). **Efectos**: `corazon`, `corazon_roto`, `gota`, `exclamacion`, `pregunta`, `zzz`,
`enojo`, `idea`, `nota`, `brillo`, `escribiendo` (globo de chat con «…»), `mensaje_ok` (globo de chat con «ok.»), `humo` (tres volutas grises: algo se quemó).

**Si falta algo** (un perro, una bici), se dibuja **una vez** en `biblioteca/dibujo.py` con las mismas funciones
(`linea`, `forma`, `circulo`, paleta `COL`) y queda para siempre: se agrega como `obj_<nombre>` (devuelve svg, ancho,
alto) y se suma a esta tabla. Nunca se cambia el diseño de Nico o Sofi.

**Reglas de la imagen** (el armador y `validate` las controlan):
- Todo lo que no es fondo queda dentro de la zona segura: x 77–1126, y 182–1670 (si no, `armar.py` dice `REVISAR`).
  Las entradas caminando arrancan dentro del cuadro (no desde afuera).
- Algo se mueve en pantalla al menos cada 2,5 s (si no, `validate` falla). Un cambio cada 2–4 s: postura, cara,
  efecto, objeto, alguien que entra.
- 3 a 6 tomas, con al menos dos escenarios o planos distintos. La primera toma es el gancho: el cuadro 0 ya muestra a
  los dos en una situación clara (nunca la pantalla vacía).
- Títulos de toma cortos y en mayúscula (`MES 1`, `AÑO 3`, `PLAN B`, `10 MINUTOS DESPUÉS`).
- Contacto: lo que alguien tiene se pone con `mano` (queda pegado). Los objetos sueltos van apoyados en el piso o en
  un mueble.

---

## 5. Control antes de entregar

1. `make_audio.py` terminó en `OIDO: N de N`, sin `AVISO VOZ`.
2. `validate` da `"valid":true`; `preview` terminó y el video dura 20–40 s.
3. Mirar la hoja de contactos y al menos cuatro cuadros a tamaño completo: Nico y Sofi se reconocen, nada se pisa con
   los subtítulos, cada cosa aparece cuando la voz la nombra, los objetos están en la mano o apoyados, los títulos se leen.
4. La historia se entiende sin sonido (mucha gente mira sin audio).
5. La miniatura terminó en `MINIATURA OK` y en `miniatura_prueba.jpg` se lee en chico.

---

## 6. Miniatura

Bloque `"miniatura"` en `episodio.json` (detalles en `miniatura.py`):

```json
{"arriba": "LUNA DE MIEL", "grande": "¿SE TERMINA?", "pregunta": "¿Y USTEDES?", "fondo": "coral",
 "nico": ["sostener", "esperanza", "plato"], "sofi": ["celular", "aburrido", "celular"], "efecto": "corazon"}
```

2 a 5 palabras entre `arriba` y `grande`; `pregunta` de hasta 3 palabras que invite a comentar; Nico y Sofi con la cara
del conflicto. `fondo`: `coral`, `mostaza`, `verde`, `lila`, `celeste`, `azul`, `rosa`, distinto del episodio anterior.
Sale 2160×3840 JPG; lo importante queda entre 380 y 1540 px de alto (recorte 4:5 de YouTube).

---

## 7. Entrega y registro

- Título (hasta 60 letras, con la pregunta casi como se busca), descripción de 2 o 3 renglones + crédito de la música
  + «Animación hecha con código. Voz generada con IA.», y 3 a 5 hashtags (`#Shorts`, `#parejas`, `#humor`…).
- Crédito de la música (CC BY 4.0, obligatorio): `"<Título>" Kevin MacLeod (incompetech.com) · Licensed under Creative
  Commons: By Attribution 4.0 License · http://creativecommons.org/licenses/by/4.0/` (el título exacto está en
  `.claude/skills/directing-stickman-videos/assets/b-audio-library/CREDITS.md`).
- Registro: agregar a `registro.json` `{"fecha", "tema", "pregunta", "origen", "serie", "titulo", "miniatura": "texto,
  fondo, caras"}` y copiar `spec.json` y `episodio.json` a `publicados/AAAA-MM-DD_tema/`.

---

## Licencias

Skill `directing-stickman-videos` (kaomei, MIT), fijada en `c1f4dc6`. Música y efectos: biblioteca de audio de la
skill (CC BY 4.0 / CC0, ver su `CREDITS.md`). Fuentes Anton y Caveat (SIL OFL, en `fonts/`). Voz: Supertonic 3
(Supertone, BigScience OpenRAIL-M: pide avisar que es sintética).
