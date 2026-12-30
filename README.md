# Parejas y horóscopo · kit de Shorts

Shorts verticales (1080×1920, 25–45 s) de parejas y horóscopo, con humor. **Hay tres tipos de video** (pedido del dueño, 25/12/2026): solo de pareja, solo de
horóscopo y, a veces, los dos combinados. La pareja (`el` y `ella`) y los 12 signos son personajes dibujados con código, siempre los mismos. Sin servicios pagos.
**El nombre, el lema, el usuario y el prefijo de los archivos (`archivo`) están en un solo lugar: `lienzo/marca.json`.** De ahí los toman la esquina del video, el cierre,
la miniatura, la foto y el banner. Acá abajo, `NOMBRE` y `ARCHIVO` son esos datos.
Esta rama (`signos-kit`) es independiente: no toca `main` ni los kits de los otros canales.

| Archivo | Para qué |
|---|---|
| `setup.sh` | Prepara la sesión (voz, fuentes, Chrome). Siempre primero; termina en `LISTO`. |
| `make_audio.py` | Voz `AR1` (hombre, acento argentino), control de pronunciación y tiempos de los subtítulos. |
| `lienzo/signos.js` | **Los personajes** (cara, brazos, movimiento) y cosas de pareja: globos de chat, celular, corazones, podio, rueda. |
| `lienzo/personajes.jpg` | Cómo se ven los 12 signos, sus caras y objetos. Mirarlo antes de escribir. |
| `lienzo/pareja.jpg` | Cómo se ven él y ella. |
| `lienzo/marca.json` | Nombre, lema, usuario y prefijo de archivos del canal. |
| `lienzo/base.js`, `arte.js` | Textos, fondos, subtítulos, transiciones y dibujos generales. |
| `lienzo/filmar.py` | Hoja de control, cuadros sueltos y video final con música y efectos. |
| `lienzo/ejemplos/` | `no-me-pasa-nada` (pareja y remate con signos) y `vuelve-con-su-ex` (horóscopo), cada uno con `.json`, `.js` y `.jpg`. Al dueño le encantaron los dos: marcan tono y nivel. |
| `miniatura.py` | Miniatura 2160×3840. |
| `marca/` | Foto de perfil y banner (se dibujan con `lienzo/marca.js`). |
| `registro.json`, `publicados/` | Qué se hizo, para no repetir. |

## 1. Producir un video
```bash
git clone --depth 1 --single-branch -b signos-kit https://github.com/TomasGSarubbi/congress-trades-data kit
bash kit/setup.sh                                        # "LISTO"; límite de 10 minutos; si se corta, repetir
W=$PWD/trabajo; mkdir -p $W                              # escribir $W/spec.json (secciones 2 y 3)
python3 -I kit/make_audio.py $W/spec.json $W             # en segundo plano, varios minutos; "OIDO: N de N", sin "AVISO VOZ"
                                                         # mientras tanto, escribir $W/escenas.js (sección 4)
python3 kit/lienzo/filmar.py hoja $W                     # "CONTROL OK"; mirar $W/hoja.jpg y corregir
python3 kit/lienzo/filmar.py cuadro $W 3.2 12.5 20       # mirar $W/cuadros/ a tamaño completo
python3 kit/lienzo/filmar.py video $W ARCHIVO_AAAA-MM-DD_tema.mp4      # una sola vez; termina en "OK"
python3 kit/render.py sheet ARCHIVO_AAAA-MM-DD_tema.mp4 $W/final.jpg   # mirar el archivo final
python3 kit/miniatura.py $W ARCHIVO_AAAA-MM-DD_tema_miniatura.jpg      # "MINIATURA OK"; mirar $W/miniatura_prueba.jpg
```
`AVISO VOZ`: reescribir esa frase en `tts` y volver a correr. `AVISO MOTOR`: salió con la voz de reserva; seguir y decirlo en las notas.

## 2. Qué se cuenta
El tipo de video cambia según el día (Buenos Aires):

| Día | Tipo | Forma | Ejemplos |
|---|---|---|---|
| Lunes | `PAREJA` | Una verdad de pareja dicha muy en serio | «Cuando le preguntas qué quiere comer y dice "nada", es nada» · «si dice "ya salgo", recién se va a bañar» |
| Martes | `HORÓSCOPO` | Los 3 signos que más… (del 3 al 1) y un giro final | más celosos · los que no contestan · los más difíciles de olvidar |
| Miércoles | `PAREJA` | La misma escena vista por él y por ella, o un chat de pareja | el control del aire · «tenemos que hablar» · elegir película |
| Jueves | `HORÓSCOPO` | Un solo signo enamorado, dos signos en pareja, o adivina el signo con tres pistas | «Capricornio no dice te amo: te arregla la llave» · Leo y Escorpio |
| Viernes | `COMBINADO` | Primero la situación de pareja, después cómo la vive cada uno de 2 o 3 signos | pedir perdón · llegar tarde · robarse la manta |

- **`PAREJA` no nombra signos, ni astrología, ni muestra la rueda del zodiaco.** Es una situación que cualquiera reconoce, contada con él y ella, con dos o tres
  vueltas y un remate. No necesita artículos: se cuenta como humor, sin «está comprobado» ni porcentajes.
- **`HORÓSCOPO`** va con los signos; la pareja puede aparecer, pero no hace falta.
- **Variar el arranque:** pregunta, escena ya empezada, diálogo, chat o comparación. Que no se repita el molde del video anterior.

- **Elegir el tema:** mirar `registro.json` y no repetir tema; si hay signos, distintos a los de los dos videos anteriores con signos. Los 12 signos tienen que aparecer parejo a lo largo del mes: priorizar los que menos salieron. Si hay una fecha cercana
  (Año Nuevo, San Valentín, el cambio de signo del mes), aprovecharla.
- **Los rasgos de los signos salen de la astrología popular**: abrir uno o dos artículos sobre el tema y usar lo que se repite; las bromas son nuestras. Anotar las
  fuentes. Nunca copiar frases de un artículo ni de otro canal.
- **Gancho con algo guardado y cierre que pide un comentario:** sección «Gancho y cierre». En un ranking los signos salen en sombra hasta que la voz los nombra.

**No va:** predicciones («esta semana te escribe», «en 2027 te casas»), fechas ni promesas; salud, embarazo, dinero o trabajo; consejos de terapia ni
«déjalo»; decir que algo está probado o que «los estudios dicen»; nada sexual ni insinuado; celos que controlan, espiar el celular o maltrato contados
como gracia; infidelidad como chiste; famosos; religión; insultos a un signo (se lo carga con cariño y a cada uno le toca). Apto para todo público.
Los signos no tienen sexo: «un Leo», «tu Cáncer».
Con la pareja sí se dice «tu hombre», «tu novia», «él», «ella». Se carga a los dos por igual, en el mismo video o de un video a otro, y nunca con desprecio: nada de «son todos
unos inútiles» ni «están locas», ni de quién debe cocinar, limpiar, pagar o mandar.

## Gancho y cierre (obligatorio desde el 26/12/2026)

Lo pidió el dueño: «no hay hooks en los videos», «la última te volará la mente y mostrar como un signo de pregunta y la imagen que vas a mostrar después en negro»,
«siempre terminar el video llevando a la persona a interactuar». **Esta sección manda sobre cualquier otra que diga algo distinto del gancho o del cierre.**
Modelo completo: `lienzo/ejemplos/gancho-ferrari` (`.json`, `.js` y `.jpg`). Se copia el mecanismo, no el tema, los textos ni los dibujos.

**1. El gancho (primera escena, hasta 7 segundos y 24 palabras).** Dos partes en una sola frase:
- *qué va a ver*, concreto y con el tema en las primeras palabras (nada de saludos ni de presentar el canal);
- *qué queda guardado*: algo que se muestra en negro con un «?» y que recién se responde cerca del final.

Formas para alternar (la tabla del día dice el tipo de video; esto, cómo empieza):
| Forma | Ejemplo |
|---|---|
| Ranking con el último guardado | «Estos son los tres signos más celosos, y el último seguro no te lo esperas.» |
| Lista de pareja | «Tres cosas que dice tu novio y lo que quieren decir de verdad, y la última la dijo hoy.» |
| Adivina | «Hay un signo que dice que ya superó a su ex, y tiene su foto de fondo de pantalla.» |
| Escena con final guardado | «Ella le pregunta qué quiere comer, y lo que él contesta termina en pelea.» |
| Para etiquetar | «Si tu pareja hace la tercera, no la sueltes.» |

En los rankings, el orden va del 3 al 1 y el guardado es el 1; que sea un signo que sorprenda, sin contradecir los artículos. Una lista de tres, como mucho dos veces por semana.

**2. La sorpresa en negro.** El dibujo que se va a revelar aparece como silueta con un «?» **desde el cuadro 0**, y crece cuando la voz lo anuncia:
`B.incognita(g=>A.barril(g,540,1300,1.3),l,{y:1050,size:320})`. El dibujo recibe `g` en lugar de `c`; `rev` de 0 a 1 lo pasa a color. Tiene que ser un dibujo de una
sola pieza (no un texto ni un cartel) y no adivinarse a la primera: si la silueta regala la respuesta, elegir otro objeto. Con personajes:
`B.incognita(g=>S.signo(g,540,1360,1,'virgo',{l,cara:'neutro'}),l,{y:900,size:330})`; en `PAREJA`, el objeto o la prueba (el celular, la manta, la última porción), nunca un signo.

**3. Sostener la intriga.** En las listas, `B.contador(n)` pone 1 · 2 · ? arriba a la derecha en cada escena del medio (`B.contador(3,3,true)` al revelar). Justo antes de la revelación va
una escena corta que la vuelve a prometer con una pista nueva («Y lo tercero ni siquiera es un auto»), otra vez con la silueta. La revelación cae entre el 60% y el 80% del video,
con destello, golpe de sonido y el mismo dibujo a color. Nada de resumen después: revelación, remate y cierre.

**4. Prometer solo lo que se cumple.** Lo guardado es de verdad lo más sorprendente del video. Si no sorprende, se cambia el orden o el tema. «Te va a volar la cabeza» y parecidas, como mucho una vez por semana.

**5. El cierre pide un comentario (siempre).** La escena `outro` lleva `"pregunta"` (hasta 2 renglones de 16 letras, separados con `\n`): la página la dibuja gigante, con el cuadro «DÉJALO EN LOS
COMENTARIOS» y el cartel de seguir. La voz hace esa pregunta, invita a contestarla y termina en «sigue a NOMBRE». `"comenta"` cambia el texto del cuadro (hasta 26 letras).
La pregunta se contesta en una o dos palabras, sin saber del tema, sale de lo que se acaba de ver y cada uno tiene una respuesta distinta.
Ejemplos: «¿De qué signo es tu ex?», «¿Quién se roba la manta?», «¿Él o ella?», «Etiqueta al que hace la tercera». Es el canal donde más fácil sale: que den ganas de etiquetar a alguien. Nunca pedir que cuenten una infidelidad, una pelea seria ni datos de otra persona.
No sirven «¿qué te pareció?», «¿lo sabías?» ni pedir comentarios a cambio de algo.

**6. Variar.** Anotar en `registro.json` el campo `gancho` (forma y primera frase) y `pregunta_cierre`. No repetir la forma del video anterior, ni la misma pregunta de cierre en 30 días.
YouTube no monetiza lo que parece hecho con plantilla.

**Control.** `filmar.py hoja` revisa el largo del gancho y que el cierre pregunte e invite a comentar («AVISO GUION»). Lo que no puede revisar, mirarlo: ¿el cuadro 0 da ganas de quedarse sin sonido?
¿Se ve la silueta? ¿La respuesta es distinta de lo que uno esperaba?

---

## 3. `spec.json`
Mirar los `.json` de `lienzo/ejemplos/`. `series`: el tipo de video. No hace falta `brand`, `brandLines` ni `tagline`: salen de `marca.json`. 65 a 90 palabras, 6 a 8 escenas, la última `outro`. Español neutro, sin voseo ni modismos de un solo país
(cambia el acento de la voz, no el guion). `tts` es lo que dice la voz, con los números en letras. `caps` son los subtítulos, de hasta 26 letras, con
`*lo destacado*`; si lo que se ve difiere de lo que se dice, va `["lo que se ve","lo que se dice"]`. Todos los tramos sumados tienen que dar la frase `tts`.
Evitar frases sueltas de dos o tres palabras: a la voz le cuestan. `gap`: pausa, 0.3 a 0.5. `cta`: `"like"` una vez por video, a la mitad (con
`ctaCue` y `ctaText` de hasta 8 letras). El `outro` lleva `pregunta` (sección «Gancho y cierre») y `footnote`:
«Contenido de entretenimiento, según la astrología popular. Voz generada con IA.» (en `PAREJA`: «Contenido de humor. Voz generada con IA.»)

## 4. `escenas.js`
Una escena por cada una del spec, en orden. `dibujo(l,q,d)`: `l` = segundos de la escena; `q[i]` = cuándo empieza el subtítulo `i`. No usar segundos fijos.
```js
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js'; import * as S from '/lienzo/signos.js';
const {c,W,H,T,tag,pie,ez,sp,pop,lerp,Easing}=B;
S.signo(c,540,1350,1,'leo',{l,cara:'orgullo',brazos:['cintura','saludo'],mira:1});   // x = centro, y = piso; s = 1 mide 620 px de alto
```
- **La pareja** se dibuja igual que un signo: `S.signo(c,x,y,s,'el',{…})` y `'ella'` (también en `silueta`, `cabeza` y en la miniatura, con `"k":"el"`).
- **Caras:** neutro, feliz, risa, enamorado, triste, llora, enojado, furioso, celoso, duda, sorpresa, picaro, dormido, aburrido, nervioso, orgullo, frio.
- **Brazos** `[izquierdo, derecho]`: abajo, arriba, saludo, cintura, pecho, celular, ofrecer, cara, cabeza, cruzado, senalar. Otros: `mira` (-1 a 1), `salto`, `giro`,
  `espejo`, `cara2` (el otro gemelo), `balanza` (Libra).
- **También en `signos.js`:** `silueta`, `cabeza` (redonda, para chats), `medalla`, `globo` (mensaje; `lado` 1 lo mando yo, -1 lo recibo), `escribiendo`, `celular`,
  `corazon` (`roto`), `gotita`, `lluvia`, `rueda`, `podio`. **Fondos** en `base.js`: `cielo`, `rayos`, `brillo`, `estrellas`, `focos`, `ciudad`, `mitades`, `ruta`.
- **Música:** editorial_pulse, minimal_pad, cyber_grid, docu_drone, bento_warm, finance_drive. **Efectos** (1 a 3 por escena): whoosh, pop, click, keystroke, marker,
  riser, sub_drop, chime, radar_ping, paper_flip, glitch, shutter, stamp. **Entradas:** corte, destello, barrido, circulo, telon.
- **El cuadro:** título de 160 a 700 px de alto, personaje grande de 700 a 1360, subtítulo a 1430 (lo pone la página). Nada de texto debajo de 1590.
- **El personaje actúa lo que dice la voz:** cambia de cara o de brazos en cada subtítulo. Algo cambia cada 1 a 2 segundos. El cuadro 0 ya muestra el gancho.
- **Cada escena con otra paleta y otro lugar, y cada video con otra apertura, otra música y otro armado** que el anterior: YouTube no monetiza lo que parece
  de plantilla. Lo que falte (una mesa, un perro, una pizza) se dibuja en `escenas.js`; si sirve para otros videos, se suma a `signos.js` y a esta lista.
- **No se cambia el diseño de los signos ni de la pareja.**

## 5. Control
Hoja y al menos tres cuadros a tamaño completo: se entiende sin sonido, cada signo es el que dice la voz, los globos no tapan caras, nada pisado ni cortado,
tildes y signos bien. 25 a 45 segundos. Corregir antes de filmar.

## 6. Miniatura
Siempre **antes y después** (pedido del dueño, 30/12/2026): el cuadro partido en dos, un lado hecho una joya y el otro un desastre, o al revés. En chico se entiende por el contraste.
```json
"miniatura":{"arriba":"CUANDO DICE","grande":"«HABLEMOS»","pregunta":"¿QUÉ HICE?","fondo":"violeta",
 "antes":{"texto":"ANTES DEL CHAT","es":"joya","signos":[{"k":"el","cara":"feliz","brazos":["cintura","saludo"]}]},
 "despues":{"texto":"DESPUÉS","es":"desastre","signos":[{"k":"el","cara":"nervioso","brazos":["cabeza","celular"]}]}}
```
- `es`: un lado `joya` (moño, brillos, flores) y el otro `desastre` (despeinado, ojeras, manchas, tormenta). La facha y el fondo se ponen solos. Lo mejor es el **mismo personaje** en los dos lados.
- `texto`: hasta 3 palabras por lado, con el contraste del video de hoy («PRIMERA CITA» / «3 AÑOS DESPUÉS», «LO BORRÓ» / «3 DÍAS DESPUÉS»). Si no se pone, dice ANTES y DESPUÉS.
- 1 o 2 personajes por lado, con caras opuestas y exageradas (`"silueta":true` si es la respuesta). `arriba` + `grande`: hasta 6 palabras. `pregunta`: hasta 4.
- `fondo` es el color del lado joya: rosa, violeta, azul, verde, rojo, noche; distinto al del video anterior. Alternar también de qué lado queda el desastre.
- «Fondo y armado distintos» (texto de la tarea) quiere decir otro color, otros personajes o caras y otro lado del desastre: el antes y después va siempre.
- Es honesta: el contraste pasa de verdad en el video, y no revela la respuesta. En `PAREJA` no van signos.
- La misma facha sirve en las escenas: `S.signo(…,{facha:'desastre'})` o `'joya'`; los fondos y objetos (`fondo`, `tormenta`, `corte`, `pizza`, `media`, `flores`) están en `lienzo/antes.js`.

## 7. Entrega y registro
Título de hasta 60 letras; descripción de 2 renglones + «Contenido de entretenimiento, según la astrología popular. Animación hecha con código. Voz generada con IA.» (en `PAREJA`, «Contenido de humor.» en lugar de la primera frase);
3 a 5 hashtags (`#Shorts #parejas #humor` y, si hay signos, `#signos #horoscopo` y el signo). Un texto corto para Instagram y TikTok.
Entrada en `registro.json`: `fecha`, `serie`, `tema`, `signos` (los protagonistas; vacío en `PAREJA`), `titulo`, `musica`, `apertura`, `miniatura`, `fuentes`. Se guardan `spec.json` y `escenas.js`
en `publicados/AAAA-MM-DD_tema/`.

**Si la corrida es un hilo del proyecto «Canales Youtube»** (existe `/mnt/project-files/`): copiar el `.mp4` y la miniatura a `/mnt/project-files/parejas-y-signos/` y
adjuntarlos en el mensaje al dueño; un archivo que no se adjunta, no le llega.
