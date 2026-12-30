// foto de perfil y banner (juego/marca.py): siempre antes y después, sin insultos. El nombre sale de marca.json.
// El banner se ve entero solo en la tele: en el celular queda la franja del medio (x 507 a 2053, y 508 a 931)
import * as M from '/juego/mundo.js'
const { hud, lugar, actor, camara, cosa, cara, antesDespues, enMano, LUZ } = M, R = await (await fetch('/w/marca.json')).json()
const lindo = { ...LUZ.dia, sunI: 4.6 }, feo = { ...LUZ.noche, sun: '#ffa070', sunI: 3.4, ambI: .8, dir: [.95, .4, .6], edge: '#ff3a2a', k: 1.4, fog: '#0b0714', near: 4.3, far: 9 }
export const miniatura = { dibujo() {
  if (M.W === M.H) { const c = { ancho: .42, Y: .47, fov: 34 }, p = { z: -4.7, blink: 0 }
    antesDespues(() => { lugar('barrio', lindo); cara(actor('vos:laburo', { ...p, mood: 'happy' }), c) }, () => { lugar('barrio', feo); cara(actor('vos:calle', { ...p, mood: 'sad', look: [0, -.2] }), c) }, { lado: 'izquierda', sesgo: 0, grosor: 22 }) }
  else { const z = -4.3, cam = () => camara([0, 1.68, .15], [0, 1.67, z], 28), n = R.lineas.length, paso = n > 2 ? 110 : 168, y = n > 2 ? 583 : n > 1 ? 622 : 690
    antesDespues(() => { lugar('barrio', lindo); actor('vos:laburo', { x: -1.02, z, giro: .3, L: [.1, .3, .42], R: [-.27, 0, .06], mood: 'happy', look: [.7, 0], blink: 0 }); actor('rata', { x: -.58, z: z + .05, giro: -.25, L: [.27, 0, .06], R: [-.12, .3, .4], mood: 'happy', blink: 0 }); cam(); cosa('billete', { x: -.8, y: 1.33, z: z + .47, s: .8, rz: .1 }) },
      () => { lugar('barrio', feo); actor('rata:playa', { x: .58, z: z + .05, giro: .1, L: [.27, 0, .06], R: [-.2, .3, .3], mood: 'smug', look: [-.5, 0], blink: 0 }); actor('vos:calle', { x: 1.04, z, giro: -.25, do: 'headGrab', mood: 'shocked', blink: 0 }); cosa('coco', { x: .4, y: 1.36, z: z + .36, s: .9 }); cam() }, { lado: 'izquierda', sesgo: 60 })
    R.lineas.forEach((l, i) => hud.titular(l, y + i * paso, { px: n > 2 ? 110 : 160, color: '#ffd23a', ancho: 520 })); hud.titular(R.lema, y + n * paso - (n > 2 ? 22 : 45), { px: 48, color: '#f3ecdc', ancho: 470 })
    hud.titular('ANTES', 560, { x: 625, px: 62, color: '#8fe08a' }); hud.titular('DESPUÉS', 560, { x: 1915, px: 62, color: '#ff6a55' }) }
} }
