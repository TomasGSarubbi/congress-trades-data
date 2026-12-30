// une guion, voz y escenas.js. render(t) dibuja el cuadro del segundo t; miniatura() dibuja la miniatura
import * as M from '/juego/mundo.js'
const { E, hud, juego } = M
const mini = M.MINI, D = await (await fetch("/w/tiempos.json")).json().catch(() => null), X = await import('/w/escenas.js')
const S = (X.default || []).map((x) => typeof x === 'function' ? { dibujo: x } : x), malas = []
// lo que recibe cada escena: u = segundos desde que empezó, d = cuánto dura, k = u/d, f = frases [{a,b}], q = subtítulos [cuándo empieza cada uno]
const datos = (i, t) => { const e = D.escenas[i], u = t - e.a; return { t, u, d: e.b - e.a, k: Math.min(1, u / (e.b - e.a)), f: e.frases.map((l) => ({ a: l.a - e.a, b: l.b - e.a, voz: l.voz })), q: e.caps.map((c) => c.a - e.a), i } }
window.render = (t) => {
  t = Math.max(0, Math.min(t, D.total - .001)); let i = D.escenas.findIndex((e) => t >= e.a && t < e.b); if (i < 0) i = D.escenas.length - 1
  const e = D.escenas[i]; M.limpiar(); E.t = t; E.linea = e.frases.find((l) => t >= l.a && t < l.b) || null; E.boca = E.linea ? E.linea.vol[Math.floor((t - E.linea.a) * 30)] || 0 : 0
  if (S[i]) S[i].dibujo(datos(i, t)); const c = e.caps.find((q) => t >= q.a && t < q.b); if (c) hud.subtitulo(c.pal, E.subY); juego.render(t); return i }
window.leer = (t) => { render(t); return E.textos }
window.miniatura = () => { M.limpiar(); E.t = 0; E.linea = null; E.boca = 0; X.miniatura.dibujo({ t: 0, u: 0, k: 0 }); juego.render(0); return E.textos }
if (D) { const ev = []; S.forEach((x, i) => { if (!D.escenas[i]) return; const e = D.escenas[i], L = x.sonidos ? x.sonidos(datos(i, e.a)) : []; if (i && !x.sinBarrido) ev.push(['barrido', e.a]); for (const [n, u, ...r] of L) ev.push([n, e.a + u, ...r]) })
  window.INFO = { total: D.total, escenas: D.escenas.map((e) => [e.a, e.b]), eventos: ev, musica: X.musica || {}, faltan: D.escenas.map((_, i) => i + 1).filter((i) => !S[i - 1]), sobran: S.length - D.escenas.length, mini: !!X.miniatura } }
window.LISTO = true
