# Ese Amigo · kit de Shorts

Shorts verticales (1080×1920, 25 a 45 s) de humor de amigos: situaciones que todo grupo vivió, contadas para que se las mandes al que es así.
Reemplaza a «Cifra Clave» (elegido por el dueño el 29/12/2026). Su pedido: «cosas como de amigos (…) así se pueden mandar y hacer viral, tipo llegás de laburar y
está el manco de tu amigo eeee ¿jugás?». Sin servicios pagos. El nombre, el lema y el prefijo de archivos salen de `lienzo/marca.json`.
Esta rama (`amigos-kit`) es independiente: no toca `main` ni los kits de los otros canales.

| Archivo | Para qué |
|---|---|
| `setup.sh` | Prepara la sesión. Siempre primero; termina en `LISTO`. |
| `make_audio.py` | Voces, control de pronunciación y tiempos de los subtítulos. |
| `lienzo/signos.js` | Los personajes, sus caras, brazos y objetos (el nombre del archivo viene del canal de signos). |
| `lienzo/grupo.jpg` | Cómo se ven los cuatro amigos. Mirarlo antes de escribir. |
| `lienzo/base.js`, `arte.js` | Textos, fondos, subtítulos, transiciones y dibujos generales. |
| `lienzo/filmar.py`, `miniatura.py` | Hoja de control y video final; miniatura 2160×3840. |
| `publicados/2026-12-29_una-sola/` | **El modelo**: guion, código y hoja de cuadros del Short que el dueño aprobó. Marca tono y nivel. |
| `lienzo/marca.py`, `marca/` | Foto de perfil y banner. |
| `registro.json`, `publicados/` | Qué se hizo, para no repetir. |

## 1. Producir un video
```bash
git clone --depth 1 --single-branch -b amigos-kit https://github.com/TomasGSarubbi/congress-trades-data kit
bash kit/setup.sh                                        # "LISTO"; límite de 10 minutos; si se corta, repetir
W=$PWD/trabajo; mkdir -p $W                              # escribir $W/spec.json (secciones 2 a 4)
python3 -I kit/make_audio.py $W/spec.json $W             # en segundo plano, 5 a 10 minutos; "OIDO: N de N", sin "AVISO VOZ"
                                                         # mientras tanto, escribir $W/escenas.js (sección 5)
python3 kit/lienzo/filmar.py hoja $W                     # "CONTROL OK"; mirar $W/hoja.jpg y corregir
python3 kit/lienzo/filmar.py cuadro $W 3.2 12.5 20       # mirar $W/cuadros/ a tamaño completo
python3 kit/lienzo/filmar.py video $W ese-amigo_AAAA-MM-DD_tema.mp4      # una sola vez; termina en "OK"
python3 kit/render.py sheet ese-amigo_AAAA-MM-DD_tema.mp4 $W/final.jpg   # mirar el archivo final
python3 kit/miniatura.py $W ese-amigo_AAAA-MM-DD_tema_miniatura.jpg      # "MINIATURA OK"; mirar $W/miniatura_prueba.jpg
```
`AVISO VOZ`: reescribir esa frase en `tts` y volver a correr. `AVISO MOTOR`: salió con la voz de reserva; seguir y decirlo en las notas.

## 2. Qué se cuenta
**La vara:** al verlo tenés que pensar en un amigo con nombre y apellido. Si la situación es genérica («los amigos son lo más»), se cambia.

| Día | Serie | Forma |
|---|---|---|
| Lunes | `ESE AMIGO` | Un amigo y su manía, en una escena que va empeorando (el modelo) |
| Martes | `EL GRUPO` | El chat del grupo: globos, audios, el visto, el que contesta tres días después |
| Miércoles | `ESE AMIGO` | Otro amigo que el del lunes |
| Jueves | `TIPOS DE AMIGO` | Tres que hay en todo grupo, con el tercero guardado en negro |
| Viernes | `LA JUNTADA` | El grupo entero: el asado, el fútbol, el viaje, la previa |

Ideas de arranque (no hace falta seguirlas; las nuevas tienen que pasar la vara):
la que dice «estoy llegando» y se está metiendo en la ducha · «después te paso», el que nunca paga su parte · el que manda audios de ocho minutos para decir que sí ·
el que organiza el asado y no sabe prender el fuego · el que se pone de novio y desaparece · el viaje que el grupo planea hace cinco años · «el último gol gana» cuando ya no hay luz ·
el que te pidió algo prestado y ahora es de él · el que contesta «jaja» tres días después · el que se duerme en la previa · el que propone juntarse y no va · el que elige la película una hora.

- **Tono:** segunda persona («llegás de laburar»), rioplatense con voseo, como se habla entre amigos. Es distinto de los otros canales, que van en español neutro.
- **Estructura:** escena reconocible en el primer segundo; dos o tres vueltas que la empeoran, cada una más absurda pero posible; un remate seco; un final con cariño (igual vas a estar).
  El mejor chiste sale de una contradicción concreta: le echa la culpa al sol, y son las tres de la mañana. Un detalle exacto («partida 14», «0 a 22») da más risa que «un montón».
- **No repetir** (mirar `registro.json`): tema en 60 días, protagonista del video anterior, armado ni remate.
- Las bromas son propias: no se copian de cuentas ni de memes con autor.

**No va:** marcas, juegos, equipos ni famosos reales; insultos y malas palabras (sí «manco», «rata», «colgado»); alcohol o drogas como gracia; burlas por el cuerpo, la salud, el origen, la plata que
gana alguien o con quién sale; apuestas; política; nada sexual. Al amigo se lo carga, no se lo humilla. Apto para todo público.

## 3. Personajes y voces
Los cuatro son fijos y no se rediseñan:

| Quién | `signo(c,x,y,s,…)` | Voz | Cómo es |
|---|---|---|---|
| Vos | `'vos'` | (lo cuenta el narrador) | Vuelve cansado, dice que no y termina yendo |
| El manco | `'manco'` | `AR2` | Siempre conectado, malísimo, nunca es su culpa |
| El rata | `'rata'` | `AR3` | «Después te paso» |
| La Colo | `'llego'` | `AR4` | Siempre «está llegando» |

- El narrador es `AR1`. Lo que dice un amigo va en su propia frase: `{"tts":"Dale, una sola y me voy a dormir.","voz":"AR2","enfasis":0.8,"caps":[…]}`. De 2 a 4 frases de amigos por video.
- **Gritos y sonidos largos («¡Eeeeh!», «jajaja») salen cortados o deformados, y el control los puede dar por buenos.** No escribirlos: usar los de `voces/frases/` con `"audio"`. Hay uno, la marca del manco:
  `{"tts":"Eeeeeeh, ¿jugás?","voz":"AR2","audio":"voces/frases/eeee-jugas.wav","caps":[["¡Eeeeee!","¡Eeeeeeeeeeeeeeeeeee!"],"*¿Jugás?*"]}`.
- **Errores del kit (30/12/2026).** Las tildes: el motor lee mal algunas y el control no lo nota porque las ignora («refrescó» sonó «refresco»; «mandáselo», «mandéselo»). Se arregla escribiendo el `tts` con las tildes descompuestas: `unicodedata.normalize('NFKD', frase)`. Y `voces/frases/eeee-jugas.wav` no está en la rama (`.gitignore` deja afuera los `.wav`): hasta que se suba, no usar `"audio"`.
- `auris:'#36C5EA'` le pone auriculares a cualquiera (el manco siempre los tiene). `joystick(c,x,y,s,{a,color})` dibuja el control.
- Hace falta otro (un primo, el nuevo del grupo): se suma a `signos.js` con el mismo estilo y se anota acá. El que queda mal parado va rotando y no se elige por su aspecto.

## 4. Gancho, cierre y `spec.json`
**Gancho** (primera escena, hasta 7 s y 24 palabras): la situación, ya empezada, sin saludo ni «¿alguna vez te pasó?». Algo queda en negro con un «?» desde el cuadro 0 y se revela después: el amigo en
silueta (`S.silueta`), el resultado, el tercero de la lista (`B.incognita`, `B.contador`). Se promete solo lo que se cumple.

**Cierre** (siempre): la voz dice «mandáselo a ese amigo» o una variante, y pregunta algo que se contesta etiquetando: «¿Quién es el manco del grupo?». La escena `outro` lleva `"pregunta"` (hasta 2 renglones de
16 letras, con `\n`), `"comenta"` (hasta 26 letras, por ejemplo «ETIQUETALO ACÁ ABAJO») y `"footnote":"Contenido de humor. Voces generadas con IA."`. Variar la frase y la pregunta.

`spec.json`: copiar la forma del modelo. `series`, `"voice":{"name":"AR1"}`, 75 a 105 palabras, 6 a 9 escenas, la última `outro`. `tts` es lo que se dice, con los números en letras; `caps`, los subtítulos de
hasta 26 letras con `*lo destacado*`, y `["lo que se ve","lo que se dice"]` si difieren. Los tramos sumados dan la frase. `gap` 0.2 a 0.5. `cta`: `"like"` una vez, a la mitad (`ctaCue`, `ctaText` de hasta 8 letras, `ctaY`).

## 5. `escenas.js`
Una escena por cada una del spec, en orden. `dibujo(l,q,d)`: `l` = segundos de la escena; `q[i]` = cuándo empieza el subtítulo `i` (cuenta los de todas las frases de la escena). No usar segundos fijos.
```js
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js'; import * as S from '/lienzo/signos.js';
const {c,W,H,T,tag,ez,sp,pop,lerp,Easing}=B;
S.signo(c,540,1375,1,'manco',{l,cara:'risa',brazos:['cintura','saludo'],mira:1});   // x = centro, y = piso; s = 1 mide 620 px de alto
```
- **Caras:** neutro, feliz, risa, enamorado, triste, llora, enojado, furioso, celoso, duda, sorpresa, picaro, dormido, aburrido, nervioso, orgullo, frio.
- **Brazos** `[izquierdo, derecho]`: abajo, arriba, saludo, cintura, pecho, celular, ofrecer, cara, cabeza, cruzado, senalar, regalo (sostiene la caja con las dos manos). Otros: `mira` (-1 a 1), `salto`, `giro`, `espejo`, `auris`.
- **En `signos.js`:** `silueta`, `cabeza` (redonda, para chats y tablas), `globo` (mensaje; `lado` 1 lo mando yo, -1 lo recibo), `escribiendo`, `celular`, `joystick`, `regalo` (caja con moño: `papel`, `cinta`, `estampa`, `texto`, `negro` para la sorpresa, `tapa` para abrirla, `asoma`), `gotita`, `lluvia`, `podio`. No usar `rueda`, `medalla` ni los 12 signos: son de otro canal.
- **Fondos** en `base.js`: `cielo`, `rayos`, `brillo`, `estrellas`, `focos`, `ciudad`, `mitades`, `ruta`. En el modelo hay silla, reloj, ventana, puerta, muro y celular que suena, para copiar.
- **Música:** editorial_pulse, minimal_pad, cyber_grid, docu_drone, bento_warm, finance_drive. **Efectos** (1 a 3 por escena): whoosh, pop, click, keystroke, marker, riser, sub_drop, chime, radar_ping,
  paper_flip, glitch, shutter, stamp. **Entradas:** corte, destello, barrido, circulo, telon. El remate seco va con `corte` y `quieta:true`.
- **El cuadro:** título de 160 a 700 px de alto, personaje de 700 a 1375, subtítulo a 1430 (lo pone la página). Nada de texto debajo de 1590.
- **El personaje actúa lo que dice la voz** y algo cambia cada 1 a 2 segundos. Cada escena con otra paleta y otro lugar; cada video con otra apertura, otra música y otro armado: YouTube no monetiza lo que parece de plantilla.

**Control:** ¿se entiende sin sonido?, ¿el cuadro 0 ya muestra la situación?, ¿el remate se ve además de oírse?, ¿nada pisado ni cortado, tildes bien? Corregir antes de filmar.

## 6. Miniatura
```json
"miniatura":{"etiqueta":"MANDÁSELO","arriba":"LLEGÁS DE LABURAR","grande":"¿JUGÁS?","pregunta":"¿LO CONOCÉS?","fondo":"verde",
 "signos":[{"k":"vos","cara":"aburrido","brazos":["abajo","abajo"],"mira":0.6},{"k":"manco","cara":"risa","brazos":["arriba","arriba"]}],"titulo":"…"}
```
De 1 a 3 personajes con caras exageradas (`"silueta":true` si es la sorpresa). `arriba` + `grande`: hasta 6 palabras, la frase típica de ese amigo. Fondos: rosa, violeta, azul, verde, rojo, noche; distinto al del video anterior.

## 7. Entrega y registro
Título de hasta 60 letras, como se lo dirías a un amigo; descripción de 2 renglones + «Contenido de humor. Animación hecha con código. Voces generadas con IA.»; 3 a 5 hashtags (`#Shorts #amigos #humor` y el tema).
Un texto corto para Instagram y TikTok que pida mandárselo a alguien.
Entrada en `registro.json` con los campos del modelo. Se guardan `spec.json` y `escenas.js` en `publicados/AAAA-MM-DD_tema/`.
