# Todos Tenemos Uno · kit de Shorts
(Hasta el 30/12/2026 se llamó «Ese Amigo»: lo cambió el dueño.)

Shorts verticales (1080×1920, 25 a 45 s) de humor ácido entre amigos, **para adultos y bien argentinos**, con estética de videojuego de los 2000: cada amigo insoportable es una **misión**.
Lo pidió el dueño: «más argentino, para grandes y con un humor un poco más ácido» (29/12/2026), y eligió este estilo y este humor el 30/12/2026. Lo que parece para nenes está mal.
Lema: «Amistades que empezaron bien.» Sin servicios pagos. Esta rama (`amigos-kit`) es independiente: no toca `main` ni los kits de los otros canales.

| Archivo | Para qué |
|---|---|
| `setup.sh` | Prepara la sesión. Siempre primero; termina en `LISTO`. |
| `make_audio.py` | Voces, control de pronunciación y tiempos de los subtítulos. |
| `juego/mundo.js` | **Todo lo que ya está hecho**: personajes, lugares, cosas, luces, cámara y carteles. Leerlo antes de escribir `escenas.js`. |
| `juego/elenco.jpg` | Cómo se ven los personajes con cada ropa y los diez lugares. |
| `juego/filmar.py` | Hoja de control, cuadros, video, miniatura y revisión del final. |
| `juego/sonido.py` | Música y efectos (sintetizados; la lista está al final del archivo). |
| `publicados/2026-12-29_le-prestaste-50-lucas/` | **El modelo**: guion, código y hoja del Short que el dueño aprobó. Marca tono y nivel. |
| `registro.json`, `publicados/` | Qué se hizo, para no repetir. |
| `juego/marca.py`, `marca/` | Foto de perfil y banner. |

## 1. Producir un video
```bash
git clone --depth 1 --single-branch -b amigos-kit https://github.com/TomasGSarubbi/congress-trades-data kit
bash kit/setup.sh                                        # "LISTO"; límite de 10 minutos; si se corta, repetir
W=$PWD/trabajo; mkdir -p $W                              # escribir $W/spec.json (secciones 2 a 4)
python3 -I kit/make_audio.py $W/spec.json $W             # en segundo plano, 5 a 10 minutos; "OIDO: N de N", sin "AVISO VOZ"
                                                         # mientras tanto, escribir $W/escenas.js (sección 5)
python3 kit/juego/filmar.py hoja $W                      # menos de 1 minuto; "CONTROL OK"; mirar $W/hoja.jpg y corregir
python3 kit/juego/filmar.py cuadro $W 3.2 12.5 20        # mirar $W/cuadros/ a tamaño completo
python3 kit/juego/filmar.py video $W todos-tenemos-uno_AAAA-MM-DD_tema.mp4                # 2 a 4 minutos, una sola vez; termina en "OK"
python3 kit/juego/filmar.py mirar todos-tenemos-uno_AAAA-MM-DD_tema.mp4 $W/final.jpg      # mirar el archivo final
python3 kit/juego/filmar.py miniatura $W todos-tenemos-uno_AAAA-MM-DD_tema_miniatura.jpg  # "MINIATURA OK"; mirar $W/miniatura_prueba.jpg
```
`AVISO VOZ`: reescribir esa frase en `tts` (otra palabra u otro orden) y volver a correr. `AVISO MOTOR`: salió con la voz de reserva; seguir y decirlo en las notas.
**No usar `filmar.py` mientras corre `make_audio.py`** (31/12/2026): la voz llega a ocupar 5,5 de los 8 GB y, si además se abre Chrome, el sistema la mata sin avisar y hay que empezar de cero. «Chau» da siempre `AVISO VOZ` (el oído escribe «chao»): usar otra palabra.
El remate de una palabra («Cagón.») va en su propia frase: pegado a la anterior, la voz le agregó un «pues» en las seis tomas (1/1/2027). Para rehacer una sola frase sin esperar las demás, recortar las buenas de `voz_raw.wav` y ponerles `"audio":"/ruta/completa.wav"` en una copia del spec.

## 2. Qué se cuenta
**La vara:** al verlo tenés que pensar en un amigo con nombre y apellido y querer mandárselo con un «sos vos, pelotudo». Si la situación es genérica, se cambia.

**La forma:** una misión de videojuego sobre algo que le pasa a un adulto con sus amigos: plata, laburo, mudanza, asado, ex, viaje, casamiento, chicos, dormir poco. Tiene nombre («COBRARLE AL RATA»), objetivo,
una decisión mal tomada, un jefe final y casi siempre termina en MISIÓN FALLIDA.

| Día | Misión del día |
|---|---|
| Lunes | Un amigo y su manía, que va empeorando (el modelo) |
| Martes | El grupo: `hud.chat` con globos, audios de ocho minutos, el visto |
| Miércoles | Otro amigo que el del lunes |
| Jueves | Elegí tu personaje: tres tipos que hay en todo grupo, el tercero en negro |
| Viernes | La juntada: el asado, el fútbol, el viaje, la previa |

Ideas de arranque (no hace falta seguirlas): dividir la cuenta y uno tomó agua · la que «está llegando» y se está metiendo en la ducha · el que te pide ayuda para mudarse y no embaló nada · el que volvió con la ex por cuarta vez ·
el que te invita a su emprendimiento · el viaje que el grupo planea hace cinco años · el que hace el asado y no sabe prender el fuego · «una sola y me voy» un martes a las tres · el que se puso de novio y desapareció ·
el que te devuelve el auto sin nafta · el testigo del casamiento que perdió los anillos · el que contesta «jaja» tres días después · el que se bajó del fútbol a las 20:55.

- **Tono:** segunda persona, voseo, como habla un grupo de treinta y pico. Seco y con mala leche, nunca simpático ni de propaganda. El narrador no consuela: te dice «cagón».
- **El chiste** sale de una contradicción concreta y se **ve** además de oírse: «Viernes, dijo. No dijo de qué año», y el almanaque llega al 37. Un detalle exacto («dos kilos de vacío», «18 cuotas») da más risa que «un montón».
- **Estructura:** gancho, promesa o trampa, dos o tres vueltas cada una peor, la humillación final, y el que queda como un boludo sos **vos**, que fuiste igual.
- **Puteadas:** sí, son parte del canal (boludo, pelotudo, cagón, forro, garca, la puta madre), donde pegan más: entre 1 y 3 fuertes por video, las fuertes después del segundo 7. En la mayoría de las frases no, y
  **ninguna en el título ni en la miniatura**: YouTube le baja o le quita los anuncios (support.google.com/youtube/answer/6162278, leído el 30/12/2026).
- **No repetir** (mirar `registro.json`): tema en 60 días, protagonista del video anterior, música, primer lugar ni remate. Las bromas son propias.

**No va:** marcas, juegos, equipos, famosos ni personas reales; nada sexual; insultos por el cuerpo, la salud, el origen, la religión, la orientación ni la pobreza (nada de «puto», «mogólico», «villero», «gorda»); chicos en escena;
drogas; apuestas; política; festejar la violencia o manejar tomado. Al amigo se lo destroza por lo que **hace**, no por lo que es.

## 3. Personajes y voces
Son fijos y no se rediseñan. Cambian de ropa: `'rata:playa'`.

| Quién | Nombre en el código y ropa | Voz | Cómo es |
|---|---|---|---|
| Vos | `vos` casa, laburo, calle, playa | `AR5` | Treinta y pico, cansado, siempre dice «no pasa nada» |
| El Rata | `rata` casa, playa, fiesta | `AR3` | «Justo estoy sin un mango». Bigote, cadena, remera NO TENGO |
| El Manco | `manco` casa, calle, cancha | `AR2` | Malísimo a todo y nunca es su culpa. Auriculares, remera UNA MÁS |
| La Colo | `colo` casa, fiesta, calle | `AR4` | «Estoy llegando» desde su cama. Aros, remera YA LLEGO |

- El narrador es `AR1` y lleva el relato. Lo que dice alguien va en su propia frase: `{"tts":"Uh, boludo, justo estoy sin un mango.","voz":"AR3","enfasis":0.8,"caps":[…]}`. De 4 a 7 frases de personajes por video. La boca se mueve sola.
- **Gritos y sonidos largos («¡Eeeeh!», «jajaja») salen mal y el control los puede dar por buenos:** no escribirlos. Hay uno grabado, del Manco: `{"tts":"Eeeeeeh, ¿jugás?","voz":"AR2","audio":"voces/frases/eeee-jugas.wav","caps":[["¡Eeeeee!","¡Eeeeeeeeeeeeeeeeeee!"],"*¿Jugás?*"]}`.
- Hace falta otro (el suegro, el mozo): `M.crear('mozo', {hair:'bald', skin:'#c98f68', age:55, moustache:true, hairColor:'#333'}, {casa:{top:'shirt', topColor:'#eee'}}, 'AR3')`. Pelo: short, messy, spiky, side, slick, long, bob, bun, pony, afro, grey, bald. Ropa: tee, shirt, suit, hoodie, vest, cardigan, stripes, dress. Si usa una voz que ya tiene dueño, en la frase va además `"quien":"mozo"`.

## 4. Gancho, cierre y `spec.json`
**Gancho** (primera escena, hasta 7 s y 24 palabras): la situación ya empezada, sin saludo, y algo en negro con un «?» que se revela después. «Le prestaste cincuenta lucas al Rata. Esperá a ver qué se compró con tu guita.»
El nombre de la misión aparece en el primer segundo. Se promete solo lo que se cumple.

**Cierre** (última escena, siempre): la voz pide etiquetar, mandar o comentar, con mala leche: «Etiquetá al Rata de tu grupo, que hace meses se hace el boludo». Variar la frase.

`spec.json`: copiar la forma del modelo (`series`, `mision`, `"voice":{"name":"AR1"}`, `scenes`). De 75 a 105 palabras y de 9 a 11 escenas, de 2 a 5 segundos cada una. `tts` es lo que se dice, con los números en letras; `caps`, los subtítulos de
hasta 20 letras con `*lo destacado*`, y `["lo que se ve","lo que se dice"]` si difieren. Los tramos sumados dan la frase. `gap` 0.12 a 0.35; más largo antes de un remate seco.

## 5. `escenas.js`
Una entrada por escena del spec, en orden. El modelo muestra casi todo: copiar de ahí.
```js
import * as M from '/juego/mundo.js'
const { hud, lugar, actor, cosa, cartel, cara, entre, antesDespues, camara, enMano, enPantalla, enNegro, entra, ease, lerp, clamp } = M
export const musica = { base: 'cumbia', bpm: 94, tono: 2 }              // barrio, cumbia, previa, suspenso, perreo; tono de -5 a 5
export default [
  { sonidos: (s) => [['sel', .1], ['golpe', s.f[1].a]],                   // [efecto, segundo de la escena, …opciones]
    dibujo(s) {                                                           // u = segundos desde que empezó · d = cuánto dura · k = de 0 a 1 · f[i] = frase {a, b} · q[i] = cuándo empieza cada subtítulo
      lugar('pieza')                                                      // siempre primero; segundo argumento, otra luz
      const m = actor('manco', { x: 0, z: -1, do: 'hold', mood: 'laughing' }); enMano(m, 'dos', cosa('joystick'))
      cara(m, { ang: -.2 + s.k * .15, ancho: .45 }); hud.mision('UNA SOLA', entra(s.u, .1)) } },
]
export const miniatura = { dibujo() { … } }                               // sección 6
```
- **Lugares** (fondo en z negativo, la cámara entra desde z positivo): barrio (vereda en z de -6 a -3.6), casa, living (del Rata), sala, pieza (del Manco), patio (asado, de noche), cancha, bar, oficina, playa. **Luces:** tarde, dia, noche, casa, tele, monitor, local, fuego.
- **`actor(quien, {x, z, giro, …})`** · `do`: idle, talk, point, phone, armsUp, hips, crossed, headGrab, hold, show, think, shrug · `mood`: calm, happy, smug, worried, angry, shocked, sad, tired, scared, laughing · `look:[x,y]`, `turn`, `nod`, `tilt`, `lean`, `hop`,
  `walk: s.u*3` (pasos), `sit: .5` (altura del asiento), `L`/`R: [x,y,z]` (manos: x + es su izquierda; y 0 cadera, .47 hombro, .66 mentón; z hacia adelante), `phone:1`.
- **Cosas:** `cosa('nombre', {x,y,z,giro,s}, 'id si hay más de una', …opciones)`. Las hay de casa, asado, juego, plata, mudanza, cumpleaños y playa: lista en `COSAS`. `cartel(['HOY NO','SE FÍA'], {x,y,z}, {bg,fg,w,h})` y `pantalla(id, ancho, alto, (g,X,Y)=>…, {x,y,z})` para lo que haga falta. Los carteles del fondo son chistes gratis.
- **Cámara:** `cara(p,{ang,ancho,X,Y})` primer plano (ancho .3 lejos, .45 normal, .55 encima); `entre(a,b)` los dos, con .5 a .7 m entre ellos; `camara([pos],[mira],fov)` general. Que siempre se mueva un poco: usar `s.k`.
- **Carteles (`hud`):** mision, objetivo (`'OBJETIVO:|*texto'`), banner, opciones (hasta 3; sube el subtítulo solo), barra, plata, reloj, incognita, chat, texto. Arriba entra uno por vez. Lo del medio para abajo es del subtítulo (y 1330).
- **Ritmo:** cada escena en otro lugar, otra ropa u otro encuadre que la anterior; dentro de la escena, un cambio cada 1 a 2 segundos (corte, cartel, gesto). El remate seco corta la música: `['silencio', s.f[1].a - .35, .9]`.
- **Que no parezca plantilla:** YouTube no monetiza lo repetitivo. Cambiar de un video a otro el primer lugar, la música, qué chistes de videojuego se usan (dignidad, jefe final, opciones, plata, mapa…) y cómo termina.
- Una cosa, ropa o lugar nuevo que sirva para otros días se suma a `mundo.js` con el mismo estilo.

**Control:** ¿se entiende sin sonido?, ¿el cuadro 0 ya muestra la situación?, ¿el remate se ve?, ¿alguna cara cortada o tapada?, ¿tildes bien? Corregir antes de filmar.

## 6. Miniatura: siempre antes y después
Pedido del dueño (30/12/2026): el antes es una joya y el después un desastre, o al revés. La diferencia se entiende sin leer: otra ropa, otra cara, otra luz, otra cosa en la mano.
```js
export const miniatura = { dibujo() { antesDespues(() => { lugar(…); cara(actor(…), {ancho:.3, Y:.27}) }, () => { lugar(…); cara(actor(…), {ancho:.3, Y:.66}) })
  hud.titular('21:00', …); hud.titular('00:05', …) } }          // los carteles, después de antesDespues
```
Arriba el antes, con luz de día o linda; abajo el después, de noche o en rojo. Un cartel corto en cada mitad que haga el contraste con datos («21:00» / «00:05», «TE PAGO EL VIERNES» / «CUATRO MESES»); si no se entiende solo, «ANTES» y «DESPUÉS».
Ejemplo: `publicados/2026-12-30_esperar-a-la-colo/escenas.js` (la miniatura de «50 LUCAS» es anterior a este pedido).
Hasta 6 palabras en total, una de 150 px o más, todo entre y 290 y 1575, sin tapar caras y sin insultos. Otro lugar y otros colores que los del video anterior.

## 7. Entrega y registro
Título de hasta 60 letras, como se lo dirías a un amigo y sin insultos; descripción de 2 renglones, también sin insultos, + «Humor para grandes. Animación hecha con código. Voces generadas con IA.»; 3 a 5 hashtags (`#Shorts #humorargentino #amigos` y el tema).
Un texto corto para Instagram y TikTok que pida etiquetar o mandárselo a alguien.
Entrada en `registro.json` con los campos del modelo («COBRARLE AL RATA»). Se guardan `spec.json` y `escenas.js` en `publicados/AAAA-MM-DD_tema/`.

`juego/ps2.js` sale de *free-claude-cartoon-skills* (yar-malik, MIT) y `three.module.min.js` de three.js 0.170 (MIT): las licencias están al lado.
