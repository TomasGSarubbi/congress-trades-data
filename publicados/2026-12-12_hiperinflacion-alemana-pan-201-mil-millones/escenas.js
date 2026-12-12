// Short del 12/12/2026 · HISTORIA · hiperinflación alemana de 1923. Tiempos absolutos del video (tiempos.txt).
// Ayudas sin azar ni reloj: todo depende solo del tiempo de la línea de tiempo.
const E = q => q + 0.4 * q * (1 - q);                                   // avance: arranca algo más rápido y llega suave
const mil = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const cuadros = (t0, dur, fn) => { const n = Math.round(dur * 30); for (let k = 0; k <= n; k++) fn(k / n, t0 + dur * k / n - 0.0005); };
// El carácter invisible del final obliga a GSAP a tratar la cifra como texto (si no, «1.500» pasaría a «1.5»).
const cuenta = (sel, t0, dur, texto) => cuadros(t0, dur, (q, t) => tl.set(sel, { textContent: texto(q) + "​" }, t));
const entra = (sel, t, y = 12) => tl.fromTo(sel, {opacity:0, y:y, filter:"blur(6px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, t);
const pop = (sel, t, o = "50% 50%") => tl.fromTo(sel, {opacity:0, scale:0.6}, {opacity:1, scale:1, duration:0.35, ease:"back.out(1.7)", transformOrigin:o}, t);
const pulso = (sel, t, o = "50% 50%", s = 1.06) => tl.fromTo(sel, {scale:1}, {scale:s, duration:0.15, ease:"power3.out", transformOrigin:o, yoyo:true, repeat:1, immediateRender:false}, t);
const pie = (sel, t) => tl.fromTo(sel, {opacity:0, filter:"blur(4px)"}, {opacity:1, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, t);
const sale = (sel, t) => tl.fromTo(sel, {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, t);

// ---------- escena 0 · gancho: un pan, 201.000 millones de marcos (el cuadro 0 ya muestra la cifra)
tl.fromTo("#s0-big", {scale:1.04}, {scale:1, duration:0.6, ease:"expo.out", transformOrigin:"50% 55%"}, 0);
pulso("#s0-big", 0.950, "50% 55%", 1.05);
pie("#s0-pie", 0.600);
pulso("#s0-u1", 1.820);
tl.fromTo("#s0-tag", {rotation:0}, {rotation:7, duration:0.14, ease:"power2.out", transformOrigin:"8% 50%", yoyo:true, repeat:3}, 2.480);
tl.fromTo("#s0-pan", {scaleX:1, scaleY:1}, {scaleX:1.06, scaleY:0.9, duration:0.14, ease:"power2.out", transformOrigin:"50% 100%", yoyo:true, repeat:1}, 2.480);
tl.fromTo("#s0-kick", {color:"#C9D2E8"}, {color:"#FFC83D", duration:0.25, ease:"power2.out"}, 3.279);
pulso("#s0-kick", 3.279, "50% 50%", 1.07);
// la misma cifra con todos sus ceros: 201.000 millones = 201.000.000.000
tl.fromTo("#s0-bigw", {x:0, y:0, scale:1}, {x:8, y:57, scale:0.4571, duration:0.45, ease:"power3.inOut", transformOrigin:"0% 0%"}, 4.481);
tl.fromTo("#s0-u1", {opacity:1}, {opacity:0, duration:0.16, ease:"power2.in", immediateRender:false}, 4.531);
tl.fromTo("#s0-z span", {opacity:0, y:14}, {opacity:1, y:0, duration:0.14, ease:"power3.out", stagger:0.075}, 4.881);
entra("#s0-u2", 4.981, 10);
sale("#s0-in", 6.597);

// ---------- escena 1 · el precio del pan en 1923: enero 250, septiembre 1.500.000, noviembre 201.000.000.000
tl.fromTo("#s1-pan", {x:-490, y:24, scale:1.2632}, {x:0, y:0, scale:1, duration:0.5, ease:"power3.inOut", transformOrigin:"0% 0%"}, 6.767);
tl.fromTo("#s1-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 6.767);
entra("#s1-tit", 7.167, 0);
pie("#s1-pie", 7.267);
pop("#s1-m1", 6.865);
entra("#s1-n1", 7.294, 0);
cuenta("#s1-n1", 7.294, 0.45, q => mil(250 * E(q)));
tl.fromTo("#s1-a1", {opacity:0, y:-12}, {opacity:1, y:0, duration:0.25, ease:"power3.out"}, 8.796);
entra("#s1-d1", 8.846, 0);
pop("#s1-m2", 8.966);
entra("#s1-n2", 9.810, 0);
cuenta("#s1-n2", 9.810, 0.55, q => mil(250 * Math.pow(6000, E(q))));
pop("#s1-x1", 10.410, "0% 50%");
tl.fromTo("#s1-a2", {opacity:0, y:-12}, {opacity:1, y:0, duration:0.25, ease:"power3.out"}, 10.724);
entra("#s1-d2", 10.774, 0);
pop("#s1-m3", 10.894);
entra("#s1-n3", 11.952, 0);
cuenta("#s1-n3", 11.952, 0.50, q => mil(1500000 * Math.pow(134000, E(q))));
pulso("#s1-n3", 12.472, "0% 60%", 1.05);
pop("#s1-x2", 12.512, "0% 50%");
sale("#s1-in", 13.997);
sale("#s1-pan", 13.997);

// ---------- escena 2 · por qué: el Estado, endeudado por la guerra, cubría sus gastos imprimiendo billetes
tl.fromTo("#s2-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 14.167);
pie("#s2-pie", 16.583);
pop("#s2-q", 14.268, "0% 50%");
tl.fromTo("#s2-est", {opacity:0, y:24}, {opacity:1, y:0, duration:0.35, ease:"back.out(1.5)"}, 14.959);
entra("#s2-le", 15.109, 0);
pop("#s2-deu", 15.945, "0% 50%");
tl.fromTo("#s2-fl", {strokeDashoffset:80}, {strokeDashoffset:0, duration:0.35, ease:"power2.out"}, 16.733);
tl.fromTo("#s2-fh", {opacity:0}, {opacity:1, duration:0.12, ease:"none"}, 16.983);
tl.fromTo("#s2-imp", {opacity:0, y:24}, {opacity:1, y:0, duration:0.35, ease:"back.out(1.5)"}, 16.833);
tl.fromTo("#s2-hoja", {y:-6}, {y:40, duration:0.42, ease:"none", repeat:3}, 17.253);
tl.fromTo("#s2-b0", {opacity:0, x:-78, y:-4, rotation:-16}, {opacity:1, x:0, y:0, rotation:-3, duration:0.42, ease:"power2.out"}, 17.253);
tl.fromTo("#s2-b1", {opacity:0, x:-78, y:4, rotation:-16}, {opacity:1, x:0, y:0, rotation:3, duration:0.42, ease:"power2.out"}, 17.463);
tl.fromTo("#s2-b2", {opacity:0, x:-78, y:12, rotation:-16}, {opacity:1, x:0, y:0, rotation:-3, duration:0.42, ease:"power2.out"}, 17.673);
tl.fromTo("#s2-b3", {opacity:0, x:-78, y:20, rotation:-16}, {opacity:1, x:0, y:0, rotation:3, duration:0.42, ease:"power2.out"}, 17.883);
tl.fromTo("#s2-b4", {opacity:0, x:-78, y:28, rotation:-16}, {opacity:1, x:0, y:0, rotation:-3, duration:0.42, ease:"power2.out"}, 18.093);
tl.fromTo("#s2-b5", {opacity:0, x:-78, y:36, rotation:-16}, {opacity:1, x:0, y:0, rotation:3, duration:0.42, ease:"power2.out"}, 18.303);
tl.fromTo("#s2-b6", {opacity:0, x:-78, y:44, rotation:-16}, {opacity:1, x:0, y:0, rotation:-3, duration:0.42, ease:"power2.out"}, 18.513);
pop("#s2-c1", 17.572);
tl.fromTo("#s2-cp", {opacity:0}, {opacity:1, duration:0.15, ease:"none"}, 17.792);
pop("#s2-c2", 17.812);
sale("#s2-in", 19.330);

// ---------- escena 3 · los sueldos: de un pago por semana a un pago cada día; en horas el dinero perdía valor
tl.fromTo("#s3-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 19.500);
pie("#s3-pie", 20.000);
pop("#s3-b5", 19.654);
tl.fromTo("#s3-t1", {opacity:1}, {opacity:0, duration:0.15, ease:"power2.in", immediateRender:false}, 20.651);
tl.fromTo(["#s3-b0", "#s3-b1", "#s3-b2", "#s3-b3", "#s3-b4"], {opacity:0, scale:0.5, y:-20}, {opacity:1, scale:1, y:0, duration:0.3, ease:"back.out(1.8)", stagger:0.09}, 20.511);
pop("#s3-t2", 20.811);
pop("#s3-rel", 21.419);
pop("#s3-bn", 21.549);
entra("#s3-m1", 21.569, 0);
tl.fromTo("#s3-hh", {rotation:240, svgOrigin:"75 75"}, {rotation:420, svgOrigin:"75 75", duration:1.40, ease:"power1.inOut"}, 21.819);
tl.fromTo("#s3-mh", {rotation:0, svgOrigin:"75 75"}, {rotation:2160, svgOrigin:"75 75", duration:1.40, ease:"power1.inOut"}, 21.819);
tl.fromTo("#s3-bn", {scale:1}, {scale:0.5, duration:1.15, ease:"power1.inOut", transformOrigin:"50% 50%", immediateRender:false}, 22.069);
entra("#s3-tx", 22.005, 0);
tl.fromTo("#s3-m1", {opacity:1}, {opacity:0, duration:0.10, ease:"none", immediateRender:false}, 22.489);
tl.fromTo("#s3-m2", {opacity:0}, {opacity:1, duration:0.14, ease:"none"}, 22.609);
sale("#s3-in", 23.330);

// ---------- escena 4 · el dólar en marcos durante 1923 (escala logarítmica): de 7.525 a 4.200.000.000.000
tl.fromTo("#s4-in", {opacity:0}, {opacity:1, duration:0.14, ease:"power2.out"}, 23.500);
entra("#s4-ini", 23.567, 0);
tl.fromTo("#s4-l", {strokeDashoffset:623.6}, {strokeDashoffset:0, duration:1.15, ease:"power1.inOut"}, 23.637);
tl.fromTo("#s4-he", {opacity:0, scale:1.2, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.4, ease:"expo.out", transformOrigin:"100% 100%"}, 24.575);
pop("#s4-fin", 24.707);
entra("#s4-fe", 24.837, 0);
sale("#s4-in", 26.763);

// ---------- escena 5 · noviembre de 1923: moneda nueva; 1 billón de marcos viejos = 1 Rentenmark (12 ceros menos)
tl.fromTo("#s5-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 26.933);
pie("#s5-pie", 27.533);
pop("#s5-fe", 27.044);
tl.fromTo("#s5-few", {x:84, y:190, scale:1.25}, {x:0, y:0, scale:1, duration:0.45, ease:"power3.inOut", transformOrigin:"50% 50%"}, 27.793);
tl.fromTo("#s5-bn", {opacity:0, y:40, scale:0.8}, {opacity:1, y:0, scale:1, duration:0.4, ease:"back.out(1.6)"}, 28.013);
tl.fromTo(["#s5-u", "#s5-z1", "#s5-z2", "#s5-z3", "#s5-z4"], {opacity:0, y:16}, {opacity:1, y:0, duration:0.2, ease:"power3.out", stagger:0.09}, 29.185);
entra("#s5-lv", 29.685, 0);
pop("#s5-eq", 30.511);
pulso("#s5-bn", 30.761, "50% 50%", 1.07);
tl.fromTo("#s5-tach", {scaleX:0}, {scaleX:1, duration:0.45, ease:"power2.inOut", transformOrigin:"0% 50%"}, 31.684);
tl.fromTo(["#s5-z1", "#s5-z2", "#s5-z3", "#s5-z4"], {opacity:1}, {opacity:0.35, duration:0.2, ease:"none", stagger:0.09, immediateRender:false}, 31.734);
tl.fromTo("#s5-u", {color:"#F5F2EA"}, {color:"#35E0A1", duration:0.25, ease:"power2.out"}, 32.134);
pop("#s5-ch", 32.084);
sale("#s5-in", 33.097);
