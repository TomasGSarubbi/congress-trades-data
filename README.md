# Cifra Clave · kit de Shorts

Todo lo necesario para producir un Short vertical (1080×1920, 30 fps, 25–45 s) del canal
**Cifra Clave — «El dinero, explicado con datos.»**: voz, gráficos animados, subtítulos y miniatura,
sin servicios pagos. Se escribe un archivo `spec.json` (el guion + qué gráfico va en cada
escena) y el kit hace el resto.

Esta rama (`shorts-kit`) es independiente del resto del repo: no toca `main` ni el tracker.

| Archivo | Para qué |
|---|---|
| `setup.sh` | Prepara una sesión nueva (voz, fuentes, Chrome). Correrlo siempre primero. |
| `make_audio.py` | Voz (Chatterbox, `AR1`, acento argentino) + control automático de pronunciación + tiempos de cada subtítulo. |
| `engine.html` | Motor de escenas animadas. No se edita para un video normal. |
| `lienzo/` | **Escenas ilustradas** (desde el 25/12/2026): fondos, dibujos, textos, música y efectos, control y filmación. Sección 1b. |
| `hf/` | Gráficos con HyperFrames: solo respaldo. |
| `render.py` | Motor anterior (respaldo) y hoja de contactos del video final (`sheet`). |
| `miniatura.py` | Hace la miniatura vertical (9:16) de cada video y su hoja de control (sección 8). |
| `publicados/` | El spec de cada video ya hecho. Sirven de ejemplo y permiten rehacer un video (por ejemplo, si cambia el nombre del canal). |
| `registro.json` | Qué videos ya se hicieron (para no repetir temas). |
| `aprendizajes.md` | Qué funcionó y qué no según las métricas del canal. Leer antes de elegir tema. |
| `fonts/` | Anton e Inter (licencia OFL), por si la sesión no las trae instaladas. |

---

## 1. Producir un video, paso a paso

```bash
git clone --depth 1 --single-branch -b shorts-kit https://github.com/TomasGSarubbi/congress-trades-data kit
bash kit/setup.sh                       # termina con "LISTO"; si dice "HAY FALTANTES", frenar y avisar
W=trabajo; mkdir -p $W
# escribir $W/spec.json (secciones 2 a 4), con sus dos llamados a la acción (sección 9) y su bloque "miniatura" (sección 8)
python3 -I kit/make_audio.py $W/spec.json $W              # voz + control: "OIDO: N de N", sin "AVISO VOZ"
# escribir $W/escenas.js: los dibujos de cada escena (sección 1b)
python3 kit/lienzo/filmar.py hoja $W                      # "CONTROL OK"; mirar $W/hoja.jpg y corregir
python3 kit/lienzo/filmar.py cuadro $W 3.2 12.5 20        # mirar $W/cuadros/ a tamaño completo
python3 kit/lienzo/filmar.py video $W cifra-clave_AAAA-MM-DD_tema.mp4    # alrededor de 1 minuto; tiene que terminar en "OK"
python3 kit/render.py sheet cifra-clave_AAAA-MM-DD_tema.mp4 $W/final.jpg     # mirar el archivo final
python3 kit/miniatura.py $W/spec.json $W cifra-clave_AAAA-MM-DD_tema_miniatura.jpg   # "MINIATURA OK"; mirar $W/miniatura_prueba.jpg (sección 8)
```

Los gráficos son **escenas ilustradas** hechas con `lienzo/` (sección 1b). HyperFrames (`hf/`) y el motor anterior (`engine.html`) quedan solo como respaldo.

- Si `make_audio.py` deja un `AVISO VOZ`, esa frase no se entendió: reescribirla en `tts` (otra palabra,
  otro orden, o unirla con la frase vecina) y volver a correr. No se filma con avisos pendientes,
  salvo que lo único distinto sea un nombre propio que quedó bien dicho.
- Si cambia una frase (`tts` o `caps`): volver a correr desde `make_audio.py`.
- Si cambia solo un gráfico: corregir `escenas.js` y volver a correr `filmar.py hoja`.
- Un solo render completo por video: los errores se cazan antes, en los cuadros de revisión.
- La miniatura es obligatoria: ningún video se entrega sin ella. Su bloque `miniatura` se escribe en el mismo `spec.json`;
  cambiarlo no obliga a rehacer ni el audio ni el video.
- Cada video lleva dos llamados a la acción, solo gráficos: una flecha hacia el botón de like y otra hacia el de seguir
  (sección 9). Son dos campos en dos escenas del `spec.json`; en la hoja se ve si falta alguno. Conviene escribirlos antes
  de generar el audio. Moverlos después no obliga a rehacerlo: se cambian en `spec.json` y en `spec.timed.json` y se
  corre `filmar.py hoja` otra vez.


---

## 1b. Escenas ilustradas (el estilo del canal desde el 25/12/2026)

El dueño eligió este estilo: escenas a pantalla completa, con dibujos grandes, colores fuertes que cambian en cada escena,
cifras gigantes con contorno, cámara y objetos que se mueven, música y efectos. Reemplaza a los gráficos chicos sobre fondo azul.
Todo está en `kit/lienzo/`. **No se usa HyperFrames** (`hf/`) salvo como respaldo.

**Antes de escribir, mirar** `kit/lienzo/ejemplos/`: `petroleo.jpg` y `agujero-negro.jpg` (así se tiene que ver) y sus
`.js` (así se escribe). Sirven de modelo de nivel, no de plantilla: no se copian sus escenas cambiando el número.

**Qué se escribe a mano:** un solo archivo, `$W/escenas.js`, con una escena por cada una del `spec.json`, en el mismo orden:

```js
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js';
const {c,W,H,T,tag,pie,ez,sp,pop,cuenta,num,lerp,Easing}=B;      // c = contexto 2D de un lienzo de 1080x1920
export const musica='finance_drive';   // editorial_pulse, minimal_pad, cyber_grid, docu_drone, bento_warm, finance_drive
export const escenas=[
 {entra:'barrido', colorEntra:'#0B2A4A',                           // corte, destello, barrido, circulo, telon
  efectos:q=>[[q[1],'stamp',.6]],                                  // [segundo, efecto, volumen]
  dibujo(l,q,d){                                                   // l = segundos desde que empezó la escena, d = cuánto dura
   B.cielo(['#3B0A2A','#A3122F','#FF5A36']);                       // 1) fondo que llena el cuadro
   A.barril(c,430,1330,1.1);                                       // 2) dibujo grande
   T('-6%',540,480,350,{p:pop(l,q[1]),color:'#FFD23F'});           // 3) cifra, cuando la voz la dice
   pie('Fuente: …',1515)}},                                        // 4) fuente del dato
];
```

- **Los tiempos salen de `q`**: `q[0]`, `q[1]`… es el segundo en que empieza cada subtítulo de la escena. No escribir segundos fijos:
  así, si se regraba la voz, todo sigue en su lugar.
- **Lo pone solo la página** (no se dibuja): la marca, los subtítulos (a 1430 px de alto), los llamados `cta` del spec, los textos del
  cierre, el zoom lento y la transición. La escena `outro` lleva solo el fondo, con el dibujo entre 890 y 1330 px.
- **Textos:** `T` (título con contorno), `tag` (cartel de color), `pie` (fuente). `p` es la escala: con `pop(l,q[1])` aparece con rebote.
  `cuenta(l,desde,dur,fin)` hace correr un número y `num(n,dec)` lo escribe en formato español.
- **Fondos** (`base.js`): `cielo`, `rayos`, `brillo`, `estrellas`, `ruta`, `mitades`, `focos`, `ciudad`, `piso`.
- **Dibujos** (`arte.js`): `car`, `carTop`, `coin`, `stack` (pila de monedas), `barril`, `gota`, `bomba` (de petróleo), `avion`, `nube`, `surtidor`,
  `billete`, `casa`, `banco`, `persona` (sin rasgos), `calendario`, `flecha`, `llama`, `tierra`, `sol`, `agujeroNegro`, `cohete`, `galaxia`,
  `hills`, `pine`. **Lo que falte se dibuja en `escenas.js`** con formas simples, dos o tres tonos por objeto y sin logos.
- **Efectos:** whoosh, pop, click, keystroke, marker, riser, sub_drop, chime, radar_ping, paper_flip, data_tick, glitch, shutter, stamp.
  De uno a tres por escena, en el momento justo.

**Cómo se arma un buen cuadro**
- Título de 160 a 700 px de alto, dibujo de 700 a 1330, subtítulo a 1430, fuente a 1515. Debajo de 1590 no va texto: lo tapan las apps.
- El cuadro 0 ya muestra el gancho completo, con la cifra. Algo cambia o se mueve cada 1 a 2 segundos, siempre cuando la voz lo dice.
- Un dibujo protagonista por escena, grande (más de 500 px), que muestre la idea y no solo la decore.
- **Cada escena con otra paleta y otro escenario**, y cada video con otros: mirar el anterior en `publicados/` y no repetir su
  escenario de apertura, su música ni el orden de sus transiciones. YouTube no monetiza videos que parecen de plantilla.
- Los números y las posiciones de un gráfico salen de los datos del spec, con su escala; nunca a ojo ni de memoria.

**Control.** `filmar.py hoja` saca `$W/hoja.jpg` y avisa textos pisados, cortados o chicos. Tiene que decir «CONTROL OK». Después mirar la hoja
y tres cuadros a tamaño completo (`filmar.py cuadro $W 3.2 12.5 20`): que se entienda sin sonido, que nada tape un título y que cada
número sea el de la fuente. `filmar.py video` filma una sola vez, mezcla la voz con la música y los efectos, y termina en «OK».
El motor de tiempos y el sonido vienen de `doorlessai/explainer-video` (licencia MIT, en `lienzo/motor/`).

**Respaldo.** Si `filmar.py` no arranca después de un reintento, usar el camino anterior: `hf/armar.py`, `hf.sh check`, `hf.sh render`
(`hf/plantilla.html` y los ejemplos con `escenas.html` en `publicados/` muestran cómo) y avisarlo en las notas.

---

## 2. Guía editorial

**Canal.** Finanzas en español para gente curiosa, no para expertos. Cada video gira alrededor
de **una cifra** que se entiende en 30 segundos y se ve en pantalla. Español neutro de
Latinoamérica: sin voseo, sin «vosotros», sin modismos de un solo país.

**Series.** Una por día de la semana (hora de Buenos Aires). El nombre va en `series`
y aparece junto a la marca.

| Día | `series` | De qué trata | Fuente típica |
|---|---|---|---|
| Lunes | `MERCADOS` | La cifra que dejó la semana en los mercados y por qué. | Cierres oficiales, 2 fuentes |
| Martes | `EMPRESA EN CIFRAS` | Una empresa conocida explicada con un número de su último reporte. | Reporte anual o trimestral de la empresa |
| Miércoles | `CONCEPTO` | Un concepto financiero con un ejemplo numérico propio. | Cálculo propio, supuestos a la vista |
| Jueves | `RADAR DEL CONGRESO` | Operaciones declaradas por congresistas de EE.UU. | `data/` de la rama `main` + PDF oficial |
| Viernes | `MACRO` | Un dato publicado en la semana (inflación, tasas, empleo, PIB). | Oficina de estadística o banco central |
| Sábado | `HISTORIA` | Un episodio de la historia del dinero contado en cifras. | Fuentes históricas reconocidas |
| Domingo | `COMPARACIÓN` | Dos cosas frente a frente con datos de largo plazo. | Series oficiales o cálculo propio |

Si la serie del día no tiene una buena historia (por ejemplo, no hubo operaciones interesantes
en el Congreso), hacer un `CONCEPTO` o una `HISTORIA` y decirlo en la entrega.

**Cómo elegir el tema.** Sirve si cumple las cuatro:
1. Hay una cifra concreta, verificable y que sorprende.
2. Se explica en 30 segundos sin simplificar hasta mentir.
3. Se puede dibujar con las escenas de la sección 4.
4. No está en `registro.json` en los últimos 60 días.

Temas de reserva para `CONCEPTO` (usar el primero que no esté en el registro; si no se pudo
leer el registro, usar el número de semana del año para elegir): regla del 72 · inflación y
poder de compra · tasa nominal vs. tasa real · costo de las comisiones a largo plazo ·
diversificación · qué es un ETF · qué es un bono y por qué baja cuando suben las tasas ·
dividendos · precio/ganancia · capitalización de mercado · interés simple vs. compuesto ·
fondo de emergencia · costo de pagar el mínimo de la tarjeta · qué es un punto básico ·
liquidez · riesgo y volatilidad · promediar el costo en el tiempo · qué es un índice ·
tipo de cambio real · costo de oportunidad.

Para `HISTORIA`: tulipanes de 1637 · crac de 1929 · hiperinflación alemana de 1923 ·
Bretton Woods · lunes negro de 1987 · burbuja puntocom · crisis de 2008 · hiperinflación de
Zimbabue · crisis asiática de 1997 · el corralito de 2001 · la burbuja japonesa · el petróleo
en negativo de abril de 2020.

Para `COMPARACIÓN`: oro vs. acciones · acciones vs. bonos · efectivo vs. inflación ·
aportar temprano vs. aportar más · índice vs. fondo activo (después de comisiones) ·
tasa fija vs. variable · dólar vs. inflación de EE.UU.

**Reglas que no se negocian.** Existen porque un canal de finanzas vive de que le crean, y
porque YouTube no monetiza contenido financiero engañoso ni de plantilla.
- **Toda cifra tiene fuente abierta en esta sesión** (documento oficial, reporte de la empresa,
  banco central, el dataset del tracker + su PDF oficial) **o sale de un cálculo hecho con
  código** con los supuestos escritos. Precios y variaciones de mercado: dos fuentes que
  coincidan. Si no se puede verificar, no se usa; si era la cifra central, se cambia de tema.
- **Nunca inventar** datos, citas, fechas ni nombres. Ante la duda, quitarlo.
- **No es asesoramiento.** Nada de «conviene», «hay que comprar», «va a subir». Los ejemplos
  hipotéticos dicen sus supuestos en el `footnote` del cierre junto a «No es recomendación de inversión».
- **Sin predicciones de precios** y sin promesas de rendimiento.
- **Neutral en política.** Hechos de registros públicos, sin adjetivos, mismo trato para todos
  los partidos. No insinuar delitos ni información privilegiada: una coincidencia no es prueba.
- **Personas:** solo figuras públicas en su rol público y con datos de registros oficiales.
  Sin fotos ni caricaturas: íconos genéricos.
- **La voz no es un experto.** No dice «soy», «en mi experiencia», ni se presenta como analista.
- **Cada video es distinto:** otro tema, otro guion, otra combinación de escenas. Nada de
  repetir la misma plantilla cambiando un número.

**Radar del Congreso (jueves).** Los datos están en
`https://raw.githubusercontent.com/TomasGSarubbi/congress-trades-data/main/data/` (`latest.json`,
`transactions.json`, `meta.json`). Tener presente:
- Los montos son **rangos**, no cifras exactas. Decir siempre «entre X e Y».
- Decir de quién es la cuenta: propia, cónyuge, conjunta o hijo dependiente.
- Hay hasta 45 días entre la operación y la declaración: es transparencia con retraso.
- Abrir el PDF oficial (campo `source`) de cada operación que se nombre y leer sus notas.
- Buscar el contexto antes de escribir: fusiones, ofertas de compra, vencimientos, cambios
  de índice. Una «venta» puede ser un pago forzoso por una fusión (pasó con WBD el 7/10/2026).

---

## Gancho y cierre (obligatorio desde el 26/12/2026)

Lo pidió el dueño: «no hay hooks en los videos», «la última te volará la mente y mostrar como un signo de pregunta y la imagen que vas a mostrar después en negro»,
«siempre terminar el video llevando a la persona a interactuar». **Esta sección manda sobre cualquier otra que diga algo distinto del gancho o del cierre.**
Modelo completo: `lienzo/ejemplos/gancho-ferrari` (`.json`, `.js` y `.jpg`). Se copia el mecanismo, no el tema, los textos ni los dibujos.

**1. El gancho (primera escena, hasta 7 segundos y 24 palabras).** Dos partes en una sola frase:
- *qué va a ver*, concreto y con el tema en las primeras palabras (nada de saludos ni de presentar el canal);
- *qué queda guardado*: algo que se muestra en negro con un «?» y que recién se responde cerca del final.

Formas para alternar:
| Forma | Ejemplo |
|---|---|
| Lista con la última guardada | «Ferrari hace tres cosas para ganar más vendiendo menos, y la última te va a volar la cabeza.» |
| Contradicción | «Esta empresa vende café, pero una parte de su negocio parece un banco.» + silueta de la prueba |
| Adivina | «Un solo producto le deja a esta empresa la mitad de lo que gana, y no es el que piensas.» |
| Antes y después | «Cien dólares de hace treinta años hoy compran esto.» + silueta del objeto |
| Error común | «Casi todos miran este número, y el que importa es el de al lado.» |

(Los ejemplos muestran la forma: cada dato se verifica como siempre.) La cifra fuerte puede ir en el gancho o ser la sorpresa.

**2. La sorpresa en negro.** El dibujo que se va a revelar aparece como silueta con un «?» **desde el cuadro 0**, y crece cuando la voz lo anuncia:
`B.incognita(g=>A.barril(g,540,1300,1.3),l,{y:1050,size:320})`. El dibujo recibe `g` en lugar de `c`; `rev` de 0 a 1 lo pasa a color. Tiene que ser un dibujo de una
sola pieza (no un texto ni un cartel) y no adivinarse a la primera: si la silueta regala la respuesta, elegir otro objeto.

**3. Sostener la intriga.** En las listas, `B.contador(n)` pone 1 · 2 · ? arriba a la derecha en cada escena del medio (`B.contador(3,3,true)` al revelar). Justo antes de la revelación va
una escena corta que la vuelve a prometer con una pista nueva («Y lo tercero ni siquiera es un auto»), otra vez con la silueta. La revelación cae entre el 60% y el 80% del video,
con destello, golpe de sonido y el mismo dibujo a color. Nada de resumen después: revelación, remate y cierre.

**4. Prometer solo lo que se cumple.** Lo guardado es de verdad lo más sorprendente del video. Si no sorprende, se cambia el orden o el tema. «Te va a volar la cabeza» y parecidas, como mucho una vez por semana.

**5. El cierre pide un comentario (siempre).** La escena `outro` lleva `"pregunta"` (hasta 2 renglones de 16 letras, separados con `\n`): la página la dibuja gigante, con el cuadro «DÉJALO EN LOS
COMENTARIOS» y el cartel de seguir. La voz hace esa pregunta, invita a contestarla y termina en «síguenos en Cifra Clave». `"comenta"` cambia el texto del cuadro (hasta 26 letras).
La pregunta se contesta en una o dos palabras, sin saber del tema, sale de lo que se acaba de ver y cada uno tiene una respuesta distinta.
Ejemplos: «¿De qué color pedirías el tuyo?», «¿Efectivo o tarjeta?», «¿Cuánto costaba el pan cuando eras chico?». Nunca preguntar en qué invierte, cuánto gana ni si compraría una acción.
No sirven «¿qué te pareció?», «¿lo sabías?» ni pedir comentarios a cambio de algo.

**6. Variar.** Anotar en `registro.json` el campo `gancho` (forma y primera frase) y `pregunta_cierre`. No repetir la forma del video anterior, ni la misma pregunta de cierre en 30 días.
YouTube no monetiza lo que parece hecho con plantilla.

**Control.** `filmar.py hoja` revisa el largo del gancho y que el cierre pregunte e invite a comentar («AVISO GUION»). Lo que no puede revisar, mirarlo: ¿el cuadro 0 da ganas de quedarse sin sonido?
¿Se ve la silueta? ¿La respuesta es distinta de lo que uno esperaba?

---

## 3. El guion

- **70 a 95 palabras** en total, 6 a 8 escenas, la última siempre `outro`.
- **Gancho y cierre:** como dice la sección «Gancho y cierre»; la cifra o la intriga, en los primeros dos segundos.
- Frases cortas. Una idea por escena. Cada frase cambia algo en pantalla.
- Cierre: la pregunta para comentar y el final «síguenos en Cifra Clave». El lema del canal ya no se dice: puede ir en la descripción.

Cada escena lleva `lines`: una o dos frases. Cada frase tiene:

```json
{"tts": "Invertidos al siete por ciento anual: casi ciento diecisiete mil.",
 "caps": [["Invertidos al *7% anual:*", "Invertidos al siete por ciento anual:"],
          ["casi *117.000.*", "casi ciento diecisiete mil."]],
 "gap": 0.35}
```

- `tts` es lo que **dice la voz**: números en letras, sin símbolos (`USD`, `%`, `$`). Nombres
  extranjeros que la voz pronuncia mal se escriben como suenan (`"Wárner Bros Discóveri"`).
- `caps` son los **subtítulos**, en orden. Cada uno es un texto, o un par
  `["lo que se ve", "lo que se dice en ese tramo"]` cuando difieren (cifras, nombres).
  Lo dicho en todos los tramos, sumado, tiene que ser la frase `tts` completa.
- Máximo 40 letras por subtítulo (mejor menos de 28). `*así*` resalta en amarillo: una o dos palabras por frase.
- `gap` es la pausa después de la frase, en segundos (0.3 normal, 0.5 para dejar respirar).
- Las frases sueltas de dos a cuatro palabras son las que más le cuestan a la voz («No fue de golpe.»
  no le sale): si el control las marca, unirlas a la frase vecina o decirlas de otra manera.

**Los `cue`.** Los subtítulos de una escena se numeran 0, 1, 2… a través de todas sus frases.
Un campo `…Cue` dice en qué subtítulo aparece un elemento: así el gráfico cambia justo cuando
la voz lo nombra. Ejemplo: `"cues": [0, 2]` en `bars` muestra la primera barra con el subtítulo 0
y la segunda con el 2.

---

## 4. El `spec.json` y las escenas

```json
{"brand": "CIFRA CLAVE", "series": "CONCEPTO",
 "voice": {"name": "AR1"},
 "scenes": [ {"type": "...", "lines": [...]}, ... ]}
```

**Voz.** La del canal es `AR1` (hombre, acento argentino, Chatterbox; elegida por el dueño el 25/12/2026): no cambiarla de un
video a otro. Cambia el acento, no el guion: se sigue escribiendo en español neutro. Los números van en letras y la ortografía es la
normal. Es más lenta que la anterior: el audio de un Short tarda varios minutos, así que `make_audio.py` se corre en segundo
plano y se espera a que termine. Cada toma sale distinta y a veces agrega o cambia una palabra; el control la rehace solo, hasta seis
veces. Si igual queda un «AVISO VOZ», reescribir esa frase. Si aparece «AVISO MOTOR», no se pudo usar esta voz y el video salió con
la anterior (`{"name": "M1", "speed": 1.1}`, Supertonic 3): decirlo en las notas. Detalles y licencia en `voces/LEEME.md`.
Supertonic trae otras nueve voces (`M2` a `M5`, `F1` a `F5`). Los videos del 24/11 al 15/12/2026 usan `M1`. Los specs de
`publicados/` hasta el 23/11/2026 usan la voz anterior (`{"name": "em_alex", "speed": 1.0, "lang": "es-419"}`,
Kokoro) y se pueden rehacer tal cual.

Colores disponibles en cualquier campo `color`: `amber` (destacado), `mint` (positivo),
`coral` (negativo o alerta), `soft` (neutro), `white`; en chips también `outline`.
(Los `type` y campos de esta tabla describen la idea de cada escena; el dibujo se hace en `escenas.js`, sección 1b, y los campos propios del motor anterior son opcionales.)
`foot` (opcional en cualquier escena) pone una línea chica de fuente debajo del gráfico;
no usarlo en `line`, `split`, `columns` ni en `stat` con `dots`, que ocupan ese lugar.
`cta` y `ctaCue` (en dos escenas de cada video) ponen las flechas de like y de seguir: sección 9.

| `type` | Qué muestra | Campos (los `…Cue` son opcionales) |
|---|---|---|
| `stat` | **Una cifra gigante** con contexto. El gancho natural del canal. | `kicker`, `prefix`, `value` (cuenta desde 0) o `text` (fijo), `decimals`, `suffix`, `color`, `label`, `valueCue`; más **uno** de: `chips:[{text,color,cue}]` + `rows:[{label,sub,value,display,color,cue}]` con `max`, o `chips` + `dots:{count,cols,color,cue,dur,label}` (grilla de puntos que se enciende) |
| `line` | **Evolución en el tiempo**, 1 a 3 series que se dibujan. | `title`, `hero:{text,sub,color,cue}`, `series:[{name,color,values:[…],end}]`, `yTicks:[{v,label}]`, `xTicks:[{i,label}]` (`i` = posición en `values`), `yMin`, `yMax`, `marks:[{i,s,label,color,cue,pos}]`, `drawCue`, `drawDur` (segundos que tarda en dibujarse) |
| `columns` | **Comparación** con 2 a 5 columnas verticales. | `title`, `cols:[{label,sub,value,display,color,hl}]`, `max`, `cues:[…]` |
| `bars` | **Ranking** con 2 a 6 barras horizontales (con 2 o 3 se agrandan). | `title`, `rows:[{label,sub,value,display,color}]`, `max`, `cues:[…]` |
| `split` | **Partes de un total** (dona) con porcentajes calculados solos. | `title`, `center:{big,small}`, `parts:[{label,value,display,color,cue}]` (2 a 4) |
| `ranges` | Rangos de monto por fila (ideal para el Congreso). | `title`, `max`, `ticks:[{v,label}]`, `rows:[{name,sub,lo,hi,label}]`, `highlight:{index,cue,valCue,badge}` |
| `people` | N personas como íconos, con número grande. | `count` (hasta 12), `big`, `title`, `subtitle`, `tag`, `tagColor`, `tagCue`, `stamp`, `stampCue`, `mark:{count,color,cue}` (pinta k de n: «7 de cada 10») |
| `asset` | Ficha de una acción + calendario con días marcados. | `ticker`, `name`, `tags:[{text,color,cue}]`, `calendar:{year,month,marks:[{day,color,cue,label}]}` |
| `steps` | Línea de tiempo o proceso de 3 o 4 pasos. | `title`, `nodes:[{chip,text,color}]`, `cues:[…]` |
| `merge` | Dos bloques que se fusionan (compras, fusiones). | `chip`, `kicker`, `a`, `verb`, `b`, `result`, `aCue`, `bCue` |
| `payout` | Cifra + personas que cobran + nota citada. | `prefix`, `value`, `suffix`, `label`, `recipients`, `peopleLabel`, `note:{title,quote}`, `valueCue`, `recipientsCue`, `noteCue` |
| `equation` | A (signo) B: la conclusión en tres palabras. | `kicker`, `left`, `op` (`≠ = > < + × →`), `right`, `leftIcon`, `rightIcon` (`doc`, `person`, `bill`), `leftCue`, `opCue`, `rightCue`, `kickerCue` |
| `question` | Pregunta gigante, con sello de respuesta opcional. | `question` (usar `\n`, hasta 3 renglones cortos), `answer`, `answerCue` |
| `outro` | Cierre con marca, lema y aviso. Siempre última. | `pregunta` (obligatorio: la que se contesta en los comentarios), `brandLines: ["CIFRA","CLAVE"]`, `tagline`, `footnote` (fuente + fecha de los datos + «No es recomendación de inversión.») |

Consejos que salen de los videos ya hechos:
- Variar: no usar el mismo `type` dos veces seguidas, y no más de dos veces por video.
- Los textos grandes se achican solos para entrar, pero cortos quedan mejor: títulos de hasta
  22 letras, etiquetas de hasta 16.
- En `line`, entre 12 y 40 valores por serie; `drawDur` parecido a lo que dura la frase.
- Las cifras en pantalla van con formato español: `1.234,5`. Aclarar la moneda (`USD`).
- Redondear en la voz («casi ciento diecisiete mil») y dejar el número exacto en pantalla.

Los specs de `publicados/` sirven de modelo de guion; para los dibujos, mirar `lienzo/ejemplos/` (sección 1b).

---

## 5. Control de calidad (antes del render completo)

`lienzo/filmar.py hoja` saca los cuadros de cada escena y avisa textos pisados o cortados. Abrir
`$W/hoja.jpg` **y al menos tres cuadros a tamaño completo** (`filmar.py cuadro`). Revisar:

1. Nada se pisa, nada se corta, nada toca los bordes.
2. Cada número en pantalla es el de la fuente (comparar uno por uno) y coincide con lo que dice la voz.
3. Ortografía: tildes, `¿` y `¡`, nombres propios.
4. El gráfico de cada escena cambia cuando la voz lo nombra (revisar los `cue`).
5. La marca y la serie se ven arriba a la izquierda; el cierre tiene fuente y aviso.
6. Duración entre 25 y 45 segundos.
7. La voz dijo lo que dice el guion: `make_audio.py` terminó con `OIDO: N de N frases confirmadas`.
8. Están los dos llamados (sección 9): la flecha de like hacia la mitad y el cartel de seguir antes del cierre. `filmar.py hoja`
   incluye un cuadro de cada uno: que se lean y que no tapen nada.

Corregir y repetir hasta que esté limpio. Después del render, mirar la hoja del archivo final
(`render.py sheet`). El audio no se puede escuchar desde la sesión, pero `make_audio.py` lo controla
solo: transcribe cada frase con Whisper, la compara con el guion (y con el subtítulo, para cifras y
nombres) y, si no se entiende, graba otra toma y se queda con la mejor. En `oido.json` queda lo que
se oyó en cada frase. También informa el volumen (objetivo −14 LUFS).

---

## 6. Entrega

Dos archivos por video: `cifra-clave_AAAA-MM-DD_tema.mp4` y `cifra-clave_AAAA-MM-DD_tema_miniatura.jpg`.

**Orden del chat.** El dueño del canal quiere encontrar todo junto y al final: lo último del chat es el video, su
miniatura, su título y su descripción, sin nada mezclado en el medio.

1. Primero, un mensaje de notas, corto: qué se decidió, **fuentes** con enlaces y **verificado** (qué se comprobó contra
   la fuente y qué no se pudo comprobar).
2. Después, los dos archivos en un solo envío.
3. Pegado a los archivos, un mensaje solo con esto, cada cosa en su propio bloque para copiar:
   - **Título** (hasta 60 letras, con la cifra): listo para pegar en YouTube.
   - **Descripción** (2 o 3 renglones) + fuentes + «Contenido informativo. No es recomendación de inversión.
     Voz generada con IA.» (la licencia de la voz pide avisar que es sintética: no quitarlo).
   - **Hashtags**: 3 a 5, con `#Shorts` y `#finanzas`.
4. La respuesta final repite título y descripción y recuerda en una línea cómo se sube la miniatura (sección 8).

Después, guardar el spec (con su bloque `miniatura`) en `publicados/AAAA-MM-DD_tema.json`, `escenas.js` en `publicados/AAAA-MM-DD_tema/`, y agregar el video a
`registro.json` (son los únicos dos cambios que se suben a esta rama en una corrida normal):

```json
{"fecha": "2026-11-28", "serie": "HISTORIA", "tema": "corralito-250-por-semana",
 "titulo": "USD 250 por semana: así empezó el corralito hace 25 años", "cifra": "250",
 "miniatura": "USD 250 · POR SEMANA · ¿Y EL RESTO? · candado + banco · azul",
 "spec": "publicados/2026-11-28_corralito-250-por-semana.json",
 "fuentes": ["https://www.argentina.gob.ar/normativa/nacional/decreto-1570-2001-70355/texto", "..."]}
```

`miniatura` resume texto, dibujo y fondo: sirve para no repetir dibujo ni color respecto del video anterior.

---

**Rehacer un video.** Con el spec guardado alcanza: copiarlo a la carpeta de trabajo y correr
los pasos de la sección 1. Para cambiar el nombre del canal en videos viejos, editar `brand`,
`brandLines` y la frase de cierre en cada spec y volver a filmar.

---

## 7. Mejorar con las métricas

Cuando haya datos del canal (YouTube Studio o vidIQ), anotar en `aprendizajes.md` qué
ganchos, series y duraciones retienen más, y aplicar eso al elegir el próximo tema.
Las que importan en Shorts: porcentaje que **eligió ver** frente a los que deslizaron,
**porcentaje promedio visto**, la curva de retención (dónde se van), suscriptores ganados
por video y compartidos.

---

## 8. Miniatura (obligatoria en cada video)

Cada Short se entrega con su miniatura vertical: `cifra-clave_AAAA-MM-DD_tema_miniatura.jpg` (9:16, 2160×3840 px, JPG:
la medida que recomienda la ayuda de YouTube para Shorts; acepta JPG o PNG de hasta 50 MB y de 640 px de alto como mínimo).
Tiene el mismo estilo que las miniaturas de los videos largos del canal, para que se reconozca de un vistazo.

**Dónde se ve y cómo se sube.** Desde el 23/11/2026, según anunció YouTube, se puede subir una miniatura propia a los
Shorts de cualquier canal con la cuenta verificada (antes, solo a los del Programa de socios). La ayuda oficial
(support.google.com/youtube/answer/72431) dice que por ahora se sube solo desde la computadora:
**YouTube Studio → Contenido → Shorts → lápiz del video → Miniatura → Subir archivo → Guardar**. Si la opción todavía no
aparece en la cuenta, la alternativa es elegir un cuadro del video desde la app de YouTube en el celular.
La miniatura no se ve en el feed de Shorts (ahí el video arranca solo): se ve en la pestaña Shorts del canal, en la
búsqueda, en Inicio y en Suscripciones. Por eso el primer segundo del video sigue siendo el gancho, y la miniatura
trabaja en todos los otros lugares. Al ser 9:16 con todo lo importante al centro, en principio también sirve de portada
en Instagram y TikTok (sus medidas no se comprobaron).

**Cómo se hace.** Se agrega un bloque `miniatura` al `spec.json` y se corre `miniatura.py` (paso final de la sección 1):

```json
"miniatura": {"etiqueta": "ARGENTINA · 2001", "prefijo": "USD", "cifra": "250", "abajo": "POR SEMANA",
              "pregunta": "¿Y EL RESTO?", "dibujo": "candado", "dibujo2": "banco", "fondo": "azul",
              "titulo": "USD 250 por semana: así empezó el corralito hace 25 años"}
```

| Campo | Qué es |
|---|---|
| `cifra` | **Obligatorio.** La cifra gigante: la misma del gancho del video. Mejor hasta 7 caracteres (`250`, `-10`, `4,3`); una larga como `116.945` queda chica: redondear. |
| `prefijo`, `sufijo` | La unidad, en chico junto a la cifra: `USD`, `%`, `DÍAS`, `AÑOS`. |
| `arriba`, `abajo` | Una línea corta antes o después de la cifra. Entre las dos y la cifra, **3 a 5 palabras** en total. |
| `pregunta` | Hasta 3 palabras entre `¿` y `?`. Abre la curiosidad que el video responde. Va casi siempre. |
| `etiqueta` | El contexto en 2 o 3 palabras: país y año, empresa, índice. |
| `dibujo` | Uno de: `candado`, `banco`, `billete`, `moneda`, `alcancia`, `bolsa`, `tarjeta`, `sube`, `baja`, `grafico`, `calendario`, `reloj`, `documento`, `capitolio`, `casa`, `barril`, `lupa`, `lingotes`, `porcentaje`. O uno propio: `{"svg": "<path .../>"}` con formas simples en un cuadro de 200×200. |
| `dibujo2` | Opcional: un segundo dibujo, chico, arriba a la derecha. |
| `fondo` | `azul` (el de siempre), `violeta`, `verde` o `rojo` (caídas y alertas). |
| `titulo` | Opcional: el título de YouTube, para verlo sobre la miniatura en la hoja de control. |

Los textos salen siempre en mayúsculas: escribirlos con sus tildes. `python3 kit/miniatura.py dibujos $W` muestra todos los dibujos.

**Reglas.** Salen de la guía oficial de YouTube sobre miniaturas y títulos, de los análisis de miniaturas publicados en
2026 (vidIQ y otros; son orientativos, no datos oficiales) y de las reglas del canal:

1. **Una sola idea**: una cifra gigante, pocas palabras y un dibujo. Con 3 a 5 palabras rinde mejor; con 6 o más, los
   análisis muestran menos clics.
2. **Se tiene que leer en chico**: en el celular la miniatura mide lo que una estampilla. Letra gruesa y nada de texto fino.
3. **Mucho contraste**: cifra clara sobre fondo oscuro y saturado (el script exige 7:1 o más).
4. **Miniatura y título son un par**: la miniatura suma una pregunta o un dato que el título no dice; no lo copia.
5. **Todo lo importante al centro**: según la ayuda de YouTube, en Inicio, Explorar y Suscripciones los Shorts se
   muestran en 4:5, y sobre el borde de abajo YouTube escribe el título. El script marca la zona segura.
6. **Mismo estilo, distinta cada día**: se mantiene la plantilla, pero se cambian el dibujo y el fondo respecto del
   video anterior (mirar el campo `miniatura` de `registro.json`).
7. **Honesta**: la cifra es una que el video dice y muestra. Sin promesas ni consejos («conviene», «va a subir»), sin
   personas, sin logos ni marcas, sin insinuar delitos. Una miniatura que promete lo que el video no cumple hace que la
   gente se vaya enseguida, y eso le quita alcance al video; YouTube además puede rechazar miniaturas que violen sus normas.

**Control (antes de entregar).** El script revisa solo la zona segura, los tamaños mínimos, que nada se pise y el
contraste; si algo falla termina en «MINIATURA: REVISAR». Los «AVISO» (mucho texto, o una cifra que no aparece en el
video) hay que leerlos y corregirlos. Después hay que abrir `miniatura_prueba.jpg` y mirar: (1) en el tamaño más chico se lee la cifra y se entiende el dibujo; (2) el recorte 4:5 no
corta nada importante; (3) en gris la cifra se separa del fondo; (4) ortografía y tildes; (5) no dice nada que el video
no diga.

**Medir.** En YouTube Studio la miniatura se juzga con el «porcentaje de clics de las impresiones» de las fuentes donde
se ve (búsqueda, páginas del canal, Inicio), no con las vistas del feed de Shorts. Según vidIQ, «Probar y comparar» no
está disponible para Shorts: para comparar estilos, cambiar una sola cosa por vez y anotar el resultado en `aprendizajes.md`.

---

## 9. Llamados a la acción: like y seguir (en cada video)

Desde el 03/12/2026 cada Short lleva dos flechas, de unos dos segundos cada una, que invitan a dar like y a seguir el
canal. Las pidió el dueño del canal. Son solo gráficas: la voz no las dice, así no se corta la explicación.

**Cómo se ponen.** Dos escenas del `spec.json` llevan los campos `cta` y `ctaCue`:

```json
{"type": "steps", "...": "...", "cta": "like",   "ctaCue": 2},
{"type": "merge", "...": "...", "cta": "seguir", "ctaCue": 2}
```

| Campo | Qué es |
|---|---|
| `cta` | `"like"`: un corazón y una flecha que apunta a la derecha, hacia el botón de «me gusta». `"seguir"`: un cartel «SÍGUENOS» con una flecha hacia abajo, hacia la fila del canal. |
| `ctaCue` | El subtítulo de esa escena en el que aparece (0, 1, 2…, igual que los demás `…Cue`). |
| `ctaDur` | Opcional. Cuánto dura, en segundos: 2.4 por defecto (se ve unos 2 s). Nunca pasa del final de la escena. |
| `ctaY` | Opcional, solo para `like`: la altura a la que apunta la flecha (1035 por defecto). |
| `ctaText` | Opcional: otro texto en lugar de «LIKE» o «SÍGUENOS». |

**Dónde van.**
- `like`: hacia la mitad del video (entre el 35% y el 60%), en una escena de 4 segundos o más, cuando ya se dijo la
  primera cifra fuerte.
- `seguir`: en la última escena de contenido, la anterior al cierre, cuando ya se oyó la conclusión.
- Nunca en la primera escena (es el gancho) ni en el cierre (ahí la voz ya dice «Síguenos»). Una sola vez cada uno y con
  3 segundos o más entre los dos.
- Mejor que no empiecen justo cuando aparece la cifra principal de la escena: elegir un `ctaCue` anterior o posterior.
- Revisar en la hoja que estén los dos, que se vean unos 2 segundos y que no caigan en el gancho ni en el cierre.

**Para que no tapen nada.** La flecha de like ocupa una franja de 330×125 px contra el borde derecho, a la altura de `ctaY`: mientras dura,
no poner ahí textos ni cifras (o mover `ctaY`). El cartel de seguir va debajo de la fuente del dato, en una franja sin texto.

**Dónde están los botones (por qué las flechas apuntan ahí).** El mismo video se sube a YouTube, Instagram y TikTok, así
que cada flecha apunta a una zona que sirve en las tres:
- *Like.* En las tres apps está en la columna de botones del borde derecho, en la mitad de abajo de la pantalla. En
  YouTube Shorts es el primero de la columna (el pulgar) y justo debajo está «no me gusta». En Instagram Reels el corazón
  también es el primero. En TikTok primero está la foto del perfil con el «+» de seguir y debajo el corazón. Por eso la
  flecha apunta a la parte de arriba de la columna (altura 1035 sobre 1920): en YouTube cae en el like y nunca en el «no me
  gusta»; en TikTok, entre el «+» y el corazón; en Instagram, apenas arriba del corazón.
- *Seguir.* En YouTube («Suscribirse») y en Instagram («Seguir») el botón está abajo a la izquierda, al lado del nombre
  del canal: la flecha hacia abajo lo señala. En TikTok en ese lugar está el nombre de la cuenta (tocarlo lleva al perfil)
  y el «+» de seguir queda a la derecha, donde apunta la flecha de like. El cartel dice «SÍGUENOS», que vale para las tres.
- Las alturas son aproximadas. Salen del orden de los botones en cada app y de las guías de zonas seguras publicadas en
  2026 (por ejemplo, las mediciones de la plantilla de anuncios de TikTok ubican la columna de los 840 px hacia abajo;
  Google y Meta solo publican márgenes para anuncios). Ninguna guía da la posición exacta de cada botón y cambia un poco
  de un teléfono a otro: no se midió sobre capturas de pantalla reales. Si el dueño del canal avisa que una flecha cae
  corrida, se corrige con `ctaY` y se anota acá el valor nuevo.

**Control.** `filmar.py hoja` agrega un cuadro en medio de cada llamado. Revisar que se lean, que no
tapen texto ni cifras y que el de like no se mezcle con otra flecha de la escena (por ejemplo, el `→` de una `equation`).

**Medir.** Comparar en YouTube Studio los «me gusta» y los suscriptores ganados por cada mil vistas, y el porcentaje
promedio visto, entre los videos con flechas y los anteriores (hasta el 02/12/2026 no las tenían). Anotarlo en
`aprendizajes.md`.

---

Fuentes tipográficas: Anton e Inter, bajo SIL Open Font License 1.1 (ver `fonts/`).
Voz: Chatterbox multilingüe (Resemble AI, licencia MIT), con acento tomado de OpenSLR 61 (CC BY-SA 4.0); ver `voces/LEEME.md`.
Voz de reserva: Supertonic 3 (Supertone Inc., licencia BigScience OpenRAIL-M: admite uso comercial y pide avisar
que el contenido es generado por máquina) mediante `sherpa-onnx` (Apache 2.0).
Control de pronunciación: Whisper large-v3-turbo (OpenAI, licencia MIT) mediante `sherpa-onnx`.
Voz de los videos hasta el 23/11/2026: Kokoro (Apache 2.0) mediante `kokoro-onnx`.
