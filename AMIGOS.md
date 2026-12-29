# Ese Amigo (nombre provisorio) · humor de amigos

Reemplaza el rumbo de «Cifra Clave». Pedido del dueño (29/12/2026): «cosas como de amigos (…) así se pueden mandar y hacer viral, tipo llegás de
laburar y está el manco de tu amigo eeee ¿jugás?». Esta rama sale de `signos-kit`: `README.md` todavía describe el canal de parejas; acá va lo que cambia.
**Estado: prueba. No hay tarea programada que use esta rama.**

- **Qué es cada video:** una situación que todo grupo de amigos vivió, con un amigo que es «ese». La vara: si al verlo no pensás en alguien con nombre, se cambia el tema.
- **Forma:** segunda persona («llegás de laburar»), rioplatense con voseo. Escena reconocible en el primer segundo, dos o tres vueltas que la empeoran, remate y final con cariño.
- **Voces:** el narrador es `AR1`. Lo que dice un amigo va en su propia frase con `"voz":"AR2"` y `"enfasis":0.8` a `0.9`. `AR3` queda para otro amigo.
- **Personajes** (`signo(c,x,y,s,'manco',{…})`): `vos`, `manco`, `rata` (nunca paga), `llego` («estoy llegando»). `auris:'#36C5EA'` le pone auriculares a cualquiera; `joystick()` dibuja el control.
- **Cierre:** «Mandáselo a ese amigo» y una pregunta que se contesta etiquetando.
- **No va:** marcas ni juegos reales, insultos, alcohol como gracia, burlas por el cuerpo, la plata que gana alguien u origen. Al amigo se lo carga, no se lo humilla.

## Situaciones para arrancar
1. El que dice «estoy llegando» y se está metiendo en la ducha.
2. El que organiza el asado y no sabe prender el fuego.
3. «Después te paso»: el que nunca paga su parte.
4. El que manda audios de ocho minutos para decir que sí.
5. El que se pone de novio y desaparece (y vuelve).
6. El grupo que planea un viaje hace cinco años.
7. El que dice «la última» en el fútbol y ya no hay luz.
8. El que te pide algo prestado y ahora es de él.
9. El que lee el mensaje y contesta tres días después: «jaja».
10. El que se duerme en la previa.

## Trampas de la voz
- Los gritos («¡Eeeeh!») salen distintos en cada toma, a veces cortados, y el control automático los da por buenos o los marca mal. Hay que probar varias, mirar cuál sostiene la vocal
  y fijarla con `"toma":N`. La buena de «Eeeeeeh, ¿jugás?» es la 2 con `"enfasis":0.8`.
- Modelo completo: `publicados/2026-12-29_una-sola/`.
