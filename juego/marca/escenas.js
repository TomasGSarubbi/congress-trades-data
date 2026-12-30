// foto de perfil y banner (juego/marca.py). El banner se ve entero solo en la tele: en el celular queda la franja del medio (x 507 a 2053, y 508 a 931)
import * as M from '/juego/mundo.js'
const { hud, lugar, actor, camara, cosa, cartel, LUZ } = M
const calle = { ...LUZ.noche, sun: '#ffb070', sunI: 4.2, ambI: .75, dir: [-.95, .35, .55], edge: '#ff3a2a', k: 1.5, fog: '#0b0714', near: 4.3, far: 8.6 }
export const miniatura = { dibujo() { const g = hud.g
  if (M.W === M.H) { lugar('barrio', calle); M.cara(actor('rata', { z: -4.7, giro: .28, turn: -.2, nod: .1, mood: 'smug', look: [.1, .25], tilt: .07, L: [.1, .3, .3], R: [-.27, 0, .06] }), { ancho: .4, Y: .47, X: .5, ang: .1, fov: 34 }) }
  else { lugar('barrio', calle); const z = -4.3
    actor('vos', { x: -1.08, z, giro: .35, do: 'crossed', mood: 'angry', look: [.7, 0], blink: 0 }); actor('rata', { x: -.66, z: z + .12, giro: .1, L: [.27, .04, .1], R: [-.27, 0, .06], mood: 'smug', blink: 0 }); actor('manco', { x: .66, z: z + .1, giro: -.05, do: 'crossed', mood: 'calm', blink: 0 }); actor('colo:fiesta', { x: 1.08, z, giro: -.3, L: [.24, .1, .1], R: [-.2, .08, .06], mood: 'smug', blink: 0 })
    camara([0, 1.68, .15], [0, 1.67, z], 28); hud.titular('ESE AMIGO', 640, { px: 200, color: '#ffd23a', ancho: 520 }); hud.titular('Todos tenemos uno.', 765, { px: 58, color: '#f3ecdc' }); hud.titular('Y es un garca.', 838, { px: 58, color: '#ff5a48' }) }
} }
