// Short del 13/12/2026 · COMPARACIÓN · acciones vs. bonos del Tesoro (EE. UU., 1928–2025). Tiempos absolutos del video (tiempos.txt).
// Ayudas sin azar ni reloj: todo depende solo del tiempo de la línea de tiempo.
const entra = (sel, t, y = 12) => tl.fromTo(sel, {opacity:0, y:y, filter:"blur(6px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, t);
const pop = (sel, t, o = "50% 50%") => tl.fromTo(sel, {opacity:0, scale:0.6}, {opacity:1, scale:1, duration:0.35, ease:"back.out(1.7)", transformOrigin:o}, t);
const pulso = (sel, t, o = "50% 50%", s = 1.06) => tl.fromTo(sel, {scale:1}, {scale:s, duration:0.15, ease:"power3.out", transformOrigin:o, yoyo:true, repeat:1, immediateRender:false}, t);
const pie = (sel, t) => tl.fromTo(sel, {opacity:0, filter:"blur(4px)"}, {opacity:1, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, t);
const sale = (sel, t) => tl.fromTo(sel, {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, t);

// ---------- escena 0 · gancho: el marcador año por año, 63 a 35 (el cuadro 0 ya muestra la cifra)
tl.fromTo("#s0-sc", {scale:0.96}, {scale:1, duration:0.5, ease:"expo.out", transformOrigin:"50% 60%"}, 0);
tl.fromTo(".s0f", {opacity:0, scale:0.3}, {opacity:1, scale:1, duration:0.22, ease:"back.out(2.2)", stagger:0.0634}, 0.350);
pie("#s0-pie", 0.600);
pulso("#s0-na", 0.750, "50% 60%", 1.08);
pulso("#s0-nb", 1.650, "50% 60%", 1.08);
pulso("#s0-la", 2.274, "50% 50%", 1.10);
pulso("#s0-lb", 2.874, "50% 50%", 1.10);
pulso("#s0-pais", 3.610, "50% 50%", 1.14);
tl.fromTo("#s0-gl", {color:"#C9D2E8"}, {color:"#F5F2EA", duration:0.25, ease:"power2.out"}, 4.538);
sale("#s0-in", 7.330);

// ---------- escena 1 · los bonos rindieron más siempre que las acciones cerraron en rojo: 26 años
tl.fromTo("#s1-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 7.500);
entra("#s1-l1", 7.624, 0);
tl.fromTo(".s1a", {opacity:1}, {opacity:0.2, duration:0.4, ease:"power2.out"}, 7.704);
entra("#s1-l2", 8.829, 0);
entra("#s1-l3", 10.087, 0);
tl.fromTo(".s1r", {opacity:0, scale:0.2}, {opacity:1, scale:1, duration:0.22, ease:"back.out(2)", stagger:0.04}, 10.117);
tl.fromTo(["#s1-n", "#s1-u", "#s1-de"], {opacity:0}, {opacity:1, duration:0.15, ease:"none"}, 10.117);
tl.set("#s1-n", {textContent:"0\u200b"}, 10.097);
tl.set("#s1-n", {textContent:"1\u200b"}, 10.157);
tl.set("#s1-n", {textContent:"2\u200b"}, 10.197);
tl.set("#s1-n", {textContent:"3\u200b"}, 10.237);
tl.set("#s1-n", {textContent:"4\u200b"}, 10.277);
tl.set("#s1-n", {textContent:"5\u200b"}, 10.317);
tl.set("#s1-n", {textContent:"6\u200b"}, 10.357);
tl.set("#s1-n", {textContent:"7\u200b"}, 10.397);
tl.set("#s1-n", {textContent:"8\u200b"}, 10.437);
tl.set("#s1-n", {textContent:"9\u200b"}, 10.477);
tl.set("#s1-n", {textContent:"10\u200b"}, 10.517);
tl.set("#s1-n", {textContent:"11\u200b"}, 10.557);
tl.set("#s1-n", {textContent:"12\u200b"}, 10.597);
tl.set("#s1-n", {textContent:"13\u200b"}, 10.637);
tl.set("#s1-n", {textContent:"14\u200b"}, 10.677);
tl.set("#s1-n", {textContent:"15\u200b"}, 10.717);
tl.set("#s1-n", {textContent:"16\u200b"}, 10.757);
tl.set("#s1-n", {textContent:"17\u200b"}, 10.797);
tl.set("#s1-n", {textContent:"18\u200b"}, 10.837);
tl.set("#s1-n", {textContent:"19\u200b"}, 10.877);
tl.set("#s1-n", {textContent:"20\u200b"}, 10.917);
tl.set("#s1-n", {textContent:"21\u200b"}, 10.957);
tl.set("#s1-n", {textContent:"22\u200b"}, 10.997);
tl.set("#s1-n", {textContent:"23\u200b"}, 11.037);
tl.set("#s1-n", {textContent:"24\u200b"}, 11.077);
tl.set("#s1-n", {textContent:"25\u200b"}, 11.117);
tl.set("#s1-n", {textContent:"26\u200b"}, 11.157);
tl.fromTo("#s1-pie", {opacity:0}, {opacity:1, duration:0.15, ease:"none"}, 10.117);
pulso("#s1-n", 11.322, "50% 60%", 1.10);
sale("#s1-in", 12.597);
sale("#s1-g", 12.597);

// ---------- escena 2 · el marcador según el plazo: 1 año 63 a 35, 10 años 76 a 13, 20 años 78 a 1
tl.fromTo("#s2-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 12.767);
entra("#s2-tit", 12.817, 0);
pie("#s2-pie", 13.367);
tl.fromTo(["#s2-r1", "#s2-r2", "#s2-r3"], {opacity:0, y:14}, {opacity:1, y:0, duration:0.3, ease:"power3.out", stagger:0.09}, 12.807);
tl.fromTo("#s2-b1a", {scaleX:0}, {scaleX:1, duration:0.6, ease:"power3.out", transformOrigin:"0% 50%"}, 13.125);
tl.fromTo("#s2-b1b", {scaleX:0}, {scaleX:1, duration:0.4, ease:"power3.out", transformOrigin:"100% 50%"}, 13.425);
pop("#s2-m1", 13.475, "100% 50%");
tl.fromTo("#s2-b2a", {scaleX:0}, {scaleX:1, duration:0.7, ease:"power3.out", transformOrigin:"0% 50%"}, 14.036);
tl.fromTo("#s2-b2b", {scaleX:0}, {scaleX:1, duration:0.4, ease:"power3.out", transformOrigin:"100% 50%"}, 14.436);
pop("#s2-m2", 14.486, "100% 50%");
tl.fromTo("#s2-l3a", {color:"#9AA6C2"}, {color:"#C9D2E8", duration:0.25, ease:"power2.out"}, 15.268);
tl.fromTo("#s2-l3b", {color:"#9AA6C2"}, {color:"#F5F2EA", duration:0.25, ease:"power2.out"}, 15.698);
pulso("#s2-l3b", 15.698, "0% 60%", 1.07);
tl.fromTo("#s2-b3a", {scaleX:0}, {scaleX:1, duration:1.365, ease:"power2.inOut", transformOrigin:"0% 50%"}, 15.348);
tl.fromTo("#s2-b3b", {scaleX:0}, {scaleX:1, duration:0.25, ease:"power3.out", transformOrigin:"100% 50%"}, 16.763);
tl.fromTo("#s2-big", {opacity:0, scale:1.25, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.4, ease:"expo.out", transformOrigin:"100% 60%"}, 16.833);
sale("#s2-in", 18.397);

// ---------- escena 3 · la excepción: los 20 años que empiezan en 1929 (acciones +60%, bonos +88%)
tl.fromTo("#s3-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 18.567);
pie("#s3-pie", 19.167);
pop("#s3-ex", 18.696, "0% 50%");
entra("#s3-cien", 19.512, 0);
tl.fromTo("#s3-lb", {strokeDashoffset:502.9}, {strokeDashoffset:0, duration:2.000, ease:"power1.inOut"}, 19.642);
tl.fromTo("#s3-la", {strokeDashoffset:755.3}, {strokeDashoffset:0, duration:2.000, ease:"power1.inOut"}, 19.642);
pop("#s3-pb", 21.542);
pop("#s3-pa", 21.542);
pop("#s3-eb", 21.622, "0% 50%");
pop("#s3-ea", 21.762, "0% 50%");
pop("#s3-crac", 22.076, "0% 50%");
sale("#s3-in", 23.197);

// ---------- escena 4 · el peor año: acciones −43,8% (1931), bonos −17,8% (2022). Cada cifra aparece cuando su columna termina de caer.
tl.fromTo("#s4-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 23.367);
entra("#s4-tit", 23.480, 0);
pie("#s4-pie", 23.967);
tl.fromTo("#s4-cero", {scaleX:0}, {scaleX:1, duration:0.45, ease:"power3.out", transformOrigin:"0% 50%"}, 23.760);
pop("#s4-ha", 24.310);
pop("#s4-hb", 24.560);
tl.fromTo("#s4-ca", {scaleY:0}, {scaleY:1, duration:1.409, ease:"power2.in", transformOrigin:"50% 0%"}, 25.191);
tl.fromTo("#s4-na", {opacity:0, scale:1.35}, {opacity:1, scale:1, duration:0.3, ease:"expo.out", transformOrigin:"50% 60%"}, 26.600);
tl.fromTo("#s4-cb", {scaleY:0}, {scaleY:1, duration:0.750, ease:"power2.in", transformOrigin:"50% 0%"}, 28.320);
tl.fromTo("#s4-nb", {opacity:0, scale:1.35}, {opacity:1, scale:1, duration:0.3, ease:"expo.out", transformOrigin:"50% 60%"}, 29.070);
sale("#s4-in", 30.363);

// ---------- escena 5 · conclusión: 10,0% contra 4,5% por año; peor año −43,8% contra −17,8%
tl.fromTo("#s5-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 30.533);
tl.fromTo("#s5-pie", {opacity:0}, {opacity:1, duration:0.12, ease:"none"}, 30.533);
tl.fromTo("#s5-a-n", {opacity:0, scale:0.7}, {opacity:1, scale:1, duration:0.35, ease:"back.out(1.7)", transformOrigin:"50% 60%"}, 30.645);
tl.fromTo("#s5-b-n", {opacity:0, scale:0.7}, {opacity:1, scale:1, duration:0.35, ease:"back.out(1.7)", transformOrigin:"50% 60%"}, 30.825);
tl.fromTo("#s5-a-g", {opacity:0, y:16}, {opacity:1, y:0, duration:0.3, ease:"power3.out"}, 31.466);
tl.fromTo("#s5-b-g", {opacity:0, y:16}, {opacity:1, y:0, duration:0.3, ease:"power3.out"}, 31.626);
sale("#s5-in", 34.330);
