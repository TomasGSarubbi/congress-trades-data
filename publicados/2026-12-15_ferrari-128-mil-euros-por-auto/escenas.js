// Short del 15/12/2026 · EMPRESA EN CIFRAS · Ferrari gana casi 128.000 euros por cada auto que entrega.
// Tiempos absolutos del video (tiempos.txt). Todo depende solo del tiempo de la línea de tiempo: sin azar ni reloj.
const E = q => q + 0.4 * q * (1 - q);
const miles = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const cuadros = (t0, dur, fn) => { const n = Math.round(dur * 30); for (let k = 0; k <= n; k++) fn(k / n, t0 + dur * k / n - 0.0005); };
// El carácter invisible del final obliga a GSAP a tratar la cifra como texto (si no, «3.368» podría perder el punto).
const cuenta = (sel, t0, dur, texto) => cuadros(t0, dur, (q, t) => tl.set(sel, { textContent: texto(q) + "​" }, t));
const entra = (sel, t, y = 12) => tl.fromTo(sel, {opacity:0, y:y, filter:"blur(6px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, t);
const pop = (sel, t, o = "50% 50%") => tl.fromTo(sel, {opacity:0, scale:0.6}, {opacity:1, scale:1, duration:0.35, ease:"back.out(1.7)", transformOrigin:o}, t);
const nota = (sel, t) => tl.fromTo(sel, {opacity:0, filter:"blur(4px)"}, {opacity:1, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, t);
const golpe = (sel, t, o = "50% 50%") => tl.fromTo(sel, {opacity:0, scale:1.35, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.4, ease:"expo.out", transformOrigin:o}, t);
const sale = (sel, t) => tl.fromTo(sel, {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, t);
const crece = (sel, ancho, t, dur = 0.45) => tl.fromTo(sel, {x:-ancho - 8}, {x:0, duration:dur, ease:"power3.out"}, t);

// ---------- escena 0 · gancho: el cuadro 0 ya muestra la frase completa y el auto
tl.fromTo("#s0-big", {scale:1.06, transformOrigin:"0% 60%"}, {scale:1, duration:0.6, ease:"expo.out", transformOrigin:"0% 60%"}, 0);
tl.fromTo("#s0-car", {x:-6}, {x:372, duration:1.3, ease:"expo.out"}, 0);
nota("#s0-pie", 0.5);
tl.fromTo("#s0-big", {scale:1}, {scale:1.06, duration:0.14, ease:"power3.out", transformOrigin:"0% 60%", yoyo:true, repeat:1, immediateRender:false}, 0.833 + 0.3);
pop("#s0-mon", 2.520);
tl.fromTo("#s0-car", {y:0}, {y:-9, duration:0.12, ease:"power2.out", yoyo:true, repeat:1, immediateRender:false}, 2.520 + 0.08);
tl.fromTo("#s0-car", {x:372}, {x:1010, duration:0.7, ease:"power3.in", immediateRender:false}, 3.205 + 0.25);
tl.fromTo("#s0-mon", {x:0}, {x:638, duration:0.7, ease:"power3.in"}, 3.205 + 0.25);
sale("#s0-in", 4.467 - 0.17);

// ---------- escena 1 · la cuenta: primero la fórmula (ganancia neta ÷ autos entregados), después las dos cifras y el resultado
tl.fromTo("#s1-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 4.467);
pop("#s1-m0", 4.554); pop("#s1-m1", 4.554 + 0.14); pop("#s1-m2", 4.554 + 0.28);
entra("#s1-an", 4.554 + 0.42, 0);
nota("#s1-p1", 4.554 + 0.1);
tl.fromTo("#s1-bar", {strokeDashoffset:580}, {strokeDashoffset:0, duration:0.4, ease:"power2.out"}, 4.554 + 0.1);
pop("#s1-div", 4.554 + 0.38);
entra("#s1-nl", 4.554 + 0.2, 0);
entra("#s1-dl", 4.554 + 0.3, 0);
tl.fromTo("#s1-ic", {opacity:0, x:-70}, {opacity:1, x:0, duration:0.5, ease:"expo.out"}, 5.247 + 0.05);
tl.fromTo("#s1-d", {opacity:0, y:14}, {opacity:1, y:0, duration:0.22, ease:"power3.out"}, 5.247 + 0.1);
cuenta("#s1-d", 5.247 + 0.1, 0.8, q => miles(3368 * E(q)));
tl.fromTo("#s1-d", {scale:1}, {scale:1.05, duration:0.14, ease:"power3.out", transformOrigin:"100% 80%", yoyo:true, repeat:1, immediateRender:false}, 5.247 + 0.96);
tl.fromTo("#s1-n", {opacity:0, y:-14}, {opacity:1, y:0, duration:0.22, ease:"power3.out"}, 7.859 + 0.1);
cuenta("#s1-n", 7.859 + 0.1, 0.8, q => String(Math.round(431 * E(q))));
entra("#s1-nu", 7.859 + 0.5, 0);
tl.fromTo("#s1-n", {scale:1}, {scale:1.05, duration:0.14, ease:"power3.out", transformOrigin:"100% 80%", yoyo:true, repeat:1, immediateRender:false}, 7.859 + 0.96);
tl.fromTo("#s1-div", {scale:1}, {scale:1.25, duration:0.16, ease:"power3.out", yoyo:true, repeat:1, immediateRender:false}, 10.098 - 0.3);
golpe("#s1-res", 10.098);
nota("#s1-p2", 10.098 + 0.3);
sale("#s1-in", 11.400 - 0.17);

// ---------- escena 2 · unos 37 autos por día: se encienden de a uno y la cifra los cuenta
tl.fromTo("#s2-in", {opacity:0}, {opacity:1, duration:0.14, ease:"power2.out"}, 11.400);
nota("#s2-pie", 11.498);
const T2 = 11.498 + 0.22, PASO2 = 0.025;
tl.fromTo("#s2-big", {opacity:0, y:14}, {opacity:1, y:0, duration:0.2, ease:"power3.out"}, T2);
for (let i = 0; i < 37; i++) tl.fromTo("#s2-a" + i, {opacity:0.18}, {opacity:1, duration:0.1, ease:"power2.out"}, T2 + i * PASO2);
cuenta("#s2-big", T2, 36 * PASO2, q => "≈ " + Math.min(37, Math.floor(q * 36 + 1e-6) + 1));
entra("#s2-l1", T2 + 0.1, 0);
entra("#s2-l2", T2 + 0.25, 0);
tl.fromTo("#s2-big", {scale:1}, {scale:1.06, duration:0.14, ease:"power3.out", transformOrigin:"0% 80%", yoyo:true, repeat:1, immediateRender:false}, T2 + 36 * PASO2 + 0.04);
pop("#s2-ch", 12.952 - 0.5, "0% 50%");
sale("#s2-in", 14.133 - 0.17);

// ---------- escena 3 · menos autos que un año antes, 13% más de ganancia (cada par de barras, en su propia escala)
tl.fromTo("#s3-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 14.133);
nota("#s3-pie", 14.231 + 0.3);
entra("#s3-h1", 14.231, 0);
entra("#s3-y0", 14.231 + 0.05, 0); crece("#s3-b0", 330.0, 14.231 + 0.05); entra("#s3-v0", 14.231 + 0.35, 0);
entra("#s3-y1", 14.231 + 0.4, 0); crece("#s3-b1", 326.8, 14.231 + 0.4); entra("#s3-v1", 14.231 + 0.7, 0);
pop("#s3-d1", 15.149 + 0.1, "0% 50%");
entra("#s3-h2", 16.163 - 0.15, 0);
entra("#s3-y2", 16.163 - 0.1, 0); crece("#s3-b2", 292.5, 16.163 - 0.1); entra("#s3-v2", 16.163 + 0.15, 0);
entra("#s3-y3", 16.163 + 0.2, 0); crece("#s3-b3", 330.0, 16.163 + 0.2, 0.5);
tl.fromTo("#s3-v3", {opacity:0, y:10}, {opacity:1, y:0, duration:0.2, ease:"power3.out"}, 16.163 + 0.28);
cuenta("#s3-v3", 16.163 + 0.28, 0.42, q => String(Math.round(382 + 49 * E(q))));
pop("#s3-d2", 16.163 + 0.7, "0% 50%");
golpe("#s3-fin", 16.163 + 0.8);
sale("#s3-in", 18.400 - 0.17);

// ---------- escena 4 · ¿cómo? modelos más caros y más personalización; los ingresos por auto subieron 8%
tl.fromTo("#s4-in", {opacity:0}, {opacity:1, duration:0.12, ease:"power2.out"}, 18.400);
tl.fromTo("#s4-q", {opacity:0, scale:0.5, rotation:-10}, {opacity:1, scale:1, rotation:0, duration:0.4, ease:"back.out(2)", transformOrigin:"0% 50%"}, 18.500);
tl.fromTo("#s4-t1", {opacity:0, y:26}, {opacity:1, y:0, duration:0.35, ease:"power3.out"}, 19.025);
tl.fromTo("#s4-up", {scale:0.4, opacity:0}, {scale:1, opacity:1, duration:0.4, ease:"back.out(2.4)"}, 19.025 + 0.25);
entra("#s4-kk", 18.500 + 0.3, 0);
nota("#s4-p1", 19.025 + 0.15);
tl.fromTo("#s4-t2", {opacity:0, y:26}, {opacity:1, y:0, duration:0.35, ease:"power3.out"}, 20.026);
tl.fromTo(["#s4-w0", "#s4-w1", "#s4-w2", "#s4-w3"], {opacity:0, scale:0.4}, {opacity:1, scale:1, duration:0.3, ease:"back.out(2)", stagger:0.07}, 20.026 + 0.2);
const T4 = 20.026 + 0.35;
entra("#s4-ml", T4, 0);
nota("#s4-p2", T4);
nota("#s4-p3", T4 + 0.12);
tl.fromTo("#s4-mv", {opacity:0, y:14}, {opacity:1, y:0, duration:0.22, ease:"power3.out"}, T4 + 0.05);
cuenta("#s4-mv", T4 + 0.05, 0.6, q => "≈ " + miles(1000 * Math.round((434872 + (470903 - 434872) * E(q)) / 1000)) + " €");
pop("#s4-mp", T4 + 0.68, "0% 50%");
entra("#s4-vs", T4 + 0.8, 0);
sale("#s4-in", 22.100 - 0.17);

// ---------- escena 5 · la lista de pedidos ya llega a 2028
tl.fromTo("#s5-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 22.100);
nota("#s5-p1", 22.211);
nota("#s5-p2", 22.211 + 0.1);
tl.fromTo(["#s5-y0", "#s5-y1", "#s5-y2"], {opacity:0, y:18}, {opacity:1, y:0, duration:0.3, ease:"power3.out", stagger:0.1}, 22.211);
tl.fromTo("#s5-fl", {strokeDashoffset:268}, {strokeDashoffset:0, duration:1.2, ease:"power2.inOut"}, 22.211 + 0.35);
entra("#s5-lb", 22.211 + 0.7, 0);
pop("#s5-pt", 22.211 + 1.45);
tl.fromTo("#s5-yh", {opacity:0}, {opacity:1, duration:0.3, ease:"power2.out"}, 22.211 + 1.5);
entra("#s5-t1", 23.186, 0);
entra("#s5-t2", 23.186 + 0.18, 0);
golpe("#s5-big", 23.186 + 0.7);
sale("#s5-in", 25.433 - 0.17);

// ---------- escena 6 · no gana por vender más autos: gana más con cada uno
tl.fromTo("#s6-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 25.433);
nota("#s6-p1", 25.542);
nota("#s6-p2", 27.195 - 0.6);
for (let i = 0; i < 20; i++) tl.fromTo("#s6-g" + i, {opacity:0, x:-14}, {opacity:1, x:0, duration:0.2, ease:"power2.out"}, 25.542 + i * 0.022);
entra("#s6-a", 26.077 - 0.12, 0);
tl.fromTo("#s6-x", {strokeDashoffset:516}, {strokeDashoffset:0, duration:0.3, ease:"power2.out"}, 26.077 + 0.6);
tl.fromTo("#s6-top", {opacity:1}, {opacity:0.62, duration:0.3, ease:"power2.out"}, 27.195 - 0.05);
tl.fromTo("#s6-car", {opacity:0, x:-260}, {opacity:1, x:0, duration:0.55, ease:"expo.out"}, 27.195);
entra("#s6-b1", 27.195 + 0.12, 0);
tl.fromTo("#s6-b2", {opacity:0, x:-20, filter:"blur(8px)"}, {opacity:1, x:0, filter:"blur(0px)", duration:0.32, ease:"expo.out"}, 27.195 + 0.5);
pop("#s6-pl", 27.195 + 0.45, "0% 50%");
sale("#s6-in", 29.000 - 0.17);
