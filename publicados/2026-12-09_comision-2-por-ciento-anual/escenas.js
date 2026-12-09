// Short del 9/12/2026 · CONCEPTO · comisión del 2% anual. Tiempos absolutos del video (tiempos.txt).
// Ayudas sin azar ni reloj: todo depende solo del tiempo de la línea de tiempo.
const E = q => q + 0.4 * q * (1 - q);                                   // avance: arranca algo más rápido y llega suave
const lut = T => u => { const x = u * (T.length - 1), i = Math.min(T.length - 2, Math.floor(x)); return T[i] + (T[i + 1] - T[i]) * (x - i); };
const crece = (g, n) => u => (Math.pow(g, n * u) - 1) / (Math.pow(g, n) - 1);  // altura de una curva de interés compuesto
const mil = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const dec1 = v => v.toFixed(1).replace(".", ",");
const cuadros = (t0, dur, fn) => { const n = Math.round(dur * 30); for (let k = 0; k <= n; k++) fn(k / n, t0 + dur * k / n - 0.0005); };
// GSAP convierte en número un texto como «14.100» (y mostraría «14.1»): el carácter invisible del final lo obliga a tratarlo como texto.
const cuenta = (sel, t0, dur, texto) => cuadros(t0, dur, (q, t) => tl.set(sel, { textContent: texto(q) + "\u200B" }, t));

// ---------- escena 0 · gancho
tl.fromTo("#s0-big-in", {scale:1.07}, {scale:1, duration:0.6, ease:"expo.out", transformOrigin:"50% 12%"}, 0);
tl.fromTo("#s0-sub", {opacity:0, y:14, filter:"blur(6px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 0.764);
tl.fromTo("#s0-chip", {opacity:0, scale:0.6}, {opacity:1, scale:1, duration:0.35, ease:"back.out(1.7)"}, 1.891);
tl.fromTo("#s0-a", {opacity:1}, {opacity:0, duration:0.16, ease:"power2.in"}, 2.800);
tl.fromTo("#s0-big", {x:0, y:0, scale:1}, {x:-41.1, y:-46, scale:0.2054, duration:0.5, ease:"power3.inOut", transformOrigin:"0% 0%"}, 2.900);
tl.fromTo("#s0-hdr", {opacity:0, y:0, filter:"blur(6px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.22, ease:"power3.out"}, 3.240);
tl.fromTo("#s0-bar", {opacity:0, y:24}, {opacity:1, y:0, duration:0.3, ease:"power3.out"}, 3.260);
cuadros(3.4, 1.2, (q, t) => { const n = Math.round(30 * q), queda = Math.pow(0.98, n);
  tl.set("#s0-yr", { textContent: String(Math.max(1, n)) }, t);
  tl.set("#s0-pct", { textContent: "QUEDA " + (n ? dec1(100 * queda) : "100") + "%" }, t);
  tl.set("#s0-fill", { x: -660 * (1 - queda) }, t); });
tl.fromTo("#s0-menos", {opacity:0, scale:1.22, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.4, ease:"expo.out", transformOrigin:"0% 60%"}, 4.620);
tl.fromTo("#s0-lab", {opacity:0, y:14, filter:"blur(6px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 4.980);
tl.fromTo("#s0-pie", {opacity:0, y:0, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 3.500);
tl.fromTo("#s0-out", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, 6.363);

// ---------- escena 1 · USD 10.000 al 7% anual, sin comisión
const arcoA = lut([0.0000,0.0139,0.0277,0.0416,0.0555,0.0695,0.0834,0.0974,0.1114,0.1255,0.1396,0.1537,0.1678,0.1820,0.1962,0.2105,0.2248,0.2392,0.2536,0.2681,0.2827,0.2973,0.3119,0.3267,0.3415,0.3565,0.3715,0.3866,0.4018,0.4171,0.4325,0.4480,0.4637,0.4795,0.4955,0.5116,0.5278,0.5443,0.5609,0.5777,0.5947,0.6120,0.6294,0.6471,0.6651,0.6833,0.7018,0.7206,0.7397,0.7592,0.7789,0.7991,0.8196,0.8405,0.8619,0.8837,0.9059,0.9287,0.9519,0.9757,1.0000]);
tl.fromTo("#s1-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 6.533);
tl.fromTo("#s1-pie", {opacity:0, y:0, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 7.033);
tl.fromTo("#s1-la", {strokeDashoffset:576.9}, {strokeDashoffset:0, duration:2.4666, ease:q => arcoA(E(q))}, 7.5667);
tl.fromTo("#s1-da", {x:0}, {x:470, duration:2.4666, ease:E}, 7.5667);
tl.fromTo("#s1-da", {y:0}, {y:-304.0, duration:2.4666, ease:q => crece(1.07, 30)(E(q))}, 7.5667);
cuenta("#s1-val", 7.5667, 2.4666, q => mil(10000 * Math.pow(1.07, 30 * E(q))));
tl.fromTo("#s1-x10", {opacity:0, y:8, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.25, ease:"power3.out"}, 8.101);
tl.fromTo("#s1-x20", {opacity:0, y:8, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.25, ease:"power3.out"}, 8.869);
tl.fromTo("#s1-x30", {opacity:0, y:8, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.25, ease:"power3.out"}, 9.933);
tl.fromTo("#s1-hero", {scale:1}, {scale:1.06, duration:0.14, ease:"power3.out", transformOrigin:"0% 80%", yoyo:true, repeat:1}, 10.033);

// ---------- escena 2 · la misma inversión con 2% anual de comisión (sigue el mismo gráfico)
const arcoC = lut([0.0000,0.0160,0.0320,0.0480,0.0640,0.0800,0.0960,0.1120,0.1281,0.1441,0.1602,0.1763,0.1924,0.2085,0.2246,0.2407,0.2569,0.2730,0.2892,0.3054,0.3216,0.3378,0.3541,0.3703,0.3866,0.4029,0.4193,0.4356,0.4520,0.4684,0.4849,0.5013,0.5178,0.5343,0.5509,0.5675,0.5841,0.6008,0.6175,0.6343,0.6511,0.6679,0.6848,0.7017,0.7187,0.7358,0.7529,0.7701,0.7873,0.8046,0.8219,0.8394,0.8569,0.8744,0.8921,0.9099,0.9277,0.9456,0.9636,0.9818,1.0000]);
tl.fromTo("#s2-hsub", {opacity:1}, {opacity:0, duration:0.15, ease:"power2.in"}, 11.780);
tl.fromTo("#s2-pie1", {opacity:1}, {opacity:0, duration:0.15, ease:"power2.in"}, 11.780);
tl.fromTo("#s2-pie", {opacity:0, y:0, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.25, ease:"power3.out"}, 12.020);
tl.fromTo("#s2-hero", {x:0, y:0, scale:1}, {x:521.5, y:-12.0, scale:0.5, duration:0.45, ease:"power3.inOut", transformOrigin:"0% 0%"}, 11.800);
tl.fromTo("#s2-husd", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in"}, 11.800);
tl.fromTo("#s2-hero", {opacity:1}, {opacity:0, duration:0.12, ease:"none"}, 12.160);
tl.fromTo("#s2-ea", {opacity:0}, {opacity:1, duration:0.12, ease:"none"}, 12.160);
tl.fromTo("#s2-lc", {strokeDashoffset:495.0}, {strokeDashoffset:0, duration:1.1, ease:q => arcoC(E(q))}, 12.0);
tl.fromTo("#s2-dc", {opacity:0}, {opacity:1, duration:0.1, ease:"none"}, 12.0);
tl.fromTo("#s2-dc", {x:0}, {x:470, duration:1.1, ease:E}, 12.0);
tl.fromTo("#s2-dc", {y:0}, {y:-144.9, duration:1.1, ease:q => crece(1.0486, 30)(E(q))}, 12.0);
tl.fromTo("#s2-ec", {opacity:0, y:10, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.25, ease:"power3.out"}, 12.000);
cuenta("#s2-cval", 12.0, 1.1, q => mil(10000 * Math.pow(1.0486, 30 * E(q))));
tl.fromTo("#s2-cu", {opacity:0}, {opacity:1, duration:0.35, ease:"power2.out"}, 13.333);
tl.fromTo("#s2-br", {scaleY:0}, {scaleY:1, duration:0.3, ease:"power3.out", transformOrigin:"50% 0%"}, 13.333);
tl.fromTo("#s2-gap", {opacity:0, scale:1.2, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.4, ease:"expo.out", transformOrigin:"0% 70%"}, 13.483);
tl.fromTo("#s2-gsub", {opacity:0, y:10, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.28, ease:"power3.out"}, 13.783);
tl.fromTo("#s2-in", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, 15.330);

// ---------- escena 3 · la diferencia: comisiones pagadas + lo que esas comisiones habrían rendido
tl.fromTo("#s3-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 15.500);
tl.fromTo("#s3-a i", {scaleY:0}, {scaleY:1, duration:0.2, ease:"power2.out", transformOrigin:"50% 100%", stagger:0.02}, 15.6333);
tl.fromTo("#s3-ra", {opacity:0, y:12, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.22, ease:"power3.out"}, 15.633);
cuenta("#s3-va", 15.6333, 0.7, q => mil(13880.79 * E(q)));
tl.fromTo("#s3-la", {opacity:0, y:10, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.28, ease:"power3.out"}, 15.883);
tl.fromTo("#s3-pa", {opacity:0, scale:0.6}, {opacity:1, scale:1, duration:0.3, ease:"back.out(1.6)"}, 16.353);
tl.fromTo("#s3-b", {x:-390.2}, {x:0, duration:0.7, ease:"expo.out"}, 17.6667);
tl.fromTo("#s3-rb", {opacity:0, y:12, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.22, ease:"power3.out"}, 17.667);
cuenta("#s3-vb", 17.6667, 0.7, q => mil(20718.11 * E(q)));
tl.fromTo("#s3-lb", {opacity:0, y:10, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.28, ease:"power3.out"}, 17.917);
tl.fromTo("#s3-pb", {opacity:0, scale:0.6}, {opacity:1, scale:1, duration:0.3, ease:"back.out(1.6)"}, 18.387);
tl.fromTo("#s3-pie", {opacity:0, y:0, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.25, ease:"power3.out"}, 17.667);
tl.fromTo("#s3-in", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, 19.730);

// ---------- escena 4 · 2%, 1% y 0,1%: cuánto queda del saldo sin comisión
tl.fromTo("#s4-in", {opacity:0}, {opacity:1, duration:0.16, ease:"power2.out"}, 19.900);
tl.fromTo("#s4-pie", {opacity:0, y:0, filter:"blur(4px)"}, {opacity:1, y:0, filter:"blur(0px)", duration:0.3, ease:"power3.out"}, 20.500);
tl.fromTo("#s4-r1", {opacity:0, y:26}, {opacity:1, y:0, duration:0.3, ease:"power3.out"}, 19.999);
tl.fromTo("#s4-f1", {x:0}, {x:-171.8, duration:0.9, ease:"power2.inOut"}, 20.349);
tl.fromTo("#s4-u1", {opacity:0}, {opacity:1, duration:0.25, ease:"power2.out"}, 21.199);
tl.fromTo("#s4-p1", {opacity:0, scale:1.3, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.38, ease:"expo.out", transformOrigin:"100% 60%"}, 21.944);
tl.fromTo("#s4-r2", {opacity:0, y:26}, {opacity:1, y:0, duration:0.3, ease:"power3.out"}, 23.789);
tl.fromTo("#s4-f2", {x:0}, {x:-19.5, duration:0.9, ease:"power2.inOut"}, 24.139);
tl.fromTo("#s4-u2", {opacity:0}, {opacity:1, duration:0.25, ease:"power2.out"}, 24.989);
tl.fromTo("#s4-p2", {opacity:0, scale:1.3, filter:"blur(10px)"}, {opacity:1, scale:1, filter:"blur(0px)", duration:0.38, ease:"expo.out", transformOrigin:"100% 60%"}, 25.089);
tl.fromTo("#s4-in", {opacity:1}, {opacity:0, duration:0.14, ease:"power2.in", immediateRender:false}, 26.430);
