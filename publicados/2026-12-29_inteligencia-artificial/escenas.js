// ¿Qué es la inteligencia artificial? · escenas ilustradas. Los tiempos salen de q (inicio de cada subtítulo).
import * as B from '/lienzo/base.js'; import * as A from '/lienzo/arte.js';
const {c,W,H,T,tag,pie,ez,sp,pop,cuenta,num,lerp,clamp,Easing,mix}=B;
export const musica='cyber_grid';
// pastel de cumpleaños con velas: la sorpresa. x centro, y base; unos 600 px de ancho y 560 de alto con s=1
const pastel=(g,x,y,s,l=0,llamas=true)=>{g.save();g.translate(x,y);g.scale(s,s);
 g.fillStyle='#E9EEF6';g.beginPath();g.ellipse(0,0,330,52,0,0,7);g.fill();
 const piso=(yy,w,h,k1,k2)=>{g.fillStyle=A.grad(g,-w,0,w,0,[mix(k1,'#1a0a20',.25),k1,mix(k1,'#ffffff',.35),k1,mix(k1,'#1a0a20',.3)]);g.beginPath();g.moveTo(-w,yy);g.lineTo(-w,yy-h);g.ellipse(0,yy-h,w,w*.16,0,Math.PI,0,false);g.lineTo(w,yy);g.ellipse(0,yy,w,w*.16,0,0,Math.PI);g.fill();
  g.fillStyle=k2;g.beginPath();g.ellipse(0,yy-h,w,w*.16,0,0,7);g.fill();g.fillStyle=k2;for(let i=-4;i<=4;i++){const xx=i*w/4.6;g.beginPath();g.roundRect(xx-16,yy-h,32,40+((i+9)%3)*22,16);g.fill()}};
 piso(-20,270,170,'#E2557A','#FFF4F8');piso(-200,190,140,'#8E5BE0','#FFF4F8');
 g.fillStyle='#FFD23F';for(let i=0;i<9;i++){const a=i/9*Math.PI*2;g.beginPath();g.arc(Math.cos(a)*230,-110+Math.sin(a)*14,9,0,7);g.fill()}
 for(let i=0;i<5;i++){const xx=-120+i*60,yy=-350-((i%2)*12);g.fillStyle=['#38E0B0','#FFD23F','#5AD7FF','#FF8A3C','#38E0B0'][i];g.beginPath();g.roundRect(xx-11,yy-100,22,100,6);g.fill();
  g.fillStyle='rgba(255,255,255,.55)';g.fillRect(xx-11,yy-80,22,10);g.fillRect(xx-11,yy-45,22,10);
  if(llamas){const f=1+.12*Math.sin(l*14+i*2);g.fillStyle='#FF8A1F';g.beginPath();g.ellipse(xx,yy-128,14*f,28*f,0,0,7);g.fill();g.fillStyle='#FFF0A0';g.beginPath();g.ellipse(xx,yy-122,7,14,0,0,7);g.fill()}}
 g.restore()};
// chip: x,y centro, r medio lado
const chip=(x,y,r,l,col='#38E0B0')=>{c.save();c.translate(x,y);c.strokeStyle='#CFE9FF';c.lineWidth=r*.07;c.lineCap='round';
 for(let i=-2;i<=2;i++){const k=i*r*.36;for(const [a,b,cc,d] of [[k,-r,k,-r*1.32],[k,r,k,r*1.32],[-r,k,-r*1.32,k],[r,k,r*1.32,k]]){c.beginPath();c.moveTo(a,b);c.lineTo(cc,d);c.stroke()}}
 A.rr(c,-r,-r,r*2,r*2,r*.18,'#14233A','#CFE9FF',r*.05);const g=.55+.45*Math.sin(l*4);c.fillStyle=mix('#0E6B58',col,g);c.beginPath();c.roundRect(-r*.55,-r*.55,r*1.1,r*1.1,r*.1);c.fill();
 c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=r*.035;for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(-r*.4,i*r*.25);c.lineTo(r*.4,i*r*.25);c.stroke()}c.restore()};
// gato simple sin rasgos humanos
const gato=(x,y,s,col='#FF9A3C')=>{c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col;
 c.beginPath();c.ellipse(0,40,120,95,0,0,7);c.fill();c.beginPath();c.arc(0,-90,85,0,7);c.fill();
 c.beginPath();c.moveTo(-78,-120);c.lineTo(-62,-200);c.lineTo(-20,-160);c.fill();c.beginPath();c.moveTo(78,-120);c.lineTo(62,-200);c.lineTo(20,-160);c.fill();
 c.strokeStyle=col;c.lineWidth=30;c.lineCap='round';c.beginPath();c.moveTo(110,90);c.quadraticCurveTo(210,60,180,-30);c.stroke();
 c.fillStyle='#1A0E1E';c.beginPath();c.ellipse(-32,-95,11,16,0,0,7);c.ellipse(32,-95,11,16,0,0,7);c.fill();c.fillStyle='#FF6B8A';c.beginPath();c.moveTo(-10,-66);c.lineTo(10,-66);c.lineTo(0,-54);c.fill();
 c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=4;for(const d of [-1,1]){for(const k of [-8,6]){c.beginPath();c.moveTo(d*28,-58+k*.6);c.lineTo(d*92,-64+k*2);c.stroke()}}c.restore()};
const foto=(x,y,a,col,fondo)=>{c.save();c.translate(x,y);c.rotate(a);A.rr(c,-125,-140,250,280,14,'rgba(10,4,20,.35)');A.rr(c,-130,-150,260,290,14,'#fff');A.rr(c,-112,-132,224,214,8,fondo);c.restore();
 c.save();c.translate(x,y);c.rotate(a);gato(0,-10,.62,col);c.restore()};
export const escenas=[
 // 1 · gancho: «parece de ayer» + pastel en negro con «?»
 {efectos:q=>[[.05,'glitch',.4],[q[1],'whoosh',.45],[q[2],'riser',.4]],
  dibujo(l,q,d){B.cielo(['#12062E','#3B0F6B','#B0268E']);
   c.strokeStyle='rgba(90,215,255,.22)';c.lineWidth=3;for(let i=0;i<14;i++){const y=1000+Math.pow(i/13,2)*620+((l*60)%40);c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
   for(let i=-8;i<=8;i++){c.beginPath();c.moveTo(540+i*40,1000);c.lineTo(540+i*260,1920);c.stroke()}
   const m=ez(l,q[1]-.15,.4,Easing.easeInOutCubic);
   if(m<1){c.save();c.globalAlpha=1-m;T('PARECE UN',540,230,150,{p:pop(l,0,.7)});T('INVENTO DE AYER',540,420,150,{p:pop(l,0,.7),color:'#5AD7FF'});c.restore()}
   if(m>0){c.save();c.globalAlpha=m;T('¿QUÉ ES LA',540,200,130,{p:pop(l,q[1]-.1,.7)});T('INTELIGENCIA',540,360,145,{p:pop(l,q[1],.7),color:'#FFD23F'});T('ARTIFICIAL?',540,515,145,{p:pop(l,q[1]+.05,.7),color:'#FFD23F'});c.restore()}
   const s=l<q[2]?1:lerp(1,1.06,ez(l,q[2],.6,Easing.easeOutBack));
   c.save();c.translate(540,1330);c.scale(s,s);c.translate(-540,-1330);B.incognita(g=>pastel(g,540,1320,.95,l),l,{y:1090,size:300});c.restore();
   if(l>q[2])tag('¿QUÉ EDAD TIENE?',540,685,62,'#0B0614','#FFD23F',{p:pop(l,q[2]),a:-.04})}},
 // 2 · respuesta corta: programas que aprenden de datos
 {entra:'circulo',colorEntra:'#04303A',efectos:q=>[[q[1],'data_tick',.5],[q[2],'whoosh',.4],[q[3],'chime',.5]],
  dibujo(l,q){B.cielo(['#021E26','#06505E','#0FA3A0']);B.brillo(540,1050,520,'#38E0B0',.25);
   T('PROGRAMAS',540,240,200,{p:pop(l,q[1]-.1,.7)});if(l>q[2]-.1)T('QUE APRENDEN',540,425,150,{p:pop(l,q[2]-.1,.7),color:'#FFD23F'});
   if(l<q[1]-.1)T('¿QUÉ ES?',540,330,220,{p:pop(l,0,.7),color:'#FFD23F'});
   // datos que entran al chip
   const k=ez(l,q[2]-.2,.4);for(let i=0;i<26;i++){const a=i*2.39,t=((l*.45+i*.137)%1),r=lerp(560,150,t);c.globalAlpha=k*(1-t*.6);c.fillStyle=['#FFD23F','#5AD7FF','#FFFFFF','#FF8A3C'][i%4];
    const x=540+Math.cos(a)*r,y=1040+Math.sin(a)*r*.8;c.beginPath();c.roundRect(x-16,y-16,32,32,6);c.fill()}c.globalAlpha=1;
   chip(540,1040,190*pop(l,.05,.4),l);
   if(l>q[2])tag('DATOS',230,690,62,'#5AD7FF','#04203F',{p:pop(l,q[2]+.1),a:-.05});
   if(l>q[3])tag('TAREAS HUMANAS',540,1300,70,'#FFD23F','#1A0E1E',{p:pop(l,q[3]),a:.02});
   pie('Fuente: Stanford HAI, glosario de IA (2022)',1515)}},
 // 3 · reglas no, ejemplos sí: fotos de gatos
 {entra:'barrido',colorEntra:'#7A2A0A',efectos:q=>[[q[0]+.1,'paper_flip',.45],[q[1],'marker',.5],[q[2],'whoosh',.4],[q[3],'pop',.5]],
  dibujo(l,q){B.cielo(['#4A1405','#B5461A','#FFB04A']);B.rayos(540,1050,1700,18,'rgba(255,240,200,.10)',l*.1);
   const m=ez(l,q[2]-.15,.45,Easing.easeInOutCubic);
   if(m<1){c.save();c.globalAlpha=1-m;T('NO SIGUE',540,230,150,{p:pop(l,0,.7)});T('REGLAS',540,420,230,{p:pop(l,.1,.7),color:'#FFD23F'});
    c.translate(540,1040);c.rotate(-.04);A.rr(c,-300,-330,600,660,24,'rgba(30,8,0,.35)');A.rr(c,-310,-345,600,660,24,'#FFF8EA');
    for(let i=0;i<6;i++){const p=ez(l,.1+i*.12,.3);c.fillStyle='#C9B8A0';c.fillRect(-250,-260+i*95,440*p,30);c.fillStyle='#E5487D';c.beginPath();c.arc(-270,-245+i*95,10,0,7);c.fill()}
    if(l>q[1]){const p=ez(l,q[1],.35);c.strokeStyle='#E5261F';c.lineWidth=40;c.lineCap='round';c.beginPath();c.moveTo(-260,-280);c.lineTo(lerp(-260,240,p),lerp(-280,280,p));c.stroke();c.beginPath();c.moveTo(240,-280);c.lineTo(lerp(240,-260,p),lerp(-280,280,p));c.stroke()}
    c.restore()}
   if(m>0){c.save();c.globalAlpha=m;T('APRENDE DE',540,230,150,{p:pop(l,q[2]-.1,.7)});T('EJEMPLOS',540,420,230,{p:pop(l,q[2],.7),color:'#FFD23F'});
    const cols=['#FF9A3C','#3B3B4A','#F2F2F2','#C98A46','#8A8A9A','#FFB870'],fon=['#7BD3FF','#FFD6E0','#B7F0C8','#FFE59A','#D9C8FF','#9FE0D0'];
    for(let i=0;i<6;i++){const p=ez(l,q[3]-.3+i*.08,.45,Easing.easeOutBack);if(p<=0)continue;const x=[240,540,840,240,540,840][i],y=[870,840,870,1200,1170,1200][i];foto(lerp(540,x,p),lerp(1600,y,p),(i%2?.06:-.06)+Math.sin(l*2+i)*.02,cols[i],fon[i])}
    c.restore()}
   pie('Fuente: Stanford HAI, «aprendizaje automático»',1515)}},
 // 4 · chats: la palabra más probable
 {entra:'telon',colorEntra:'#06243F',efectos:q=>[[q[0],'keystroke',.5],[q[1],'data_tick',.5],[q[1]+.6,'stamp',.55]],
  dibujo(l,q){B.cielo(['#061331','#0C2F6B','#1F6FB8']);B.estrellas(l,50,11,'#BFE6FF');
   T('LA PALABRA',540,230,150,{p:pop(l,0,.7)});T('MÁS PROBABLE',540,415,180,{p:pop(l,q[1]-.1,.7),color:'#FFD23F'});
   // burbuja de chat
   c.save();c.translate(540,700);A.rr(c,-410,-90,820,180,60,'rgba(0,0,0,.3)');A.rr(c,-420,-100,820,180,60,'#FFFFFF');c.fillStyle='#FFFFFF';c.beginPath();c.moveTo(-300,70);c.lineTo(-360,150);c.lineTo(-230,70);c.fill();c.restore();
   const txt='EL CIELO ES…',n=Math.floor(clamp((l-.1)/.8)*txt.length);T(txt.slice(0,Math.max(1,n)),540,700,96,{color:'#0C2F6B',stroke:null});
   // opciones con barras
   const op=[['AZUL',1,'#38E0B0'],['GRIS',.42,'#5AD7FF'],['ENORME',.2,'#8E9BD8']];
   op.forEach(([w,v,k],i)=>{const y=900+i*135,p=ez(l,q[1]+i*.12,.6);T(w,215,y,80,{p:pop(l,q[0]+.3+i*.1,.6),max:330});A.rr(c,410,y-45,560,90,45,'rgba(255,255,255,.12)');if(p>0)A.rr(c,410,y-45,Math.max(90,560*v*p),90,45,k)});
   if(l>q[1]+.5)tag('GANA LA MÁS PROBABLE',540,1310,60,'#FFD23F','#1A0E1E',{p:pop(l,q[1]+.6),a:-.03});
   pie('Ejemplo ilustrativo. Fuente: Georgetown CSET (2024)',1515)}},
 // 5 · intriga: ¿cuántos años tiene?
 {entra:'corte',efectos:q=>[[0,'sub_drop',.7],[.1,'riser',.45],[q[1],'radar_ping',.5]],
  dibujo(l,q,d){B.cielo(['#160818','#4A0F3A','#9A2A5E']);B.rayos(540,1080,1700,20,'rgba(255,210,63,.12)',l*.3);
   T('¿CUÁNTOS',540,240,200,{p:pop(l,0,.6)});T('AÑOS TIENE?',540,440,200,{p:pop(l,.15,.6),color:'#FFD23F'});
   if(l>q[1])tag('NO ES DE AYER',540,650,74,'#FFD23F','#1A0E1E',{p:pop(l,q[1]),a:.03});
   const z=1+.08*l/d;c.save();c.translate(540,1330);c.scale(1.1*z,1.1*z);c.translate(-540,-1330);B.incognita(g=>pastel(g,540,1330,.95,l),l,{y:1100,size:310});c.restore()}},
 // 6 · revelación: 1955, más de 70 años
 {entra:'destello',efectos:q=>[[0,'stamp',.7],[.05,'chime',.55],[q[1],'data_tick',.5],[q[2],'sub_drop',.6],[q[2]+.3,'chime',.5]],
  dibujo(l,q){B.cielo(['#06332B','#0E7A5E','#5BE0A8']);B.rayos(540,1150,1700,24,'rgba(255,255,255,.12)',l*.15);
   for(let i=0;i<40;i++){const x=(i*137)%W,y=((i*263)+l*(120+(i%5)*30))%1300+100;c.save();c.translate(x,y);c.rotate(l*2+i);c.fillStyle=['#FFD23F','#FF5A9E','#5AD7FF','#FFFFFF'][i%4];c.fillRect(-12,-6,24,12);c.restore()}
   B.incognita(g=>pastel(g,540,1330,.95,l),l,{rev:ez(l,0,.35),y:1100,size:310});
   const m=ez(l,q[2]-.15,.35);
   if(m<1){c.save();c.globalAlpha=1-m;T('SU NOMBRE NACIÓ EN',540,220,110,{p:pop(l,0,.6)});const a=Math.round(cuenta(l,q[1]-.2,.9,1955,2026));T(String(a),540,450,300,{p:pop(l,q[1]-.2),color:'#FFD23F'});c.restore()}
   if(m>0){c.save();c.globalAlpha=m;T('MÁS DE',540,220,130,{p:pop(l,q[2]-.1,.6)});T('70 AÑOS',540,440,280,{p:pop(l,q[2],.6),color:'#FFD23F'});c.restore()}
   pie('Nombre propuesto en 1955. Fuente: Stanford HAI',1515)}},
 // 7 · cierre: sí o no
 {entra:'barrido',colorEntra:'#0E7A5E',efectos:q=>[[0,'pop',.5],[q[1],'chime',.5],[q[2],'pop',.45]],
  dibujo(l){B.mitades(['#063B2E','#0E8A5E','#38E0B0'],['#3A0A1E','#9A1F3A','#FF5A6A']);
   chip(270,1110,120,l,'#FFD23F');
   c.save();c.translate(810,1110);A.rr(c,-110,-190,220,380,34,'#14233A','#FFE0E6',8);A.rr(c,-88,-150,176,280,14,'#FF8A9A');c.fillStyle='#FFE0E6';c.beginPath();c.arc(0,160,14,0,7);c.fill();c.restore();}},
];
