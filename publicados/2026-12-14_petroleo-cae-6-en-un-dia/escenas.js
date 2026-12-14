// Short del 14/12/2026 · MERCADOS · el petróleo cayó 6% en un día. Tiempos absolutos del video (tiempos.txt).
// Ayudas sin azar ni reloj: todo depende solo del tiempo de la línea de tiempo.
const E = q => q + 0.4 * q * (1 - q);
const dec1 = v => v.toFixed(1).replace(".", ",");
const dec2 = v => v.toFixed(2).replace(".", ",");
const cuadros = (t0, dur, fn) => { const n = Math.round(dur * 30); for (let k = 0; k <= n; k++) fn(k / n, t0 + dur * k / n - 0.0005); };
// El carácter invisible del final obliga a GSAP a tratar la cifra como texto (si no, «84,77» podría perder la coma).
const cuenta = (sel, t0, dur, texto) => cuadros(t0, dur, (q, t) => tl.set(sel, { textContent: texto(q) + "​" }, t));
const entra = (sel, t, y = 12) => tl.fromTo(sel, {opacity:0, y:y, filter:"blur(6px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, t);
const pop = (sel, t, o = "50% 50%") => tl.fromTo(sel, {opacity:0, scale:0.6}, {opacity:1, scale:1, duration:0.35, ease:"back.out(1.7)", transformOrigin:o}, t);
const nota = (sel, t) => tl.fromTo(sel, {opacity:0, filter:"blur(4px)"}, {opacity:1, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, t);
const sale = (sel, t) => tl.fromTo(sel, {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, t);

// ---------- escena 0 · gancho: -6% (el cuadro 0 ya muestra la cifra y el barril)
tl.fromTo("#s0-big", {scale:1.06, transformOrigin:"0% 60%"}, {scale:1, duration:0.6, ease:"expo.out", transformOrigin:"0% 60%"}, 0);
tl.fromTo("#s0-bar", {y:-30}, {y:0, duration:0.45, ease:"back.out(1.8)"}, 0.944);
tl.fromTo("#s0-fl", {y:-26}, {y:0, duration:0.4, ease:"back.out(2.4)"}, 0.944);
tl.fromTo("#s0-big", {scale:1}, {scale:1.06, duration:0.14, ease:"power3.out", transformOrigin:"0% 60%", yoyo:true, repeat:1, immediateRender:false}, 1.004);
nota("#s0-pie", 0.5);
tl.fromTo("#s0-lab", {opacity:0, x:-24, filter:"blur(8px)"}, {opacity:1, x:0, filter:"blur(0px)", duration:0.32, ease:"expo.out"}, 1.56);
sale("#s0-in", 2.763);

// ---------- escena 1 · la semana del Brent, día por día, y la caída del viernes
tl.fromTo("#s1-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 2.933);
nota("#s1-pie", 3.4);
tl.fromTo("#s1-la", {strokeDashoffset:464.2}, {strokeDashoffset:0, duration:1.0, ease:"power1.inOut"}, 3.019);
pop("#s1-d0", 3.019); pop("#s1-d1", 3.30); pop("#s1-d2", 3.54); pop("#s1-d3", 3.78); pop("#s1-d4", 4.0);
entra("#s1-ju", 4.06, 8);
tl.fromTo("#s1-lb", {opacity:0}, {opacity:1, duration:0.05, ease:"none"}, 4.85);
tl.fromTo("#s1-lb", {strokeDashoffset:209.7}, {strokeDashoffset:0, duration:0.6, ease:"power2.in"}, 4.85);
pop("#s1-d5", 5.43);
tl.fromTo("#s1-he", {opacity:0, y:-14}, {opacity:1, y:0, duration:0.22, ease:"power3.out"}, 4.85);
cuenta("#s1-hv", 4.85, 0.66, q => dec2(90.18 - 5.41 * q * q));
entra("#s1-un", 5.1, 0);
tl.fromTo("#s1-hv", {scale:1}, {scale:1.07, duration:0.14, ease:"power3.out", transformOrigin:"0% 80%", yoyo:true, repeat:1, immediateRender:false}, 5.56);
pop("#s1-pc", 5.72, "0% 50%");
tl.fromTo("#s1-se", {opacity:0, scale:1.35, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.4, ease:"expo.out", transformOrigin:"50% 50%"}, 6.489);
entra("#s1-sm", 6.95, -10);
sale("#s1-in", 8.697);

// ---------- escena 2 · el motivo: el mercado ve menos riesgo geopolítico (la aguja baja, no llega a cero)
tl.fromTo("#s2-in", {opacity:0}, {opacity:1, duration:0.12, ease:"power2.out"}, 8.867);
tl.fromTo("#s2-q", {opacity:0, scale:1.9, x:159, y:215}, {opacity:1, scale:1.5, x:159, y:215, duration:0.3, ease:"back.out(1.6)", transformOrigin:"50% 50%"}, 8.977);
tl.fromTo("#s2-q", {scale:1.5, x:159, y:215}, {scale:1, x:0, y:0, duration:0.42, ease:"power3.inOut", transformOrigin:"50% 50%", immediateRender:false}, 9.46);
nota("#s2-pie", 8.95);
entra("#s2-kk", 9.74, 0);
tl.fromTo(["#s2-a1", "#s2-a2", "#s2-a3"], {opacity:0}, {opacity:1, duration:0.03, ease:"none", stagger:0.21}, 9.7);
tl.fromTo("#s2-a1", {strokeDashoffset:149.2}, {strokeDashoffset:0, duration:0.22, ease:"none"}, 9.7);
tl.fromTo("#s2-a2", {strokeDashoffset:141.4}, {strokeDashoffset:0, duration:0.2, ease:"none"}, 9.91);
tl.fromTo("#s2-a3", {strokeDashoffset:149.2}, {strokeDashoffset:0, duration:0.22, ease:"power2.out"}, 10.12);
entra("#s2-l1", 9.8, 0);
entra("#s2-l2", 10.14, 0);
tl.fromTo("#s2-ag", {opacity:0, rotation:-28}, {opacity:1, rotation:-28, duration:0.15, ease:"none", transformOrigin:"0% 50%"}, 9.96);
pop("#s2-pv", 9.96);
tl.fromTo("#s2-ag", {rotation:-28}, {rotation:-112, duration:0.8, ease:"back.out(1.4)", transformOrigin:"0% 50%", immediateRender:false}, 10.38);
tl.fromTo("#s2-t1", {opacity:0, scale:1.25, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.4, ease:"expo.out", transformOrigin:"50% 60%"}, 10.5);
entra("#s2-t2", 10.98, 0);
entra("#s2-t3", 11.539, 0);
sale("#s2-in", 12.863);

// ---------- escena 3 · petroleras: Exxon -5,3% y Chevron -5,5% (barras en la misma escala que la escena 4)
tl.fromTo("#s3-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 13.033);
tl.fromTo("#s3-ic", {opacity:0, y:30}, {opacity:1, y:0, duration:0.4, ease:"power3.out"}, 13.144);
nota("#s3-pie", 13.6);
pop("#s3-b1", 13.904);
entra("#s3-n1", 13.944, 0);
tl.fromTo("#s3-p1", {opacity:0}, {opacity:1, duration:0.25, ease:"power2.out"}, 13.944);
pop("#s3-b2", 14.3);
entra("#s3-n2", 14.34, 0);
tl.fromTo("#s3-p2", {opacity:0}, {opacity:1, duration:0.25, ease:"power2.out"}, 14.34);
tl.fromTo("#s3-v1", {opacity:0, y:-14}, {opacity:1, y:0, duration:0.22, ease:"power3.out"}, 14.85);
cuenta("#s3-v1", 14.85, 0.8, q => "-" + dec1(5.26 * E(q)) + "%");
tl.fromTo("#s3-f1", {x:-315.6}, {x:0, duration:0.8, ease:E}, 14.85);
tl.fromTo("#s3-v2", {opacity:0, y:-14}, {opacity:1, y:0, duration:0.22, ease:"power3.out"}, 15.1);
cuenta("#s3-v2", 15.1, 0.8, q => "-" + dec1(5.53 * E(q)) + "%");
tl.fromTo("#s3-f2", {x:-331.8}, {x:0, duration:0.8, ease:E}, 15.1);
tl.fromTo("#s3-b1 svg", {y:-9}, {y:0, duration:0.4, ease:"back.out(2.4)"}, 14.85);
tl.fromTo("#s3-b2 svg", {y:-9}, {y:0, duration:0.4, ease:"back.out(2.4)"}, 15.1);
sale("#s3-in", 16.963);

// ---------- escena 4 · aerolíneas, al revés: United +10,8% y American +9,3%
tl.fromTo("#s4-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 17.133);
tl.fromTo("#s4-ic", {opacity:0, x:-150, y:150}, {opacity:1, x:0, y:0, duration:0.9, ease:"expo.out"}, 17.233);
nota("#s4-pie", 17.7);
tl.fromTo(["#s4-b1", "#s4-b2"], {opacity:0, scale:0.6, rotation:180}, {opacity:1, scale:1, rotation:0, duration:0.5, ease:"back.out(1.6)", transformOrigin:"50% 50%", stagger:0.12}, 18.256);
tl.fromTo("#s4-p1", {opacity:0}, {opacity:1, duration:0.25, ease:"power2.out"}, 17.8);
entra("#s4-n1", 19.064, 0);
tl.fromTo("#s4-p2", {opacity:0}, {opacity:1, duration:0.25, ease:"power2.out"}, 17.9);
entra("#s4-n2", 19.3, 0);
tl.fromTo("#s4-v1", {opacity:0, y:14}, {opacity:1, y:0, duration:0.22, ease:"power3.out"}, 19.71);
cuenta("#s4-v1", 19.71, 0.5, q => "+" + dec1(10.81 * E(q)) + "%");
tl.fromTo("#s4-f1", {x:-648.5}, {x:0, duration:0.5, ease:E}, 19.71);
tl.fromTo("#s4-v1", {scale:1}, {scale:1.06, duration:0.14, ease:"power3.out", transformOrigin:"0% 80%", yoyo:true, repeat:1, immediateRender:false}, 20.25);
tl.fromTo("#s4-v2", {opacity:0, y:14}, {opacity:1, y:0, duration:0.22, ease:"power3.out"}, 19.95);
cuenta("#s4-v2", 19.95, 0.4, q => "+" + dec1(9.31 * E(q)) + "%");
tl.fromTo("#s4-f2", {x:-558.4}, {x:0, duration:0.4, ease:E}, 19.95);
tl.fromTo("#s4-b1 svg", {y:9}, {y:0, duration:0.4, ease:"back.out(2.4)"}, 19.71);
tl.fromTo("#s4-b2 svg", {y:9}, {y:0, duration:0.4, ease:"back.out(2.4)"}, 19.95);
tl.fromTo("#s4-ic", {x:0, y:0}, {x:16, y:-16, duration:1.2, ease:"sine.inOut", immediateRender:false}, 19.71);
sale("#s4-in", 21.33);

// ---------- escena 5 · la razón: el combustible es el 29,5% de los gastos operativos de United
tl.fromTo("#s5-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 21.5);
nota("#s5-pie", 21.6);
tl.fromTo("#s5-tr", {opacity:0}, {opacity:1, duration:0.25, ease:"power2.out"}, 21.7);
tl.fromTo("#s5-ic", {opacity:0, x:-341, y:40, scale:0.9}, {opacity:1, x:-341, y:40, scale:1.5, duration:0.4, ease:"back.out(1.6)", transformOrigin:"50% 50%"}, 21.614);
tl.fromTo("#s5-ic", {x:-341, y:40, scale:1.5}, {x:0, y:0, scale:1, duration:0.5, ease:"power3.inOut", transformOrigin:"50% 50%", immediateRender:false}, 22.6);
tl.fromTo("#s5-big", {opacity:0, y:14}, {opacity:1, y:0, duration:0.22, ease:"power3.out"}, 23.0);
cuenta("#s5-big", 23.0, 1.0, q => dec1(29.478 * E(q)) + "%");
tl.fromTo("#s5-f1", {x:-192.6}, {x:0, duration:1.0, ease:E}, 23.0);
tl.fromTo("#s5-lab", {opacity:0, x:-20, filter:"blur(6px)"}, {opacity:1, x:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 23.9);
tl.fromTo("#s5-big", {scale:1}, {scale:1.05, duration:0.14, ease:"power3.out", transformOrigin:"0% 80%", yoyo:true, repeat:1, immediateRender:false}, 24.1);
tl.fromTo("#s5-f2", {opacity:0}, {opacity:1, duration:0.3, ease:"power2.out"}, 24.2);
entra("#s5-s2", 24.24, 0);
tl.fromTo("#s5-f3", {opacity:0}, {opacity:1, duration:0.3, ease:"power2.out"}, 24.34);
entra("#s5-s3", 24.38, 0);
sale("#s5-in", 25.763);

// ---------- escena 6 · el mismo barril más barato: menos ingresos para unas, menos costos para otras
tl.fromTo("#s6-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 25.933);
tl.fromTo("#s6-bar", {opacity:0, y:-50}, {opacity:1, y:0, duration:0.45, ease:"back.out(1.6)"}, 26.023);
pop("#s6-pl", 27.017);
tl.fromTo("#s6-fl", {y:-8}, {y:0, duration:0.4, ease:"back.out(2.2)"}, 27.137);
nota("#s6-pie", 27.3);
tl.fromTo("#s6-c1", {strokeDashoffset:214}, {strokeDashoffset:0, duration:0.35, ease:"power2.out"}, 27.861);
tl.fromTo("#s6-t1", {opacity:0, y:26}, {opacity:1, y:0, duration:0.35, ease:"power3.out"}, 28.0);
tl.fromTo("#s6-c2", {strokeDashoffset:214}, {strokeDashoffset:0, duration:0.35, ease:"power2.out"}, 29.301);
tl.fromTo("#s6-t2", {opacity:0, y:26}, {opacity:1, y:0, duration:0.35, ease:"power3.out"}, 29.44);
sale("#s6-in", 31.03);
