# Cifra Clave — kit de videos largos («Historias de empresas»)

Videos horizontales (1920x1080, 30 fps) de unos 10 minutos, 100% gráficos, con la misma voz de los Shorts
(Supertonic M1) a velocidad normal. Este kit vive en la rama `largos-kit`; el de los Shorts, en `shorts-kit`.
Nunca tocar `main` ni la rama `shorts-kit` desde acá.

## Preparar el entorno
1. Clonar las dos ramas: `shorts-kit` en `kit/` y `largos-kit` en `lk/`.
2. `bash kit/setup.sh` (instala fuentes Anton e Inter, la voz Supertonic y el oído Whisper en `~/.cache/cifra-clave`).
3. `pip install --break-system-packages num2words praat-parselmouth` si faltan.

## Pasos de un video
1. **Elegir empresa**: la primera de `registro.json > proximas` que no esté en `publicados`.
2. **Investigar** en fuentes primarias (sitio de la empresa, presentaciones ante reguladores) y medios serios.
   Ninguna cifra sin fuente consultada hoy o sin cálculo propio (y se rotula «cálculo propio»).
   Si dos fuentes se contradicen, no usar el dato.
3. **Escribir el spec** (`trabajo/spec.json`) copiando la forma de `ejemplos/coca-cola.json` o `ejemplos/apple.json`:
   25 a 32 escenas, unas 1.250 a 1.500 palabras (9 a 11 minutos). Español neutro, sin voseo, tono conversacional.
   Un gancho en la primera escena, una pregunta que se responde al final, y un repaso antes del cierre.
   Mientras se escribe: `python3 -I borrador.py trabajo/spec.json trabajo/wf` cuenta palabras y arma tiempos de mentira
   para mirar lo visual (paso 5) sin esperar la voz.
4. **Voz y tiempos**: `python3 -I largo_audio.py trabajo/spec.json trabajo/w --voz M1 --vel 1.0 --pasos 16`
   (unos 13 minutos para 32 escenas). Cada escena se queda con la primera toma que el oído transcribe perfecta o, si no hay,
   con la mejor de seis. Leer las líneas `escena N ... | guion 1.000`: si alguna queda por debajo de 1.000, mirar qué palabra
   marca, corregir esa frase en el spec y rehacer solo esa escena con `--solo 4,11` (las otras tomas se reutilizan).
5. **Armar y revisar**: `python3 -I largo.py build engine.html trabajo/w` y después `python3 -I hojas.py trabajo/w`
   (un cuadro cerca del final de cada escena, en hojas de 6) y `python3 -I hojas.py trabajo/w 0.5` (a mitad de escena, con
   subtítulos). Mirar todas las hojas: nada encimado ni cortado. Para un tiempo puntual: `python3 -I largo.py stills trabajo/w 12.5 80`.
   Para corregir solo lo visual o los pies: editar el spec y `python3 -I largo.py merge trabajo/spec.json trabajo/w` + `build`
   (`merge` recalcula los pies sobre la misma voz; solo hay que volver a `largo_audio.py` si cambia el texto de `narr`).
   Mirar también el ritmo: que ninguna escena pase más de unos 3 segundos con solo el título. Si la primera frase es de
   contexto, adelantar el pie de la primera carta (`c0`) a esa frase, o poner un dibujo `art` que se vaya cuando llega la
   cifra (`"out": "big"`) o antes de la frase siguiente (`"outS": 1`).
   Antes de filmar conviene que otro agente, sin ver el guion armado, vuelva a abrir las fuentes y confirme dato por dato.
6. **Filmar** en dos procesos a la vez (repartir las escenas en dos listas parejas):
   `python3 -I largo.py video trabajo/w s1 s3 ...` y `python3 -I largo.py video trabajo/w s2 s4 ...`
   (unos 17 cuadros por segundo entre los dos: 10 minutos de video son unos 17 minutos).
7. **Cerrar**: `python3 -I largo.py finish trabajo/w salida.mp4` y `python3 -I largo.py sheet salida.mp4 hoja.jpg 20`. Mirar la hoja.
8. **Miniatura**: copiar `miniaturas/coca-cola.html` o `miniaturas/apple.html`, cambiar textos y dibujo, y
   `python3 -I mini.py miniaturas/x.html x.png`. Texto de 3 a 5 palabras, una cifra gigante, un dibujo genérico.
   Mirarla antes de entregar: la cifra y el título tienen que terminar antes de los rayos amarillos (si la cifra tiene
   6 letras, como `US$800`, bajarla a unos 290 px y correr `#rays` hacia la derecha).
9. **Entregar** al usuario: video, miniatura, título (menos de 70 caracteres), descripción con fuentes y capítulos
   (tiempos `T0` de las escenas clave), y la leyenda «Contenido informativo. No es recomendación de inversión. Voz generada con IA.»
10. **Registrar**: mover la empresa a `publicados` en `registro.json`, guardar el spec en `ejemplos/` y la miniatura en `miniaturas/`,
    y hacer commit y push solo a `largos-kit`.

## Reglas del canal
- Sin logos, envases ni personajes de marca: se nombra a la empresa, pero los dibujos son genéricos.
  (Para Apple: nada de manzanas; computadora, teléfono y audífonos genéricos.)
- Sin fotos ni caricaturas de personas reales. La voz no se presenta como experta.
- No es asesoramiento: nada de «conviene comprar». Va siempre la leyenda legal en el cierre.
- Citas traducidas: cortas, atribuidas y marcadas «(traducción)».

## El guion dentro del spec
`narr` es una lista de frases por escena. `{1899|mil ochocientos noventa y nueve}` muestra lo de la izquierda y dice lo de la
derecha (usarlo en años, cifras y nombres raros: `{Woodruff|Wúdraf}`). `*texto*` resalta en el subtítulo.
`cues` ata lo que aparece en pantalla a una palabra: `{"c0": {"s": 1, "at": "precio"}}` = frase 2, palabra «precio»
(`"off": 0.5` lo atrasa medio segundo). `hold` agrega segundos al final de la escena. `chip` es la etiqueta de arriba a la
derecha (año o tema). Escenas de hasta ~330 caracteres dichos (el máximo usado fue 364): si es más larga, partirla en dos.

### Cómo escribir para esta voz (aprendido con Apple, 05/12/2026)
- **Nombres en inglés conocidos: con su ortografía normal.** La voz dice bien Apple, Steve Jobs, Wozniak, Microsoft,
  Macintosh, iPhone, iPod, iMac, Michael Dell, Tim Cook. Escritos «como suenan» (Ápel, Máicrosoft, áifon) salen peor.
  Ojo: el oído no sirve para decidir esto, porque escribe «Apple» aunque la voz diga «Aple». Para comparar grafías de un
  nombre dudoso: `python3 -I nombres.py "Apple=Apple,Ápel,Aple"` (menor distancia = más parecido a como suena en inglés).
- **Excepciones que sí hubo que tocar:** «Jobs» suelto a veces sale a la española («Hobs»): escribir `{Jobs|Yobs}`
  (junto a «Steve» sale bien solo). «Wayne» seguido de «lo» o «se» sale «Wainey»: usar «Ronald Wayne» en ese lugar.
  «Byte Shop» → `{Byte Shop|Byteshop}`. «NeXT» → `{NeXT|Next}`.
- **Cifras:** porcentajes `{45%|cuarenta y cinco por ciento}`; decimales `{4,6 millones|cuatro coma seis millones}`;
  números romanos `{II|dos}`. Poner una coma después de un año largo si sigue un verbo («En agosto de 1998, lanzó…»).
  Un precio con centavos dicho de corrido («seiscientos sesenta y seis coma sesenta y seis») no se entiende: mostrarlo en
  pantalla y no decirlo, o decir «…dólares, con sesenta y seis centavos».
- El oído ya entiende `%`, decimales, romanos, «$22 dólares» y los nombres escritos como `{mostrado|dicho}`.

## Tipos de escena generales (usar sobre todo estos)
- `cartas`: `kicker`, `head` (opcional), `cards: [{ic, big, label, col}]` (2 a 5). Pies `c0`, `c1`... Etiquetas de hasta 3 renglones.
- `dato`: `kicker`, `big` (texto) o `num` (cuenta desde 0, con `pre`/`suf`), `unit`, `sub`, `chips` (lista), `ic`, `artW/artX/artY`. Pies `big`, `sub`, `art`, `chip0`...
- `cita`: `kicker`, `text` (HTML con `<b>`), `by`, `ic`. Pies `text`, `art`.
- `linea`: `kicker`, `head` (opcional), `pts: [{y, label, ic, col}]` (3 o 4). Pies `p0`, `p1`...
- `torta`: una dona que se reparte. `kicker`, `head` (opcional), `parts: [{v, big, label, sub, color}]` (2 a 5; `v` puede ser el
  valor crudo, la dona calcula la proporción), `ic` (dibujo del centro), `note`. Pies `p0`, `p1`... (los que no tienen pie
  entran solos, medio segundo después del anterior).
- `barras`: 2 a 7 barras verticales, con negativos (hacia abajo y en coral). `kicker`, `bars: [{label, v, text, color}]`, `note`,
  `valSize`. Pies `b0`, `b1`... (las que no tienen pie ya están cuando empieza la escena: sirve para repetir un gráfico y
  sumarle una barra). Los dibujos van con `art` en un hueco libre.
- `cierre`: `tag`, `sources`, `legal`, `recap` (dos cifras; `recapSize` si son largas: 178 para «USD 800 → 5 BILLONES»).
  Las fuentes pueden ocupar 4 renglones: la leyenda legal se acomoda sola debajo. Pies `recapA`, `recapB`, `marca`.
- Cualquier escena admite `art`: dibujos sueltos `[{ic, col, x, y, w, at, d, rot, out, outS}]`. `at` es el nombre de un pie o
  un número (segundos desde que empieza la voz de la escena); `out` es el pie con el que se va; `outS: 2` lo saca antes de la frase 3.
- Colores con nombre (`color`): `amber`, `coral`, `mint`, `soft`, `blue`, `muted`, `white`.

Tipos hechos para Coca-Cola que se pueden reutilizar si la historia lo pide (ver el ejemplo): `contrato` (con `priceSize`
si el precio tiene más de 5 letras: 300 para «USD 800»), `origen`, `compra`, `propuesta`, `red`, `hoy` y `venta`.
`venta` (una barra invisible contra otra que llena la pantalla) ahora funciona sin `flow`: admite `kicker`, `mult` (texto del
multiplicador, p. ej. «×625 MILLONES»), `stamp` + pie `sello` (cartel que cae al final) y `noteY`.

## Dibujos disponibles (`ic`)
shop, coin, bill, factory, truck, globe, bag, person, crate, pen, ticket, bottle, helmet, phone, vending, medal, hourglass,
vault, glass, flask, spark, squig, plus, ring, garage, house, computer, board, smartphone, headphones, chart, down, doc,
gavel, buoy, door, calendar, scale, mouse, tv, sign.
`person` acepta color (`col`), `calendar` y `sign` aceptan un texto en `col` (por defecto «90» y «CERRADO»; sirve para
mostrar un día «12» o un año «1985»).
Para uno nuevo, agregarlo en `engine.html` dentro de `ART` (SVG 200x200, trazo crema de 8 px, rellenos planos con los
colores de la marca) y probarlo con `hojas.py`.

## Archivos
`largo_audio.py` voz, control por transcripción y tiempos · `largo.py` armar, cuadros, filmar, cerrar · `engine.html` el motor ·
`borrador.py` tiempos de mentira para revisar lo visual · `hojas.py` cuadros de control en hojas de 6 ·
`nombres.py` cómo escribir un nombre extranjero · `mini.py` miniatura · `registro.json` lo publicado y lo que sigue.
