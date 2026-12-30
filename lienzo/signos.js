// Los 12 signos del canal: siempre los mismos personajes. Se dibujan con código y tienen caras, brazos y movimiento.
//   signo(c, x, y, s, 'cancer', {l, cara:'llora', brazos:['celular','abajo'], mira:-1, giro:0, salto:0, sinSombra:false, alpha:1})
//   x = centro, y = piso. Con s = 1 mide unos 620 px de alto y 420 de ancho (más cuernos, melena, etc.).
// No se cambia el diseño de un signo de un video a otro: es lo que hace reconocible al canal. Cosas nuevas (objetos, caras) sí se suman.
import {grad,rr,mix,I,F} from './arte.js';
export const TINTA='#2A1033';
const TAU=Math.PI*2, os=(k,p)=>mix(k,'#2A1033',p), cl=(k,p)=>mix(k,'#ffffff',p);
export const SIGNOS={
 aries:{n:'ARIES',k:'#FF5A4F',k2:'#FFE3C2',f:'21 mar – 19 abr'}, tauro:{n:'TAURO',k:'#58B368',k2:'#FFE6D0',f:'20 abr – 20 may'},
 geminis:{n:'GÉMINIS',k:'#FFC933',k2:'#FF8A3D',f:'21 may – 20 jun'}, cancer:{n:'CÁNCER',k:'#FF7A8A',k2:'#FFD9DC',f:'21 jun – 22 jul'},
 leo:{n:'LEO',k:'#FFB53D',k2:'#D9601A',f:'23 jul – 22 ago'}, virgo:{n:'VIRGO',k:'#F6C9A8',k2:'#7B4BC9',f:'23 ago – 22 sep'},
 libra:{n:'LIBRA',k:'#FF9BD0',k2:'#FFD65C',f:'23 sep – 22 oct'}, escorpio:{n:'ESCORPIO',k:'#8D49D6',k2:'#D23C7D',f:'23 oct – 21 nov'},
 sagitario:{n:'SAGITARIO',k:'#4B93FF',k2:'#FF7A3D',f:'22 nov – 21 dic'}, capricornio:{n:'CAPRICORNIO',k:'#93A3BE',k2:'#F4EBDD',f:'22 dic – 19 ene'},
 acuario:{n:'ACUARIO',k:'#36C5EA',k2:'#1C6FD0',f:'20 ene – 18 feb'}, piscis:{n:'PISCIS',k:'#2FCDB2',k2:'#FF9F6B',f:'19 feb – 20 mar'}};
export const ORDEN=Object.keys(SIGNOS);
// la pareja de los videos: se dibuja igual que un signo, con signo(c,x,y,s,'el',{…}) y 'ella'. k = piel, ropa, k2 = pelo
export const GENTE={el:{n:'ÉL',k:'#EDB48C',ropa:'#2F8FE0',k2:'#4A2A1E'},ella:{n:'ELLA',k:'#F6C6A2',ropa:'#FF4F86',k2:'#6B2F1C'},
 // el grupo de amigos: siempre los mismos cuatro. sello = dibujo de la remera
 vos:{n:'VOS',k:'#F0BE96',ropa:'#5B8DEF',k2:'#7A4A2B',sello:'credencial'},manco:{n:'EL MANCO',k:'#F7CDA6',ropa:'#22B573',k2:'#2B2440',sello:'joystick'},
 rata:{n:'EL RATA',k:'#EDB48C',ropa:'#FFB52E',k2:'#1D1520',sello:'plata'},llego:{n:'LA COLO',k:'#FAD3B4',ropa:'#FF5C7A',k2:'#C4431F',sello:'reloj'}};
const quien=k=>SIGNOS[k]||GENTE[k];
// símbolos en un cuadro de 100 x 100 (trazo)
export const GLIFO={aries:'M50 90 V44 C50 14 16 6 16 32 C16 42 22 46 28 46 M50 44 C50 14 84 6 84 32 C84 42 78 46 72 46',tauro:'M22 12 C30 38 70 38 78 12 M50 34 a27 27 0 1 0 .1 0',
 geminis:'M20 14 Q50 28 80 14 M20 86 Q50 72 80 86 M37 21 V79 M63 21 V79',cancer:'M86 32 C66 14 30 14 16 32 M33 34 a11 11 0 1 0 .1 0 M14 68 C34 86 70 86 84 68 M67 44 a11 11 0 1 0 .1 0',
 leo:'M30 50 a13 13 0 1 0 .1 0 M41 58 C34 38 28 14 52 13 C78 13 72 40 64 58 C58 76 66 90 82 80',virgo:'M12 22 Q22 18 22 32 V76 M22 34 Q32 14 42 32 V76 M42 34 Q52 14 62 32 V70 Q64 86 80 90 M62 44 Q84 28 84 48 Q82 70 52 90',
 libra:'M14 84 H86 M14 64 H38 C22 48 30 20 50 20 C70 20 78 48 62 64 H86',escorpio:'M12 22 Q22 18 22 32 V76 M22 34 Q32 14 42 32 V76 M42 34 Q52 14 62 32 V72 Q64 84 86 80 M76 68 L88 80 L76 91',
 sagitario:'M18 84 L82 18 M50 18 H82 V50 M28 48 L54 74',capricornio:'M14 20 Q26 18 26 36 V68 M26 38 Q36 12 48 28 V66 Q46 86 32 88 M48 62 a16 16 0 1 1 2 14',
 acuario:'M12 44 L28 30 L42 44 L58 30 L72 44 L88 30 M12 72 L28 58 L42 72 L58 58 L72 72 L88 58',piscis:'M24 12 Q48 50 24 88 M76 12 Q52 50 76 88 M18 50 H82'};
export function glifo(c,k,x,y,t,col='#fff',g=11){c.save();c.translate(x-t/2,y-t/2);c.scale(t/100,t/100);c.strokeStyle=col;c.lineWidth=g;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(GLIFO[k]));c.restore()}
// medalla redonda con el símbolo
export function medalla(c,k,x,y,r,o={}){const q=SIGNOS[k];c.save();c.fillStyle='rgba(20,5,30,.35)';c.beginPath();c.arc(x+r*.06,y+r*.1,r,0,TAU);c.fill();c.fillStyle=o.fondo||q.k;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.strokeStyle=o.borde||'#fff';c.lineWidth=r*.1;c.stroke();glifo(c,k,x,y,r*1.15,o.color||(k==='virgo'?'#7B4BC9':'#fff'),12);c.restore()}

let G=11;                                                   // grosor del contorno
const camino=(c,d)=>typeof d==='string'?new Path2D(d):d;
const forma=(c,d,f,s=TINTA,g=G)=>{const p=camino(c,d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=g;c.lineJoin=c.lineCap='round';c.stroke(p)}};
const elip=(c,x,y,a,b,f,s=TINTA,g=G,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=g;c.stroke()}};
const esp=(c,f)=>{for(const z of [-1,1]){c.save();c.scale(z,1);f(z);c.restore()}};   // dibuja lo mismo de los dos lados
const R=172, CY=-392;                                       // cabeza

// ---- lo que va detrás del cuerpo ----
const orejas=(c,q)=>esp(c,()=>elip(c,170,CY+8,30,38,os(q.k,.08)));
const ATRAS={
 vos:orejas,rata:orejas,
 manco(c,q){forma(c,`M-120 -262 C-176 -262 -168 -190 -110 -182 H110 C168 -190 176 -262 120 -262 Z`,os(q.ropa,.25))},
 llego(c,q){elip(c,20,CY-222,74,66,q.k2);orejas(c,q);for(const z of [-1,1])elip(c,z*176,CY+62,13,13,'#FFE05C',TINTA,7)},
 ella(c,q,o){const m=Math.sin((o.l||0)*2)*8;forma(c,`M-160 ${CY-70} C-226 ${CY+30} ${-214+m} ${CY+130} ${-190+m} ${CY+212} C${-150+m} ${CY+244} ${-110+m} ${CY+226} -96 ${CY+196} H96 C${110+m} ${CY+226} ${150+m} ${CY+244} ${190+m} ${CY+212} C${214+m} ${CY+130} 226 ${CY+30} 160 ${CY-70} Z`,q.k2)},
 el(c,q){esp(c,()=>elip(c,170,CY+8,30,38,os(q.k,.08)))},
 aries(c,q){esp(c,()=>{forma(c,`M108 ${CY-96} C190 ${CY-190} 318 ${CY-120} 290 ${CY+6} C272 ${CY+84} 186 ${CY+70} 192 ${CY+4} C196 ${CY-34} 236 ${CY-34} 240 ${CY-8}`,'#E9C48F');c.strokeStyle='#B98B52';c.lineWidth=8;for(const [a,b,d,e] of [[176,-150,196,-104],[236,-142,230,-92],[284,-88,244,-62]]){c.beginPath();c.moveTo(a,CY+b);c.lineTo(d,CY+e);c.stroke()}})},
 tauro(c,q){esp(c,()=>{forma(c,`M96 ${CY-126} C150 ${CY-150} 196 ${CY-190} 186 ${CY-262} C262 ${CY-196} 236 ${CY-96} 146 ${CY-70} Z`,'#FFF3DC');forma(c,`M150 ${CY-60} C220 ${CY-96} 270 ${CY-60} 262 ${CY-26} C220 ${CY-2} 180 ${CY-10} 156 ${CY-24} Z`,os(q.k,.12))})},
 cancer(c,q,o){esp(c,()=>{for(let i=0;i<3;i++){const y=-190+i*46,m=Math.sin((o.l||0)*6+i)*8;forma(c,`M96 ${y} Q168 ${y-34+m} 196 ${y+34}`,null,TINTA,34);forma(c,`M96 ${y} Q168 ${y-34+m} 196 ${y+34}`,null,q.k,14)}})},
 leo(c,q,o){c.save();c.translate(0,CY);const n=13;for(const [r,k] of [[R+62,q.k2],[R+30,'#F07F22']]){c.beginPath();for(let i=0;i<n;i++){const a=i/n*TAU+(o.l||0)*.0+(r>220?.0:.24),b=a+TAU/n,m=(a+b)/2,s=1+.02*Math.sin((o.l||0)*3+i);i||c.moveTo(Math.cos(a)*r*.86,Math.sin(a)*r*.86);c.quadraticCurveTo(Math.cos(m)*r*1.3*s,Math.sin(m)*r*1.3*s,Math.cos(b)*r*.86,Math.sin(b)*r*.86)}c.closePath();c.fillStyle=k;c.fill();if(r>220){c.strokeStyle=TINTA;c.lineWidth=G;c.lineJoin='round';c.stroke()}}c.restore();
  const m=Math.sin((o.l||0)*3)*18;forma(c,`M90 -80 C190 -60 226 -130 ${216+m} -196`,null,TINTA,34);forma(c,`M90 -80 C190 -60 226 -130 ${216+m} -196`,null,q.k,13);elip(c,216+m,-212,30,38,q.k2)},
 virgo(c,q,o){const m=Math.sin((o.l||0)*2)*8;forma(c,`M-150 ${CY-90} C-262 ${CY+20} ${-236+m} -190 ${-206+m} -110 C-120 -84 120 -84 ${206+m} -110 C${236+m} -190 262 ${CY+20} 150 ${CY-90} Z`,q.k2)},
 escorpio(c,q,o){const m=Math.sin((o.l||0)*2.4)*14;const P=[[96,-96,50],[188,-110,46],[258,-176,43],[288,-268,40],[280,-362,37],[246,-448,34]];c.beginPath();P.forEach(([x,y],i)=>{const X=x+(y<-250?m*.6:0);i?c.lineTo(X,y):c.moveTo(X,y)});c.lineJoin=c.lineCap='round';c.strokeStyle=TINTA;c.lineWidth=84;c.stroke();c.strokeStyle=os(q.k,.22);c.lineWidth=58;c.stroke();for(const [x,y,r] of P)elip(c,x+(y<-250?m*.6:0),y,r*1.12,r*1.06,os(q.k,.08));forma(c,`M${216+m} -486 C${262+m} -560 ${190+m} -626 ${104+m} -596 C${150+m} -580 ${158+m} -548 ${150+m} -512 C${166+m} -474 ${196+m} -466 ${216+m} -486 Z`,q.k2)},
 sagitario(c,q,o){c.save();c.translate(116,-300);c.rotate(.42);rr(c,-46,-250,92,300,26,'#B5652F',TINTA,G);for(const x of [-24,4,30]){forma(c,`M${x} -250 V-330`,null,TINTA,12);forma(c,`M${x-20} -372 L${x} -340 L${x+20} -372 V-318 L${x} -290 L${x-20} -318 Z`,x===4?'#fff':q.k2,TINTA,8)}c.restore();
  const m=Math.sin((o.l||0)*3)*16;forma(c,`M-84 -110 C-170 -150 ${-250+m} -90 ${-226+m} -20 C-190 -40 -150 -40 -90 -60 Z`,q.k2)},
 capricornio(c,q){esp(c,()=>{forma(c,`M50 ${CY-140} C70 ${CY-290} 190 ${CY-318} 254 ${CY-236} C190 ${CY-250} 146 ${CY-210} 128 ${CY-110} Z`,'#C9AE86');c.strokeStyle='#94784F';c.lineWidth=8;for(const [a,b,d,e] of [[60,-190,124,-160],[84,-240,144,-196],[128,-278,172,-228]]){c.beginPath();c.moveTo(a,CY+b);c.lineTo(d,CY+e);c.stroke()}forma(c,`M150 ${CY-50} C230 ${CY-60} 272 ${CY-10} 250 ${CY+34} C206 ${CY+30} 176 ${CY+14} 152 ${CY-4} Z`,os(q.k,.14))})},
 piscis(c,q,o){const m=Math.sin((o.l||0)*4)*16;esp(c,()=>{forma(c,`M150 ${CY-40} C230 ${CY-120+m} 292 ${CY-60+m} 268 ${CY+10} C290 ${CY+50+m} 230 ${CY+90} 150 ${CY+50} Z`,q.k2)});forma(c,`M80 -90 C160 -120 210 -190 ${262+m} -190 C${240+m} -130 ${244+m} -80 ${270+m} -30 C200 -30 150 -40 80 -50 Z`,q.k2)},
};
// ---- lo que va sobre la cabeza ----
const ADELANTE={
 vos(c,q){forma(c,`M-172 ${CY-24} C-204 ${CY-140} -140 ${CY-226} -30 ${CY-222} C20 ${CY-262} 140 ${CY-250} 150 ${CY-186} C186 ${CY-150} 188 ${CY-80} 172 ${CY-24} C160 ${CY-60} 152 ${CY-84} 138 ${CY-104} C60 ${CY-96} -50 ${CY-116} -96 ${CY-150} C-104 ${CY-110} -132 ${CY-84} -150 ${CY-76} Z`,q.k2);c.strokeStyle=os(q.k2,.4);c.lineWidth=8;c.beginPath();c.moveTo(-40,CY-190);c.quadraticCurveTo(40,CY-150,120,CY-160);c.stroke()},
 manco(c,q,o){const m=Math.sin((o.l||0)*3)*4;forma(c,`M-176 ${CY-10} L-206 ${CY-62} L-178 ${CY-84} L-206 ${CY-146} L-146 ${CY-150} L-150 ${CY-216} L-84 ${CY-196} L${-50+m} ${CY-262} L0 ${CY-206} L${56+m} ${CY-258} L82 ${CY-194} L150 ${CY-212} L146 ${CY-148} L206 ${CY-140} L178 ${CY-82} L204 ${CY-58} L176 ${CY-10} L148 ${CY-78} L112 ${CY-62} L84 ${CY-112} L36 ${CY-84} L6 ${CY-124} L-40 ${CY-82} L-76 ${CY-116} L-112 ${CY-66} L-146 ${CY-84} Z`,q.k2)},
 rata(c,q){for(const [x,y,r] of [[-150,-70,40],[-138,-128,48],[-84,-172,54],[-14,-194,58],[60,-182,56],[122,-138,50],[150,-74,40]])elip(c,x,CY+y,r,r,q.k2);c.fillStyle=q.k2;c.beginPath();c.ellipse(0,CY-136,120,44,0,0,TAU);c.fill();forma(c,`M0 ${CY+44} C-30 ${CY+30} -60 ${CY+40} -74 ${CY+64} C-44 ${CY+66} -20 ${CY+66} 0 ${CY+58} C20 ${CY+66} 44 ${CY+66} 74 ${CY+64} C60 ${CY+40} 30 ${CY+30} 0 ${CY+44} Z`,q.k2,null)},
 llego(c,q){forma(c,`M-174 ${CY+10} C-200 ${CY-140} -120 ${CY-214} 10 ${CY-212} C130 ${CY-212} 196 ${CY-130} 174 ${CY+10} C160 ${CY-50} 140 ${CY-96} 96 ${CY-126} C60 ${CY-84} -20 ${CY-76} -60 ${CY-84} C-40 ${CY-100} -30 ${CY-116} -28 ${CY-130} C-70 ${CY-84} -120 ${CY-70} -146 ${CY-60} C-160 ${CY-40} -168 ${CY-10} -174 ${CY+10} Z`,q.k2)},
 el(c,q){forma(c,`M-170 ${CY-34} C-196 ${CY-150} -120 ${CY-226} -20 ${CY-210} C10 ${CY-250} 70 ${CY-246} 84 ${CY-214} C160 ${CY-196} 190 ${CY-110} 170 ${CY-34} C156 ${CY-70} 150 ${CY-96} 128 ${CY-116} C70 ${CY-92} -10 ${CY-104} -50 ${CY-140} C-70 ${CY-110} -110 ${CY-96} -140 ${CY-94} C-156 ${CY-80} -160 ${CY-60} -170 ${CY-34} Z`,q.k2)},
 ella(c,q){forma(c,`M-172 ${CY-10} C-200 ${CY-150} -110 ${CY-216} 0 ${CY-212} C110 ${CY-216} 200 ${CY-150} 172 ${CY-10} C160 ${CY-70} 120 ${CY-120} 40 ${CY-150} C0 ${CY-110} -90 ${CY-80} -140 ${CY-76} C-160 ${CY-56} -164 ${CY-34} -172 ${CY-10} Z`,q.k2);c.save();c.translate(112,CY-150);c.rotate(.5);for(const z of [-1,1])forma(c,`M0 0 C${z*20} -44 ${z*70} -46 ${z*66} 0 C${z*70} 46 ${z*20} 44 0 0 Z`,'#FFE05C',TINTA,9);elip(c,0,0,15,15,'#FFB53D',TINTA,8);c.restore()},
 aries(c,q){for(const [x,y,r] of [[-78,-150,44],[-28,-180,52],[34,-182,52],[84,-150,44],[0,-140,50]])elip(c,x,CY+y,r,r*.9,'#FFF1DE');c.fillStyle='#FFF1DE';c.beginPath();c.ellipse(0,CY-144,92,32,0,0,TAU);c.fill()},
 tauro(c,q){forma(c,`M-40 ${CY-168} C-30 ${CY-214} -4 ${CY-206} 4 ${CY-226} C24 ${CY-200} 48 ${CY-206} 44 ${CY-164} C20 ${CY-140} -20 ${CY-140} -40 ${CY-168} Z`,os(q.k,.4))},
 geminis(c,q){forma(c,`M-60 ${CY-160} C-70 ${CY-236} 0 ${CY-250} 6 ${CY-196} C30 ${CY-240} 84 ${CY-214} 66 ${CY-156} C30 ${CY-176} -24 ${CY-178} -60 ${CY-160} Z`,q.k2)},
 cancer(c,q,o){c.save();c.translate(74,CY-138);c.rotate(.3+Math.sin((o.l||0)*2)*.05);c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?26:62;c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.lineJoin='round';c.strokeStyle=TINTA;c.lineWidth=34;c.stroke();c.fillStyle=c.strokeStyle='#FFC24A';c.lineWidth=14;c.stroke();c.fill();c.fillStyle='#E8892B';for(let i=0;i<5;i++){const a=i*TAU/5-Math.PI/2;c.beginPath();c.arc(Math.cos(a)*30,Math.sin(a)*30,6,0,TAU);c.fill()}c.restore()},
 leo(c,q){esp(c,()=>{});forma(c,`M-78 ${CY-140} L-92 ${CY-232} L-44 ${CY-190} L0 ${CY-250} L44 ${CY-190} L92 ${CY-232} L78 ${CY-140} Q0 ${CY-172} -78 ${CY-140} Z`,'#FFE05C');for(const [x,y] of [[-92,-232],[0,-250],[92,-232]])elip(c,x,CY+y,13,13,'#FF5A7A',TINTA,7)},
 virgo(c,q){forma(c,`M-166 ${CY-50} C-160 ${CY-210} 160 ${CY-210} 166 ${CY-50} C110 ${CY-84} 60 ${CY-120} 20 ${CY-134} C-40 ${CY-90} -110 ${CY-70} -166 ${CY-50} Z`,q.k2);const n=7;for(let i=0;i<n;i++){const a=Math.PI*(1.17+.66*i/(n-1)),x=Math.cos(a)*166,y=CY+18+Math.sin(a)*186;if(i%2){elip(c,x,y,24,15,'#5CC27A',TINTA,7,a+1.57)}else{for(let j=0;j<5;j++){const b=j/5*TAU;elip(c,x+Math.cos(b)*17,y+Math.sin(b)*17,14,14,i===2?'#fff':'#FFB3D1',TINTA,6)}elip(c,x,y,12,12,'#FFD23F',TINTA,5)}}},
 libra(c,q,o){const a=Math.sin((o.l||0)*2.2)*.16+(o.balanza||0);forma(c,`M0 ${CY-160} V${CY-262}`,null,TINTA,30);forma(c,`M0 ${CY-160} V${CY-262}`,null,q.k2,11);c.save();c.translate(0,CY-258);c.rotate(a);forma(c,'M-190 0 H190',null,TINTA,32);forma(c,'M-190 0 H190',null,q.k2,12);c.restore();elip(c,0,CY-262,24,24,q.k2);
  for(const z of [-1,1]){const x=z*190*Math.cos(a),y=CY-258+z*190*Math.sin(a);forma(c,`M${x} ${y} L${x-46} ${y+84} M${x} ${y} L${x+46} ${y+84}`,null,TINTA,7);forma(c,`M${x-62} ${y+84} H${x+62} C${x+52} ${y+128} ${x-52} ${y+128} ${x-62} ${y+84} Z`,q.k2)}},
 escorpio(c,q){forma(c,`M-120 ${CY-116} C-96 ${CY-200} -60 ${CY-196} -40 ${CY-168} C-20 ${CY-220} 24 ${CY-218} 40 ${CY-168} C66 ${CY-196} 104 ${CY-190} 122 ${CY-114} C70 ${CY-150} -70 ${CY-150} -120 ${CY-116} Z`,os(q.k,.45))},
 sagitario(c,q){forma(c,`M-120 ${CY-120} C-104 ${CY-226} 20 ${CY-244} 122 ${CY-112} C60 ${CY-150} -60 ${CY-156} -120 ${CY-120} Z`,q.k2);forma(c,`M-168 ${CY-70} Q0 ${CY-150} 168 ${CY-70}`,null,TINTA,44);forma(c,`M-164 ${CY-70} Q0 ${CY-150} 164 ${CY-70}`,null,'#FFE05C',24)},
 capricornio(c,q){forma(c,`M-44 ${CY-162} C-40 ${CY-214} 0 ${CY-196} 6 ${CY-222} C36 ${CY-204} 52 ${CY-190} 46 ${CY-160} C16 ${CY-140} -20 ${CY-142} -44 ${CY-162} Z`,q.k2)},
 acuario(c,q,o){const m=Math.sin((o.l||0)*2.6)*10;forma(c,`M-172 ${CY-30} C-196 ${CY-150} -120 ${CY-232} -20 ${CY-226} C${30+m} ${CY-290} ${120+m} ${CY-300} ${150+m} ${CY-250} C${112+m} ${CY-262} 100 ${CY-226} 122 ${CY-200} C176 ${CY-160} 186 ${CY-90} 172 ${CY-30} C140 ${CY-60} 128 ${CY-110} 92 ${CY-112} C60 ${CY-76} 24 ${CY-120} -6 ${CY-112} C-40 ${CY-76} -76 ${CY-120} -102 ${CY-104} C-130 ${CY-90} -146 ${CY-50} -172 ${CY-30} Z`,q.k2);
  c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=10;c.beginPath();c.moveTo(-120,CY-140);c.quadraticCurveTo(-80,CY-196,-14,CY-192);c.stroke();for(let i=0;i<3;i++){const u=((o.l||0)*.35+i/3)%1;c.save();c.globalAlpha*=1-u;elip(c,-190+i*22+Math.sin(u*9+i)*10,CY-90-u*230,12+i*5,12+i*5,'rgba(190,240,255,.8)',TINTA,6);c.restore()}},
 piscis(c,q,o){const m=Math.sin((o.l||0)*4)*8;forma(c,`M-70 ${CY-150} C-60 ${CY-236} ${10+m} ${CY-276} ${84+m} ${CY-262} C60 ${CY-226} 66 ${CY-186} 84 ${CY-146} Q0 ${CY-184} -70 ${CY-150} Z`,q.k2);c.strokeStyle='rgba(42,16,51,.55)';c.lineWidth=7;for(const x of [-26,14,50]){c.beginPath();c.moveTo(x,CY-172);c.lineTo(x+18+m*.6,CY-222);c.stroke()}},
};
// ---- caras ----
// ojos: n normal, f feliz (arco), c corazón, x cerrado, e entornado, g grande, l lágrima · cejas: [alto, inclinación] · boca
const CARAS={neutro:['n',[0,0],'m'],feliz:['n',[8,-.1],'s'],risa:['f',[14,-.15],'g'],enamorado:['c',[14,-.2],'s'],triste:['n',[4,-.42],'t'],llora:['l',[4,-.5],'o2'],enojado:['e',[-16,.42],'t'],furioso:['n',[-14,.5],'d'],
 celoso:['e',[-6,.3],'z'],duda:['n',['x',0],'z'],sorpresa:['g',[26,-.1],'o'],picaro:['e',['x',.05],'l'],dormido:['x',[0,0],'o1'],aburrido:['e',[0,0],'m'],nervioso:['g',[10,-.35],'z'],orgullo:['x',[10,-.1],'l'],frio:['e',[-10,.12],'m']};
export const CARAS_NOMBRES=Object.keys(CARAS);
function cara(c,nom,o,k,piel){const [oj,[cy,inc],bo]=CARAS[nom]||CARAS.neutro,l=o.l||0,mi=o.mira||0,p=(l*1000%3400)<130&&'ng'.includes(oj),X=70,Y=CY-6+(o.bajaCara||0);
 c.fillStyle='rgba(255,70,110,.30)';for(const z of [-1,1]){c.beginPath();c.ellipse(z*118+mi*8,Y+52,30,19,0,0,TAU);c.fill()}
 for(const z of [-1,1]){const x=z*X+mi*14;
  if(oj==='f'||oj==='x'||p){c.strokeStyle=TINTA;c.lineWidth=13;c.lineCap='round';c.beginPath();oj==='f'?c.arc(x,Y+16,32,Math.PI*1.12,Math.PI*1.88):c.arc(x,Y-10,32,Math.PI*.14,Math.PI*.86);c.stroke()}
  else if(oj==='c'){const s=1+.1*Math.sin(l*9);c.save();c.translate(x,Y+4);c.scale(s,s);corazon(c,0,0,46,'#FF2D6B');c.restore()}
  else{const r=oj==='g'?48:42;elip(c,x,Y,r*.9,r,'#fff',TINTA,9);c.fillStyle=TINTA;const pr=oj==='g'?17:24;c.beginPath();c.arc(x+mi*13,Y+4+(o.miraY||0)*13,pr,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+mi*13+8,Y-5+(o.miraY||0)*13,pr*.36,0,TAU);c.fill();
   if(oj==='l'){c.fillStyle='rgba(80,180,255,.9)';c.beginPath();c.ellipse(x,Y+30,26,10,0,0,TAU);c.fill();for(let i=0;i<2;i++){const u=(l*1.1+i/2+(z>0?.25:0))%1;c.save();c.globalAlpha*=Math.min(1,(1-u)*2);gotita(c,x+z*(14+u*22),Y+44+u*120,17);c.restore()}}
   if(oj==='e'){c.save();c.beginPath();c.ellipse(x,Y,r*.9+1,r+1,0,0,TAU);c.clip();c.fillStyle=os(piel,.1);c.fillRect(x-60,Y-60,120,54);c.restore();c.strokeStyle=TINTA;c.lineWidth=11;c.beginPath();c.moveTo(x-r*.9,Y-6);c.lineTo(x+r*.9,Y-6);c.stroke()}}
  const alto=cy==='x'?(z>0?26:-4):cy;c.save();c.translate(x,Y-62-alto);c.rotate(-z*(cy==='x'?(z>0?.12:-.16):inc));c.strokeStyle=TINTA;c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(-30,4);c.quadraticCurveTo(0,-8,30,4);c.stroke();c.restore()}
 const bx=mi*16,by=Y+80;c.strokeStyle=TINTA;c.lineWidth=11;c.lineCap=c.lineJoin='round';c.beginPath();
 if(bo==='s'){c.arc(bx,by-26,42,.32,Math.PI-.32);c.stroke()}else if(bo==='t'){c.arc(bx,by+32,34,Math.PI*1.2,Math.PI*1.8);c.stroke()}else if(bo==='m'){c.moveTo(bx-24,by);c.lineTo(bx+24,by);c.stroke()}else if(bo==='l'){c.moveTo(bx-30,by+4);c.quadraticCurveTo(bx+14,by+22,bx+40,by-14);c.stroke()}
 else if(bo==='z'){c.moveTo(bx-38,by+4);for(let i=1;i<=4;i++)c.lineTo(bx-38+i*19,by+(i%2?-8:8));c.stroke()}else if(bo==='g'){forma(c,`M${bx-52} ${by-20} H${bx+52} C${bx+48} ${by+52} ${bx-48} ${by+52} ${bx-52} ${by-20} Z`,'#7A1230');c.fillStyle='#FF7A93';c.beginPath();c.ellipse(bx,by+22,24,11,0,0,TAU);c.fill()}
 else if(bo==='d'){rr(c,bx-46,by-22,92,42,14,'#fff',TINTA,10);c.lineWidth=6;c.beginPath();c.moveTo(bx-44,by-1);c.lineTo(bx+44,by-1);for(const x of [-22,0,22]){c.moveTo(bx+x,by-20);c.lineTo(bx+x,by+18)}c.stroke()}
 else{const [a,b]={o:[24,32],o1:[13,15],o2:[38,26]}[bo];elip(c,bx,by+4,a,b*(1+.06*Math.sin(l*8)),'#7A1230')}}
export function corazon(c,x,y,t,k='#FF2D6B',o={}){c.save();c.translate(x,y);c.rotate(o.a||0);c.scale(t/50,t/50);const p=new Path2D('M0 42 C-46 8 -50 -12 -44 -26 C-36 -46 -10 -44 0 -22 C10 -44 36 -46 44 -26 C50 -12 46 8 0 42 Z');if(o.borde!==false&&t>50){c.strokeStyle=o.borde||TINTA;c.lineWidth=o.g||9*50/t+3;c.lineJoin='round';c.stroke(p)}c.fillStyle=k;c.fill(p);c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(-25,-20,7,11,.6,0,TAU);c.fill();if(o.roto){c.strokeStyle=o.borde||TINTA;c.lineWidth=6;c.beginPath();c.moveTo(2,-24);c.lineTo(-9,-8);c.lineTo(9,6);c.lineTo(-5,20);c.lineTo(0,40);c.stroke()}c.restore()}
export function gotita(c,x,y,r,k='#5CC3FF'){c.fillStyle=k;c.beginPath();c.moveTo(x,y-r*1.7);c.quadraticCurveTo(x+r*1.1,y-r*.3,x+r,y);c.arc(x,y,r,0,Math.PI);c.quadraticCurveTo(x-r*1.1,y-r*.3,x,y-r*1.7);c.fill()}
// ---- brazos: posición de la mano (lado derecho; el izquierdo es espejo) y codo ----
const BRAZO={abajo:[172,-104,176,-180],arriba:[236,-520,232,-330],saludo:[262,-440,236,-270],cintura:[112,-128,226,-176],pecho:[34,-168,176,-128],celular:[92,-206,190,-120],ofrecer:[226,-206,190,-140],cara:[118,-300,218,-176],cabeza:[150,-478,262,-330],cruzado:[-54,-166,166,-120],senalar:[272,-262,190,-190],regalo:[120,-104,214,-146]};
export const BRAZOS_NOMBRES=Object.keys(BRAZO);
export const manoDe=(nom,z)=>{const b=BRAZO[nom]||BRAZO.abajo;return [z*b[0],b[1]]};
function brazo(c,z,nom,q,k,o){const [hx,hy,ex,ey]=BRAZO[nom]||BRAZO.abajo,l=o.l||0,m=nom==='saludo'?Math.sin(l*9)*26:nom==='arriba'?Math.sin(l*7+z)*12:0,X=z*(hx+m),Y=hy,p=`M${z*96} -214 Q${z*ex} ${ey} ${X} ${Y}`;
 forma(c,p,null,TINTA,58);forma(c,p,null,os(q.k,.06),38);
 if(k==='cancer'||k==='escorpio'){const t=k==='cancer'?1:.74,ab=.16+.14*Math.abs(Math.sin(l*5));c.save();c.translate(X,Y);c.rotate(nom==='abajo'?z*-2.6+Math.PI*0:Math.atan2(Y-ey,X-z*ex)+Math.PI/2);c.scale(t,t);for(const s of [-1,1]){c.save();c.rotate(s*ab);forma(c,`M0 18 C${s*66} 10 ${s*74} -64 ${s*22} -104 C${s*30} -66 ${s*10} -44 0 -30 Z`,k==='cancer'?'#FF5468':q.k2);c.restore()}c.restore()}
 else elip(c,X,Y,34,34,os(q.k,.02))}
export function celular(c,x,y,s,o={}){c.save();c.translate(x,y);c.rotate(o.a||0);c.scale(s,s);rr(c,-46,-84,92,168,18,'#1B1030',TINTA,9);rr(c,-36,-70,72,140,8,o.pantalla||'#BFF3FF');if(o.dibujo)o.dibujo(c);else corazon(c,0,0,24);c.restore()}
// ---- cosas de amigos ----
export function joystick(c,x,y,s,o={}){c.save();c.translate(x,y);c.rotate(o.a||0);c.scale(s,s);const k=o.color||'#F4F1FF';forma(c,'M-70 -50 C-120 -56 -150 10 -146 62 C-142 100 -104 98 -84 66 L-62 40 H62 L84 66 C104 98 142 100 146 62 C150 10 120 -56 70 -50 Z',k,TINTA,o.g||11);c.strokeStyle=TINTA;c.lineWidth=14;c.lineCap='round';c.beginPath();c.moveTo(-98,0);c.lineTo(-54,0);c.moveTo(-76,-22);c.lineTo(-76,22);c.stroke();[['#FF3B57',76,-22],['#FFC933',98,0],['#36C5EA',54,0],['#22B573',76,22]].forEach(([q,a,b])=>{c.fillStyle=q;c.beginPath();c.arc(a,b,11,0,TAU);c.fill()});c.restore()}
// regalo con moño; x centro, y piso, 240 de ancho. papel y cinta (null = sin cinta), estampa (función que dibuja el papel), texto (va en una etiqueta: «?»),
// negro:'#0B0614' (la sorpresa en sombra, con borde claro), tapa:[dx,dy,giro] para abrirlo (null = sin tapa), asoma (función: lo que sale entre caja y tapa). En las manos: brazos:['regalo','regalo'], regalo:{…}
export function regalo(c,x,y,s,o={}){if(s<=.01)return;c.save();c.translate(x,y);c.rotate(o.a||0);c.scale(s,s);const N=o.negro,k=N||o.papel||'#FF4F6A',z=N||o.cinta||'#FFE05C',b=N?o.borde||'#FFE14D':TINTA,g=N?7:G;
 const parte=(X,Y,w,h,t)=>{rr(c,X,Y,w,h,12,k);if(!N){c.save();c.beginPath();c.roundRect(X,Y,w,h,12);c.clip();if(o.estampa)o.estampa(c,t);if(o.cinta!==null){c.fillStyle=z;c.fillRect(-21,Y,42,h);c.fillStyle=TINTA;c.fillRect(-25,Y,8,h);c.fillRect(17,Y,8,h)}c.fillStyle='rgba(20,5,30,.16)';c.fillRect(X,t?Y+h-12:Y,w,t?12:18);c.restore()}rr(c,X,Y,w,h,12,null,b,g)};
 parte(-120,-180,240,180,false);if(o.asoma)o.asoma(c);
 if(o.tapa!==null){const [dx,dy,a]=o.tapa||[0,0,0];c.save();c.translate(dx,-176+dy);c.rotate(a);esp(c,()=>forma(c,'M4 -54 C20 -128 112 -124 96 -72 C86 -44 40 -44 4 -54 Z',z,b,g*.8));parte(-138,-52,276,58,true);elip(c,0,-58,22,19,z,b,g*.8);c.restore()}
 if(o.texto){if(!N)elip(c,0,-86,58,58,'#fff',TINTA,8);c.font=`400 ${N?150:92}px ${F}`;c.textAlign='center';c.fillStyle=o.tinta||(N?'#FFE14D':TINTA);c.fillText(o.texto,0,-86+(N?54:33))}c.restore()}
// auriculares con micrófono; col = color
function auris(c,col){const k=typeof col==='string'?col:'#FF3D8B';for(const [g,z] of [[44,TINTA],[24,k]]){c.strokeStyle=z;c.lineWidth=g;c.lineCap='round';c.beginPath();c.arc(0,CY-6,R+24,Math.PI*1.04,Math.PI*1.96);c.stroke()}
 forma(c,`M-184 ${CY+44} C-180 ${CY+120} -130 ${CY+128} -84 ${CY+118}`,null,TINTA,22);forma(c,`M-184 ${CY+44} C-180 ${CY+120} -130 ${CY+128} -84 ${CY+118}`,null,'#5B5470',8);elip(c,-78,CY+116,20,15,'#3A3350',TINTA,8);
 for(const z of [-1,1]){rr(c,z*188-34,CY-50,68,112,30,k,TINTA,G);rr(c,z*188-15,CY-22,30,56,14,cl(k,.45))}}
const SELLO={joystick(c,q){c.strokeStyle='#fff';c.lineWidth=7;c.lineCap='round';for(const z of [-1,1]){c.beginPath();c.moveTo(z*30,-214);c.lineTo(z*34,-160);c.stroke()}joystick(c,0,-96,.5,{color:'#fff',g:14})},
 credencial(c,q){c.strokeStyle='#FF4F6A';c.lineWidth=13;c.lineJoin='round';c.beginPath();c.moveTo(-58,-230);c.lineTo(0,-138);c.lineTo(58,-230);c.stroke();rr(c,-36,-140,72,88,10,'#fff',TINTA,8);c.fillStyle='#F0BE96';c.beginPath();c.arc(0,-110,14,0,TAU);c.fill();c.fillStyle='#9AA6C4';c.fillRect(-22,-86,44,8);c.fillRect(-22,-72,30,8)},
 plata(c,q){elip(c,0,-108,48,48,'#fff',TINTA,8);c.font=`400 66px ${F}`;c.textAlign='center';c.fillStyle=TINTA;c.fillText('$',0,-84);c.strokeStyle='#FF2D55';c.lineWidth=12;c.beginPath();c.moveTo(-34,-74);c.lineTo(34,-142);c.stroke()},
 reloj(c,q,o){elip(c,0,-108,48,48,'#fff',TINTA,8);const l=o.l||0;c.strokeStyle=TINTA;c.lineWidth=9;c.lineCap='round';for(const [a,r] of [[l*3,32],[l*.25,20]]){c.beginPath();c.moveTo(0,-108);c.lineTo(Math.sin(a)*r,-108-Math.cos(a)*r);c.stroke()}}};
// ---- personaje completo ----
function uno(c,k,o){const q=quien(k),l=o.l||0,resp=Math.sin(l*2.6)*5,piel=q.k,br=o.brazos||['abajo','abajo'],detras=[],delante=[];
 // pies
 for(const z of [-1,1])elip(c,z*56,-16,50,27,os(k==='virgo'?q.k2:q.ropa||q.k,.28));
 c.save();c.translate(0,resp*.4);
 if(ATRAS[k])ATRAS[k](c,q,o);
 [-1,1].forEach((z,i)=>(['abajo','arriba','saludo','cintura','ofrecer','senalar','cabeza'].includes(br[i])?detras:delante).push([z,br[i]]));
 for(const [z,b] of detras)brazo(c,z,b,q,k,o);
 // cuerpo
 const ropa=k==='virgo'?q.k2:q.ropa||q.k;forma(c,'M-104 -236 C-150 -150 -152 -70 -116 -34 C-70 -10 70 -10 116 -34 C152 -70 150 -150 104 -236 Z',grad(c,-140,0,150,0,[cl(ropa,.16),ropa,os(ropa,.16)]));
 if(k==='virgo'||q.ropa){}else{c.fillStyle=k==='geminis'?q.k2:['aries','tauro','cancer','capricornio'].includes(k)?q.k2:cl(q.k,.5);c.globalAlpha*=.92;c.beginPath();c.ellipse(0,-112,82,72,0,0,TAU);c.fill();c.globalAlpha/=.92}
 if(q.sello)SELLO[q.sello](c,q,o);else if(q.ropa)corazon(c,0,-104,34,'#fff',{borde:false});else glifo(c,k,0,-108,74,k==='virgo'?'#fff':os(k==='geminis'?'#C24A10':q.k,.35),12);
 // cabeza
 c.save();c.translate(0,CY);c.rotate((o.giro||0)+Math.sin(l*1.7)*.018);c.translate(0,-CY+resp*.6);
 c.beginPath();c.ellipse(0,CY,R,R*.93,0,0,TAU);const g=c.createRadialGradient(-60,CY-80,20,0,CY,R*1.15);g.addColorStop(0,cl(piel,.34));g.addColorStop(.55,piel);g.addColorStop(1,os(piel,.2));c.fillStyle=g;c.fill();c.strokeStyle=TINTA;c.lineWidth=G;c.stroke();
 if(k==='tauro'||k==='capricornio'){elip(c,0,CY+82,88,56,q.k2,TINTA,9);if(k==='tauro'){c.fillStyle=os('#F0A98A',.25);for(const z of [-1,1]){c.beginPath();c.ellipse(z*34,CY+58,11,8,0,0,TAU);c.fill()}}else{c.fillStyle=TINTA;c.beginPath();c.ellipse(0,CY+44,20,12,0,0,TAU);c.fill();forma(c,`M-34 ${CY+132} Q0 ${CY+150} 34 ${CY+132} Q20 ${CY+206} 0 ${CY+214} Q-20 ${CY+206} -34 ${CY+132} Z`,q.k2,TINTA,9)}}
 if(k==='cancer'){for(const z of [-1,1]){c.fillStyle=cl(q.k,.45);for(const [x,y,r] of [[96,-104,14],[126,-74,9],[70,-128,9]]){c.beginPath();c.arc(z*x,CY+y,r,0,TAU);c.fill()}}}
 if(k==='piscis'){c.strokeStyle='rgba(20,90,90,.35)';c.lineWidth=7;for(const [x,y] of [[-110,-96],[-76,-116],[108,-92],[74,-116]]){c.beginPath();c.arc(x,CY+y,16,.2,Math.PI-.2);c.stroke()}}
 cara(c,o.cara||'feliz',o,k,piel);if(ADELANTE[k])ADELANTE[k](c,q,o);if(o.auris??(k==='manco'))auris(c,o.auris);c.restore();
 if(br.includes('regalo'))regalo(c,0,-18,.92,{texto:'?',...(o.regalo||{})});
 for(const [z,b] of delante)brazo(c,z,b,q,k,o);
 if(br.includes('celular')){const z=br[0]==='celular'?-1:1,[mx,my]=manoDe('celular',z);celular(c,mx-z*16,my-26,.86,{a:-z*.12,...(o.celular||{})})}
 c.restore()}
export function signo(c,x,y,s,k,o={}){if(s<=.01)return;c.save();c.globalAlpha*=o.alpha??1;c.translate(x,y);c.scale(o.espejo?-s:s,s);
 if(!o.sinSombra){c.fillStyle=`rgba(20,5,30,${.34-Math.min(.2,(o.salto||0)/900)})`;c.beginPath();c.ellipse(0,4,(k==='geminis'?270:178)*(1-(o.salto||0)/1200),26,0,0,TAU);c.fill()}
 c.translate(0,-(o.salto||0));
 if(k==='geminis'&&!o.solo){c.save();c.translate(-118,0);uno(c,k,{...o,l:(o.l||0)+.7,cara:o.cara2||o.cara,brazos:[(o.brazos||['abajo'])[0],'abajo'],giro:-.05});c.restore();c.save();c.translate(118,0);uno(c,k,{...o,brazos:['abajo',(o.brazos||[0,'abajo'])[1]],giro:.05});c.restore()}
 else uno(c,k,o);c.restore()}
// el mismo personaje en sombra, para «¿quién es?»: no se sabe el signo hasta que la voz lo dice
let SOM=null;
export function silueta(c,x,y,s,k,o={}){if(s<=.01)return;SOM=SOM||document.createElement('canvas');SOM.width=1080;SOM.height=1100;const g=SOM.getContext('2d');signo(g,540,1040,1,k,{...o,sinSombra:true});g.globalCompositeOperation='source-in';g.fillStyle=o.tinta||'#1B0A2A';g.fillRect(0,0,1080,1100);c.save();c.translate(x,y);c.scale(s,s);c.drawImage(SOM,-540,-1040);c.restore()}
// solo la cabeza, para fotos de chat, medallas y rankings: x,y = centro
export function cabeza(c,x,y,r,k,o={}){c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=o.fondo||cl(quien(k).k,.62);c.fill();c.save();c.clip();const s=r/(o.zoom||270);signo(c,x,y+(o.baja??415)*s,s,k,{...o,sinSombra:true,solo:true});c.restore();c.lineWidth=o.g||r*.09;c.strokeStyle=o.borde||'#fff';c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();c.restore()}
// ---- cosas de pareja ----
// globo de chat; lado 1 = lo manda uno mismo (derecha), -1 = lo recibe. Texto en Inter; devuelve el alto
export function globo(c,txt,x,y,o={}){const p=o.p??1;if(p<=.01)return 0;const z=o.tam||52,max=o.max||620,lado=o.lado||1;c.save();c.font=`700 ${z}px ${I}`;const L=[];let r='';for(const w of String(txt).split(' ')){const n=r?r+' '+w:w;if(c.measureText(n).width>max&&r){L.push(r);r=w}else r=n}L.push(r);
 const w=Math.max(...L.map(s=>c.measureText(s).width))+z*1.3,h=L.length*z*1.24+z*.9;c.translate(x,y);c.scale(p,p);const x0=lado>0?-w:0;rr(c,x0+6,8,w,h,z*.7,'rgba(20,5,30,.3)');rr(c,x0,0,w,h,z*.7,o.fondo||(lado>0?'#B9F6CA':'#fff'));c.fillStyle=o.fondo||(lado>0?'#B9F6CA':'#fff');c.beginPath();c.moveTo(lado*-z*.9,h-6);c.lineTo(lado*z*.3,h+z*.42);c.lineTo(lado*-z*.25,h-z*.8);c.fill();
 c.fillStyle=o.color||TINTA;c.textAlign='left';L.forEach((s,i)=>c.fillText(s,x0+z*.65,z*1.27+i*z*1.24));c.restore();return h}
// tres puntos de «escribiendo…»
export function escribiendo(c,x,y,l,o={}){const p=o.p??1;if(p<=.01)return;c.save();c.translate(x,y);c.scale(p,p);rr(c,6,8,190,92,46,'rgba(20,5,30,.3)');rr(c,0,0,190,92,46,o.fondo||'#fff');for(let i=0;i<3;i++){c.fillStyle=os('#9A8BB0',.1);c.beginPath();c.arc(52+i*43,48-Math.max(0,Math.sin(l*7-i*.8))*14,13,0,TAU);c.fill()}c.restore()}
export function lluvia(c,l,o={}){const n=o.n||16;for(let i=0;i<n;i++){const u=(l*(o.v||.22)+i*.618)%1,x=((i*271)%1080)+Math.sin(l*2+i)*26,y=o.baja?-80+u*2080:1990-u*2100;c.save();c.globalAlpha*=(o.a||.55)*Math.min(1,u*5,(1-u)*5);if(o.que)o.que(x,y,i);else corazon(c,x,y,22+(i*13)%34,o.k||'#FF5C93',{a:Math.sin(l+i)*.3,borde:false});c.restore()}}
// rueda del zodiaco con los 12 símbolos; resalta = nombre de un signo
export function rueda(c,x,y,r,giro=0,o={}){c.save();c.translate(x,y);c.globalAlpha*=o.a??1;for(let i=0;i<12;i++){const k=ORDEN[i],a=giro+i*TAU/12-Math.PI/2;c.beginPath();c.moveTo(Math.cos(a-TAU/24)*r*.56,Math.sin(a-TAU/24)*r*.56);c.arc(0,0,r,a-TAU/24,a+TAU/24);c.arc(0,0,r*.56,a+TAU/24,a-TAU/24,true);c.closePath();c.fillStyle=o.color?(i%2?o.color:mix(o.color,'#ffffff',.12)):SIGNOS[k].k;c.fill();c.strokeStyle=o.linea||'#fff';c.lineWidth=r*.014;c.stroke();glifo(c,k,Math.cos(a)*r*.79,Math.sin(a)*r*.79,r*(o.resalta===k?.3:.22),o.simbolo||'#fff',10)}c.lineWidth=r*.03;c.strokeStyle=o.linea||'#fff';for(const z of [r,r*.56]){c.beginPath();c.arc(0,0,z,0,TAU);c.stroke()}c.restore()}
// podio de tres escalones; x centro, y piso
export function podio(c,x,y,s,o={}){c.save();c.translate(x,y);c.scale(s,s);for(const [i,X,h,k] of [[2,-250,170,'#C9D2E8'],[3,250,110,'#E39A5B'],[1,0,260,'#FFD23F']]){rr(c,X-125,-h,250,h,14,grad(c,X-125,0,X+125,0,[cl(k,.3),k,os(k,.25)]),TINTA,9);c.font=`400 ${i===1?130:96}px ${F}`;c.textAlign='center';c.fillStyle=TINTA;c.fillText(i,X,-h+(i===1?150:98))}c.restore()}
