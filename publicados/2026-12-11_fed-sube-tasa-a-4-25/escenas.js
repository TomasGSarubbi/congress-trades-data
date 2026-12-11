// Short del 11/12/2026 · MACRO · la Fed sube su tasa a 4%–4,25%. Tiempos absolutos del video (tiempos.txt).
// Ayudas sin azar ni reloj: todo depende solo del tiempo de la línea de tiempo.
const E = q => q + 0.4 * q * (1 - q);
const dec1 = v => v.toFixed(1).replace(".", ",");
const cuadros = (t0, dur, fn) => { const n = Math.round(dur * 30); for (let k = 0; k <= n; k++) fn(k / n, t0 + dur * k / n - 0.0005); };
// El carácter invisible del final obliga a GSAP a tratar la cifra como texto (si no, «3,7%» podría perder la coma).
const cuenta = (sel, t0, dur, texto) => cuadros(t0, dur, (q, t) => tl.set(sel, { textContent: texto(q) + "\u200B" }, t));
const entra = (sel, t, y = 12) => tl.fromTo(sel, {opacity:0, y:y, filter:"blur(6px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, t);
const pop = (sel, t, o = "50% 50%") => tl.fromTo(sel, {opacity:0, scale:0.6}, {opacity:1, scale:1, duration:0.35, ease:"back.out(1.7)", transformOrigin:o}, t);

// ---------- escena 0 · gancho: 4,25% (el cuadro 0 ya muestra la cifra)
tl.fromTo("#s0-big", {scale:1.05}, {scale:1, duration:0.6, ease:"expo.out", transformOrigin:"50% 55%"}, 0);
entra("#s0-sub", 1.179);
pop("#s0-chip", 2.104);
tl.fromTo("#s0-fl", {y:10}, {y:0, duration:0.4, ease:"back.out(2.2)"}, 2.224);
tl.fromTo("#s0-big", {scale:1}, {scale:1.06, duration:0.16, ease:"power3.out", transformOrigin:"50% 55%", yoyo:true, repeat:1, immediateRender:false}, 3.062);
entra("#s0-lab", 3.112);
tl.fromTo("#s0-pie", {opacity:0, filter:"blur(4px)"}, {opacity:1, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 2.504);
tl.fromTo("#s0-in", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, 5.297);

// ---------- escena 1 · seis recortes (2024–2025) y dos aumentos (2026)
tl.fromTo("#s1-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 5.467);
tl.fromTo("#s1-pie", {opacity:0, filter:"blur(4px)"}, {opacity:1, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 5.817);
tl.fromTo("#s1-la", {strokeDashoffset:719.9}, {strokeDashoffset:0, duration:1.5, ease:"power1.inOut"}, 5.551);
entra("#s1-h1", 6.093, 0);
entra("#s1-min", 6.994, -10);
tl.fromTo("#s1-lb", {opacity:0}, {opacity:1, duration:0.05, ease:"none"}, 7.296);
tl.fromTo("#s1-lb", {strokeDashoffset:101.2}, {strokeDashoffset:0, duration:0.95, ease:"none"}, 7.296);
entra("#s1-h2", 7.376, 0);
pop("#s1-p1", 7.584, "100% 50%");
pop("#s1-p2", 8.246, "0% 50%");
pop("#s1-de", 8.226);
tl.fromTo("#s1-fin", {opacity:0, scale:1.2, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.4, ease:"expo.out", transformOrigin:"100% 100%"}, 8.296);
tl.fromTo("#s1-in", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, 9.463);

// ---------- escena 2 · el motivo: inflación de 3,7% frente a la meta de 2%
tl.fromTo("#s2-in", {opacity:0}, {opacity:1, duration:0.12, ease:"power2.out"}, 9.633);
tl.fromTo("#s2-q", {opacity:0, scale:1.3, x:96.8, y:171}, {opacity:1, scale:1, x:96.8, y:171, duration:0.3, ease:"back.out(1.6)", transformOrigin:"50% 50%"}, 9.686);
tl.fromTo("#s2-q", {scale:1, x:96.8, y:171}, {scale:0.4, x:-139.9, y:-35, duration:0.45, ease:"power3.inOut", transformOrigin:"50% 50%", immediateRender:false}, 10.393);
entra("#s2-tit", 10.733, 0);
entra("#s2-la", 10.813);
tl.fromTo("#s2-ta", {opacity:0}, {opacity:1, duration:0.25, ease:"power2.out"}, 10.813);
entra("#s2-lb", 10.933);
tl.fromTo("#s2-tb", {opacity:0}, {opacity:1, duration:0.25, ease:"power2.out"}, 10.933);
tl.fromTo("#s2-pie", {opacity:0, filter:"blur(4px)"}, {opacity:1, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 9.733);
tl.fromTo("#s2-va", {opacity:0, y:14}, {opacity:1, y:0, duration:0.22, ease:"power3.out"}, 11.424);
cuenta("#s2-va", 11.424, 1.0, q => dec1(3.7 * E(q)) + "%");
tl.fromTo("#s2-fa", {x:-616.5}, {x:0, duration:1.0, ease:E}, 11.424);
entra("#s2-tag", 11.974, 0);
tl.fromTo("#s2-va", {scale:1}, {scale:1.07, duration:0.14, ease:"power3.out", transformOrigin:"0% 80%", yoyo:true, repeat:1, immediateRender:false}, 12.444);
tl.fromTo("#s2-vb", {opacity:0, scale:1.3, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.4, ease:"expo.out", transformOrigin:"0% 70%"}, 13.498);
tl.fromTo("#s2-fb", {x:-336.0}, {x:0, duration:0.6, ease:"expo.out"}, 13.498);
tl.fromTo("#s2-ml", {scaleY:0}, {scaleY:1, duration:0.35, ease:"power3.out", transformOrigin:"50% 100%"}, 13.798);
tl.fromTo("#s2-ex", {opacity:0}, {opacity:1, duration:0.3, ease:"power2.out"}, 13.998);
tl.fromTo("#s2-in", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, 14.497);

// ---------- escena 3 · qué tasa es: un banco le presta a otro por un día; influye en otros créditos
tl.fromTo("#s3-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 14.667);
tl.fromTo("#s3-b1", {opacity:0, y:24}, {opacity:1, y:0, duration:0.35, ease:"back.out(1.5)"}, 14.701);
tl.fromTo("#s3-b2", {opacity:0, y:24}, {opacity:1, y:0, duration:0.35, ease:"back.out(1.5)"}, 14.851);
tl.fromTo("#s3-ar", {strokeDashoffset:278}, {strokeDashoffset:0, duration:0.5, ease:"power2.out"}, 15.201);
tl.fromTo("#s3-ah", {opacity:0}, {opacity:1, duration:0.12, ease:"none"}, 15.601);
entra("#s3-t1", 15.251, 0);
tl.fromTo("#s3-coin", {opacity:0, x:0}, {opacity:1, x:0, duration:0.15, ease:"none"}, 15.351);
tl.fromTo("#s3-coin", {x:0}, {x:250, duration:1.0, ease:"power2.inOut", immediateRender:false}, 15.501);
tl.fromTo("#s3-coin", {opacity:1}, {opacity:0, duration:0.15, ease:"none", immediateRender:false}, 16.451);
entra("#s3-t2", 15.747, 0);
pop("#s3-rate", 16.197);
entra("#s3-inf", 17.064, -10);
tl.fromTo("#s3-con", {opacity:0}, {opacity:1, duration:0.25, ease:"power2.out"}, 17.264);
tl.fromTo("#s3-c1", {opacity:0, y:22}, {opacity:1, y:0, duration:0.32, ease:"power3.out"}, 17.344);
tl.fromTo("#s3-c2", {opacity:0, y:22}, {opacity:1, y:0, duration:0.32, ease:"power3.out"}, 17.484);
tl.fromTo("#s3-in", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, 19.130);

// ---------- escena 4 · lo que se busca: crédito más caro, menos gasto, precios que suben más despacio
tl.fromTo("#s4-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 19.300);
tl.fromTo("#s4-pie", {opacity:0, filter:"blur(4px)"}, {opacity:1, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 19.800);
tl.fromTo("#s4-c1", {opacity:0, x:-40}, {opacity:1, x:0, duration:0.35, ease:"expo.out"}, 19.388);
tl.fromTo("#s4-c1", {scale:1}, {scale:1.04, duration:0.14, ease:"power3.out", yoyo:true, repeat:1, immediateRender:false}, 20.346);
tl.fromTo("#s4-f1", {opacity:0, y:-12}, {opacity:1, y:0, duration:0.25, ease:"power3.out"}, 20.977);
tl.fromTo("#s4-c2", {opacity:0, x:-40}, {opacity:1, x:0, duration:0.35, ease:"expo.out"}, 21.097);
tl.fromTo("#s4-f2", {opacity:0, y:-12}, {opacity:1, y:0, duration:0.25, ease:"power3.out"}, 22.098);
tl.fromTo("#s4-c3", {opacity:0, x:-40}, {opacity:1, x:0, duration:0.35, ease:"expo.out"}, 22.218);
tl.fromTo("#s4-cv", {opacity:0, x:-16}, {opacity:1, x:0, duration:0.45, ease:"power2.out"}, 22.859);
tl.fromTo("#s4-c3", {scale:1}, {scale:1.04, duration:0.14, ease:"power3.out", yoyo:true, repeat:1, immediateRender:false}, 22.959);
tl.fromTo("#s4-in", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, 24.330);

// ---------- escena 5 · el dólar frente a otras monedas (la balanza se mueve para los dos lados)
tl.fromTo("#s5-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 24.500);
tl.fromTo("#s5-pie", {opacity:0, filter:"blur(4px)"}, {opacity:1, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 25.000);
tl.fromTo("#s5-usd", {opacity:0, y:-60}, {opacity:1, y:0, duration:0.4, ease:"back.out(1.4)"}, 24.544);
tl.fromTo(["#s5-m1", "#s5-m2", "#s5-m3"], {opacity:0, y:-50}, {opacity:1, y:0, duration:0.35, ease:"back.out(1.4)", stagger:0.07}, 24.714);
tl.fromTo("#s5-bal", {rotation:0}, {rotation:-6, duration:0.7, ease:"sine.inOut", transformOrigin:"50% 50%"}, 25.517);
tl.fromTo("#s5-bal", {rotation:-6}, {rotation:6, duration:0.9, ease:"sine.inOut", transformOrigin:"50% 50%", immediateRender:false}, 26.392);
tl.fromTo("#s5-bal", {rotation:6}, {rotation:0, duration:0.6, ease:"sine.inOut", transformOrigin:"50% 50%", immediateRender:false}, 27.342);
tl.fromTo("#s5-in", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, 28.030);
