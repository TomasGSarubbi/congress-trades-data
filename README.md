# Es Tu Signo · kit de Shorts

**Es Tu Signo — «No eres tú, es tu signo.»** Shorts verticales (1080×1920, 25–45 s) de parejas y horóscopo, con humor.
**Cada video mezcla las dos cosas** (pedido del dueño, 26/12/2026): una situación de pareja que cualquiera vivió («¿Sabías que si tu hombre dice que no le
pasa nada, es porque no le pasa nada?») y cómo la vive cada signo. La pareja (`el` y `ella`) y los 12 signos son personajes dibujados con código, siempre los mismos. Usuario en todas las redes: `estusigno.amor`. Sin servicios pagos.
Esta rama (`signos-kit`) es independiente: no toca `main` ni los kits de los otros canales.

| Archivo | Para qué |
|---|---|
| `setup.sh` | Prepara la sesión (voz, fuentes, Chrome). Siempre primero; termina en `LISTO`. |
| `make_audio.py` | Voz `AR1` (hombre, acento argentino), control de pronunciación y tiempos de los subtítulos. |
| `lienzo/signos.js` | **Los personajes** (cara, brazos, movimiento) y cosas de pareja: globos de chat, celular, corazones, podio, rueda. |
| `lienzo/personajes.jpg` | Cómo se ven los 12 signos, sus caras y objetos. Mirarlo antes de escribir. |
| `lienzo/pareja.jpg` | Cómo se ven él y ella. |
| `lienzo/base.js`, `arte.js` | Textos, fondos, subtítulos, transiciones y dibujos generales. |
| `lienzo/filmar.py` | Hoja de control, cuadros sueltos y video final con música y efectos. |
| `lienzo/ejemplos/` | `no-me-pasa-nada` es **el modelo**: la mezcla de pareja y signos (`.json`, `.js`, `.jpg`). `vuelve-con-su-ex` es solo de signos: sirve por los dibujos. |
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
python3 kit/lienzo/filmar.py video $W es-tu-signo_AAAA-MM-DD_tema.mp4      # una sola vez; termina en "OK"
python3 kit/render.py sheet es-tu-signo_AAAA-MM-DD_tema.mp4 $W/final.jpg   # mirar el archivo final
python3 kit/miniatura.py $W es-tu-signo_AAAA-MM-DD_tema_miniatura.jpg      # "MINIATURA OK"; mirar $W/miniatura_prueba.jpg
```
`AVISO VOZ`: reescribir esa frase en `tts` y volver a correr. `AVISO MOTOR`: salió con la voz de reserva; seguir y decirlo en las notas.

## 2. Qué se cuenta
**La mezcla:** la primera mitad es de pareja (él, ella, los dos) y la segunda la llevan 2 o 3 signos que viven esa misma situación cada uno a su modo.
La situación tiene que entenderla alguien que no cree en el horóscopo; los signos son el remate. Una serie por día (Buenos Aires):

| Día | `series` | Forma | Ejemplos |
|---|---|---|---|
| Lunes | `¿SABÍAS QUE?` | Una verdad de pareja dicha en serio, y qué signos la cumplen | «si dice que no le pasa nada» · «si dice "ya salgo", recién se va a bañar» |
| Martes | `ÉL Y ELLA` | La misma escena vista por cada uno, y dos signos que la llevan al extremo | elegir qué cenar · el control del aire · «¿en qué piensas?» |
| Miércoles | `TIPOS DE PAREJA` | Tres maneras de hacer lo mismo, cada una de un signo | pedir perdón · llegar tarde · dormir juntos y robarse la manta |
| Jueves | `MENSAJES` | Un chat de pareja y cómo lo contesta cada signo | «tenemos que hablar» · el «ok.» · el audio de seis minutos |
| Viernes | `RANKING` | Una situación de pareja y los 3 signos que más la hacen, del 3 al 1 | los que no eligen película · los que dicen «cinco minutos» |

No todos arrancan igual: variar entre pregunta, escena ya empezada, diálogo, chat o comparación. Que no se repita el molde del modelo.

- **Elegir el tema:** mirar `registro.json` y no repetir tema; en cada video, protagonistas distintos a los de
  los dos anteriores. Los 12 signos tienen que aparecer parejo a lo largo del mes: priorizar los que menos salieron. Si hay una fecha cercana
  (Año Nuevo, San Valentín, el cambio de signo del mes), aprovecharla.
- **Los rasgos salen de la astrología popular**: abrir uno o dos artículos sobre el tema y usar lo que se repite; las bromas son nuestras. Anotar las
  fuentes. Nunca copiar frases de un artículo ni de otro canal.
- **Gancho en los primeros 2 segundos:** una escena que cualquiera vivió («Hay un signo que borra a su ex, y a los tres días ya le está escribiendo»),
  sin revelar la respuesta. En `RANKING` los signos salen en sombra hasta que la voz los nombra.
- **Cierre que haga comentar**, distinto cada vez y terminado en «sigue a Es Tu Signo»: «Cuéntame de qué signo es tu ex», «Etiqueta a tu Tauro».

**No va:** predicciones («esta semana te escribe», «en 2027 te casas»), fechas ni promesas; salud, embarazo, dinero o trabajo; consejos de terapia ni
«déjalo»; decir que algo está probado o que «los estudios dicen»; nada sexual ni insinuado; celos que controlan, espiar el celular o maltrato contados
como gracia; infidelidad como chiste; famosos; religión; insultos a un signo (se lo carga con cariño y a cada uno le toca). Apto para todo público.
Los signos no tienen sexo: «un Leo», «tu Cáncer».
Con la pareja sí se dice «tu hombre», «tu novia», «él», «ella». Se carga a los dos por igual, en el mismo video o de un video a otro, y nunca con desprecio: nada de «son todos
unos inútiles» ni «están locas», ni de quién debe cocinar, limpiar, pagar o mandar.

## 3. `spec.json`
Mirar `lienzo/ejemplos/no-me-pasa-nada.json`. 65 a 90 palabras, 6 a 8 escenas, la última `outro`. Español neutro, sin voseo ni modismos de un solo país
(cambia el acento de la voz, no el guion). `tts` es lo que dice la voz, con los números en letras. `caps` son los subtítulos, de hasta 26 letras, con
`*lo destacado*`; si lo que se ve difiere de lo que se dice, va `["lo que se ve","lo que se dice"]`. Todos los tramos sumados tienen que dar la frase `tts`.
Evitar frases sueltas de dos o tres palabras: a la voz le cuestan. `gap`: pausa, 0.3 a 0.5. `cta`: `"like"` una vez por video, a la mitad (con
`ctaCue` y `ctaText` de hasta 8 letras). `outro`: `brandLines` `["ES TU","SIGNO"]`, `tagline` «No eres tú, es tu signo.» y `footnote`
«Contenido de entretenimiento, según la astrología popular. Voz generada con IA.»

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
```json
"miniatura":{"etiqueta":"RANKING","arriba":"¿QUIÉN VUELVE","grande":"CON SU EX?","pregunta":"¿ES EL TUYO?","fondo":"rosa",
 "signos":[{"k":"piscis","cara":"enamorado","brazos":["pecho","pecho"]},{"k":"cancer","cara":"llora"}],"titulo":"…"}
```
De 1 a 3 personajes (signos, `el`, `ella`) con caras exageradas (`"silueta":true` si es la respuesta; `"roto":true` parte el corazón cuando son dos). `arriba` + `grande`: hasta 6 palabras. Fondos: rosa,
violeta, azul, verde, rojo, noche; distinto al del video anterior. Es honesta: no promete ni revela la respuesta.

## 7. Entrega y registro
Título de hasta 60 letras; descripción de 2 renglones + «Contenido de entretenimiento, según la astrología popular. Animación hecha con código. Voz generada con IA.»;
3 a 5 hashtags (`#Shorts #signos #horoscopo #parejas` y el signo). Un texto corto para Instagram y TikTok.
Entrada en `registro.json`: `fecha`, `serie`, `tema` (la situación de pareja), `signos` (los protagonistas), `titulo`, `musica`, `apertura`, `miniatura`, `fuentes`. Se guardan `spec.json` y `escenas.js`
en `publicados/AAAA-MM-DD_tema/`.

**Si la corrida es un hilo del proyecto «Canales Youtube»** (existe `/mnt/project-files/`): copiar el `.mp4` y la miniatura a `/mnt/project-files/es-tu-signo/` y
adjuntarlos en el mensaje al dueño; un archivo que no se adjunta, no le llega.
