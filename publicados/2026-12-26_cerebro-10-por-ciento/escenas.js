// ¿Usamos solo el 10% del cerebro? · escenas ilustradas. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js';
const {c,W,H,T,tag,pie,ez,sp,pop,cuenta,num,lerp,clamp,Easing}=B;
export const musica='editorial_pulse';
const ZC=['#FFD23F','#7DFFB0','#5AD7FF','#FF9A3C','#C79BFF','#FF5A8A'];
// cerebro de perfil (genérico), x,y centro, ~680x520 a escala 1. o.zonas: brillo 0..1 de 6 zonas; o.gris: apagado
function cerebro(x,y,s,o={}){if(s<=.01)return;c.save();c.translate(x,y);c.scale(s,s);
 const k=o.gris?['#E4DCE2','#B7A9B3','#7E6C78']:['#FFC2D6','#FF8FB3','#D9557F'],ln=o.gris?'#6A5866':'#B8336A';
 c.fillStyle='rgba(10,5,20,.3)';c.beginPath();c.ellipse(10,262,300,30,0,0,7);c.fill();
 c.fillStyle=k[2];c.beginPath();c.moveTo(30,110);c.lineTo(96,110);c.lineTo(108,262);c.lineTo(52,262);c.closePath();c.fill();
 c.fillStyle=k[1];c.strokeStyle='#5A1030';c.lineWidth=18;c.beginPath();c.ellipse(170,150,118,74,-.15,0,7);c.stroke();c.fill();
 c.strokeStyle=ln;c.lineWidth=7;for(let i=0;i<4;i++){c.beginPath();c.ellipse(170,150+i*4,100-i*18,60-i*12,-.15,.2,2.9);c.stroke()}
 const C=[[-190,-10,150],[-70,-110,165],[90,-105,165],[210,-5,140],[110,60,150],[-80,60,150],[10,-20,180]];
 const blob=()=>{c.beginPath();for(const [i,j,r] of C){c.moveTo(i+r,j);c.arc(i,j,r,0,7)}};
 c.strokeStyle='#5A1030';c.lineWidth=26;blob();c.stroke();c.fillStyle=A.grad(c,0,-280,0,215,k);blob();c.fill();
 c.save();blob();c.clip();
 (o.zonas||[]).forEach((a,i)=>{if(a>.01){const [zx,zy]=[[-205,-20],[-80,-160],[95,-160],[225,-20],[110,80],[-70,80]][i];B.brillo(zx,zy,190,ZC[i],.95*clamp(a))}});
 c.strokeStyle=ln;c.globalAlpha=.6;c.lineWidth=10;c.lineCap='round';
 for(let r=0;r<9;r++){c.beginPath();const y0=-250+r*56;for(let xx=-350;xx<=360;xx+=10){const yy=y0+20*Math.sin(xx*.045+r*1.7)+10*Math.sin(xx*.11+r);xx===-350?c.moveTo(xx,yy):c.lineTo(xx,yy)}c.stroke()}
 c.globalAlpha=1;c.lineWidth=14;c.beginPath();c.moveTo(-250,40);c.bezierCurveTo(-120,0,0,40,120,10);c.stroke();
 c.fillStyle='rgba(255,255,255,.28)';c.beginPath();c.ellipse(-90,-190,120,40,-.25,0,7);c.fill();c.restore();c.restore()}
const lleno=(l,desde,paso=.14)=>ZC.map((_,i)=>ez(l,desde+i*paso,.3));
export const escenas=[
 // 1 · gancho: algo de 1,4 kg que gasta 1 de cada 5 calorías (todavía no se dice qué es)
 {efectos:q=>[[.05,'riser',.4],[.35,'pop',.6],[q[1],'stamp',.6],[q[2],'data_tick',.45]],
  dibujo(l,q,d){B.cielo(['#3A0D12','#B8321E','#FF8A3D']);B.rayos(540,1050,1700,22,'rgba(255,220,150,.10)',l*.06);B.brillo(540,1050,520,'#FFE0A0',.35);
   const yb=1230-Math.abs(Math.sin(l*7))*40*Math.exp(-l*2.5);
   A.rr(c,250,1236,580,96,30,'#2A2238');A.rr(c,262,1226,556,96,30,'#E9EEF5');A.rr(c,430,1248,220,62,14,'#12202A');T('1,4 KG',540,1281,46,{color:'#7DFFB0',stroke:null});
   A.rr(c,340,yb-300,400,300,28,'#5B3BD6');A.rr(c,322,yb-320,436,64,20,'#7A5CF0');c.fillStyle='#FFD23F';c.fillRect(522,yb-320,36,320);
   B.sinControl(()=>T('?',540,yb-140,200,{color:'#fff',p:1+.04*Math.sin(l*5)}));
   if(l<q[1]){T('PESA',540,210,120);T('1,4 KG',540,420,270,{color:'#FFD23F',p:lerp(.85,1,sp(l,0))})}
   else{T('GASTA',540,200,110,{p:pop(l,q[1])});T('1 DE CADA 5',540,385,190,{color:'#FFD23F',p:pop(l,q[1]+.1)});T('CALORÍAS',540,560,120,{p:pop(l,q[2])});
    for(let i=0;i<5;i++){const x=220+i*160,on=i===0;c.save();c.globalAlpha=on?1:.28;A.llama(c,x,765,.42*(on?lerp(.6,1.15,sp(l,q[1]+.2)):1),l+i);c.restore()}}
   if(l>q[2]+.4)tag('¿USAMOS SOLO EL 10%?',540,830,60,'#fff','#3A0D12',{p:pop(l,q[2]+.4),a:-.03});
   pie('Cerebro adulto: unos 1.400 g. Fuentes: U. de Washington; MIT.',1515)}},
 // 2 · revelación + pregunta
 {entra:'circulo',colorEntra:'#06302F',efectos:q=>[[q[0],'whoosh',.6],[q[1],'pop',.5],[q[2],'radar_ping',.55]],
  dibujo(l,q){B.cielo(['#06302F','#0F6E62','#3FC1A0']);B.rayos(540,1040,1600,28,'rgba(255,255,255,.06)',-l*.05);B.brillo(540,1040,560,'#BFFFE8',.35);
   const z=l>q[2]?[0,ez(l,q[2],.4)*.95+.05*Math.sin(l*8)]:[];
   cerebro(540,1050+Math.sin(l*2)*8,1.12*(.5+.5*sp(l,0,160,13)),{gris:l>q[1],zonas:z});
   if(l<q[1]){T('ES TU',540,210,120,{p:pop(l,0,.7)});T('CEREBRO',540,410,250,{color:'#FFD23F',p:pop(l,0,.6)})}
   else{T('¿SOLO USAMOS',540,210,130,{p:pop(l,q[1])});T('EL 10%?',540,420,270,{color:'#FFD23F',p:pop(l,q[2])})}}},
 // 3 · respuesta: es un mito
 {entra:'destello',efectos:q=>[[q[0]+.25,'stamp',.7],[q[1],'riser',.4],[q[1]+.9,'chime',.55]],
  dibujo(l,q){B.cielo(['#2A0A3D','#6A1240','#E0304A']);B.rayos(540,1060,1700,20,'rgba(255,200,220,.09)',l*.07);
   cerebro(540,1070,1.05,{zonas:lleno(l,q[1])});
   tag('MITO',540,270,170,'#F0432E','#fff',{p:pop(l,q[0]+.25),a:-.06});
   if(l>q[1])T(num(cuenta(l,q[1],.9,100,10))+'%',540,560,230,{color:'#7DFFB0',p:pop(l,q[1])});
   pie('Fuentes: MIT McGovern Institute; Universidad de Washington.',1515)}},
 // 4 · los escáneres: todas las zonas trabajan
 {entra:'barrido',colorEntra:'#0A1E3C',efectos:q=>[[q[0]+.2,'radar_ping',.5],[q[1],'data_tick',.45],[q[2],'marker',.5]],
  dibujo(l,q){B.cielo(['#061A33','#0B3A6B','#1C6FA8']);c.strokeStyle='rgba(140,210,255,.10)';c.lineWidth=3;for(let i=0;i<12;i++){c.beginPath();c.moveTo(i*100,0);c.lineTo(i*100,H);c.stroke();c.beginPath();c.moveTo(0,i*170);c.lineTo(W,i*170);c.stroke()}
   const cy=1000;B.brillo(540,cy,420,'#5AD7FF',.25+.1*Math.sin(l*3));c.lineWidth=74;c.strokeStyle='#D8E2EE';c.beginPath();c.arc(540,cy,292,0,7);c.stroke();c.lineWidth=14;c.strokeStyle='#8FA3BA';c.beginPath();c.arc(540,cy,250,0,7);c.stroke();
   c.save();c.translate(540,cy);c.rotate(l*1.6);c.strokeStyle='#5AD7FF';c.lineWidth=20;c.lineCap='round';c.beginPath();c.arc(0,0,292,0,.9);c.stroke();c.restore();
   cerebro(540,cy-10,.62,{zonas:ZC.map((_,i)=>ez(l,q[1]+i*.22,.3)*(.8+.2*Math.sin(l*5+i)))});
   T('ESCÁNER CEREBRAL',540,200,120,{p:pop(l,0,.7)});if(l>q[1])T('TODAS LAS ZONAS',540,380,150,{color:'#FFD23F',p:pop(l,q[1])});
   if(l>q[2])tag('TRABAJAN EN EL DÍA',540,565,76,'#fff','#0B3A6B',{p:pop(l,q[2]),a:-.03});
   pie('Fuentes: U. de Washington; Scientific American.',1515)}},
 // 5 · durmiendo sigue activo
 {entra:'telon',colorEntra:'#120A3A',efectos:q=>[[q[0],'chime',.4],[q[1],'pop',.6]],
  dibujo(l,q){B.cielo(['#0A0826','#1E1A5E','#3B3290']);for(let i=0;i<40;i++){c.fillStyle='#fff';c.globalAlpha=.3+.4*Math.abs(Math.sin(l*1.2+i));c.beginPath();c.arc((i*277)%1080,(i*131)%640+90,2+i%3,0,7);c.fill()}c.globalAlpha=1;
   c.fillStyle='#FFF1C2';c.beginPath();c.arc(900,640,70,0,7);c.fill();c.fillStyle='#1E1A5E';c.beginPath();c.arc(870,620,62,0,7);c.fill();
   // onda de actividad que corre
   c.strokeStyle='#7DFFB0';c.lineWidth=10;c.lineJoin='round';c.beginPath();for(let x=0;x<=W;x+=8){const yy=770+28*Math.sin(x*.05-l*9)*Math.sin(x*.013+l)+(Math.abs(((x+l*400)%360)-180)<10?-60:0);x?c.lineTo(x,yy):c.moveTo(x,yy)}c.stroke();
   A.rr(c,170,1180,740,150,70,'#C9C2F2');A.rr(c,170,1180,740,50,40,'#E4DFFF');
   cerebro(540,1030+Math.sin(l*1.5)*6,.8,{zonas:ZC.map((_,i)=>.45+.45*Math.sin(l*2.4+i*1.1))});
   B.sinControl(()=>{for(let i=0;i<3;i++){const f=(l*.5+i/3)%1;c.save();c.globalAlpha=1-f;T('Z',820+i*40+f*60,900-f*200,60+i*16,{color:'#fff'});c.restore()}});
   T('DURMIENDO',540,220,170,{p:pop(l,0,.7)});if(l>q[1])tag('SIGUE ACTIVO',540,450,120,'#7DFFB0','#0A0826',{p:pop(l,q[1]),a:-.04});
   pie('Fuentes: U. de Washington; Scientific American.',1515)}},
 // 6 · de dónde sale el mito
 {entra:'barrido',colorEntra:'#3B2412',efectos:q=>[[q[0],'paper_flip',.6],[q[2],'stamp',.55],[q[3],'marker',.5]],
  dibujo(l,q){B.cielo(['#3B2412','#8A5A2B','#E8C48A']);B.brillo(540,1050,600,'#FFF0C8',.35);
   c.save();c.translate(540,1170);c.rotate(-.04);c.fillStyle='rgba(30,15,5,.35)';c.beginPath();c.ellipse(0,170,420,40,0,0,7);c.fill();
   A.rr(c,-430,-260,860,420,30,'#6B3A1E');c.fillStyle='#FFF6E2';c.beginPath();c.moveTo(-400,-230);c.quadraticCurveTo(-200,-270,0,-220);c.lineTo(0,140);c.quadraticCurveTo(-200,100,-400,140);c.fill();
   c.fillStyle='#F6E8C8';c.beginPath();c.moveTo(400,-230);c.quadraticCurveTo(200,-270,0,-220);c.lineTo(0,140);c.quadraticCurveTo(200,100,400,140);c.fill();
   c.strokeStyle='rgba(80,50,25,.35)';c.lineWidth=8;for(let i=0;i<7;i++){const w=ez(l,q[0]+i*.12,.3);c.beginPath();c.moveTo(-360,-170+i*42);c.lineTo(-360+300*w,-170+i*42);c.stroke()}
   for(let i=0;i<7;i++){const w=ez(l,q[1]+i*.12,.3);c.beginPath();c.moveTo(40,-170+i*42);c.lineTo(40+300*w,-170+i*42);c.stroke()}
   c.restore();
   c.save();c.translate(800,960);c.rotate(.55+Math.sin(l*3)*.05);c.fillStyle='#FFFFFF';c.beginPath();c.moveTo(0,-260);c.quadraticCurveTo(70,-120,0,60);c.quadraticCurveTo(-60,-120,0,-260);c.fill();c.strokeStyle='#C9B48A';c.lineWidth=6;c.beginPath();c.moveTo(0,-240);c.lineTo(0,120);c.stroke();c.restore();
   T('¿DE DÓNDE SALE?',540,210,130,{p:pop(l,0,.7)});if(l>q[2])T('WILLIAM JAMES',540,400,170,{color:'#FFD23F',p:pop(l,q[2])});
   if(l>q[3])tag('HACE MÁS DE 100 AÑOS',540,590,80,'#fff','#3B2412',{p:pop(l,q[3]),a:-.03});
   pie('Fuentes: MIT McGovern Institute; Scientific American.',1515)}},
 // 7 · cierre
 {entra:'circulo',colorEntra:'#1A0B2E',efectos:q=>[[q[3],'chime',.5]],
  dibujo(l){B.cielo(['#1A0B2E','#5A1A5E','#C2417A']);B.brillo(540,1100,520,'#FFB3D0',.3);cerebro(540,1080+Math.sin(l*2)*6,.82,{zonas:ZC.map((_,i)=>.55+.4*Math.sin(l*2+i))})}},
];
