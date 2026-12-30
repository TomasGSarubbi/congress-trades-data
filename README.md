# Pregunta Clave · kit de Shorts

Todo lo necesario para producir un Short vertical (1080×1920, 30 fps, 25–45 s) del canal
**Pregunta Clave — «Lo que todos buscan, explicado simple.»**: cada video responde, de forma muy gráfica,
una de las preguntas que más se buscan en Google. Voz, gráficos animados, subtítulos y miniatura, sin
servicios pagos. Se escribe un archivo `spec.json` (el guion + qué gráfico va en cada escena) y el kit hace el resto.

Es el mismo kit de **Cifra Clave** (rama `shorts-kit`: misma voz, mismo motor, mismo estilo de miniaturas), con otra
marca y otra guía editorial. Esta rama (`preguntas-kit`) es independiente: no toca `main`, `shorts-kit` ni `largos-kit`.
El nombre del canal es provisorio: si cambia, se cambian `brand`, `brandLines` y la frase de cierre (secciones 3 y 4).

| Archivo | Para qué |
|---|---|
| `setup.sh` | Prepara una sesión nueva (voz, fuentes, Chrome). Correrlo siempre primero. |
| `make_audio.py` | Voz (Chatterbox, `AR1`, acento argentino) + control automático de pronunciación + tiempos de cada subtítulo. |
| `engine.html` | Motor de escenas animadas. No se edita para un video normal. |
| `lienzo/` | **Escenas 3D con Quique** (`mundo.js`, desde el 29/12/2026), textos, música y efectos, control y filmación. Sección 1b. |
| `hf/` | Gráficos con HyperFrames: solo respaldo. |
| `render.py` | Motor anterior (respaldo) y hoja de contactos del video final (`sheet`). |
| `miniatura.py` | Hace la miniatura vertical (9:16) de cada video y su hoja de control (sección 8). |
| `publicados/` | El spec de cada video ya hecho de este canal. Permiten rehacer un video (por ejemplo, si cambia el nombre del canal). |
| `ejemplos/` | Tres specs de Cifra Clave, solo como modelo de cómo se escriben las escenas (`stat`, `line`, `steps`, `bars`, `question`…). Su tema y su cierre no se copian. |
| `registro.json` | Qué videos ya se hicieron (para no repetir temas). |
| `aprendizajes.md` | Qué funcionó y qué no según las métricas del canal. Leer antes de elegir tema. |
| `fonts/` | Anton e Inter (licencia OFL), por si la sesión no las trae instaladas. |

---

## 1. Producir un video, paso a paso

```bash
git clone --depth 1 --single-branch -b preguntas-kit https://github.com/TomasGSarubbi/congress-trades-data kit
bash kit/setup.sh                       # termina con "LISTO"; si dice "HAY FALTANTES", frenar y avisar
W=trabajo; mkdir -p $W
# escribir $W/spec.json (secciones 2 a 4) y su bloque "miniatura" (sección 8)
python3 -I kit/make_audio.py $W/spec.json $W              # voz + control: "OIDO: N de N", sin "AVISO VOZ"
# escribir $W/escenas.js: los dibujos de cada escena (sección 1b)
python3 kit/lienzo/filmar.py hoja $W                      # "CONTROL OK"; mirar $W/hoja.jpg y corregir
python3 kit/lienzo/filmar.py cuadro $W 3.2 12.5 20        # mirar $W/cuadros/ a tamaño completo
python3 kit/lienzo/filmar.py video $W pregunta-clave_AAAA-MM-DD_tema.mp4    # unos 5 minutos, en segundo plano; tiene que terminar en "OK"
python3 kit/render.py sheet pregunta-clave_AAAA-MM-DD_tema.mp4 $W/final.jpg     # mirar el archivo final
python3 kit/miniatura.py $W/spec.json $W pregunta-clave_AAAA-MM-DD_tema_miniatura.jpg   # "MINIATURA OK"; mirar $W/miniatura_prueba.jpg (sección 8)
```

Los gráficos son **escenas 3D** hechas con `lienzo/mundo.js` (sección 1b). HyperFrames (`hf/`) y el motor anterior (`engine.html`) quedan solo como respaldo.

- Si `make_audio.py` deja un `AVISO VOZ`, esa frase no se entendió: reescribirla en `tts` (otra palabra,
  otro orden, o unirla con la frase vecina) y volver a correr. No se filma con avisos pendientes,
  salvo que lo único distinto sea un nombre propio que quedó bien dicho.
- Si cambia una frase (`tts` o `caps`): volver a correr desde `make_audio.py`.
- Si cambia solo un gráfico: corregir `escenas.js` y volver a correr `filmar.py hoja`.
- Un solo render completo por video: los errores se cazan antes, en los cuadros de revisión.
- La miniatura es obligatoria: ningún video se entrega sin ella. Su bloque `miniatura` se escribe en el mismo `spec.json`;
  cambiarlo no obliga a rehacer ni el audio ni el video.


---

## 1b. Escenas 3D con Quique (el estilo del canal desde el 29/12/2026)

**Esta sección manda sobre cualquier texto anterior, también el de la tarea, que hable de «escenas ilustradas» o de «dos ejemplos».** El dueño aprobó este estilo el 29/12/2026.

El dueño pidió «mejor visual al video en general» porque el canal tiene poca interacción, y señaló que el de parejas anda mejor. Lo que tiene ese canal y
a este le faltaba: **alguien a quien le pasa algo**. Desde ahora cada video es una historia corta en un mundo 3D de plastilina, protagonizada por
**Quique**, el personaje del canal (buzo violeta y un «?» de rulo), que descubre la respuesta metiéndose en ella. Reemplaza a los dibujos planos con fondo.

**Antes de escribir, mirar** `kit/lienzo/ejemplos/dedos-arrugados.jpg` (así se tiene que ver) y leer `dedos-arrugados.js` y `.json` (así se escribe).
Es modelo de nivel, no plantilla: no se copian sus escenarios ni sus chistes.

**Qué se escribe a mano:** `$W/escenas.js`, con una escena por cada una del `spec.json`, en el mismo orden, y la miniatura:

```js
import * as B from '/lienzo/base.js'; import * as M from '/lienzo/mundo.js';
const {c,W,H,T,tag,pie,ez,sp,pop,lerp,clamp,Easing}=B,{X,pon,mat,bola,caja,cilindro,tubo,grupo,escala}=M;     // X = three.js completo
export const musica='bento_warm';                                 // editorial_pulse, minimal_pad, cyber_grid, docu_drone, bento_warm, finance_drive
const s1=M.mundo({fondo:['#2FB7C9','#8BE4E0'],piso:'#F7D9A8',centro:1040},e=>{      // 1) se arma una sola vez
  const k=M.quique();pon(e,k.g,-.4,0,0);const p=pon(e,M.patito(),1.3,0,.6);
  return (l,q,d,cam)=>{                                            // 2) se mueve en cada cuadro; l = segundos desde que empezó la escena
    k.pose({l,cara:l<q[1]?'duda':'sorpresa',mira:[1,-.2],izq:'cadera',der:l<q[1]?'menton':'senala',gestoDer:'senala'});
    M.camara(cam,[lerp(-.5,.5,l/d),2.6,10],[0,1.8,0])}});         //    dónde está la cámara y qué mira
export const escenas=[
 {quieta:true,entra:'circulo',colorEntra:'#2A1166',efectos:q=>[[q[1],'pop',.5]],
  dibujo(l,q,d){s1.pinta(l,q,d);                                   // 3) el mundo, y encima los textos
   T('LO HACE',540,240,150,{p:pop(l,0,.7)});T('TU CUERPO',540,440,240,{p:pop(l,q[1]),color:'#FFD23F'});pie('Fuente: …',1515)}}];
export const miniatura=()=>{…};                                    // 4) la miniatura (sección 8)
```

- **Los tiempos salen de `q`**: `q[0]`, `q[1]`… es el segundo en que empieza cada subtítulo de la escena. No escribir segundos fijos.
- **Lo pone solo la página**: la marca, los subtítulos (a 1430 px de alto), los textos del cierre y la transición (`corte`, `destello`, `barrido`, `circulo`, `telon`).
  Va siempre `quieta:true`: la cámara 3D ya se mueve. En `outro` va solo el mundo, con `centro:1130` y la cámara a unos 14 de distancia.
- **Medidas:** Quique mide 3 de alto (3,9 con el rulo) y pisa en y=0. Con la cámara a 10 se ven unas 4,4 unidades de ancho: lo importante va entre x=-1.9 y x=1.9.

**Quique** (`k.pose({...})`, todos opcionales menos `l`):
| Campo | Valores |
|---|---|
| `cara` | `feliz`, `risa`, `sorpresa`, `duda`, `enojo`, `asco`, `susto`, `triste`, `dormido`, `orgullo`, `serio`, `genio`; `habla:true` mueve la boca |
| `izq`, `der` | la mano de cada lado de la pantalla: `abajo`, `arriba`, `cadera`, `pecho`, `frente`, `saludo`, `cabeza`, `menton`, `senala`, `abierta`, o un punto `[x,y,z]` medido desde sus pies (a la izquierda, x negativa) |
| `gestoIzq`, `gestoDer` | `suelta`, `abierta`, `puno`, `senala`, `pinza` |
| `mira` | `[x,y]` de -1 a 1: hacia dónde miran los ojos. Siempre a lo que importa en la escena |
| `giro`, `cabeceo`, `ladeo`, `cuerpo` | giros de la cabeza y del cuerpo, en radianes |
| `salto`, `aplasta`, `camina`, `sinPies` | altura del salto, aplastarse 0..1, pasos (8 es un trote), ocultar los pies (en agua o detrás de algo) |

No se cambia su diseño de un video a otro: piel, buzo violeta y rulo «?» son lo que hace reconocible al canal. Sí se le suman cosas (casco, linterna, capa, paraguas):
se agregan a `k.cab` (cabeza) o a `k.cu` (cuerpo) con `pon`. Nunca se lo parece a una persona real.

**Piezas de `mundo.js`:** `bola`, `caja` (bordes redondos), `pastilla`, `cilindro`, `rosca`, `torno` (perfil que gira), `tubo`, `extruido`, `grupo`, `interrogacion`, `mano` (grande, con
`userData.arruga` y `userData.gesto`), `jabon`, `patito`, `banera`, `espuma`, `rueda`, `caida` (lluvia, copos, confeti), `azulejos`. `mat(color,{b:brillo,r:rugosidad,metal,luz:true,a:transparencia})`.
**Lo que falte se arma en `escenas.js`** con tres a diez piezas simples, redondeadas y gordas. `m.xy(obj)` da el pixel de un objeto, para ponerle un texto al lado.
La sorpresa en negro: `M.enNegro(obj,true)` y un `T('?',…)` encima; `M.enNegro(obj,false)` la revela, con destello blanco.

**Cómo se arma una buena escena**
1. **Que a Quique le pase algo.** No señala un gráfico: aprieta el botón, se le escapa el jabón, se le mueve el piso. La explicación se ve en lo que le pasa.
2. **Una idea se vuelve un objeto.** «Los nervios dan la orden» es un botón rojo con un cable; «los vasos se achican» es un piso que baja. Que la comparación sea fiel al dato.
3. **Un chiste visual por escena**, sin cargar a nadie: cara de susto, algo que rebota, un objeto con ojos. El tono es de dibujo animado, el dato sigue siendo serio.
4. **La cara cambia al menos una vez por escena**, justo cuando la voz da la novedad.
5. **Escenario y paleta distintos en cada escena** y respecto del video anterior (mirar `publicados/`): baño, sala de mando, interior del cuerpo, calle con lluvia, espacio, cocina.
6. Título de 160 a 700 px de alto, acción de 700 a 1330, subtítulo a 1430, fuente a 1515. Debajo de 1590 no va texto. El cuadro 0 ya muestra la situación completa.
7. Los números salen de los datos del spec, con su escala; nunca a ojo. Una forma suelta puede parecer otra cosa: mirar cada cuadro como si no se supiera el tema, y si se presta a
   doble sentido, cambiarla (un dedo gigante solo se cambió por un corte de piel).
8. **Efectos:** whoosh, pop, click, keystroke, marker, riser, sub_drop, chime, radar_ping, paper_flip, data_tick, glitch, shutter, stamp. De uno a tres por escena.

**Control.** `filmar.py hoja` saca `$W/hoja.jpg` y avisa textos pisados, cortados o chicos: tiene que decir «CONTROL OK». Mirar la hoja y tres cuadros a tamaño completo
(`filmar.py cuadro $W 3.2 12.5 20`): que se entienda sin sonido, que nada tape la cara de Quique cuando reacciona y que las manos lleguen a lo que agarran.
`filmar.py video` tarda unos 5 minutos en 4 núcleos (cada cuadro se dibuja con luz y sombras): correrlo en segundo plano y esperar a que termine en «OK».

**Respaldo.** Si el 3D no arranca después de un reintento, hacer las escenas planas del 25/12/2026: fondos de `base.js` y dibujos de `arte.js`, con los ejemplos `petroleo` y
`agujero-negro` como modelo, y avisarlo en las notas. Motor 3D: three.js 0.188 (MIT, en `lienzo/motor/three/`). Tiempos y sonido: `doorlessai/explainer-video` (MIT, en `lienzo/motor/`).

---

## 2. Guía editorial

**Canal.** Curiosidad general en español para cualquier persona. Cada video responde **una pregunta** que mucha gente
escribe en Google, en 30 segundos y con dibujos y gráficos: primero la respuesta corta, después el porqué y un dato
que sorprende. Español neutro de Latinoamérica: sin voseo, sin «vosotros», sin modismos de un solo país.

**De dónde sale la pregunta («lo más buscado»).** En este orden:

1. **Tendencias del día.** Abrir los listados diarios de Google Trends de dos o tres países de habla hispana:
   `https://trends.google.com/trending/rss?geo=AR` (cambiar `AR` por `MX`, `ES`, `CO`, `CL`, `PE`). Casi todo va a ser
   fútbol, famosos y noticias: eso se descarta. Sirve cuando detrás de una tendencia hay una pregunta que se puede
   explicar y que no envejece. Ejemplos: tendencia «eclipse» → «¿Por qué hay eclipses?»; «cambio de hora» → «¿Por qué
   se cambia la hora?»; «aurora boreal» → «¿Qué es una aurora boreal?».
2. **Listas oficiales de Google.** «El Año en Búsquedas» (`https://trends.withgoogle.com/year-in-search/` y las notas del
   blog oficial de Google de cada país) publica cada diciembre las listas «¿Por qué…?», «¿Qué es…?», «¿Cómo…?» y «¿Qué
   significa…?». Buscar la edición más reciente y elegir de ahí.
3. **Reserva** (abajo): preguntas de siempre. Usar la primera de la serie del día que no esté en `registro.json`.

Anotar en la entrega y en el registro de dónde salió (`origen`). **Lo que se dice sobre la búsqueda tiene que ser cierto:**
- Si salió de una lista oficial de Google o de las tendencias de hoy, el video puede decir «una de las preguntas más
  buscadas en Google» (y el cierre nombra la lista: «Año en Búsquedas 2025, Google»).
- Si salió de la reserva, se dice «una pregunta que todos nos hicimos alguna vez» o nada. No se inventan puestos ni
  cantidades de búsquedas («la número uno», «millones la buscan») sin una fuente abierta hoy.

**Series.** Una por día de la semana (hora de Buenos Aires). El nombre va en `series` y aparece junto a la marca.

| Día | `series` | De qué trata | Fuente típica |
|---|---|---|---|
| Lunes | `¿POR QUÉ?` | El porqué de algo cotidiano o de la naturaleza. | Agencias científicas, universidades |
| Martes | `¿QUÉ ES?` | Una palabra o una cosa que mucha gente busca. | Enciclopedias, organismos oficiales |
| Miércoles | `¿CÓMO FUNCIONA?` | Un aparato, un proceso o el cuerpo, paso a paso. | Organismos técnicos, museos de ciencia |
| Jueves | `EN TENDENCIA` | La pregunta que salió de las tendencias de la semana. | Google Trends + una fuente experta |
| Viernes | `¿CUÁNTO?` | Una cantidad que sorprende: distancias, tamaños, tiempos. | Datos oficiales o cálculo propio |
| Sábado | `¿MITO O VERDAD?` | Una creencia popular puesta a prueba. | Estudios y organismos reconocidos |
| Domingo | `¿DE DÓNDE VIENE?` | El origen de una palabra, una costumbre o una fecha. | RAE, historiadores, instituciones |

Si el día tiene una tendencia muy buena (paso 1), va primero aunque no sea jueves: se le pone la serie que mejor le
quede y se dice en la entrega.

**Cómo elegir.** Sirve si cumple las cinco:
1. Es una pregunta que la gente busca de verdad (pasos 1 a 3), dicha con las palabras con que se busca.
2. Tiene una respuesta clara y aceptada, que se puede comprobar hoy en una fuente seria.
3. Se explica en 30 segundos sin simplificar hasta mentir.
4. Se puede dibujar con las escenas de la sección 4 y tiene al menos una cifra para mostrar.
5. No está en `registro.json` (las preguntas no se repiten nunca; el mismo tema, no antes de 60 días).

**Reserva.**
- `¿POR QUÉ?`: ¿por qué el cielo es azul? · ¿por qué el mar es salado? · ¿por qué bostezamos y se contagia? · ¿por qué
  los gatos amasan? · ¿por qué se calienta el celular? · ¿por qué no hay luz en el espacio? · ¿por qué suenan las
  tripas? · ¿por qué se extinguieron los dinosaurios? · ¿por qué la Luna cambia de forma? · ¿por qué hay estaciones? ·
  ¿por qué lloramos al cortar cebolla? · ¿por qué los aviones dejan una estela blanca? · ¿por qué se arrugan los dedos
  en el agua? · ¿por qué el hielo flota?
- `¿QUÉ ES?`: ¿qué es un capibara? · ¿qué es un agujero negro? · ¿qué es la inteligencia artificial? · ¿qué es un año
  luz? · ¿qué es el ADN? · ¿qué es una aurora boreal? · ¿qué es El Niño? · ¿qué es un eclipse? · ¿qué es la nube
  (informática)? · ¿qué es un año bisiesto? · ¿qué es el efecto invernadero?
- `¿CÓMO FUNCIONA?`: ¿cómo funciona el wifi? · ¿cómo vuela un avión? · ¿cómo funciona el GPS? · ¿cómo funciona un
  microondas? · ¿cómo se forma un arcoíris? · ¿cómo se forman los rayos? · ¿cómo funciona una vacuna? (solo el mecanismo
  general) · ¿cómo funciona un código QR? · ¿cómo se hace el vidrio? · ¿cómo funciona un panel solar?
- `¿CUÁNTO?`: ¿cuánto tarda la luz del Sol en llegar? · ¿cuántos huesos tiene el cuerpo humano? · ¿cuánta agua hay en la
  Tierra? · ¿cuánto mide el Everest? · ¿cuántos países hay en el mundo? · ¿cuántas estrellas se ven a simple vista? ·
  ¿cuánto pesa una nube? · ¿cuántos idiomas se hablan en el mundo? · ¿a qué distancia está la Luna?
- `¿MITO O VERDAD?`: ¿usamos solo el 10% del cerebro? · ¿la Gran Muralla se ve desde el espacio? · ¿los toros odian el
  rojo? · ¿un rayo no cae dos veces en el mismo lugar? · ¿los peces dorados tienen tres segundos de memoria? · ¿el
  pelo crece más fuerte si se afeita? · ¿los camellos guardan agua en la joroba? · ¿los murciélagos son ciegos?
- `¿DE DÓNDE VIENE?`: ¿por qué se llaman Países Bajos? · ¿por qué febrero tiene 28 días? · ¿de dónde viene la arroba? ·
  ¿por qué la semana tiene siete días? · ¿de dónde viene «OK»? · ¿por qué se dice «aló» u «hola» al teléfono? · ¿de dónde
  vienen los nombres de los meses? · ¿por qué el teclado empieza con QWERTY?

**Reglas que no se negocian.** Existen porque el canal vive de que le crean, y porque YouTube no monetiza contenido
repetido, de plantilla ni engañoso.
- **Todo dato tiene fuente abierta en esta sesión**: agencias científicas (NASA, ESA, NOAA), organismos oficiales,
  universidades, museos, enciclopedias reconocidas, la RAE; o sale de un **cálculo hecho con código** con los supuestos
  a la vista. Mejor dos fuentes que coincidan. Si no se puede verificar, no se usa; si era el dato central, se cambia de pregunta.
- **Nunca inventar** datos, citas, fechas ni nombres. Si la ciencia no tiene una respuesta única, se dice («la
  explicación más aceptada es…») o se elige otra pregunta.
- **Salud: solo cómo funciona el cuerpo.** Nada de enfermedades, síntomas, diagnósticos, tratamientos, medicamentos,
  dietas ni «qué hacer si…». Si la pregunta más buscada del día es de ese tipo, se pasa a la siguiente.
- **Tampoco entran:** política y elecciones, guerras y conflictos, religión, tragedias y muertes recientes, delitos,
  chismes o vida de famosos, apuestas, contenido para adultos, ni consejos legales o de dinero (de eso se ocupa Cifra Clave).
- **Sin personas reales** en dibujos ni fotos; **sin logos ni marcas**, incluido el de Google. A Google se lo nombra
  solo como fuente del dato de búsqueda; el canal no se presenta como de Google ni asociado a Google.
- **Apto para todo público**, sin sustos ni imágenes desagradables.
- **La voz no es un experto.** No dice «soy» ni «en mi experiencia».
- **Cada video es distinto:** otra pregunta, otro guion, otra combinación de escenas. Nada de repetir la misma plantilla.

---

## Gancho y cierre (obligatorio desde el 26/12/2026)

Lo pidió el dueño: «no hay hooks en los videos», «la última te volará la mente y mostrar como un signo de pregunta y la imagen que vas a mostrar después en negro»,
«siempre terminar el video llevando a la persona a interactuar». **Esta sección manda sobre cualquier otra que diga algo distinto del gancho o del cierre.**
Modelo completo: `lienzo/ejemplos/gancho-ferrari` (`.json`, `.js` y `.jpg`). Se copia el mecanismo, no el tema, los textos ni los dibujos.

**1. El gancho (primera escena, hasta 7 segundos y 24 palabras).** Dos partes en una sola frase:
- *qué va a ver*, concreto y con el tema en las primeras palabras (nada de saludos ni de presentar el canal);
- *qué queda guardado*: algo que se muestra en negro con un «?» y que recién se responde cerca del final.

Orden de este canal: gancho con la intriga → la pregunta en pantalla antes del segundo 4 (puede aparecer escrita mientras la voz termina el gancho) → la respuesta corta antes del segundo 10 → el porqué → **lo guardado** → cierre.
La respuesta corta no se esconde: lo que se guarda es *otro* dato, el más raro, prometido en el gancho.
Formas para alternar:
| Forma | Ejemplo |
|---|---|
| Dato + algo guardado | «Tu cerebro pesa un kilo y medio y gasta como un gigante, y lo que hace cuando duermes es lo más raro.» |
| Lista con la última guardada | «Hay tres cosas que hacen que el mar sea salado, y la última está en el fondo.» |
| Lo ves todos los días | «Esto lo ves todos los días, y casi nadie sabe por qué pasa.» + silueta |
| Adivina | «Este animal duerme de pie, y no es el que piensas.» |
| Mito | «Te lo dijeron mil veces, y una parte es mentira.» |

(Los ejemplos muestran la forma: cada dato se verifica como siempre.)

**2. La sorpresa en negro.** El dibujo que se va a revelar aparece como silueta con un «?» **desde el cuadro 0**, y crece cuando la voz lo anuncia:
en las escenas 3D, `M.enNegro(objeto,true)` con un `T('?',…)` encima, y `M.enNegro(objeto,false)` para revelarlo (sección 1b). Tiene que ser un dibujo de una
sola pieza (no un texto ni un cartel) y no adivinarse a la primera: si la silueta regala la respuesta, elegir otro objeto.

**3. Sostener la intriga.** En las listas, `B.contador(n)` pone 1 · 2 · ? arriba a la derecha en cada escena del medio (`B.contador(3,3,true)` al revelar). Justo antes de la revelación va
una escena corta que la vuelve a prometer con una pista nueva («Y lo tercero ni siquiera es un auto»), otra vez con la silueta. La revelación cae entre el 60% y el 80% del video,
con destello, golpe de sonido y el mismo dibujo a color. Nada de resumen después: revelación, remate y cierre.

**4. Prometer solo lo que se cumple.** Lo guardado es de verdad lo más sorprendente del video. Si no sorprende, se cambia el orden o el tema. «Te va a volar la cabeza» y parecidas, como mucho una vez por semana.

**5. El cierre pide un comentario (siempre).** La escena `outro` lleva `"pregunta"` (hasta 2 renglones de 16 letras, separados con `\n`): la página la dibuja gigante, con el cuadro «DÉJALO EN LOS
COMENTARIOS» y el cartel de seguir. La voz hace esa pregunta, invita a contestarla y termina en «síguenos en Pregunta Clave». `"comenta"` cambia el texto del cuadro (hasta 26 letras).
La pregunta se contesta en una o dos palabras, sin saber del tema, sale de lo que se acaba de ver y cada uno tiene una respuesta distinta.
Ejemplos: «¿Eres de dormir poco o mucho?», «¿Perro o gato?», «¿Qué pregunta respondemos mañana?» (esta última, como mucho una vez cada dos semanas). Nunca preguntar por la salud de nadie.
No sirven «¿qué te pareció?», «¿lo sabías?» ni pedir comentarios a cambio de algo.

**6. Variar.** Anotar en `registro.json` el campo `gancho` (forma y primera frase) y `pregunta_cierre`. No repetir la forma del video anterior, ni la misma pregunta de cierre en 30 días.
YouTube no monetiza lo que parece hecho con plantilla.

**Control.** `filmar.py hoja` revisa el largo del gancho y que el cierre pregunte e invite a comentar («AVISO GUION»). Lo que no puede revisar, mirarlo: ¿el cuadro 0 da ganas de quedarse sin sonido?
¿Se ve la silueta? ¿La respuesta es distinta de lo que uno esperaba?

---

## 3. El guion

- **70 a 95 palabras** en total, 6 a 8 escenas, la última siempre `outro`.
- **Gancho y cierre:** como dice la sección «Gancho y cierre»; la cifra o la intriga, en los primeros dos segundos.
- **La respuesta corta llega antes del segundo 10.**
- `stat` con `dots` enciende siempre todos los puntos (no sirve para «59 de 100»: usar `split` o `people` con `mark`), y el sello `answer` de `question` queda tapado por los subtítulos: mejor no usarlo. Después viene el porqué, paso a paso, y un dato que sorprende.
- Frases cortas. Una idea por escena. Cada frase cambia algo en pantalla.
- Cierre: la pregunta para comentar y el final «síguenos en Pregunta Clave». El lema del canal ya no se dice: puede ir en la descripción.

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
{"brand": "PREGUNTA CLAVE", "series": "¿POR QUÉ?",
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
| `outro` | Cierre con marca, lema y aviso. Siempre última. | `pregunta` (obligatorio: la que se contesta en los comentarios), `brandLines: ["PREGUNTA","CLAVE"]`, `tagline` (`"Lo que todos buscan, explicado simple."`), `footnote` (fuente + «Voz generada con IA.») |

Consejos que salen de los videos ya hechos:
- Variar: no usar el mismo `type` dos veces seguidas, y no más de dos veces por video.
- Los textos grandes se achican solos para entrar, pero cortos quedan mejor: títulos de hasta
  22 letras, etiquetas de hasta 16.
- En `line`, entre 12 y 40 valores por serie; `drawDur` parecido a lo que dura la frase.
- Las cifras en pantalla van con formato español: `1.234,5`, siempre con su unidad (km, °C, años, %).
- Escenas que mejor explican en este canal: `question` (gancho), `stat` (el dato que sorprende), `steps` (el porqué en 3 o 4 pasos),
  `equation` (la idea en tres palabras), `bars` y `columns` (comparar tamaños, distancias, tiempos), `people` («7 de cada 10»),
  `split` (partes de un total) y `line` (algo que cambia en el tiempo). `asset`, `ranges`, `payout` y `merge` son de finanzas: casi nunca hacen falta.
- Redondear en la voz («casi ciento diecisiete mil») y dejar el número exacto en pantalla.

Los archivos de `ejemplos/` (de Cifra Clave) y, cuando los haya, los de `publicados/` muestran las escenas en uso real: sirven de punto de partida para la forma, no para el tema.

---

## 5. Control de calidad (antes del render completo)

`lienzo/filmar.py hoja` saca los cuadros de cada escena y avisa textos pisados o cortados. Abrir
`$W/hoja.jpg` **y al menos tres cuadros a tamaño completo** (`filmar.py cuadro`). Revisar:

1. Nada se pisa, nada se corta, nada toca los bordes.
2. Cada número en pantalla es el de la fuente (comparar uno por uno) y coincide con lo que dice la voz.
3. Ortografía: tildes, `¿` y `¡`, nombres propios.
4. El gráfico de cada escena cambia cuando la voz lo nombra (revisar los `cue`).
5. La marca y la serie se ven arriba a la izquierda; el cierre tiene la fuente y «Voz generada con IA.».
6. Duración entre 25 y 45 segundos.
7. La voz dijo lo que dice el guion: `make_audio.py` terminó con `OIDO: N de N frases confirmadas`.

Corregir y repetir hasta que esté limpio. Después del render, mirar la hoja del archivo final
(`render.py sheet`). El audio no se puede escuchar desde la sesión, pero `make_audio.py` lo controla
solo: transcribe cada frase con Whisper, la compara con el guion (y con el subtítulo, para cifras y
nombres) y, si no se entiende, graba otra toma y se queda con la mejor. En `oido.json` queda lo que
se oyó en cada frase. También informa el volumen (objetivo −14 LUFS).

---

## 6. Entrega

Dos archivos por video: `pregunta-clave_AAAA-MM-DD_tema.mp4` y `pregunta-clave_AAAA-MM-DD_tema_miniatura.jpg`.

**Orden del chat.** El dueño del canal quiere encontrar todo junto y al final: lo último del chat es el video, su
miniatura, su título y su descripción, sin nada mezclado en el medio.

1. Primero, un mensaje de notas, corto: qué se decidió, **fuentes** con enlaces y **verificado** (qué se comprobó contra
   la fuente y qué no se pudo comprobar).
2. Después, los dos archivos en un solo envío.
3. Pegado a los archivos, un mensaje solo con esto, cada cosa en su propio bloque para copiar:
   - **Título** (hasta 60 letras): la pregunta casi como se busca en Google, lista para pegar en YouTube.
   - **Descripción** (2 o 3 renglones: la respuesta corta primero) + fuentes + «Contenido informativo. Voz generada con IA.»
     (la licencia de la voz pide avisar que es sintética: no quitarlo).
   - **Hashtags**: 3 a 5, con `#Shorts` y `#curiosidades`.
4. La respuesta final repite título y descripción y recuerda en una línea cómo se sube la miniatura (sección 8).

Después, guardar el spec (con su bloque `miniatura`) en `publicados/AAAA-MM-DD_tema.json`, `escenas.js` en
`publicados/AAAA-MM-DD_tema/` y agregar el video a `registro.json` (son los únicos cambios que se suben a esta rama en una
corrida normal):

```json
{"fecha": "2026-11-30", "serie": "¿POR QUÉ?", "tema": "cielo-azul",
 "pregunta": "¿Por qué el cielo es azul?", "origen": "reserva",
 "titulo": "¿Por qué el cielo es azul? La respuesta en 30 segundos", "cifra": "AZUL",
 "miniatura": "EL CIELO ES · AZUL · ¿POR QUÉ? · sol + planeta · azul",
 "spec": "publicados/2026-11-30_cielo-azul.json",
 "fuentes": ["https://spaceplace.nasa.gov/blue-sky/sp/", "..."]}
```

`origen` dice de dónde salió la pregunta: `tendencia AR 30/11/2026`, `Año en Búsquedas 2025 (Chile)` o `reserva`.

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

Cada Short se entrega con su miniatura vertical: `pregunta-clave_AAAA-MM-DD_tema_miniatura.jpg` (9:16, 2160×3840 px, JPG:
la medida que recomienda la ayuda de YouTube para Shorts; acepta JPG o PNG de hasta 50 MB y de 640 px de alto como mínimo).

**Dónde se ve y cómo se sube.** Desde el 23/11/2026, según anunció YouTube, se puede subir una miniatura propia a los
Shorts de cualquier canal con la cuenta verificada (antes, solo a los del Programa de socios). La ayuda oficial
(support.google.com/youtube/answer/72431) dice que por ahora se sube solo desde la computadora:
**YouTube Studio → Contenido → Shorts → lápiz del video → Miniatura → Subir archivo → Guardar**. Si la opción todavía no
aparece en la cuenta, la alternativa es elegir un cuadro del video desde la app de YouTube en el celular.
La miniatura no se ve en el feed de Shorts (ahí el video arranca solo): se ve en la pestaña Shorts del canal, en la
búsqueda, en Inicio y en Suscripciones. Por eso el primer segundo del video sigue siendo el gancho, y la miniatura
trabaja en todos los otros lugares. Al ser 9:16 con todo lo importante al centro, en principio también sirve de portada
en Instagram y TikTok (sus medidas no se comprobaron).

(Este párrafo manda sobre lo que diga la tarea de «una cifra gigante, una pregunta y un dibujo genérico».) **Desde el 30/12/2026 la miniatura es siempre un antes y después**, pedido por Laco: el cuadro partido al medio, de un lado
un desastre y del otro una joya (o al revés, si el tema lo pide). Sale del mismo mundo 3D. En `escenas.js` se exporta `miniatura` y se corre el mismo comando de siempre (`miniatura.py` la detecta sola; no hace falta el bloque `miniatura` del spec).
Modelos: `lienzo/ejemplos/miniatura-antes-despues.jpg`, y el código al final de `lienzo/ejemplos/dedos-arrugados.js` y de `publicados/2026-12-30_como-funciona-wifi/escenas.js`.

```js
const CM=[[0,2.5,12.6],[0,1.95,0]];                       // la misma cámara de los dos lados
const mA=M.mundo({fondo:[apagados],piso:'…',centro:1130,area:6,vineta:.5,fuerza:1.6},e=>{const k=M.quiqueDesastre();pon(e,k.g,0,0,0); …el objeto roto, sucio o fallando…; return (l,q,d,cam)=>{k.pose({l:.6,cara:'susto',…});M.camara(cam,...CM)}});
const mB=M.mundo({fondo:[vivos],piso:'…',centro:1130,area:6,vineta:.35,fuerza:2.3},e=>{pon(e,M.rayos3('#FFF07A',.6),0,2.6,-3);const k=M.quiqueJoya();pon(e,k.g,0,0,0); …el mismo objeto, impecable…; return (l,q,d,cam)=>{k.pose({l:.6,cara:'genio',…});M.camara(cam,...CM)}});
export const miniatura=()=>{M.dosMundos(mA,mB);T('LENTO',282,480,175,{max:420});T('RÁPIDO',812,480,175,{max:400,color:'#FFD23F'})};
```

- **Una palabra por lado**, opuestas y del mismo largo (LENTO / RÁPIDO, RESBALA / AGARRA), de hasta 7 letras. La de la joya, en amarillo.
- **El mismo objeto de los dos lados**, para que se compare de un vistazo. Cada mitad muestra unas 5,8 unidades de ancho: Quique va en x=0 y nada importante pasa de ±2.
- El lado desastre va apagado y marrón o gris; el lado joya, con colores vivos, rayos y `M.brillo3`. Otras piezas: `M.nube` (humo).
- Los dos lados tienen que ser algo que el video dice. Si el tema no tiene un bien y un mal, sirve «lo que creías» contra «lo que es» (MITO / VERDAD), o antes y ahora.
- La cara de Quique y el objeto se ven enteros, entre 700 y 1540 px de alto, sin que nada tape los ojos.

La foto de perfil y el banner del canal siguen la misma idea: `python3 kit/lienzo/marca.py <carpeta>` los vuelve a dibujar (`lienzo/marca.js`).
Valen las reglas y el control de abajo. El bloque `miniatura` del spec y sus dibujos quedan solo como respaldo.

**Respaldo (el camino anterior).** Se agrega un bloque `miniatura` al `spec.json` y se corre `miniatura.py` (paso final de la sección 1):

```json
"miniatura": {"etiqueta": "EL CIELO", "arriba": "EL CIELO ES", "cifra": "AZUL",
              "pregunta": "¿POR QUÉ?", "dibujo": "sol", "dibujo2": "planeta", "fondo": "azul",
              "titulo": "¿Por qué el cielo es azul? La respuesta en 30 segundos"}
```

| Campo | Qué es |
|---|---|
| `cifra` | **Obligatorio.** Lo gigante: la cifra que sorprende (`8`, `300.000`) o la palabra clave de la respuesta (`AZUL`, `NO`, `MITO`), siempre algo que el video dice y muestra. Mejor hasta 7 caracteres. |
| `prefijo`, `sufijo` | La unidad, en chico junto a la cifra: `KM`, `%`, `MIN`, `AÑOS`, `°C`. |
| `arriba`, `abajo` | Una línea corta antes o después de la cifra. Entre las dos y la cifra, **3 a 5 palabras** en total. |
| `pregunta` | Hasta 3 palabras entre `¿` y `?`. Abre la curiosidad que el video responde. Va casi siempre. |
| `etiqueta` | El contexto en 2 o 3 palabras: el tema o la serie (`EL CIELO`, `TU CUERPO`, `MITO O VERDAD`). «LO MÁS BUSCADO» solo si la pregunta salió de una lista oficial de Google o de las tendencias de hoy (sección 2). |
| `marca` | Opcional. El script usa el `brand` del spec; solo hace falta para probar otro nombre. |
| `dibujo` | Uno de: `candado`, `banco`, `billete`, `moneda`, `alcancia`, `bolsa`, `tarjeta`, `sube`, `baja`, `grafico`, `calendario`, `reloj`, `documento`, `capitolio`, `casa`, `barril`, `lupa`, `lingotes`, `porcentaje`, `pregunta`, `sol`, `planeta`, `luna`, `gota`, `rayo`, `foco`, `corazon`, `huella`, `hoja`, `globo`. O uno propio: `{"svg": "<path .../>"}` con formas simples en un cuadro de 200×200. |
| `dibujo2` | Opcional: un segundo dibujo, chico, arriba a la derecha. |
| `fondo` | `azul` (el de siempre), `violeta`, `verde` o `rojo` (caídas y alertas). |
| `titulo` | Opcional: el título de YouTube, para verlo sobre la miniatura en la hoja de control. |

Los textos salen siempre en mayúsculas: escribirlos con sus tildes. `python3 kit/miniatura.py dibujos $W` muestra todos los dibujos.

**Reglas.** Salen de la guía oficial de YouTube sobre miniaturas y títulos, de los análisis de miniaturas publicados en
2026 (vidIQ y otros; son orientativos, no datos oficiales) y de las reglas del canal:

1. **Una sola idea**: un contraste entre dos lados, pocas palabras y un objeto. Con 3 a 5 palabras rinde mejor; con 6 o más, los
   análisis muestran menos clics.
2. **Se tiene que leer en chico**: en el celular la miniatura mide lo que una estampilla. Letra gruesa y nada de texto fino.
3. **Mucho contraste**: cifra clara sobre fondo oscuro y saturado (el script exige 7:1 o más).
4. **Miniatura y título son un par**: la miniatura suma una pregunta o un dato que el título no dice; no lo copia.
5. **Todo lo importante al centro**: según la ayuda de YouTube, en Inicio, Explorar y Suscripciones los Shorts se
   muestran en 4:5, y sobre el borde de abajo YouTube escribe el título. El script marca la zona segura.
6. **Mismo estilo, distinta cada día**: se mantiene la plantilla, pero se cambian el dibujo y el fondo respecto del
   video anterior (mirar el campo `miniatura` de `registro.json`).
7. **Honesta**: muestra algo que el video dice y muestra. Sin exagerar («nadie lo sabe», «te mintieron»), sin promesas ni
   consejos, sin personas, sin logos ni marcas (tampoco el de Google). Una miniatura que promete lo que el video no cumple hace que la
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

Fuentes tipográficas: Anton e Inter, bajo SIL Open Font License 1.1 (ver `fonts/`).
Voz: Chatterbox multilingüe (Resemble AI, licencia MIT), con acento tomado de OpenSLR 61 (CC BY-SA 4.0); ver `voces/LEEME.md`.
Voz de reserva: Supertonic 3 (Supertone Inc., licencia BigScience OpenRAIL-M: admite uso comercial y pide avisar
que el contenido es generado por máquina) mediante `sherpa-onnx` (Apache 2.0).
Control de pronunciación: Whisper large-v3-turbo (OpenAI, licencia MIT) mediante `sherpa-onnx`.
Voz de los videos hasta el 23/11/2026: Kokoro (Apache 2.0) mediante `kokoro-onnx`.
